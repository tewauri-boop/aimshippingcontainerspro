import { CheckCircle2, MessageCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import { DepotLocation, PaymentMethod } from '../types';
import { buildWhatsAppUrl, submitToWeb3Forms } from '../utils/orders';

export function WholesaleView() {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [unitSize, setUnitSize] = useState('20ft New One-Trip Container');
  const [quantity, setQuantity] = useState('5');
  const [depot, setDepot] = useState<DepotLocation>('Melbourne (VIC)');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Bank Transfer');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const whatsappText = [
    'Hello AIMSHIPPINGCONTAINERSPRO Wholesale Desk,',
    `Company: ${companyName || 'Commercial Inquiry'}`,
    `Contact: ${contactName} (${phone})`,
    `Unit Requirement: ${quantity}x ${unitSize}`,
    `Preferred Depot: ${depot}`,
    `Payment Method: ${paymentMethod}`,
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await submitToWeb3Forms({
      subject: `Wholesale Container Inquiry — ${quantity}x ${unitSize}`,
      name: `${contactName} (${companyName})`,
      email,
      phone,
      message: whatsappText,
      metadata: {
        depot,
        quantity,
        paymentMethod,
      },
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-medium text-slate-500">
            Commercial & Multi-Unit Supply · Australia-Wide
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0F2537]">
            Wholesale & Fleet Container Supply
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Direct depot allocation for self-storage operators, agricultural co-ops, civil
            contractors, and modular builders across Victoria, Brisbane, Sydney, Adelaide, and
            Perth.
          </p>

          <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3 text-sm text-slate-700">
            <h2 className="font-display font-semibold text-base text-[#0F2537]">
              Wholesale Supply Capabilities
            </h2>
            <p>Batch allocations of 3 to 50+ units in 10ft, 20ft, and 40ft High Cube grades.</p>
            <p>Pre-dispatch condition photos and serial manifest supplied per lot.</p>
            <p>Settlement in AUD via Bank Transfer, PayID, BTC, or USDT.</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-4 py-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display font-bold text-xl text-slate-900">
                    Wholesale Request Logged
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Our Victoria sales desk has recorded your inquiry for {quantity}× {unitSize} from{' '}
                    {depot}. For rapid depot allocation, forward this summary on WhatsApp below.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Summary via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="h-11 px-4 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50"
                >
                  Submit Another Lot
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display font-bold text-xl text-[#0F2537]">
                Request Bulk Depot Pricing
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ws-company" className="block text-xs font-medium text-slate-700 mb-1">
                    Company / Trading Name *
                  </label>
                  <input
                    id="ws-company"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Southern Cross Freight Pty Ltd"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
                <div>
                  <label htmlFor="ws-contact" className="block text-xs font-medium text-slate-700 mb-1">
                    Contact Name *
                  </label>
                  <input
                    id="ws-contact"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ws-email" className="block text-xs font-medium text-slate-700 mb-1">
                    Business Email *
                  </label>
                  <input
                    id="ws-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@company.com.au"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
                <div>
                  <label htmlFor="ws-phone" className="block text-xs font-medium text-slate-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="ws-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+61 400 000 000"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="ws-size" className="block text-xs font-medium text-slate-700 mb-1">
                    Container Specification
                  </label>
                  <select
                    id="ws-size"
                    value={unitSize}
                    onChange={(e) => setUnitSize(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  >
                    <option>5ft / 9ft / 12ft Mini Storage Containers</option>
                    <option>10ft New One-Trip Storage</option>
                    <option>20ft New One-Trip Container</option>
                    <option>40ft New High Cube Container</option>
                    <option>Mixed 20ft &amp; 40ft Fleet Lot</option>
                    <option>Container Homes &amp; Transportable Buildings</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ws-qty" className="block text-xs font-medium text-slate-700 mb-1">
                    Estimated Quantity
                  </label>
                  <input
                    id="ws-qty"
                    type="number"
                    min={2}
                    max={200}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full h-11 px-3 text-sm font-mono tabular-nums border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ws-depot" className="block text-xs font-medium text-slate-700 mb-1">
                    Target Dispatch Depot
                  </label>
                  <select
                    id="ws-depot"
                    value={depot}
                    onChange={(e) => setDepot(e.target.value as DepotLocation)}
                    className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  >
                    {BUSINESS_INFO.depots.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ws-pay" className="block text-xs font-medium text-slate-700 mb-1">
                    Preferred Payment Rail
                  </label>
                  <select
                    id="ws-pay"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  >
                    {BUSINESS_INFO.paymentMethods.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ws-notes" className="block text-xs font-medium text-slate-700 mb-1">
                  Delivery Schedule & Site Notes
                </label>
                <textarea
                  id="ws-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Delivery postcode, crane/side-loader requirements, timeframe..."
                  className="w-full p-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-11 px-6 text-sm font-semibold text-white bg-[#0F2537] hover:bg-[#193852] rounded-md transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Submit Wholesale Inquiry'}
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 text-sm font-semibold text-[#0F2537] border border-slate-300 hover:bg-slate-50 rounded-md inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#C2410C]" />
                  <span>Direct WhatsApp Desk</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
