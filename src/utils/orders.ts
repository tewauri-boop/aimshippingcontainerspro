import { BUSINESS_INFO, INITIAL_TRACKING_ORDERS } from '../data/catalog';
import { CartItem, DepotLocation, OrderRecord, PaymentMethod } from '../types';

const CART_STORAGE_KEY = 'aim_containers_cart_v1';
const ORDERS_STORAGE_KEY = 'aim_containers_orders_v1';

export function formatAud(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function loadCartFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadOrdersFromStorage(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return INITIAL_TRACKING_ORDERS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_TRACKING_ORDERS;
    }
    return parsed;
  } catch {
    return INITIAL_TRACKING_ORDERS;
  }
}

export function saveOrderToStorage(order: OrderRecord): OrderRecord[] {
  const existing = loadOrdersFromStorage();
  const updated = [order, ...existing.filter((o) => o.orderNumber !== order.orderNumber)];
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function updateOrderInStorage(
  orderNumber: string,
  patch: Partial<OrderRecord>
): OrderRecord[] {
  const existing = loadOrdersFromStorage();
  const updated = existing.map((o) =>
    o.orderNumber === orderNumber ? { ...o, ...patch } : o
  );
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export interface AutoInvoiceApiResult {
  created: boolean;
  reason?: string;
  message?: string;
  invoice?: OrderRecord['canvaInvoice'];
}

export async function requestAutoCanvaInvoice(
  order: OrderRecord
): Promise<AutoInvoiceApiResult> {
  try {
    const resp = await fetch('/api/orders/auto-invoice', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        deliverySuburb: order.deliverySuburb,
        deliveryPostcode: order.deliveryPostcode,
        paymentMethod: order.paymentMethod,
        subtotalAud: order.subtotalAud,
        items: order.items,
        notes: order.notes,
        gstIncluded: true,
      }),
    });
    if (!resp.ok) {
      return {
        created: false,
        reason: 'request_failed',
        message: 'Could not reach invoice automation service.',
      };
    }
    return (await resp.json()) as AutoInvoiceApiResult;
  } catch {
    return {
      created: false,
      reason: 'network_error',
      message: 'Network error contacting invoice automation service.',
    };
  }
}

export function generateOrderNumber(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AIM-2025-${rand}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildOrderWhatsAppMessage(params: {
  orderNumber: string;
  items: CartItem[];
  subtotalAud: number;
  customerName: string;
  customerPhone: string;
  deliverySuburb: string;
  deliveryPostcode: string;
  paymentMethod: PaymentMethod;
  notes?: string;
}): string {
  const lines = [
    `Hello AIMSHIPPINGCONTAINERSPRO,`,
    `New Order / Quote Request: ${params.orderNumber}`,
    ``,
    `Items:`,
    ...params.items.map(
      (item) =>
        `- ${item.quantity}x ${item.name} (${item.variantLabel}) | Depot: ${item.depot} | ${formatAud(
          item.unitPriceAud * item.quantity
        )}`
    ),
    ``,
    `Subtotal (AUD, Excl. Delivery/GST): ${formatAud(params.subtotalAud)}`,
    `Preferred Payment: ${params.paymentMethod}`,
    `Delivery Location: ${params.deliverySuburb} ${params.deliveryPostcode}`,
    `Customer: ${params.customerName} (${params.customerPhone})`,
  ];
  if (params.notes?.trim()) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }
  return lines.join('\n');
}

export function buildQuickProductWhatsAppMessage(params: {
  productName: string;
  variantLabel: string;
  depot: DepotLocation;
  priceAud: number;
}): string {
  return [
    `Hello AIMSHIPPINGCONTAINERSPRO,`,
    `I would like a delivery quote for:`,
    `- Unit: ${params.productName} (${params.variantLabel})`,
    `- Preferred Depot: ${params.depot}`,
    `- Listed Price: ${formatAud(params.priceAud)} AUD`,
    `Please advise delivery cost to my postcode.`,
  ].join('\n');
}

export interface FormSubmitPayload {
  subject: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  metadata?: Record<string, string>;
}

export async function submitToWeb3Forms(
  payload: FormSubmitPayload
): Promise<{ deliveredLive: boolean; mode: 'web3forms' | 'local-recorded' }> {
  const key = BUSINESS_INFO.web3formsKey;
  if (!key || key === 'pending') {
    return { deliveredLive: false, mode: 'local-recorded' };
  }
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: key,
        subject: payload.subject,
        from_name: payload.name,
        email: payload.email,
        phone: payload.phone || '',
        message: payload.message,
        ...payload.metadata,
      }),
    });
    const data = await res.json();
    if (data && data.success) {
      return { deliveredLive: true, mode: 'web3forms' };
    }
    return { deliveredLive: false, mode: 'local-recorded' };
  } catch {
    return { deliveredLive: false, mode: 'local-recorded' };
  }
}
