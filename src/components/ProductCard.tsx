import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react';
import { ContainerProduct } from '../types';
import { formatAud } from '../utils/orders';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: ContainerProduct;
  onSelectProduct: (slug: string) => void;
  onQuickAdd: (product: ContainerProduct) => void;
}

export function ProductCard({ product, onSelectProduct, onQuickAdd }: ProductCardProps) {
  return (
    <article className="group bg-white border border-slate-200 hover:border-[#1A2028] rounded-md overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* 4:3 Uniform Daylight Equipment Product Image */}
      <button
        type="button"
        onClick={() => onSelectProduct(product.slug)}
        className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden text-left border-b border-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A2028]"
      >
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          fallbackLabel={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      {/* Card Body: Uniform Equipment Archive Order */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Unboxed Category & Availability Row (Zero Pills) */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#92400E] truncate">
              {product.categoryLabel}
            </span>
            <span className="font-mono text-slate-600 whitespace-nowrap shrink-0">
              {product.isQuoteOnly ? 'Custom Build' : 'In Stock · AU Depots'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product.slug)}
            className="text-left block w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A2028] rounded-sm"
          >
            <h3 className="font-display font-bold text-base text-[#1A2028] group-hover:text-[#B45309] transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="text-xs font-mono text-slate-500 truncate">
            {product.specs.externalDimensions} · {product.specs.cubicCapacity}
          </p>

          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            {product.isQuoteOnly ? (
              <>
                <p className="text-xs text-slate-500">Custom Quote (AUD)</p>
                <p className="font-mono font-bold text-sm sm:text-base text-[#1A2028] tabular-nums">
                  {product.priceDisplayOverride || 'From · Get a Quote'}
                </p>
              </>
            ) : (
              <>
                <p className="text-xs text-slate-500">
                  {product.priceLabelOverride ||
                    (product.priceUnitSuffix ? 'Rental Rate (AUD)' : 'From (AUD ex GST)')}
                </p>
                <p className="font-mono font-bold text-base text-[#1A2028] tabular-nums">
                  {formatAud(product.priceAud)}
                  {product.priceUnitSuffix ? (
                    <span className="text-xs font-normal text-slate-500">
                      {' '}
                      {product.priceUnitSuffix}
                    </span>
                  ) : null}
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectProduct(product.slug)}
              className="px-3 py-2 text-xs font-semibold text-[#1A2028] border border-slate-300 hover:bg-slate-100 rounded transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="px-3.5 py-2 text-xs font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {product.isQuoteOnly ? (
                <>
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Quote</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
