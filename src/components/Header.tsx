import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ currentRoute, onNavigate, cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryLinks: { label: string; route: PageRoute; activeNames: string[] }[] = [
    { label: 'Shop', route: { name: 'shop' }, activeNames: ['shop', 'product'] },
    { label: 'Wholesale', route: { name: 'wholesale' }, activeNames: ['wholesale'] },
    { label: 'Finance', route: { name: 'finance' }, activeNames: ['finance'] },
    { label: 'Invoices', route: { name: 'invoices' }, activeNames: ['invoices'] },
    { label: 'Track Order', route: { name: 'track' }, activeNames: ['track'] },
    { label: 'Contact', route: { name: 'contact' }, activeNames: ['contact'] },
  ];

  const secondaryMobileLinks: { label: string; route: PageRoute }[] = [
    { label: 'About Us', route: { name: 'about' } },
    { label: 'Buying Guides', route: { name: 'blog' } },
    { label: 'FAQ', route: { name: 'faq' } },
  ];

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-[#1A2028]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav({ name: 'home' })}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A2028] rounded-sm"
        >
          <svg
            width="30"
            height="22"
            viewBox="0 0 28 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="22" rx="3" fill="#1A2028" />
            <rect x="4" y="4" width="20" height="14" rx="1" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M9 4v14M14 4v14M19 4v14" stroke="#F59E0B" strokeWidth="1.75" />
          </svg>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-[#1A2028] whitespace-nowrap shrink-0">
            AIM SHIPPING CONTAINERS PRO
          </span>
        </button>

        {/* Zone 2: 6 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {primaryLinks.map((item) => {
            const isActive = item.activeNames.includes(currentRoute.name);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A2028] ${
                  isActive
                    ? 'border-[#F59E0B] text-[#1A2028]'
                    : 'border-transparent text-slate-600 hover:text-[#1A2028] hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A2028]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Quote Bag</span>
            <span className="font-mono tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {[...primaryLinks, ...secondaryMobileLinks].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNav(item.route)}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0F2537] rounded-md transition-colors min-h-[44px]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
