import { Mail, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';
import { PageRoute } from '../types';
import { buildWhatsAppUrl } from '../utils/orders';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappGeneralUrl = buildWhatsAppUrl(
    'Hello AIMSHIPPINGCONTAINERSPRO, I would like information on available shipping containers in Australia.'
  );

  return (
    <footer className="bg-[#1A2028] text-slate-200 border-t-4 border-[#F59E0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Identity */}
          <div className="space-y-2.5">
            <p className="font-display font-bold text-base tracking-tight text-white">
              {BUSINESS_INFO.brandName}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              {BUSINESS_INFO.tagline}
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <p>{BUSINESS_INFO.streetAddress}</p>
              <p>
                Holder: {BUSINESS_INFO.holderName} ·{' '}
                <a
                  href={BUSINESS_INFO.abnLookupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FBBF24] underline underline-offset-2 hover:text-white"
                >
                  ABN: {BUSINESS_INFO.abn}
                </a>
              </p>
              <p>Established {BUSINESS_INFO.foundedDate}</p>
            </div>
          </div>

          {/* Column 2: Catalog & Tools */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4">Catalog & Tools</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  All Shipping Containers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'new-shipping-containers' })
                  }
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  New Containers (10ft, 20ft, 40ft)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: '5ft-mini-containers' })
                  }
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  5ft Mini Site Storage / Shed ($2,200 inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: '9ft-mini-containers' })
                  }
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  9ft Mini w/ Door &amp; Window ($4,500 inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: '12ft-mini-containers' })
                  }
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  12ft Mini Roller Door ($5,200 inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop', categorySlug: 'container-homes' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Container Homes &amp; Cabins ($19,900+ inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'shipping-container-hire' })
                  }
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Container Hire ($22–$42/wk ex GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'forklift-attachments-for-sale' })
                  }
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Forklift Attachments &amp; Ramps ($249+)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'transportable-buildings-for-sale' })
                  }
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Transportable Buildings ($5,500+)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'wholesale' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Wholesale &amp; Fleet Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'finance' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  AUD Finance Calculator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'invoices' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Order Invoices &amp; Canva
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Guides */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4">Company & Resources</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'about' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'blog' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Buying & Site Prep Guides
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'faq' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'track' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Track an Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'contact' })}
                  className="hover:text-[#FBBF24] transition-colors"
                >
                  Contact Sales Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Dispatch & Payments */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white mb-4">Direct Sales & Payment</h2>
            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
              <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
            </a>
            <div>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
            <div className="pt-2 border-t border-slate-700 text-xs text-slate-400 space-y-1">
              <p>Currency: AUD (Tax invoices issued)</p>
              <p>Accepted: Bank Transfer · PayID · BTC · USDT</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName} · ABN {BUSINESS_INFO.abn} ·{' '}
            {BUSINESS_INFO.streetAddress}
          </p>
          <p className="text-left sm:text-right">
            Perth, Fremantle &amp; Bunbury WA · Melbourne, Geelong, Ballarat &amp; Bendigo VIC ·
            Brisbane, Gold Coast, Sunshine Coast, Toowoomba, Rockhampton, Townsville, Mackay &amp;
            Cairns QLD · Sydney, Newcastle &amp; Wollongong NSW · Adelaide SA · Darwin &amp; Alice
            Springs NT · Canberra ACT · Hobart &amp; Launceston TAS
          </p>
        </div>
      </div>
    </footer>
  );
}
