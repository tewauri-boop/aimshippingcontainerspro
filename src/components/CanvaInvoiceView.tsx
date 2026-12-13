import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Link2,
  Printer,
  RefreshCw,
  Unlink,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import { CanvaInvoiceLink, OrderRecord } from '../types';
import { formatAud } from '../utils/orders';

interface CanvaStatus {
  configured: boolean;
  connected: boolean;
  userName?: string;
  storefrontConnected?: boolean;
  storefrontUserName?: string;
  autoCreateOnOrder?: boolean;
  defaultBrandTemplateId?: string;
  targetGoogleEmail?: string;
  callbackUrl?: string;
}

interface CanvaTemplate {
  id: string;
  title: string;
  view_url?: string;
}

type CreatedCanvaDesign = Omit<CanvaInvoiceLink, 'createdAt'> & { createdAt?: string };

interface CanvaInvoiceViewProps {
  orders: OrderRecord[];
  initialOrderNumber?: string;
  onOrderUpdated?: (orderNumber: string, patch: Partial<OrderRecord>) => void;
}

function formatAudExact(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function CanvaInvoiceView({
  orders,
  initialOrderNumber,
  onOrderUpdated,
}: CanvaInvoiceViewProps) {
  const [selectedOrderNumber, setSelectedOrderNumber] = useState<string>(
    initialOrderNumber && orders.some((o) => o.orderNumber === initialOrderNumber)
      ? initialOrderNumber
      : orders[0]?.orderNumber || ''
  );
  const [gstIncluded, setGstIncluded] = useState(true);
  const [canvaStatus, setCanvaStatus] = useState<CanvaStatus | null>(null);
  const [templates, setTemplates] = useState<CanvaTemplate[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const [savingSettings, setSavingSettings] = useState(false);
  const [loadingCanva, setLoadingCanva] = useState(false);
  const [connectingCanva, setConnectingCanva] = useState(false);
  const [creatingDesign, setCreatingDesign] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [createdDesign, setCreatedDesign] = useState<CreatedCanvaDesign | null>(null);
  const [exportedPdfUrl, setExportedPdfUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [copiedFields, setCopiedFields] = useState(false);
  const [copiedCallback, setCopiedCallback] = useState(false);
  const popupRef = useRef<Window | null>(null);
  const pollTimerRef = useRef<number | null>(null);

  const stopPolling = useCallback(() => {
    if (pollTimerRef.current !== null) {
      window.clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (initialOrderNumber && orders.some((o) => o.orderNumber === initialOrderNumber)) {
      setSelectedOrderNumber(initialOrderNumber);
      setExportedPdfUrl(null);
    }
  }, [initialOrderNumber, orders]);

  const activeOrder =
    orders.find((o) => o.orderNumber === selectedOrderNumber) || orders[0] || null;

  useEffect(() => {
    setCreatedDesign(activeOrder?.canvaInvoice || null);
    setExportedPdfUrl(null);
  }, [activeOrder?.orderNumber, activeOrder?.canvaInvoice]);

  const fetchCanvaStatus = useCallback(async () => {
    setLoadingCanva(true);
    try {
      const resp = await fetch('/api/canva/status', { credentials: 'include' });
      if (!resp.ok) {
        setCanvaStatus({ configured: false, connected: false });
        return;
      }
      const data = (await resp.json()) as CanvaStatus;
      setCanvaStatus(data);
      if (typeof data.defaultBrandTemplateId === 'string') {
        setSelectedTemplateId(data.defaultBrandTemplateId);
      }

      if (data.connected) {
        const tplResp = await fetch('/api/canva/templates', { credentials: 'include' });
        if (tplResp.ok) {
          const tplData = (await tplResp.json()) as { templates?: CanvaTemplate[] };
          setTemplates(tplData.templates || []);
        }
      } else {
        setTemplates([]);
      }
    } catch {
      setCanvaStatus({ configured: false, connected: false });
    } finally {
      setLoadingCanva(false);
    }
  }, []);

  useEffect(() => {
    fetchCanvaStatus();
  }, [fetchCanvaStatus]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) {
        return;
      }
      if (!popupRef.current || event.source !== popupRef.current) {
        return;
      }
      if (event.data?.type === 'CANVA_OAUTH_SUCCESS') {
        stopPolling();
        popupRef.current = null;
        setConnectingCanva(false);
        setErrorMsg('');
        fetchCanvaStatus();
      } else if (event.data?.type === 'CANVA_OAUTH_ERROR') {
        stopPolling();
        popupRef.current = null;
        setConnectingCanva(false);
        setErrorMsg(
          typeof event.data?.error === 'string' && event.data.error
            ? event.data.error
            : 'Canva authorization was not completed. Please try again.'
        );
      }
    };
    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
      stopPolling();
    };
  }, [fetchCanvaStatus, stopPolling]);

  const handleConnectCanva = async () => {
    setErrorMsg('');
    setConnectingCanva(true);
    try {
      const resp = await fetch('/api/canva/auth/url', { credentials: 'include' });
      const data = (await resp.json()) as { url?: string; error?: string };
      if (!resp.ok || !data.url) {
        setConnectingCanva(false);
        setErrorMsg(data.error || 'Could not initialize Canva OAuth link.');
        return;
      }
      const popup = window.open(data.url, 'canva_oauth_popup', 'width=600,height=720');
      if (!popup) {
        setConnectingCanva(false);
        setErrorMsg('Please allow popups in your browser to connect your Canva account.');
        return;
      }

      popupRef.current = popup;
      stopPolling();
      pollTimerRef.current = window.setInterval(async () => {
        if (!popup.closed) return;
        stopPolling();
        popupRef.current = null;
        setConnectingCanva(false);
        await fetchCanvaStatus();
      }, 500);
    } catch {
      setConnectingCanva(false);
      setErrorMsg('Unable to reach the Canva connection server.');
    }
  };

  const handleDisconnectCanva = async () => {
    setErrorMsg('');
    try {
      await fetch('/api/canva/disconnect', {
        method: 'POST',
        credentials: 'include',
      });
      setCreatedDesign(null);
      setExportedPdfUrl(null);
      fetchCanvaStatus();
    } catch {
      setErrorMsg('Could not disconnect Canva session.');
    }
  };

  const handleUpdateAutoSettings = async (patch: {
    autoCreateOnOrder?: boolean;
    defaultBrandTemplateId?: string;
  }) => {
    setSavingSettings(true);
    setErrorMsg('');
    try {
      const resp = await fetch('/api/canva/settings', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patch),
      });
      const data = (await resp.json()) as {
        autoCreateOnOrder?: boolean;
        defaultBrandTemplateId?: string;
        error?: string;
      };
      if (!resp.ok) {
        setErrorMsg(data.error || 'Could not update Canva auto-invoice settings.');
        return;
      }
      setCanvaStatus((prev) =>
        prev
          ? {
              ...prev,
              autoCreateOnOrder:
                typeof data.autoCreateOnOrder === 'boolean'
                  ? data.autoCreateOnOrder
                  : prev.autoCreateOnOrder,
              defaultBrandTemplateId:
                typeof data.defaultBrandTemplateId === 'string'
                  ? data.defaultBrandTemplateId
                  : prev.defaultBrandTemplateId,
            }
          : prev
      );
    } catch {
      setErrorMsg('Network error saving Canva auto-invoice settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleCreateInCanva = async () => {
    if (!activeOrder) return;
    setErrorMsg('');
    setCreatingDesign(true);
    setExportedPdfUrl(null);
    try {
      const resp = await fetch('/api/canva/invoices', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderNumber: activeOrder.orderNumber,
          customerName: activeOrder.customerName,
          customerEmail: activeOrder.customerEmail,
          customerPhone: activeOrder.customerPhone,
          deliverySuburb: activeOrder.deliverySuburb,
          deliveryPostcode: activeOrder.deliveryPostcode,
          paymentMethod: activeOrder.paymentMethod,
          subtotalAud: activeOrder.subtotalAud,
          items: activeOrder.items,
          brandTemplateId: selectedTemplateId || undefined,
          notes: activeOrder.notes,
          gstIncluded,
        }),
      });
      const data = (await resp.json()) as CreatedCanvaDesign & { error?: string };
      if (!resp.ok || !data.designId) {
        setErrorMsg(data.error || 'Could not create invoice in Canva.');
        return;
      }
      const savedInvoice: CanvaInvoiceLink = {
        mode: data.mode,
        designId: data.designId,
        title: data.title,
        editUrl: data.editUrl,
        viewUrl: data.viewUrl,
        createdAt: data.createdAt || new Date().toISOString(),
      };
      setCreatedDesign(savedInvoice);
      onOrderUpdated?.(activeOrder.orderNumber, {
        canvaInvoice: savedInvoice,
        status: 'Invoice Issued',
      });
    } catch {
      setErrorMsg('Network error creating Canva invoice design.');
    } finally {
      setCreatingDesign(false);
    }
  };

  const handleExportCanvaPdf = async () => {
    if (!createdDesign) return;
    setErrorMsg('');
    setExportingPdf(true);
    try {
      const resp = await fetch(
        `/api/canva/designs/${encodeURIComponent(createdDesign.designId)}/export`,
        {
          method: 'POST',
          credentials: 'include',
        }
      );
      const data = (await resp.json()) as { pdfUrl?: string; error?: string };
      if (!resp.ok || !data.pdfUrl) {
        setErrorMsg(data.error || 'PDF export failed.');
        return;
      }
      setExportedPdfUrl(data.pdfUrl);
    } catch {
      setErrorMsg('Failed to export PDF from Canva.');
    } finally {
      setExportingPdf(false);
    }
  };

  const handleCopyBulkFields = async () => {
    if (!activeOrder) return;
    const rawAmount = activeOrder.subtotalAud;
    const total = gstIncluded
      ? rawAmount
      : Math.round((rawAmount + rawAmount * 0.1) * 100) / 100;
    const gst = gstIncluded
      ? Math.round((rawAmount / 11) * 100) / 100
      : Math.round(rawAmount * 0.1 * 100) / 100;
    const subtotalExGst = Math.round((total - gst) * 100) / 100;
    const issueDate = new Date().toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });

    const csvHeader =
      'invoice_number,order_number,issue_date,business_name,business_holder,business_abn,business_address,customer_name,customer_phone,delivery_address,line_items,subtotal_aud,gst_aud,total_aud,payment_method';
    const itemsText = activeOrder.items
      .map(
        (i) =>
          `${i.quantity}x ${i.name} (${i.variantLabel} - ${i.depot}) ${formatAud(
            i.unitPriceAud * i.quantity
          )}`
      )
      .join(' | ');
    const row = [
      `INV-${activeOrder.orderNumber}`,
      activeOrder.orderNumber,
      issueDate,
      BUSINESS_INFO.brandName,
      BUSINESS_INFO.holderName,
      BUSINESS_INFO.abn,
      BUSINESS_INFO.streetAddress,
      activeOrder.customerName,
      activeOrder.customerPhone,
      `${activeOrder.deliverySuburb} ${activeOrder.deliveryPostcode}`,
      itemsText,
      formatAudExact(subtotalExGst),
      formatAudExact(gst),
      formatAudExact(total),
      activeOrder.paymentMethod,
    ]
      .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
      .join(',');

    try {
      await navigator.clipboard.writeText(`${csvHeader}\n${row}`);
      setCopiedFields(true);
      window.setTimeout(() => setCopiedFields(false), 2600);
    } catch {
      setErrorMsg('Clipboard access denied by browser.');
    }
  };

  const rawOrderAmount = activeOrder ? activeOrder.subtotalAud : 0;
  const totalAud = gstIncluded
    ? rawOrderAmount
    : Math.round((rawOrderAmount + rawOrderAmount * 0.1) * 100) / 100;
  const gstAud = gstIncluded
    ? Math.round((rawOrderAmount / 11) * 100) / 100
    : Math.round(rawOrderAmount * 0.1 * 100) / 100;
  const subtotalExGstAud = Math.round((totalAud - gstAud) * 100) / 100;
  const targetEmail = canvaStatus?.targetGoogleEmail || 'tewauri@gmail.com';

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="no-print space-y-2 mb-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0F2537]">
          Order Invoices & Canva Studio
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Connect your Canva account via Google ({targetEmail}) so every new customer order
          automatically creates an editable Canva Tax Invoice, or print an Australian Tax Invoice.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Control Column (Hidden when printing) */}
        <div className="no-print lg:col-span-5 space-y-6">
          {/* 1. Canva Connection Card */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display font-bold text-lg text-[#0F2537]">
                Canva Account Link
              </h2>
              <button
                type="button"
                onClick={fetchCanvaStatus}
                disabled={loadingCanva}
                aria-label="Refresh Canva connection status"
                className="p-2 text-slate-500 hover:text-[#0F2537] rounded-md hover:bg-slate-100"
              >
                <RefreshCw className={`w-4 h-4 ${loadingCanva ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {canvaStatus?.connected ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-md px-4 py-3">
                  <div className="flex items-center gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Connected: {canvaStatus.userName}
                      </p>
                      <p className="text-xs text-slate-500">
                        Target account: {targetEmail} ·{' '}
                        {canvaStatus.autoCreateOnOrder
                          ? 'Auto-invoicing active on all orders'
                          : 'Auto-invoicing paused'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleDisconnectCanva}
                    className="text-xs font-medium text-slate-600 hover:text-red-700 inline-flex items-center gap-1"
                  >
                    <Unlink className="w-3.5 h-3.5" />
                    <span>Disconnect</span>
                  </button>
                </div>

                <label className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-md px-3.5 py-3 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={canvaStatus.autoCreateOnOrder !== false}
                    disabled={savingSettings}
                    onChange={(e) =>
                      handleUpdateAutoSettings({ autoCreateOnOrder: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#0F2537] mt-0.5 shrink-0"
                  />
                  <span>
                    <strong className="block text-slate-900">
                      Auto-Create Invoice on New Orders
                    </strong>
                    Whenever a customer submits an Order Form or WhatsApp Checkout, automatically
                    generate an invoice in this Canva account.
                  </span>
                </label>

                {templates.length > 0 && (
                  <div>
                    <label
                      htmlFor="canva-tpl-select"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Canva Brand Template (Used for Manual & Auto Invoices)
                    </label>
                    <select
                      id="canva-tpl-select"
                      value={selectedTemplateId}
                      disabled={savingSettings}
                      onChange={(e) => {
                        const nextTpl = e.target.value;
                        setSelectedTemplateId(nextTpl);
                        void handleUpdateAutoSettings({ defaultBrandTemplateId: nextTpl });
                      }}
                      className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-[#0F2537]"
                    >
                      <option value="">Create New A4 Canva Invoice Design</option>
                      {templates.map((tpl) => (
                        <option key={tpl.id} value={tpl.id}>
                          Autofill Template: {tpl.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleCreateInCanva}
                  disabled={creatingDesign || !activeOrder}
                  className="w-full h-11 px-4 text-sm font-semibold text-white bg-[#0F2537] hover:bg-[#193852] rounded-md transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <FileText className="w-4 h-4" />
                  <span>
                    {creatingDesign
                      ? 'Creating Invoice in Canva...'
                      : createdDesign
                      ? 'Recreate Invoice in Canva'
                      : 'Create Invoice in Canva'}
                  </span>
                </button>

                {createdDesign && (
                  <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-3">
                    <p className="text-xs font-semibold text-slate-900">
                      Ready in Canva: {createdDesign.title}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={createdDesign.editUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-9 px-3.5 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded inline-flex items-center gap-1.5"
                      >
                        <span>Open in Canva Editor</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={handleExportCanvaPdf}
                        disabled={exportingPdf}
                        className="h-9 px-3.5 text-xs font-semibold text-[#0F2537] border border-slate-300 hover:bg-white rounded inline-flex items-center gap-1.5 disabled:opacity-60"
                      >
                        <span>{exportingPdf ? 'Exporting PDF...' : 'Export PDF'}</span>
                      </button>
                    </div>
                    {exportedPdfUrl && (
                      <a
                        href={exportedPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-xs font-semibold text-emerald-800 underline underline-offset-2"
                      >
                        Download Exported Canva PDF ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 text-xs text-slate-700 space-y-1">
                  <p className="font-semibold text-slate-900">
                    Google Sign-In Account: {targetEmail}
                  </p>
                  <p>
                    Click Connect Canva Account, choose <strong>Continue with Google</strong>, and
                    sign in with <strong>{targetEmail}</strong>. Once connected, every new
                    customer order automatically creates a Canva Tax Invoice.
                  </p>
                  {canvaStatus?.storefrontConnected && canvaStatus?.autoCreateOnOrder && (
                    <p className="text-emerald-800 font-semibold pt-1">
                      Storefront auto-invoicing is currently active for new orders.
                    </p>
                  )}
                </div>

                {canvaStatus?.configured ? (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={handleConnectCanva}
                      disabled={connectingCanva}
                      className="w-full h-11 px-4 text-sm font-semibold text-white bg-[#0F2537] hover:bg-[#193852] rounded-md transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      <Link2 className="w-4 h-4" />
                      <span>
                        {connectingCanva ? 'Connecting to Canva...' : 'Connect Canva Account'}
                      </span>
                    </button>
                    {canvaStatus.callbackUrl && (
                      <div className="bg-slate-50 border border-slate-200 rounded-md p-3 space-y-1 text-xs text-slate-600">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-700">Canva Redirect URI</span>
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await navigator.clipboard.writeText(canvaStatus.callbackUrl || '');
                                setCopiedCallback(true);
                                window.setTimeout(() => setCopiedCallback(false), 2000);
                              } catch {
                                setErrorMsg('Clipboard access denied by browser.');
                              }
                            }}
                            className="text-[11px] font-medium text-[#0F2537] hover:underline inline-flex items-center gap-1"
                          >
                            {copiedCallback ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-700" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="font-mono text-[11px] break-all text-slate-700">
                          {canvaStatus.callbackUrl}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-2 text-xs text-slate-600">
                    <p className="font-semibold text-slate-900">
                      Canva Connect Setup Required in Secrets
                    </p>
                    <p>
                      Add <code className="font-mono text-slate-800">CANVA_CLIENT_ID</code> and{' '}
                      <code className="font-mono text-slate-800">CANVA_CLIENT_SECRET</code> in AI
                      Studio Secrets, and register this Redirect URI in the Canva Developer Portal:
                    </p>
                    <div className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded p-2">
                      <p className="font-mono text-[11px] break-all text-slate-800">
                        {canvaStatus?.callbackUrl || `${window.location.origin}/auth/canva/callback`}
                      </p>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(
                              canvaStatus?.callbackUrl || `${window.location.origin}/auth/canva/callback`
                            );
                            setCopiedCallback(true);
                            window.setTimeout(() => setCopiedCallback(false), 2000);
                          } catch {
                            setErrorMsg('Clipboard access denied by browser.');
                          }
                        }}
                        className="shrink-0 text-[11px] font-medium text-[#0F2537] hover:underline inline-flex items-center gap-1"
                      >
                        {copiedCallback ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-700" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {errorMsg}
              </p>
            )}
          </div>

          {/* 2. Order & Invoice Controls */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#0F2537]">Select Order</h2>

            <div>
              <label htmlFor="inv-order-select" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Order Reference
              </label>
              <select
                id="inv-order-select"
                value={selectedOrderNumber}
                onChange={(e) => {
                  setSelectedOrderNumber(e.target.value);
                  setCreatedDesign(null);
                  setExportedPdfUrl(null);
                }}
                className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-[#0F2537]"
              >
                {orders.map((ord) => (
                  <option key={ord.orderNumber} value={ord.orderNumber}>
                    {ord.orderNumber} — {ord.customerName} ({formatAud(ord.subtotalAud)})
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={gstIncluded}
                onChange={(e) => setGstIncluded(e.target.checked)}
                className="w-4 h-4 accent-[#0F2537]"
              />
              <span>Listed prices already include 10% Australian GST</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => window.print()}
                className="h-11 px-4 text-xs sm:text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={handleCopyBulkFields}
                className="h-11 px-4 text-xs sm:text-sm font-semibold text-[#0F2537] border border-slate-300 hover:bg-slate-50 rounded-md inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                {copiedFields ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>Copied CSV Row</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy for Canva Bulk</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Official Printable Australian Tax Invoice Preview */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-8 sm:p-10 shadow-sm">
          {activeOrder ? (
            <div className="space-y-8">
              {/* Invoice Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-slate-200">
                <div className="space-y-1.5">
                  <p className="font-display font-bold text-xl text-[#0F2537]">
                    {BUSINESS_INFO.brandName}
                  </p>
                  <p className="text-xs text-slate-600">
                    Holder: {BUSINESS_INFO.holderName} · ABN: {BUSINESS_INFO.abn}
                  </p>
                  <p className="text-xs text-slate-600">{BUSINESS_INFO.streetAddress}</p>
                  <p className="text-xs text-slate-600">
                    {BUSINESS_INFO.email} · {BUSINESS_INFO.whatsappDisplay}
                  </p>
                </div>

                <div className="text-left sm:text-right space-y-1">
                  <p className="font-display font-bold text-2xl text-[#0F2537]">TAX INVOICE</p>
                  <p className="font-mono text-sm text-slate-800">
                    INV-{activeOrder.orderNumber}
                  </p>
                  <p className="text-xs text-slate-500">
                    Issued:{' '}
                    {new Date(activeOrder.createdAt).toLocaleDateString('en-AU', {
                      year: 'numeric',
                      month: 'short',
                      day: '2-digit',
                    })}
                  </p>
                </div>
              </div>

              {/* Customer & Delivery Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Bill To
                  </p>
                  <p className="font-semibold text-slate-900">{activeOrder.customerName}</p>
                  <p className="text-slate-600">{activeOrder.customerPhone}</p>
                  <p className="text-slate-600">{activeOrder.customerEmail}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Delivery & Settlement
                  </p>
                  <p className="font-semibold text-slate-900">
                    {activeOrder.deliverySuburb} {activeOrder.deliveryPostcode}
                  </p>
                  <p className="text-slate-600">Payment Rail: {activeOrder.paymentMethod}</p>
                  <p className="text-slate-600">Status: {activeOrder.status}</p>
                </div>
              </div>

              {/* Line Items Table */}
              <div className="border border-slate-200 rounded-md overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="py-3 px-4 font-semibold">Container & Depot</th>
                      <th className="py-3 px-4 font-semibold text-right">Qty</th>
                      <th className="py-3 px-4 font-semibold text-right">Unit (AUD)</th>
                      <th className="py-3 px-4 font-semibold text-right">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeOrder.items.map((item) => (
                      <tr key={`${item.productId}-${item.variantId}-${item.depot}`}>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-slate-900">{item.name}</p>
                          <p className="text-xs text-slate-500">
                            {item.variantLabel} · Depot: {item.depot} · SKU: {item.sku}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                          {item.quantity}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                          {formatAudExact(item.unitPriceAud)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-medium tabular-nums">
                          {formatAudExact(item.unitPriceAud * item.quantity)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals Summary */}
              <div className="flex justify-end">
                <dl className="w-full sm:w-72 space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <dt>Subtotal (Excl. GST)</dt>
                    <dd className="font-mono tabular-nums">{formatAudExact(subtotalExGstAud)}</dd>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <dt>GST (10%)</dt>
                    <dd className="font-mono tabular-nums">{formatAudExact(gstAud)}</dd>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200 font-bold text-base text-[#0F2537]">
                    <dt>Total Payable (AUD Inc. GST)</dt>
                    <dd className="font-mono tabular-nums">{formatAudExact(totalAud)}</dd>
                  </div>
                </dl>
              </div>

              {/* Notes & Payment Footer */}
              <div className="pt-6 border-t border-slate-200 text-xs text-slate-500 space-y-1.5">
                <p>
                  Accepted Settlement: Australian Bank Transfer, PayID, BTC, or USDT. Delivery
                  freight is confirmed separately if applicable.
                </p>
                {activeOrder.notes && <p>Order Notes: {activeOrder.notes}</p>}
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-600">No orders available to invoice yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
