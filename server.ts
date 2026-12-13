import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Ephemeral fallback secret for signing session cookies when SESSION_SECRET is unset
const SESSION_HMAC_KEY =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const TARGET_CANVA_GOOGLE_EMAIL = 'tewauri@gmail.com';
const CANVA_AUTH_URL = 'https://www.canva.com/api/oauth/authorize';
const CANVA_TOKEN_URL = 'https://api.canva.com/rest/v1/oauth/token';
const CANVA_API_BASE = 'https://api.canva.com/rest/v1';
const CANVA_SCOPES = [
  'brandtemplate:meta:read',
  'brandtemplate:content:read',
  'design:content:read',
  'design:content:write',
  'design:meta:read',
  'profile:read',
].join(' ');

interface PendingPkce {
  nonceHash: string;
  codeVerifier: string;
  redirectUri: string;
  expiresAt: number;
}

interface CanvaSession {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
  userName?: string;
}

interface MerchantCanvaStore {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
  userName: string;
  connectedAt: string;
}

interface MerchantCanvaSettings {
  autoCreateOnOrder: boolean;
  defaultBrandTemplateId: string;
}

interface CreatedCanvaInvoiceResult {
  mode: 'autofill' | 'custom_design';
  designId: string;
  title: string;
  editUrl: string;
  viewUrl: string;
  createdAt: string;
}

interface InvoiceLineItemInput {
  name: string;
  variantLabel: string;
  depot: string;
  unitPriceAud: number;
  quantity: number;
}

interface InvoiceRequestBody {
  orderNumber: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  deliverySuburb: string;
  deliveryPostcode?: string;
  paymentMethod: string;
  subtotalAud: number;
  items: InvoiceLineItemInput[];
  brandTemplateId?: string;
  notes?: string;
  gstIncluded?: boolean;
}

const PKCE_STATE_TTL_MS = 10 * 60 * 1000;
const MAX_PENDING_STATES = 1000;
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_SESSIONS = 5000;
const MAX_AUTO_INVOICES = 1000;

const CANVA_STATE_COOKIE = 'aim_canva_nonce';
const CANVA_SESSION_COOKIE = 'aim_canva_sid';

const envDefaultTemplateId = (process.env['CANVA_BRAND_TEMPLATE_ID'] || '').trim();

const globalOAuthStore = globalThis as typeof globalThis & {
  __canvaPendingStates?: Map<string, PendingPkce>;
  __canvaSessions?: Map<string, CanvaSession>;
  __merchantCanvaStore?: MerchantCanvaStore | null;
  __merchantCanvaSettings?: MerchantCanvaSettings;
  __autoInvoicedOrders?: Map<string, CreatedCanvaInvoiceResult>;
};

const pendingPkceMap = (globalOAuthStore.__canvaPendingStates ??= new Map());
const sessionStore = (globalOAuthStore.__canvaSessions ??= new Map());
const autoInvoicedOrders = (globalOAuthStore.__autoInvoicedOrders ??= new Map());
const merchantSettings: MerchantCanvaSettings = (globalOAuthStore.__merchantCanvaSettings ??= {
  autoCreateOnOrder: true,
  defaultBrandTemplateId: /^[A-Za-z0-9_-]{4,80}$/.test(envDefaultTemplateId)
    ? envDefaultTemplateId
    : '',
});

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

function getCanvaCredentials(): { clientId: string; clientSecret: string } | null {
  const clientId = (process.env['CANVA_CLIENT_ID'] || '').trim();
  const clientSecret = (process.env['CANVA_CLIENT_SECRET'] || '').trim();
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

function getAppBaseUrl(req: Request): string {
  const envUrl = (process.env['APP_URL'] || '').trim();
  if (envUrl && envUrl !== 'MY_APP_URL' && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  const forwardedProto = (req.get('x-forwarded-proto') || req.protocol || 'http').split(',')[0].trim();
  const forwardedHost = (req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`)
    .split(',')[0]
    .trim();
  return `${forwardedProto}://${forwardedHost}`;
}

function getCallbackUrl(req: Request): string {
  return `${getAppBaseUrl(req)}/auth/canva/callback`;
}

function base64UrlEncode(buf: Buffer): string {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function signSessionId(sessionId: string): string {
  const sig = crypto.createHmac('sha256', SESSION_HMAC_KEY).update(sessionId).digest('hex');
  return `${sessionId}.${sig}`;
}

function verifySignedSessionId(cookieValue: string | undefined): string | null {
  if (!cookieValue || !cookieValue.includes('.')) return null;
  const parts = cookieValue.split('.');
  if (parts.length !== 2) return null;
  const [sid, sig] = parts;
  if (!sid || !sig) return null;
  const expected = crypto.createHmac('sha256', SESSION_HMAC_KEY).update(sid).digest('hex');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  return sid;
}

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie;
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    try {
      out[key] = decodeURIComponent(rawVal);
    } catch {
      out[key] = rawVal;
    }
  }
  return out;
}

function pruneAndSavePendingState(state: string, entry: PendingPkce): void {
  const now = Date.now();
  for (const [k, v] of pendingPkceMap.entries()) {
    if (v.expiresAt <= now) pendingPkceMap.delete(k);
  }
  while (pendingPkceMap.size >= MAX_PENDING_STATES) {
    const oldest = pendingPkceMap.keys().next().value;
    if (!oldest) break;
    pendingPkceMap.delete(oldest);
  }
  pendingPkceMap.set(state, entry);
}

function saveCanvaSession(sid: string, session: CanvaSession): void {
  const now = Date.now();
  for (const [k, v] of sessionStore.entries()) {
    if (v.expiresAt <= now) sessionStore.delete(k);
  }
  while (sessionStore.size >= MAX_SESSIONS) {
    const oldest = sessionStore.keys().next().value;
    if (!oldest) break;
    sessionStore.delete(oldest);
  }
  sessionStore.set(sid, session);
}

function getSessionFromRequest(req: Request): { sid: string; session: CanvaSession } | null {
  const cookies = parseCookies(req);
  const sid = verifySignedSessionId(cookies[CANVA_SESSION_COOKIE]);
  if (!sid) return null;
  const session = sessionStore.get(sid);
  if (!session) return null;
  if (session.expiresAt <= Date.now() && !session.refreshToken) {
    sessionStore.delete(sid);
    return null;
  }
  return { sid, session };
}

const SESSION_COOKIE_BASE = {
  httpOnly: true,
  secure: true,
  sameSite: 'none' as const,
  path: '/',
};

const STATE_COOKIE_BASE = {
  httpOnly: true,
  secure: true,
  sameSite: 'none' as const,
  path: '/auth/canva/callback',
};

function setSessionCookie(res: Response, sid: string): void {
  const signed = signSessionId(sid);
  res.cookie(CANVA_SESSION_COOKIE, signed, {
    ...SESSION_COOKIE_BASE,
    maxAge: SESSION_TTL_MS,
  });
}

function clearSessionCookie(res: Response): void {
  res.clearCookie(CANVA_SESSION_COOKIE, SESSION_COOKIE_BASE);
}

function verifySameOriginMutation(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin) return false;
  try {
    const expectedOrigin = new URL(getAppBaseUrl(req)).origin;
    return origin === expectedOrigin;
  } catch {
    return false;
  }
}

function renderCanvaCallbackHtml(success: boolean, errorMessage?: string): string {
  const payload = success
    ? { type: 'CANVA_OAUTH_SUCCESS' }
    : {
        type: 'CANVA_OAUTH_ERROR',
        error: errorMessage || 'Canva authorization could not be completed.',
      };
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
  const statusText = success
    ? 'Canva connected successfully. This window will close automatically.'
    : errorMessage || 'Canva authorization was cancelled or could not be completed. You may close this window.';

  return `<!doctype html>
<html>
  <head><meta charset="utf-8" /><title>Canva OAuth Callback</title></head>
  <body>
    <p>${statusText.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
    <script>
      (function () {
        var msg = ${safeJson};
        if (window.opener) {
          window.opener.postMessage(msg, window.location.origin);
          window.close();
        } else {
          window.location.href = '/invoices';
        }
      })();
    </script>
  </body>
</html>`;
}

async function ensureFreshAccessToken(
  sid: string,
  session: CanvaSession
): Promise<string | null> {
  if (Date.now() < session.expiresAt - 60_000) {
    return session.accessToken;
  }
  if (!session.refreshToken) return null;
  const creds = getCanvaCredentials();
  if (!creds) return null;

  const basic = Buffer.from(`${creds.clientId}:${creds.clientSecret}`).toString('base64');
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: session.refreshToken,
  });

  const resp = await fetch(CANVA_TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });
  if (!resp.ok) {
    sessionStore.delete(sid);
    return null;
  }
  const data = (await resp.json()) as {
    access_token: string;
    refresh_token?: string;
    expires_in?: number;
  };
  session.accessToken = data.access_token;
  if (data.refresh_token) session.refreshToken = data.refresh_token;
  session.expiresAt = Date.now() + (data.expires_in || 3600) * 1000;
  saveCanvaSession(sid, session);
  return session.accessToken;
}

async function ensureFreshMerchantToken(): Promise<string | null> {
  const merchant = globalOAuthStore.__merchantCanvaStore;
  if (!merchant) return null;
  if (Date.now() < merchant.expiresAt - 60_000) {
    return merchant.accessToken;
  }
  if (!merchant.refreshToken) {
    globalOAuthStore.__merchantCanvaStore = null;
    return null;
  }
  const creds = getCanvaCredentials();
  if (!creds) return null;

  try {
    const basic = Buffer.from(`${creds.clientId}:${creds.clientSecret}`).toString('base64');
    const body = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: merchant.refreshToken,
    });

    const resp = await fetch(CANVA_TOKEN_URL, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });
    if (!resp.ok) {
      globalOAuthStore.__merchantCanvaStore = null;
      return null;
    }
    const data = (await resp.json()) as {
      access_token: string;
      refresh_token?: string;
      expires_in?: number;
    };
    merchant.accessToken = data.access_token;
    if (data.refresh_token) merchant.refreshToken = data.refresh_token;
    merchant.expiresAt = Date.now() + (data.expires_in || 3600) * 1000;
    globalOAuthStore.__merchantCanvaStore = merchant;
    return merchant.accessToken;
  } catch {
    return null;
  }
}

function saveAutoInvoicedOrder(orderNumber: string, invoice: CreatedCanvaInvoiceResult): void {
  while (autoInvoicedOrders.size >= MAX_AUTO_INVOICES) {
    const oldest = autoInvoicedOrders.keys().next().value;
    if (!oldest) break;
    autoInvoicedOrders.delete(oldest);
  }
  autoInvoicedOrders.set(orderNumber, invoice);
}

function formatAudServer(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function validateInvoiceBody(raw: unknown): InvoiceRequestBody | null {
  const body = raw as Partial<InvoiceRequestBody> | null;
  if (
    !body ||
    typeof body.orderNumber !== 'string' ||
    !body.orderNumber.trim() ||
    typeof body.customerName !== 'string' ||
    !body.customerName.trim() ||
    typeof body.deliverySuburb !== 'string' ||
    !body.deliverySuburb.trim() ||
    !Array.isArray(body.items) ||
    body.items.length === 0
  ) {
    return null;
  }
  const cleanItems: InvoiceLineItemInput[] = body.items
    .slice(0, 25)
    .filter((item) => item && typeof item.name === 'string')
    .map((item) => ({
      name: String(item.name).trim().slice(0, 120),
      variantLabel: String(item.variantLabel || '').trim().slice(0, 80),
      depot: String(item.depot || '').trim().slice(0, 60),
      unitPriceAud:
        typeof item.unitPriceAud === 'number' && Number.isFinite(item.unitPriceAud) && item.unitPriceAud >= 0
          ? item.unitPriceAud
          : 0,
      quantity:
        typeof item.quantity === 'number' && Number.isFinite(item.quantity) && item.quantity > 0
          ? Math.min(100, Math.round(item.quantity))
          : 1,
    }));

  if (cleanItems.length === 0) return null;

  const computedSubtotal = cleanItems.reduce(
    (sum, item) => sum + item.unitPriceAud * item.quantity,
    0
  );
  const rawSubtotal =
    typeof body.subtotalAud === 'number' && Number.isFinite(body.subtotalAud) && body.subtotalAud > 0
      ? body.subtotalAud
      : computedSubtotal;

  return {
    orderNumber: body.orderNumber.trim().slice(0, 60),
    customerName: body.customerName.trim().slice(0, 120),
    customerEmail:
      typeof body.customerEmail === 'string' ? body.customerEmail.trim().slice(0, 160) : '',
    customerPhone:
      typeof body.customerPhone === 'string' ? body.customerPhone.trim().slice(0, 40) : '',
    deliverySuburb: body.deliverySuburb.trim().slice(0, 100),
    deliveryPostcode:
      typeof body.deliveryPostcode === 'string' ? body.deliveryPostcode.trim().slice(0, 20) : '',
    paymentMethod:
      typeof body.paymentMethod === 'string' && body.paymentMethod.trim()
        ? body.paymentMethod.trim().slice(0, 40)
        : 'Bank Transfer',
    subtotalAud: rawSubtotal,
    items: cleanItems,
    brandTemplateId:
      typeof body.brandTemplateId === 'string' ? body.brandTemplateId.trim() : undefined,
    notes: typeof body.notes === 'string' ? body.notes.trim().slice(0, 300) : undefined,
    gstIncluded: body.gstIncluded !== false,
  };
}

async function createCanvaInvoiceDesign(
  token: string,
  body: InvoiceRequestBody,
  fallbackTemplateId?: string
): Promise<CreatedCanvaInvoiceResult> {
  const gstIncluded = body.gstIncluded !== false;
  const rawTotal = Number(body.subtotalAud) || 0;
  const totalIncGst = gstIncluded
    ? rawTotal
    : Math.round((rawTotal + rawTotal * 0.1) * 100) / 100;
  const gstAmount = gstIncluded
    ? Math.round((rawTotal / 11) * 100) / 100
    : Math.round(rawTotal * 0.1 * 100) / 100;
  const subtotalExGst = Math.round((totalIncGst - gstAmount) * 100) / 100;

  const issueDate = new Date().toLocaleDateString('en-AU', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });

  const lineItemsSummary = body.items
    .slice(0, 20)
    .map(
      (item) =>
        `${item.quantity}x ${item.name} (${item.depot || 'Depot'}) — ${formatAudServer(
          item.unitPriceAud * item.quantity
        )}`
    )
    .join('\n');

  const invoiceTitle = `Tax Invoice ${body.orderNumber} - ${body.customerName} (${formatAudServer(
    totalIncGst
  )})`;

  const candidateTemplateId = (body.brandTemplateId || fallbackTemplateId || '').trim();
  if (/^[A-Za-z0-9_-]{4,80}$/.test(candidateTemplateId)) {
    const autofillResp = await fetch(`${CANVA_API_BASE}/autofills`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        brand_template_id: candidateTemplateId,
        title: invoiceTitle,
        data: {
          invoice_number: { type: 'text', text: `INV-${body.orderNumber}` },
          order_number: { type: 'text', text: body.orderNumber },
          issue_date: { type: 'text', text: issueDate },
          business_name: { type: 'text', text: 'AIM SHIPPING CONTAINERS PRO' },
          business_holder: { type: 'text', text: 'Louise Spackman' },
          business_abn: { type: 'text', text: '52 861 734 813' },
          business_address: { type: 'text', text: '8 Neil Ct, Tootgarook VIC 3941' },
          customer_name: { type: 'text', text: body.customerName },
          customer_email: { type: 'text', text: body.customerEmail || '' },
          customer_phone: { type: 'text', text: body.customerPhone || '' },
          delivery_address: {
            type: 'text',
            text: `${body.deliverySuburb} ${body.deliveryPostcode || ''}`.trim(),
          },
          line_items: { type: 'text', text: lineItemsSummary },
          subtotal_aud: { type: 'text', text: formatAudServer(subtotalExGst) },
          gst_aud: { type: 'text', text: formatAudServer(gstAmount) },
          total_aud: { type: 'text', text: formatAudServer(totalIncGst) },
          payment_method: { type: 'text', text: body.paymentMethod },
        },
      }),
    });

    if (autofillResp.ok) {
      const jobInit = (await autofillResp.json()) as { job?: { id: string } };
      const jobId = jobInit.job?.id;
      if (jobId) {
        for (let attempt = 0; attempt < 10; attempt++) {
          await sleep(1000);
          const pollResp = await fetch(
            `${CANVA_API_BASE}/autofills/${encodeURIComponent(jobId)}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          if (!pollResp.ok) break;
          const pollData = (await pollResp.json()) as {
            job?: {
              status: string;
              result?: {
                design?: {
                  id: string;
                  title?: string;
                  urls?: { edit_url?: string; view_url?: string };
                };
              };
            };
          };
          if (pollData.job?.status === 'success' && pollData.job.result?.design) {
            const design = pollData.job.result.design;
            return {
              mode: 'autofill',
              designId: design.id,
              title: design.title || invoiceTitle,
              editUrl: design.urls?.edit_url || `https://www.canva.com/design/${design.id}/edit`,
              viewUrl: design.urls?.view_url || `https://www.canva.com/design/${design.id}/view`,
              createdAt: new Date().toISOString(),
            };
          }
          if (pollData.job?.status === 'failed') break;
        }
      }
    }
  }

  // Fallback / standard flow: Create an A4 Invoice Design directly in Canva
  const createResp = await fetch(`${CANVA_API_BASE}/designs`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      design_type: {
        type: 'custom',
        width: 794,
        height: 1123,
      },
      title: invoiceTitle,
    }),
  });

  if (!createResp.ok) {
    const errBody = await createResp.text();
    throw new Error(`CANVA_CREATE_FAILED:${errBody.slice(0, 200)}`);
  }

  const created = (await createResp.json()) as {
    design?: {
      id: string;
      title?: string;
      urls?: { edit_url?: string; view_url?: string };
    };
  };

  if (!created.design) {
    throw new Error('CANVA_UNEXPECTED_RESPONSE');
  }

  return {
    mode: 'custom_design',
    designId: created.design.id,
    title: created.design.title || invoiceTitle,
    editUrl:
      created.design.urls?.edit_url || `https://www.canva.com/design/${created.design.id}/edit`,
    viewUrl:
      created.design.urls?.view_url || `https://www.canva.com/design/${created.design.id}/view`,
    createdAt: new Date().toISOString(),
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '256kb' }));

  // Purge expired PKCE states periodically
  setInterval(() => {
    const now = Date.now();
    for (const [k, v] of pendingPkceMap.entries()) {
      if (v.expiresAt <= now) pendingPkceMap.delete(k);
    }
  }, 5 * 60 * 1000).unref();

  app.get('/api/canva/status', async (req, res) => {
    const creds = getCanvaCredentials();
    const callbackUrl = getCallbackUrl(req);
    if (!creds) {
      res.json({
        configured: false,
        connected: false,
        storefrontConnected: false,
        autoCreateOnOrder: merchantSettings.autoCreateOnOrder,
        targetGoogleEmail: TARGET_CANVA_GOOGLE_EMAIL,
        callbackUrl,
      });
      return;
    }

    const found = getSessionFromRequest(req);
    const callerToken = found ? await ensureFreshAccessToken(found.sid, found.session) : null;
    if (found && !callerToken) {
      clearSessionCookie(res);
    }

    const merchantToken = await ensureFreshMerchantToken();

    res.json({
      configured: true,
      connected: Boolean(callerToken),
      userName: callerToken ? found?.session.userName || 'Canva Account' : undefined,
      storefrontConnected: Boolean(merchantToken),
      storefrontUserName: callerToken ? globalOAuthStore.__merchantCanvaStore?.userName : undefined,
      autoCreateOnOrder: merchantSettings.autoCreateOnOrder,
      defaultBrandTemplateId: callerToken ? merchantSettings.defaultBrandTemplateId : undefined,
      targetGoogleEmail: TARGET_CANVA_GOOGLE_EMAIL,
      callbackUrl,
    });
  });

  app.get('/api/canva/auth/url', (req, res) => {
    const creds = getCanvaCredentials();
    if (!creds) {
      res.status(503).json({
        error: 'Canva OAuth credentials are not configured yet.',
        callbackUrl: getCallbackUrl(req),
      });
      return;
    }

    const state = crypto.randomBytes(32).toString('hex');
    const nonce = crypto.randomBytes(32).toString('hex');
    const codeVerifier = base64UrlEncode(crypto.randomBytes(48));
    const codeChallenge = base64UrlEncode(
      crypto.createHash('sha256').update(codeVerifier).digest()
    );
    const redirectUri = getCallbackUrl(req);

    pruneAndSavePendingState(state, {
      nonceHash: sha256Hex(nonce),
      codeVerifier,
      redirectUri,
      expiresAt: Date.now() + PKCE_STATE_TTL_MS,
    });

    res.cookie(CANVA_STATE_COOKIE, nonce, {
      ...STATE_COOKIE_BASE,
      maxAge: PKCE_STATE_TTL_MS,
    });

    const params = new URLSearchParams({
      code_challenge_method: 's256',
      code_challenge: codeChallenge,
      response_type: 'code',
      client_id: creds.clientId,
      redirect_uri: redirectUri,
      scope: CANVA_SCOPES,
      state,
    });

    res.json({
      url: `${CANVA_AUTH_URL}?${params.toString()}`,
      redirectUri,
    });
  });

  const handleCanvaCallback = async (req: Request, res: Response) => {
    const code = typeof req.query['code'] === 'string' ? req.query['code'] : '';
    const state = typeof req.query['state'] === 'string' ? req.query['state'] : '';
    const oauthError = typeof req.query['error'] === 'string' ? req.query['error'] : '';
    const cookies = parseCookies(req);
    const stateNonce = cookies[CANVA_STATE_COOKIE];

    res.clearCookie(CANVA_STATE_COOKIE, STATE_COOKIE_BASE);

    if (oauthError || !code || !state || !stateNonce) {
      res
        .status(400)
        .type('html')
        .send(
          renderCanvaCallbackHtml(
            false,
            oauthError
              ? `Canva authorization denied: ${oauthError}`
              : 'Canva authorization was cancelled or missing required parameters.'
          )
        );
      return;
    }

    const pending = pendingPkceMap.get(state);
    pendingPkceMap.delete(state);
    const creds = getCanvaCredentials();

    const expectedBuf = pending ? Buffer.from(pending.nonceHash, 'utf8') : null;
    const actualBuf = Buffer.from(sha256Hex(stateNonce), 'utf8');
    const nonceMatches = Boolean(
      expectedBuf &&
        expectedBuf.length === actualBuf.length &&
        crypto.timingSafeEqual(expectedBuf, actualBuf)
    );

    if (!pending || !creds || !nonceMatches || pending.expiresAt <= Date.now()) {
      res
        .status(400)
        .type('html')
        .send(
          renderCanvaCallbackHtml(
            false,
            'Authorization session expired or invalid. Please close this window and try connecting again.'
          )
        );
      return;
    }

    try {
      const basic = Buffer.from(`${creds.clientId}:${creds.clientSecret}`).toString('base64');
      const tokenBody = new URLSearchParams({
        grant_type: 'authorization_code',
        code_verifier: pending.codeVerifier,
        code,
        redirect_uri: pending.redirectUri,
      });

      const tokenResp = await fetch(CANVA_TOKEN_URL, {
        method: 'POST',
        headers: {
          Authorization: `Basic ${basic}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: tokenBody.toString(),
      });

      if (!tokenResp.ok) {
        // Never return 502/503/504 from /auth/canva/callback (AI Studio Nginx intercepts them)
        res
          .status(500)
          .type('html')
          .send(
            renderCanvaCallbackHtml(
              false,
              'Could not complete Canva sign-in. Verify your Canva Redirect URI and try again.'
            )
          );
        return;
      }

      const tokenJson = (await tokenResp.json()) as {
        access_token?: string;
        refresh_token?: string;
        expires_in?: number;
      };
      if (!tokenJson.access_token) {
        res
          .status(500)
          .type('html')
          .send(renderCanvaCallbackHtml(false, 'Canva did not return an access token.'));
        return;
      }

      let userName = 'Canva User';
      try {
        const profileResp = await fetch(`${CANVA_API_BASE}/users/me/profile`, {
          headers: { Authorization: `Bearer ${tokenJson.access_token}` },
        });
        if (profileResp.ok) {
          const profileData = (await profileResp.json()) as {
            profile?: { display_name?: string };
          };
          if (profileData.profile?.display_name) {
            userName = profileData.profile.display_name;
          }
        }
      } catch {
        // Optional profile lookup failure does not invalidate OAuth token
      }

      const sid = crypto.randomBytes(32).toString('hex');
      const expiresAt = Date.now() + (tokenJson.expires_in || 3600) * 1000;
      saveCanvaSession(sid, {
        accessToken: tokenJson.access_token,
        refreshToken: tokenJson.refresh_token,
        expiresAt,
        userName,
      });
      globalOAuthStore.__merchantCanvaStore = {
        accessToken: tokenJson.access_token,
        refreshToken: tokenJson.refresh_token,
        expiresAt,
        userName,
        connectedAt: new Date().toISOString(),
      };
      setSessionCookie(res, sid);

      res.type('html').send(renderCanvaCallbackHtml(true));
    } catch {
      res
        .status(500)
        .type('html')
        .send(
          renderCanvaCallbackHtml(
            false,
            'Unexpected error connecting Canva. Please close this window and retry.'
          )
        );
    }
  };

  app.get(['/auth/canva/callback', '/auth/canva/callback/'], handleCanvaCallback);

  app.post('/api/canva/settings', async (req, res) => {
    if (!verifySameOriginMutation(req)) {
      res.status(403).json({ error: 'Forbidden origin' });
      return;
    }
    const found = getSessionFromRequest(req);
    if (!found) {
      res.status(401).json({ error: 'Connect your Canva account first to update auto-invoice settings.' });
      return;
    }
    const token = await ensureFreshAccessToken(found.sid, found.session);
    if (!token) {
      clearSessionCookie(res);
      res.status(401).json({ error: 'Canva session expired. Please reconnect.' });
      return;
    }

    const body = req.body as {
      autoCreateOnOrder?: unknown;
      defaultBrandTemplateId?: unknown;
    };
    if (typeof body?.autoCreateOnOrder === 'boolean') {
      merchantSettings.autoCreateOnOrder = body.autoCreateOnOrder;
    }
    if (typeof body?.defaultBrandTemplateId === 'string') {
      const cleanedTpl = body.defaultBrandTemplateId.trim();
      if (cleanedTpl === '' || /^[A-Za-z0-9_-]{4,80}$/.test(cleanedTpl)) {
        merchantSettings.defaultBrandTemplateId = cleanedTpl;
      } else {
        res.status(400).json({ error: 'Invalid Brand Template ID.' });
        return;
      }
    }

    res.json({
      ok: true,
      autoCreateOnOrder: merchantSettings.autoCreateOnOrder,
      defaultBrandTemplateId: merchantSettings.defaultBrandTemplateId,
    });
  });

  app.post('/api/canva/disconnect', (req, res) => {
    if (!verifySameOriginMutation(req)) {
      res.status(403).json({ error: 'Forbidden origin' });
      return;
    }
    const found = getSessionFromRequest(req);
    if (found) {
      sessionStore.delete(found.sid);
      globalOAuthStore.__merchantCanvaStore = null;
    }
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  app.get('/api/canva/templates', async (req, res) => {
    const found = getSessionFromRequest(req);
    if (!found) {
      res.status(401).json({ error: 'Canva account is not connected.' });
      return;
    }
    const token = await ensureFreshAccessToken(found.sid, found.session);
    if (!token) {
      clearSessionCookie(res);
      res.status(401).json({ error: 'Canva session expired. Please reconnect.' });
      return;
    }

    try {
      const resp = await fetch(`${CANVA_API_BASE}/brand-templates?limit=25`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!resp.ok) {
        res.json({ templates: [], note: 'Brand Templates require Canva Pro/Teams or template access.' });
        return;
      }
      const data = (await resp.json()) as {
        items?: Array<{ id: string; title: string; view_url?: string }>;
      };
      res.json({ templates: data.items || [] });
    } catch {
      res.json({ templates: [] });
    }
  });

  app.post('/api/canva/invoices', async (req, res) => {
    if (!verifySameOriginMutation(req)) {
      res.status(403).json({ error: 'Forbidden origin' });
      return;
    }

    const found = getSessionFromRequest(req);
    if (!found) {
      res.status(401).json({ error: 'Please connect your Canva account first.' });
      return;
    }

    const token = await ensureFreshAccessToken(found.sid, found.session);
    if (!token) {
      clearSessionCookie(res);
      res.status(401).json({ error: 'Canva session expired. Please reconnect.' });
      return;
    }

    const validated = validateInvoiceBody(req.body);
    if (!validated) {
      res.status(400).json({ error: 'Invalid order invoice payload.' });
      return;
    }

    try {
      const invoice = await createCanvaInvoiceDesign(
        token,
        validated,
        merchantSettings.defaultBrandTemplateId
      );
      saveAutoInvoicedOrder(validated.orderNumber, invoice);
      res.json(invoice);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.startsWith('CANVA_CREATE_FAILED:')) {
        res.status(502).json({
          error: 'Canva API could not create the invoice design.',
          detail: msg.slice('CANVA_CREATE_FAILED:'.length),
        });
        return;
      }
      if (msg === 'CANVA_UNEXPECTED_RESPONSE') {
        res.status(502).json({ error: 'Unexpected response from Canva API.' });
        return;
      }
      res.status(500).json({ error: 'Failed to communicate with Canva Connect API.' });
    }
  });

  app.post('/api/orders/auto-invoice', async (req, res) => {
    if (!verifySameOriginMutation(req)) {
      res.status(403).json({ error: 'Forbidden origin' });
      return;
    }

    const validated = validateInvoiceBody(req.body);
    if (!validated) {
      res.status(400).json({ error: 'Invalid order invoice payload.' });
      return;
    }

    const existingInvoice = autoInvoicedOrders.get(validated.orderNumber);
    if (existingInvoice) {
      res.json({
        created: true,
        deduplicated: true,
        invoice: existingInvoice,
      });
      return;
    }

    const creds = getCanvaCredentials();
    if (!creds) {
      res.json({
        created: false,
        reason: 'not_configured',
        message: 'Order logged. Add Canva OAuth secrets to enable automatic Canva invoicing.',
      });
      return;
    }

    if (!merchantSettings.autoCreateOnOrder) {
      res.json({
        created: false,
        reason: 'disabled',
        message: 'Automatic Canva invoice generation is currently paused.',
      });
      return;
    }

    let token = await ensureFreshMerchantToken();
    if (!token) {
      const found = getSessionFromRequest(req);
      if (found) {
        token = await ensureFreshAccessToken(found.sid, found.session);
      }
    }

    if (!token) {
      res.json({
        created: false,
        reason: 'not_connected',
        message: `Order logged. Connect Canva (${TARGET_CANVA_GOOGLE_EMAIL}) on the Invoices page to auto-create invoices.`,
      });
      return;
    }

    try {
      const invoice = await createCanvaInvoiceDesign(
        token,
        validated,
        merchantSettings.defaultBrandTemplateId
      );
      saveAutoInvoicedOrder(validated.orderNumber, invoice);
      res.json({
        created: true,
        invoice,
      });
    } catch {
      res.json({
        created: false,
        reason: 'canva_api_error',
        message: 'Order logged, but Canva could not auto-create the invoice right now.',
      });
    }
  });

  app.post('/api/canva/designs/:designId/export', async (req, res) => {
    if (!verifySameOriginMutation(req)) {
      res.status(403).json({ error: 'Forbidden origin' });
      return;
    }

    const found = getSessionFromRequest(req);
    if (!found) {
      res.status(401).json({ error: 'Please connect your Canva account first.' });
      return;
    }
    const token = await ensureFreshAccessToken(found.sid, found.session);
    if (!token) {
      res.status(401).json({ error: 'Canva session expired.' });
      return;
    }

    const designId = req.params.designId;
    if (!/^[A-Za-z0-9_-]{4,80}$/.test(designId)) {
      res.status(400).json({ error: 'Invalid Canva design ID.' });
      return;
    }

    try {
      const exportResp = await fetch(`${CANVA_API_BASE}/exports`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          design_id: designId,
          format: { type: 'pdf' },
        }),
      });

      if (!exportResp.ok) {
        res.status(502).json({ error: 'Failed to start Canva PDF export.' });
        return;
      }

      const jobInit = (await exportResp.json()) as { job?: { id: string } };
      const jobId = jobInit.job?.id;
      if (!jobId) {
        res.status(502).json({ error: 'Missing export job ID from Canva.' });
        return;
      }

      for (let attempt = 0; attempt < 10; attempt++) {
        await sleep(1000);
        const pollResp = await fetch(`${CANVA_API_BASE}/exports/${encodeURIComponent(jobId)}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!pollResp.ok) break;
        const pollData = (await pollResp.json()) as {
          job?: { status: string; urls?: string[] };
        };
        if (pollData.job?.status === 'success' && pollData.job.urls && pollData.job.urls[0]) {
          res.json({ pdfUrl: pollData.job.urls[0] });
          return;
        }
        if (pollData.job?.status === 'failed') break;
      }

      res.status(504).json({ error: 'Canva PDF export timed out. Open the design in Canva to export.' });
    } catch {
      res.status(500).json({ error: 'Error communicating with Canva export API.' });
    }
  });

  app.get('/api/trustpilot/reviews', async (_req, res) => {
    const apiKey = (process.env.TRUSTPILOT_API_KEY || '').trim();
    const businessUnitId = (process.env.TRUSTPILOT_BUSINESS_UNIT_ID || '').trim();
    const profileUrl = (process.env.TRUSTPILOT_PROFILE_URL || '').trim();

    if (!apiKey || !businessUnitId) {
      res.json({
        configured: false,
        profileUrl: profileUrl || null,
        summary: null,
        reviews: [],
      });
      return;
    }

    try {
      const encodedId = encodeURIComponent(businessUnitId);
      const [unitResp, reviewsResp] = await Promise.all([
        fetch(`https://api.trustpilot.com/v1/business-units/${encodedId}`, {
          headers: { apikey: apiKey },
        }),
        fetch(
          `https://api.trustpilot.com/v1/business-units/${encodedId}/reviews?perPage=30&orderBy=createdat.desc`,
          { headers: { apikey: apiKey } }
        ),
      ]);

      if (!reviewsResp.ok) {
        res.status(502).json({
          configured: true,
          profileUrl: profileUrl || null,
          summary: null,
          reviews: [],
          error: 'Unable to retrieve Trustpilot reviews with current credentials.',
        });
        return;
      }

      const unitData = unitResp.ok
        ? ((await unitResp.json()) as {
            displayName?: string;
            score?: { trustScore?: number; stars?: number };
            numberOfReviews?: { total?: number; verified?: number };
          })
        : null;

      const reviewsData = (await reviewsResp.json()) as {
        reviews?: Array<{
          id: string;
          title?: string;
          text?: string;
          stars?: number;
          createdAt?: string;
          isVerified?: boolean;
          consumer?: { displayName?: string };
        }>;
      };

      const mappedReviews = (reviewsData.reviews || []).slice(0, 30).map((r) => ({
        id: r.id,
        title: r.title || 'Verified Review',
        text: r.text || '',
        stars: typeof r.stars === 'number' ? r.stars : 5,
        createdAt: r.createdAt || '',
        isVerified: Boolean(r.isVerified),
        authorName: r.consumer?.displayName || 'Verified Customer',
      }));

      res.json({
        configured: true,
        profileUrl: profileUrl || `https://www.trustpilot.com/review/${businessUnitId}`,
        summary: unitData
          ? {
              displayName: unitData.displayName || 'AIM SHIPPING CONTAINERS PRO',
              trustScore: unitData.score?.trustScore ?? null,
              stars: unitData.score?.stars ?? null,
              totalReviews: unitData.numberOfReviews?.total ?? mappedReviews.length,
            }
          : null,
        reviews: mappedReviews,
      });
    } catch {
      res.status(502).json({
        configured: true,
        profileUrl: profileUrl || null,
        summary: null,
        reviews: [],
        error: 'Network error connecting to Trustpilot API.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const vite = await import('vite');
    const viteServer = await vite.createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(viteServer.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AIM SHIPPING CONTAINERS PRO server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
