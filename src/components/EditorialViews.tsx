import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Mail, MessageCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BLOG_ARTICLES, BUSINESS_INFO, FAQ_ITEMS, HERO_IMAGE } from '../data/catalog';
import { PageRoute } from '../types';
import { buildWhatsAppUrl, submitToWeb3Forms } from '../utils/orders';
import { SafeImage } from './SafeImage';

export function AboutView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-medium text-slate-500">
            {BUSINESS_INFO.streetAddress} · ABN {BUSINESS_INFO.abn}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0F2537]">
            About {BUSINESS_INFO.brandName}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Registered in Victoria under business holder {BUSINESS_INFO.holderName} (ABN{' '}
            {BUSINESS_INFO.abn}) and established on {BUSINESS_INFO.foundedDate},{' '}
            {BUSINESS_INFO.brandName} supplies new one-trip and mini shipping containers, rental
            hire units, forklift attachments, transportable buildings, and custom container homes
            across Australia.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Operating from {BUSINESS_INFO.streetAddress}, we focus on transparent AUD pricing,
            clean structural inspection before dispatch, and flexible payment acceptance including
            Australian Bank Transfer, PayID, Bitcoin (BTC), and Tether (USDT).
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'shop' })}
              className="h-11 px-5 text-sm font-semibold text-white bg-[#0F2537] hover:bg-[#193852] rounded-md"
            >
              Browse Inventory
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'contact' })}
              className="h-11 px-5 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-md"
            >
              Contact Victoria Desk
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[260px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
          <SafeImage
            src={HERO_IMAGE}
            alt="AIMSHIPPINGCONTAINERSPRO Victoria depot operations"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate-200 pt-10">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
          <h2 className="font-display font-semibold text-base text-[#0F2537]">
            Australian Depot Coverage
          </h2>
          <p className="text-sm text-slate-600">
            Coordinated pickup and tilt-tray or side-loader delivery from Victoria, Brisbane,
            Sydney, Adelaide, and Perth yards.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
          <h2 className="font-display font-semibold text-base text-[#0F2537]">
            Verified Yard Inspection
          </h2>
          <p className="text-sm text-slate-600">
            Every new one-trip, mini container, hire unit, and transportable building undergoes
            pre-dispatch structural and weather-seal checks before leaving the depot.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
          <h2 className="font-display font-semibold text-base text-[#0F2537]">
            Direct Human Dispatch
          </h2>
          <p className="text-sm text-slate-600">
            Reach our Australian sales desk directly via WhatsApp ({BUSINESS_INFO.whatsappDisplay})
            or email ({BUSINESS_INFO.email}).
          </p>
        </div>
      </div>
    </section>
  );
}

export function BlogView({
  selectedSlug,
  onNavigate,
}: {
  selectedSlug?: string;
  onNavigate: (route: PageRoute) => void;
}) {
  const activeArticle = selectedSlug
    ? BLOG_ARTICLES.find((a) => a.slug === selectedSlug)
    : undefined;

  if (activeArticle) {
    return (
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'blog' })}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F2537]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Guides</span>
        </button>

        <header className="space-y-3 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0F2537] text-balance">
            {activeArticle.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{activeArticle.excerpt}</p>
        </header>

        <div className="space-y-8">
          {activeArticle.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="font-display font-semibold text-xl text-[#0F2537]">{sec.heading}</h2>
              <p className="text-base text-slate-700 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="bg-slate-100 border border-slate-200 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-semibold text-base text-[#0F2537]">
              Ready to select a container size?
            </p>
            <p className="text-sm text-slate-600">
              Compare 10ft, 20ft, and 40ft specifications in our catalog.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="h-11 px-5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md whitespace-nowrap"
          >
            View Container Stock
          </button>
        </div>
      </article>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl space-y-2 mb-10">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0F2537]">
          Buying & Site Preparation Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Practical technical guides on container grading, tilt-tray access clearances, and
          modular builds in Australia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {BLOG_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="font-display font-semibold text-lg text-[#0F2537] leading-snug">
                {article.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ name: 'blog', slug: article.slug })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:text-[#9A3412] self-start"
            >
              <span>Read Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FaqView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="space-y-2 mb-10">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0F2537]">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Answers on shipping container grading, Australian delivery access, AUD invoicing, and
          accepted payment methods.
        </p>
      </div>

      <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <span className="block text-xs text-slate-500 mb-0.5">{item.topic}</span>
                  <span className="font-display font-semibold text-base text-[#0F2537]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-lg p-6">
        <p className="text-sm text-slate-700">
          Have a specific site access or Brisbane / Melbourne delivery question?
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'contact' })}
          className="h-10 px-5 text-sm font-semibold text-white bg-[#0F2537] hover:bg-[#193852] rounded-md"
        >
          Ask Our Sales Desk
        </button>
      </div>
    </section>
  );
}

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    await submitToWeb3Forms({
      subject: `General Container Inquiry — Postcode ${postcode || 'AU'}`,
      name,
      email,
      phone,
      message: `${message}\n\nDelivery Postcode: ${postcode}`,
    });
    setSending(false);
    setSent(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0F2537]">
              Contact Sales & Dispatch
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Reach our Australian container team directly for depot availability, delivery quotes,
              or PayID / Bank Transfer / BTC / USDT invoice requests.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4 text-sm">
            <div>
              <p className="text-xs text-slate-500">WhatsApp Sales Desk</p>
              <a
                href={buildWhatsAppUrl('Hello AIMSHIPPINGCONTAINERSPRO, I have a container inquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-base text-[#0F2537] hover:text-[#C2410C] inline-flex items-center gap-2 mt-1"
              >
                <MessageCircle className="w-4 h-4 text-[#C2410C]" />
                <span>{BUSINESS_INFO.whatsappDisplay}</span>
              </a>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-500">Direct Email</p>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="font-medium text-[#0F2537] hover:text-[#C2410C] inline-flex items-center gap-2 mt-1 break-all"
              >
                <Mail className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
              <p>
                <span className="text-slate-500">Business Name:</span>{' '}
                <strong className="text-[#0F2537]">{BUSINESS_INFO.brandName}</strong>
              </p>
              <p>
                <span className="text-slate-500">Holder Name:</span> {BUSINESS_INFO.holderName}
              </p>
              <p>
                <span className="text-slate-500">ABN:</span>{' '}
                <a
                  href={BUSINESS_INFO.abnLookupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-semibold text-[#0F2537] underline underline-offset-2 hover:text-[#C2410C]"
                >
                  {BUSINESS_INFO.abn} (Verify on ABR Lookup)
                </a>
              </p>
              <p>
                <span className="text-slate-500">Address:</span> {BUSINESS_INFO.streetAddress}
              </p>
              <p className="text-slate-500 pt-1 leading-relaxed">
                Australian Delivery &amp; Transport Footprint: Melbourne, Bendigo &amp; Victoria ·
                Brisbane, Gold Coast, Sunshine Coast, Toowoomba, Townsville, Mackay &amp; Cairns QLD
                · Sydney, Newcastle NSW &amp; Canberra · Perth WA · Adelaide SA · Darwin NT · Tasmania
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
          {sent ? (
            <div className="space-y-4 py-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display font-bold text-xl text-slate-900">
                    Inquiry Received
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Thank you, {name}. You can also open WhatsApp for immediate depot confirmation.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello AIMSHIPPINGCONTAINERSPRO, my name is ${name} (Postcode ${postcode}). ${message}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="h-11 px-4 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display font-bold text-xl text-[#0F2537]">
                Send a Quote or Support Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-name" className="block text-xs font-medium text-slate-700 mb-1">
                    Name *
                  </label>
                  <input
                    id="ct-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
                <div>
                  <label htmlFor="ct-email" className="block text-xs font-medium text-slate-700 mb-1">
                    Email *
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com.au"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-phone" className="block text-xs font-medium text-slate-700 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+61 400 000 000"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
                <div>
                  <label htmlFor="ct-postcode" className="block text-xs font-medium text-slate-700 mb-1">
                    Delivery Suburb / Postcode
                  </label>
                  <input
                    id="ct-postcode"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="e.g. 3000 VIC or 4000 QLD"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ct-msg" className="block text-xs font-medium text-slate-700 mb-1">
                  Container Size & Delivery Details *
                </label>
                <textarea
                  id="ct-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us the container size (5ft, 9ft, 10ft, 12ft, 20ft, 40ft, transportable building or container home) and delivery suburb..."
                  className="w-full p-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2537]"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="h-11 px-6 text-sm font-semibold text-white bg-[#0F2537] hover:bg-[#193852] rounded-md transition-colors disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
