import { ArrowRight, CheckCircle2, ChevronDown, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import {
  AUSTRALIAN_DELIVERY_REGIONS,
  BUSINESS_INFO,
  CATEGORY_SEO_DIRECTORY,
  CONTAINER_PRODUCTS,
  FAQ_ITEMS,
  HERO_IMAGE,
  SHOP_TAXONOMY,
} from '../data/catalog';
import {
  CategoryId,
  CategorySlug,
  ContainerProduct,
  DepotLocation,
  PageRoute,
} from '../types';
import { buildQuickProductWhatsAppMessage, buildWhatsAppUrl, formatAud } from '../utils/orders';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';
import { TrustpilotReviewsSection } from './TrustpilotReviewsSection';

interface HomeViewProps {
  onNavigate: (route: PageRoute, depotFilter?: DepotLocation) => void;
  onQuickAdd: (product: ContainerProduct) => void;
}

export function HomeView({ onNavigate, onQuickAdd }: HomeViewProps) {
  const [activeCategorySlug, setActiveCategorySlug] = useState<CategorySlug | 'all'>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // Hero Quick Quote & Stock Finder State
  const [heroCategory, setHeroCategory] = useState<CategoryId>('new-containers');
  const matchingHeroProducts = CONTAINER_PRODUCTS.filter((p) => p.categoryId === heroCategory);
  const [heroProductId, setHeroProductId] = useState<string>(CONTAINER_PRODUCTS[0].id);
  const selectedHeroProduct =
    matchingHeroProducts.find((p) => p.id === heroProductId) || matchingHeroProducts[0];
  const [heroDepot, setHeroDepot] = useState<DepotLocation>('Melbourne (VIC)');

  const handleHeroCategorySwitch = (cat: CategoryId) => {
    setHeroCategory(cat);
    const firstMatch = CONTAINER_PRODUCTS.find((p) => p.categoryId === cat);
    if (firstMatch) setHeroProductId(firstMatch.id);
  };

  const visibleProducts = CONTAINER_PRODUCTS.filter((p) => {
    if (activeCategorySlug !== 'all' && !p.categorySlugs.includes(activeCategorySlug)) return false;
    return true;
  });

  const heroWhatsAppUrl = buildWhatsAppUrl(
    selectedHeroProduct.isQuoteOnly
      ? `Hello AIMSHIPPINGCONTAINERSPRO, I would like a custom quote for ${selectedHeroProduct.name} from ${heroDepot}.`
      : buildQuickProductWhatsAppMessage({
          productName: selectedHeroProduct.name,
          variantLabel: selectedHeroProduct.variants[0].label,
          depot: heroDepot,
          priceAud: selectedHeroProduct.priceAud,
        })
  );

  return (
    <div>
      {/* Section 1: Heavy Equipment Yard Storefront Hero + High-Visibility ABN Strip */}
      <section className="relative bg-[#1A2028] text-white overflow-hidden border-b border-slate-300">
        {/* Background Container Yard Photography + Measured Scrim */}
        <div className="absolute inset-0">
          <SafeImage
            src={HERO_IMAGE}
            alt="AIM SHIPPING CONTAINERS PRO Australian equipment and shipping container depot yard"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#14191F]/95 via-[#1A2028]/85 to-[#1A2028]/70"
          />
        </div>

        {/* High-Visibility Registered Australian Business & ABN Verification Strip */}
        <div className="relative bg-[#14191F]/95 border-b border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-200">
              <span className="font-semibold text-white">
                Registered Australian Business:
              </span>
              <span className="font-mono font-bold text-[#FBBF24] text-sm sm:text-base tracking-wide">
                ABN {BUSINESS_INFO.abn}
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>{BUSINESS_INFO.brandName}</span>
              <span aria-hidden="true" className="text-slate-500 hidden md:inline">
                ·
              </span>
              <span className="hidden md:inline text-slate-300">
                {BUSINESS_INFO.streetAddress}
              </span>
            </div>

            <a
              href={BUSINESS_INFO.abnLookupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Check ABN on ABR Lookup</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Direct Headline + Category Shortcuts */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#FBBF24]">
                Australian Yard Direct Sales &amp; Hire · Perth WA, Melbourne VIC, Brisbane QLD,
                Sydney NSW &amp; Adelaide SA
              </p>

              <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] tracking-tight text-white text-balance">
                Shipping Containers for Sale &amp; Hire Australia-Wide
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                New one-trip &amp; mini containers from A$2,200 (5ft, 9ft, 10ft, 12ft Roller Door,
                20ft &amp; 40ft High Cube), weekly hire from A$22/wk, forklift attachments from
                A$249, transportable site offices, double toilets &amp; dongas from A$5,500, and
                Australia&apos;s most affordable container homes &amp; granny flats from A$19,900 inc. GST.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop' })}
                  className="h-12 px-6 text-sm font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Shop All Stock</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'new-shipping-containers' })
                  }
                  className="h-12 px-4 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded transition-colors whitespace-nowrap"
                >
                  New ($2,200+)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'forklift-attachments-for-sale' })
                  }
                  className="h-12 px-4 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded transition-colors whitespace-nowrap"
                >
                  Forklift ($249+)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'transportable-buildings-for-sale' })
                  }
                  className="h-12 px-4 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded transition-colors whitespace-nowrap"
                >
                  Transportables ($5,500+)
                </button>
              </div>
            </div>

            {/* Right Column: Quick Container Stock & Freight Finder */}
            <div className="lg:col-span-5 bg-white text-[#1A2028] rounded-md p-6 sm:p-7 shadow-xl border border-slate-200 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <h2 className="font-display font-bold text-lg text-[#1A2028]">
                  Quick Yard Stock &amp; Price Finder
                </h2>
                <span className="font-mono text-xs font-semibold text-slate-600">
                  {heroCategory === 'new-containers' ||
                  heroCategory === 'container-homes' ||
                  heroCategory === 'forklift-attachments' ||
                  heroCategory === 'transportable-buildings'
                    ? 'AUD Inc GST'
                    : 'AUD Ex GST'}
                </span>
              </div>

              {/* Condition Switcher */}
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-slate-700">1. Category / Type</span>
                <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded">
                  {[
                    { id: 'new-containers' as CategoryId, label: 'New' },
                    { id: 'container-hire' as CategoryId, label: 'Hire' },
                    { id: 'container-homes' as CategoryId, label: 'Homes' },
                    { id: 'forklift-attachments' as CategoryId, label: 'Forklift' },
                    { id: 'transportable-buildings' as CategoryId, label: 'Transportables' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleHeroCategorySwitch(tab.id)}
                      className={`flex-1 min-w-[88px] py-2 px-2 text-xs font-bold rounded transition-colors whitespace-nowrap ${
                        heroCategory === tab.id
                          ? 'bg-[#1A2028] text-[#FBBF24]'
                          : 'text-slate-700 hover:text-[#1A2028]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Unit Size / Type */}
              <div className="space-y-1.5">
                <label htmlFor="hero-unit-select" className="block text-xs font-semibold text-slate-700">
                  2. Model / Attachment / Building
                </label>
                <select
                  id="hero-unit-select"
                  value={selectedHeroProduct.id}
                  onChange={(e) => setHeroProductId(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded text-[#1A2028] focus:outline-none focus:border-[#1A2028]"
                >
                  {matchingHeroProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} —{' '}
                      {p.isQuoteOnly
                        ? 'Quote-Based'
                        : `From ${formatAud(p.priceAud)}${p.priceUnitSuffix ? ` ${p.priceUnitSuffix}` : ''}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Delivery Depot */}
              <div className="space-y-1.5">
                <label htmlFor="hero-depot-select" className="block text-xs font-semibold text-slate-700">
                  3. Nearest Dispatch Yard
                </label>
                <select
                  id="hero-depot-select"
                  value={heroDepot}
                  onChange={(e) => setHeroDepot(e.target.value as DepotLocation)}
                  className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded text-[#1A2028] focus:outline-none focus:border-[#1A2028]"
                >
                  {BUSINESS_INFO.depots.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Live Price Display */}
              <div className="bg-slate-50 border border-slate-200 rounded px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Entry Price ({heroDepot})</p>
                  {selectedHeroProduct.isQuoteOnly ? (
                    <p className="font-mono font-bold text-lg text-[#1A2028]">
                      From · Get a Quote
                    </p>
                  ) : (
                    <p className="font-mono font-bold text-xl text-[#1A2028] tabular-nums">
                      {formatAud(selectedHeroProduct.priceAud)}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        {selectedHeroProduct.priceLabelOverride?.includes('inc. GST')
                          ? 'inc GST'
                          : selectedHeroProduct.priceUnitSuffix || 'ex GST'}
                      </span>
                    </p>
                  )}
                </div>
                <span className="text-xs font-semibold text-emerald-800">In Stock</span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'product', slug: selectedHeroProduct.slug })}
                  className="h-11 px-4 text-xs sm:text-sm font-bold text-white bg-[#1A2028] hover:bg-slate-800 rounded transition-colors whitespace-nowrap"
                >
                  {selectedHeroProduct.isQuoteOnly ? 'Get a Quote' : 'View Unit & Specs'}
                </button>
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 text-xs sm:text-sm font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Category Price Strip Directly Below Hero */}
        <div className="relative bg-white text-[#1A2028] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'shop', categorySlug: 'new-shipping-containers' })
              }
              className="text-left group"
            >
              <p className="font-mono font-bold text-lg text-[#1A2028] group-hover:text-[#B45309] transition-colors tabular-nums">
                New · From A$2,200
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                5ft $2,200 · 9ft $4,500 · 10ft $4,900 · 20ft $5,500
              </p>
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'shop', categorySlug: 'transportable-buildings-for-sale' })
              }
              className="text-left group"
            >
              <p className="font-mono font-bold text-lg text-[#1A2028] group-hover:text-[#B45309] transition-colors tabular-nums">
                Transportables · A$5,500+
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Double Toilet $5,500 · Folding $6,200+ · Office $7,500
              </p>
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'shop', categorySlug: 'forklift-attachments-for-sale' })
              }
              className="text-left group"
            >
              <p className="font-mono font-bold text-lg text-[#1A2028] group-hover:text-[#B45309] transition-colors tabular-nums">
                Forklift Gear · A$249+
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Sweepers $249 · Slippers $385+ · Ramps $990+ inc. GST
              </p>
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'shop', categorySlug: 'shipping-container-hire' })
              }
              className="text-left group"
            >
              <p className="font-mono font-bold text-lg text-[#1A2028] group-hover:text-[#B45309] transition-colors tabular-nums">
                Hire · From A$22/wk
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                10ft $22/wk · 20ft $27/wk · 40ft $42/wk ex GST
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Equipment Storefront Photo Category Directory (All 9 Categories + Photos + AUD Prices) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2028]">
              Containers, Forklift Attachments &amp; Transportable Buildings
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Select a shipping container, forklift attachment, or transportable building category
              below to inspect yard photos, specs, and AUD pricing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="text-sm font-bold text-[#1A2028] hover:text-[#B45309] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto transition-colors"
          >
            <span>Open Sidebar Catalog Archive</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORY_SEO_DIRECTORY.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onNavigate({ name: 'shop', categorySlug: cat.slug })}
              className="bg-white border border-slate-200 hover:border-[#1A2028] rounded-md overflow-hidden text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                <SafeImage
                  src={cat.image}
                  alt={cat.imageAlt}
                  fallbackLabel={cat.label}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-[#1A2028] group-hover:text-[#B45309] transition-colors">
                      {cat.label}
                    </h3>
                    <ArrowRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#B45309] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">{cat.targetKeywords}</p>
                </div>

                <p className="font-mono text-xs font-bold text-[#1A2028] pt-3 border-t border-slate-100 tabular-nums">
                  {cat.priceSummary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: Full Equipment Product Archive Grid with Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2028]">
              Yard Stock: Containers, Ramps &amp; Transportable Buildings
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Direct Australian equipment pricing across New One-Trip &amp; Mini Containers
              (5ft–40ft), Container Homes, Weekly Hire, Forklift Attachments &amp; Transportable Site
              Offices, Double Toilets &amp; Dongas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="text-sm font-bold text-[#1A2028] hover:text-[#B45309] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto transition-colors"
          >
            <span>Filter by Depot &amp; Sort</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveCategorySlug('all')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded border transition-colors whitespace-nowrap ${
              activeCategorySlug === 'all'
                ? 'bg-[#1A2028] text-[#FBBF24] border-[#1A2028]'
                : 'bg-white text-[#1A2028] border-slate-200 hover:bg-slate-100'
            }`}
          >
            All Units ({CONTAINER_PRODUCTS.length})
          </button>
          {CATEGORY_SEO_DIRECTORY.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategorySlug(cat.slug)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded border transition-colors whitespace-nowrap ${
                activeCategorySlug === cat.slug
                  ? 'bg-[#1A2028] text-[#FBBF24] border-[#1A2028]'
                  : 'bg-white text-[#1A2028] border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3-Column Photo Equipment Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={(slug) => onNavigate({ name: 'product', slug })}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* Section 4: Australian Guide Pricing & Category Specification Table */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2028]">
                Australian Container Price Schedule (AUD)
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Dispatch direct from Perth WA, Melbourne, Victoria, Brisbane, Sydney &amp; Adelaide
                container parks. Headquartered at {BUSINESS_INFO.streetAddress} since{' '}
                {BUSINESS_INFO.foundedDate}.
              </p>

              <ul className="space-y-3 text-sm text-slate-700 pt-1">
                {SHOP_TAXONOMY.map((cat) => (
                  <li key={cat.id} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>{cat.label}:</strong> {cat.description}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'wholesale' })}
                  className="px-4 py-2.5 text-sm font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors whitespace-nowrap"
                >
                  Wholesale Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'finance' })}
                  className="px-4 py-2.5 text-sm font-semibold text-[#1A2028] border border-slate-300 hover:bg-slate-50 rounded transition-colors whitespace-nowrap"
                >
                  Calculate AUD Finance
                </button>
              </div>
            </div>

            {/* Complete 9-Category Pricing Reference Table */}
            <div className="lg:col-span-7 bg-[#F4F5F7] border border-slate-200 rounded-md overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 bg-[#1A2028]">
                <h3 className="font-display font-bold text-base text-white">
                  Complete Category &amp; Price List (AUD)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 text-xs text-slate-600">
                      <th className="py-3 px-4 font-semibold">Category</th>
                      <th className="py-3 px-4 font-semibold">Entry Price Guide (AUD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white text-xs sm:text-sm">
                    {CATEGORY_SEO_DIRECTORY.map((row) => (
                      <tr key={row.slug} className="hover:bg-amber-50/40">
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => onNavigate({ name: 'shop', categorySlug: row.slug })}
                            className="font-semibold text-[#1A2028] hover:text-[#B45309] text-left"
                          >
                            {row.label}
                          </button>
                        </td>
                        <td className="py-3 px-4 font-mono text-[#1A2028] tabular-nums">
                          {row.priceSummary}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Australia-Wide Near-Me Delivery Depots & Transport Coverage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-3xl space-y-1.5">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2028]">
              Australian Container Depots &amp; Delivery Coverage
            </h2>
            <p className="text-sm text-slate-600">
              Regular port-to-depot restocking aligned with international MSC &amp; shipping line
              container vessel arrivals, with direct tilt-tray and side-loader transport nationwide.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'contact' })}
            className="text-sm font-bold text-[#B45309] hover:text-[#92400E] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto"
          >
            <span>Transport Quote / Container Wanted to Buy</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {AUSTRALIAN_DELIVERY_REGIONS.map((region) => (
            <div
              key={region.id}
              className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1A2028]">
                    <MapPin className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                    {region.dispatchDepot}
                  </span>
                  <span className="font-mono">{region.transportWindow}</span>
                </div>
                <h3 className="font-display font-bold text-base text-[#1A2028]">
                  {region.regionLabel}
                </h3>
                <p className="text-xs font-medium text-slate-500">{region.citiesCovered}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{region.highlightCopy}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'shop' }, region.dispatchDepot)}
                className="text-xs font-bold text-[#1A2028] hover:text-[#B45309] inline-flex items-center gap-1 self-start"
              >
                <span>View {region.dispatchDepot} Stock</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: Live Verified Trustpilot Reviews (up to 30 verified reviews via API) */}
      <TrustpilotReviewsSection onNavigate={onNavigate} />

      {/* Section 7: Interactive Frequently Asked Questions Accordion */}
      <section aria-labelledby="home-faq-heading" className="border-t border-slate-200 bg-[#F4F5F7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <h2
                id="home-faq-heading"
                className="font-display font-bold text-2xl sm:text-3xl text-[#1A2028]"
              >
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-slate-600">
                Answers on Australian container pricing, grading, weekly hire, site access, and
                GST tax invoicing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'faq' })}
              className="text-sm font-bold text-[#1A2028] hover:text-[#B45309] inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto"
            >
              <span>View Full FAQ Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-md bg-white">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <div>
                      <span className="block text-xs text-slate-500 mb-0.5">{item.topic}</span>
                      <span className="font-display font-semibold text-base text-[#1A2028]">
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
        </div>
      </section>
    </div>
  );
}
