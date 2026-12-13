import { CheckCircle2, ExternalLink, FileText, PackageCheck, Search, Truck } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { OrderRecord } from '../types';
import { formatAud } from '../utils/orders';

interface OrderTrackingViewProps {
  orders: OrderRecord[];
  initialOrderQuery?: string;
  onOpenInvoice?: (orderNumber: string) => void;
}

const ORDER_STAGES: OrderRecord['status'][] = [
  'Quote Received',
  'Invoice Issued',
  'Depot Inspection',
  'In Transit',
  'Delivered',
];

export function OrderTrackingView({
  orders,
  initialOrderQuery = '',
  onOpenInvoice,
}: OrderTrackingViewProps) {
  const [query, setQuery] = useState(initialOrderQuery);
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(() => {
    if (initialOrderQuery) {
      return (
        orders.find(
          (o) => o.orderNumber.toLowerCase() === initialOrderQuery.trim().toLowerCase()
        ) || null
      );
    }
    return orders[0] || null;
  });
  const [searchedNotFound, setSearchedNotFound] = useState(false);

  useEffect(() => {
    if (initialOrderQuery) {
      setQuery(initialOrderQuery);
      const found = orders.find(
        (o) => o.orderNumber.toLowerCase() === initialOrderQuery.trim().toLowerCase()
      );
      setActiveOrder(found || null);
      setSearchedNotFound(!found);
    }
  }, [initialOrderQuery, orders]);

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toLowerCase();
    if (!cleaned) return;
    const match = orders.find((o) => o.orderNumber.toLowerCase() === cleaned);
    if (match) {
      setActiveOrder(match);
      setSearchedNotFound(false);
    } else {
      setActiveOrder(null);
      setSearchedNotFound(true);
    }
  };

  const quickSelectOrder = (orderNumber: string) => {
    setQuery(orderNumber);
    const match = orders.find((o) => o.orderNumber === orderNumber) || null;
    setActiveOrder(match);
    setSearchedNotFound(false);
  };

  const activeStageIdx = activeOrder ? ORDER_STAGES.indexOf(activeOrder.status) : -1;

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="space-y-2 mb-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0F2537]">
          Track Container Order
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Enter your AIMSHIPPINGCONTAINERSPRO order reference to check depot inspection and
          transport dispatch progress.
        </p>
      </div>

      {/* Search Box */}
      <form
        onSubmit={handleLookup}
        className="bg-white border border-slate-200 rounded-lg p-5 space-y-3 mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order Reference (e.g. AIM-2025-1042)"
              aria-label="Order reference number"
              className="w-full h-11 pl-10 pr-4 font-mono text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-6 text-sm font-semibold text-white bg-[#0F2537] hover:bg-[#193852] rounded-md transition-colors whitespace-nowrap"
          >
            Track Order
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span>Recent orders in this session:</span>
          {orders.slice(0, 4).map((ord) => (
            <button
              key={ord.orderNumber}
              type="button"
              onClick={() => quickSelectOrder(ord.orderNumber)}
              className="font-mono text-[#0F2537] underline underline-offset-2 hover:text-[#C2410C]"
            >
              {ord.orderNumber}
            </button>
          ))}
        </div>
      </form>

      {searchedNotFound ? (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-2">
          <p className="font-display font-semibold text-lg text-slate-900">
            No order found matching &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-slate-600">
            Check your order reference format (e.g. AIM-2025-1042) or contact our dispatch desk via
            WhatsApp +61 401 667 279.
          </p>
        </div>
      ) : (
        activeOrder && (
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">Order Reference</p>
                <h2 className="font-mono font-bold text-2xl text-[#0F2537]">
                  {activeOrder.orderNumber}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  {activeOrder.customerName} · Destination: {activeOrder.deliverySuburb}{' '}
                  {activeOrder.deliveryPostcode}
                </p>
              </div>
              <div className="text-left sm:text-right flex flex-col sm:items-end gap-2">
                <div>
                  <p className="text-xs text-slate-500">Current Stage</p>
                  <p className="font-display font-semibold text-base text-[#C2410C] inline-flex items-center gap-1.5 mt-0.5">
                    <Truck className="w-4 h-4" aria-hidden="true" />
                    <span>{activeOrder.status}</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Payment: {activeOrder.paymentMethod}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeOrder.canvaInvoice && (
                    <a
                      href={activeOrder.canvaInvoice.editUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 px-3.5 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Open Canva Invoice</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {onOpenInvoice && (
                    <button
                      type="button"
                      onClick={() => onOpenInvoice(activeOrder.orderNumber)}
                      className="h-9 px-3.5 text-xs font-semibold text-white bg-[#0F2537] hover:bg-[#193852] rounded-md inline-flex items-center gap-1.5 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{activeOrder.canvaInvoice ? 'View Tax Invoice' : 'Create / View Invoice'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 5-Stage Dispatch Progress */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {ORDER_STAGES.map((stage, idx) => {
                const isDone = idx <= activeStageIdx;
                return (
                  <div
                    key={stage}
                    className={`p-3.5 rounded-md border ${
                      isDone
                        ? 'border-[#0F2537] bg-slate-50 text-[#0F2537]'
                        : 'border-slate-200 bg-white text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-[#C2410C] shrink-0" />
                      ) : (
                        <PackageCheck className="w-4 h-4 shrink-0" />
                      )}
                      <span>{stage}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Itemized Order Breakdown */}
            <div>
              <h3 className="font-display font-semibold text-sm text-slate-900 mb-3">
                Allocated Units
              </h3>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                {activeOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.depot}`}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        {item.quantity}× {item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.variantLabel} · Dispatch Depot: {item.depot}
                      </p>
                    </div>
                    <p className="font-mono font-medium text-slate-900 tabular-nums">
                      {formatAud(item.unitPriceAud * item.quantity)}
                    </p>
                  </div>
                ))}
                <div className="p-4 bg-slate-50 flex items-center justify-between text-sm font-semibold">
                  <span>Subtotal (AUD)</span>
                  <span className="font-mono text-base text-[#0F2537] tabular-nums">
                    {formatAud(activeOrder.subtotalAud)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </section>
  );
}
