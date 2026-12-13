import { ArrowLeft, Check, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ContainerProduct, DepotLocation } from '../types';
import { buildQuickProductWhatsAppMessage, buildWhatsAppUrl, formatAud } from '../utils/orders';
import { SafeImage } from './SafeImage';

interface ProductDetailViewProps {
  product: ContainerProduct;
  onBackToShop: () => void;
  onAddToCart: (params: {
    product: ContainerProduct;
    variantId: string;
    depot: DepotLocation;
    quantity: number;
  }) => void;
  onGoToFinance: () => void;
  onGoToContact: () => void;
}

export function ProductDetailView({
  product,
  onBackToShop,
  onAddToCart,
  onGoToFinance,
  onGoToContact,
}: ProductDetailViewProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [selectedDepot, setSelectedDepot] = useState<DepotLocation>(product.depots[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setSelectedVariantId(product.variants[0].id);
    setSelectedDepot(product.depots[0]);
    setQuantity(1);
    setActiveImageIdx(0);
  }, [product]);

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, alt: product.imageAlt }];
  const currentPhoto = galleryImages[activeImageIdx] || galleryImages[0];

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const isQuoteVariant = Boolean(selectedVariant.isQuoteOnly || product.isQuoteOnly);

  const whatsappDirectUrl = buildWhatsAppUrl(
    isQuoteVariant
      ? `Hello AIMSHIPPINGCONTAINERSPRO, I would like to get a custom quote for: ${product.name} — ${selectedVariant.label} (Dispatch: ${selectedDepot}).`
      : buildQuickProductWhatsAppMessage({
          productName: product.name,
          variantLabel: selectedVariant.label,
          depot: selectedDepot,
          priceAud: selectedVariant.priceAud,
        })
  );

  const specRows = product.specOverrides || [
    { label: 'External Dimensions (L × W × H)', value: product.specs.externalDimensions },
    { label: 'Internal Dimensions (L × W × H)', value: product.specs.internalDimensions },
    { label: 'Door Opening (W × H)', value: product.specs.doorOpening },
    { label: 'Tare Weight', value: product.specs.tareWeight },
    { label: 'Max Payload', value: product.specs.maxPayload },
    { label: 'Cubic Capacity / Floor Area', value: product.specs.cubicCapacity },
    { label: 'Floor Construction', value: product.specs.flooring },
    { label: 'Steel Specification', value: product.specs.steelGrade },
    { label: 'Security & Lockbox', value: product.specs.lockBox },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <button
        type="button"
        onClick={onBackToShop}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F2537] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>
          {product.categoryId === 'forklift-attachments' ||
          product.categoryId === 'transportable-buildings'
            ? 'Back to Equipment Catalog'
            : 'Back to Container Catalog'}
        </span>
      </button>

      {/* Contiguous Purchase Module: Sticky Gallery Left, Purchase Controls Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[4/3] w-full bg-slate-100 border border-slate-200 rounded-lg overflow-hidden">
            <SafeImage
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              fallbackLabel={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {galleryImages.length > 1 && (
            <div
              className={
                galleryImages.length >= 6
                  ? 'grid grid-cols-3 sm:grid-cols-6 gap-2'
                  : galleryImages.length === 5
                    ? 'grid grid-cols-3 sm:grid-cols-5 gap-2.5'
                    : galleryImages.length === 4
                      ? 'grid grid-cols-2 sm:grid-cols-4 gap-3'
                      : 'grid grid-cols-3 gap-3'
              }
            >
              {galleryImages.map((photo, index) => {
                const isActive = index === activeImageIdx;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActiveImageIdx(index)}
                    aria-label={`View photo ${index + 1} of ${product.name}`}
                    className={`aspect-[4/3] rounded-md overflow-hidden border-2 transition-all bg-slate-100 ${
                      isActive
                        ? 'border-[#1A2028] ring-2 ring-[#F59E0B]/60'
                        : 'border-slate-200 hover:border-slate-400 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackLabel={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 px-1">
            <span>SKU: {product.sku}</span>
            <span>Pre-dispatch inspection verified</span>
            <span>Available across {product.depots.length} Australian depots</span>
          </div>
        </div>

        {/* Right Purchase Module */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.subcategoryLabel}</span>
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 pt-1">
              {isQuoteVariant ? (
                <>
                  <span className="font-mono font-bold text-2xl text-[#1A2028]">
                    Quote-Based
                  </span>
                  <span className="text-xs text-slate-500">
                    Tailored AUD pricing (excl. delivery & GST)
                  </span>
                </>
              ) : (
                <>
                  <span className="font-mono font-bold text-2xl text-[#1A2028] tabular-nums">
                    {formatAud(selectedVariant.priceAud)}
                    {selectedVariant.priceSuffix || product.priceUnitSuffix ? (
                      <span className="text-sm font-normal text-slate-600">
                        {' '}
                        {selectedVariant.priceSuffix || product.priceUnitSuffix}
                      </span>
                    ) : null}
                  </span>
                  {!(selectedVariant.priceSuffix || product.priceUnitSuffix) && (
                    <span className="text-xs text-slate-500">
                      {product.priceLabelOverride?.includes('inc. GST')
                        ? 'AUD (Inc. GST · Excl. delivery)'
                        : 'AUD (Excl. delivery & GST)'}
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{product.fullDescription}</p>

          {/* Variant / Grade Selection */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-700">
              Select Grade / Configuration
            </label>
            <div className="space-y-2">
              {product.variants.map((variant) => {
                const isSelected = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`w-full text-left px-4 py-3 rounded-md border text-sm transition-colors flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-[#1A2028] bg-amber-50/60 text-[#1A2028] font-semibold'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {isSelected && <Check className="w-4 h-4 text-[#B45309]" aria-hidden="true" />}
                      <span>{variant.label}</span>
                    </span>
                    <span className="font-mono text-xs tabular-nums shrink-0">
                      {variant.isQuoteOnly
                        ? 'Get a Quote'
                        : `${formatAud(variant.priceAud)}${
                            variant.priceSuffix ? ` ${variant.priceSuffix}` : ''
                          }`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Depot Selection */}
          <div className="space-y-2">
            <label htmlFor="depot-select" className="block text-xs font-semibold text-slate-700">
              Dispatch Depot
            </label>
            <select
              id="depot-select"
              value={selectedDepot}
              onChange={(e) => setSelectedDepot(e.target.value as DepotLocation)}
              className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-[#1A2028]"
            >
              {product.depots.map((depot) => (
                <option key={depot} value={depot}>
                  {depot} — Ready for dispatch
                </option>
              ))}
            </select>
          </div>

          {/* Primary Purchase or Custom Quote Controls */}
          {isQuoteVariant ? (
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={onGoToContact}
                className="w-full h-11 px-5 text-sm font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>
                  {product.categorySlugs.includes('container-homes')
                    ? 'Get a Quote (Granny Flat / Tiny Home)'
                    : 'Get a Quote — Request Current Pricing'}
                </span>
              </button>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-4 text-xs font-semibold text-[#1A2028] border border-slate-300 hover:bg-slate-50 rounded transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                <span>Request Quote via WhatsApp</span>
              </a>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 pt-1">
                <div className="inline-flex items-center border border-slate-300 rounded h-11">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-full flex items-center justify-center text-slate-600 hover:bg-slate-100"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-mono text-sm tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    className="w-10 h-full flex items-center justify-center text-slate-600 hover:bg-slate-100"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      product,
                      variantId: selectedVariant.id,
                      depot: selectedDepot,
                      quantity,
                    })
                  }
                  className="flex-1 h-11 px-5 text-sm font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Quote Bag</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 text-xs font-semibold text-[#0F2537] border border-slate-300 hover:bg-slate-50 rounded-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                  <span>WhatsApp Quote</span>
                </a>
                <button
                  type="button"
                  onClick={onGoToFinance}
                  className="h-11 px-4 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-md transition-colors inline-flex items-center justify-center whitespace-nowrap"
                >
                  Estimate Finance
                </button>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1">
            <p>Payment accepted: Bank Transfer, PayID, BTC, USDT</p>
            <p>Tilt-tray & side-loader delivery arranged nationwide across Australia.</p>
          </div>
        </div>
      </div>

      {/* Technical Specification Sheet */}
      <div className="mt-14 bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-display font-semibold text-lg text-slate-900">
            Technical Specifications
          </h2>
        </div>
        <dl className="divide-y divide-slate-200">
          {specRows.map((row) => (
            <div
              key={row.label}
              className="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm"
            >
              <dt className="font-medium text-slate-600">{row.label}</dt>
              <dd className="sm:col-span-2 font-mono text-slate-900 tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
