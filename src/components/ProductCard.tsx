import { useState } from 'react';
import { Heart, Eye, ShoppingBag, Maximize2, Star } from 'lucide-react';
import { formatAed } from '../data/catalog';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
}

export function ProductCard({
  product,
  onSelect,
  onQuickView,
  onQuickAdd,
  isWishlisted,
  onToggleWishlist,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  const secondaryImage =
    product.gallery && product.gallery.length > 1
      ? product.gallery[1].src
      : product.image;

  const defaultSize = product.sizes[0] || '120cm x 120cm';
  const defaultColor = product.colors[0]?.name || 'Classic';

  return (
    <article
      className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#0B2142]/10 hover:border-[#2B9DF4]/45 hover:-translate-y-0.5 hover:shadow-[0_22px_50px_rgba(11,33,66,0.09)] transition-all duration-500"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] bg-[#EDF4FC] overflow-hidden">
        <button
          onClick={() => onSelect(product)}
          className="block w-full h-full cursor-pointer text-left"
          aria-label={`View ${product.name}`}
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.categoryLabel}
            className={`w-full h-full object-cover transition-all duration-700 ${
              hovered && secondaryImage !== product.image
                ? 'opacity-0 scale-105'
                : 'opacity-100 group-hover:scale-105'
            }`}
          />
          {secondaryImage !== product.image && (
            <ResilientImage
              src={secondaryImage}
              alt={`${product.name} alternate angle`}
              fallbackTitle={product.categoryLabel}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </button>

        {/* Top Left Tag */}
        <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 flex flex-wrap items-center gap-1.5 pointer-events-none max-w-[calc(100%-3.5rem)]">
          {product.featuredTag && (
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-semibold text-[#0B2142] shadow-sm truncate">
              {product.featuredTag}
            </span>
          )}
          {!product.inStock && (
            <span className="px-2.5 py-1 rounded-full bg-[#873029] text-white text-[10px] sm:text-[11px] font-semibold">
              Out of Stock
            </span>
          )}
        </div>

        {/* Wishlist Button (44px touch target on mobile) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'Remove from saved playpens' : 'Save playpen'}
          className={`absolute top-2 right-2 sm:top-3.5 sm:right-3.5 w-10 h-10 lg:w-9 lg:h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer ${
            isWishlisted
              ? 'bg-[#2B9DF4] text-white shadow-sm'
              : 'bg-white/92 text-[#0B2142] hover:bg-white shadow-sm'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Bottom Hover Quick Actions (Desktop Only) */}
        <div className="hidden lg:flex absolute inset-x-3.5 bottom-3.5 items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product, defaultSize, defaultColor);
            }}
            disabled={!product.inStock}
            className="flex-1 py-2.5 px-3 rounded-full bg-[#0B2142] text-white text-xs font-semibold hover:bg-[#2B9DF4] disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
          {onQuickView && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              aria-label={`Quick view ${product.name}`}
              className="w-10 h-10 rounded-full bg-white/95 text-[#0B2142] flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-lg"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between gap-3 sm:gap-4">
        <div>
          <div className="flex items-center justify-between gap-1.5 text-[11px] font-medium text-[#5B7394]">
            <span className="truncate">{product.categoryLabel}</span>
            <span className="shrink-0 hidden sm:inline">{product.ageSuitability}</span>
          </div>

          <button
            onClick={() => onSelect(product)}
            className="mt-1 sm:mt-1.5 text-left block w-full cursor-pointer group/title"
          >
            <h3 className="font-serif font-bold text-base min-[375px]:text-lg sm:text-xl text-[#0B2142] leading-snug group-hover/title:underline line-clamp-2">
              {product.name}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#5B7394] mt-1 line-clamp-2 sm:line-clamp-1 leading-snug">
              {product.subtitle}
            </p>
          </button>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          {/* Dimensions & Colors Row */}
          <div className="flex items-center justify-between gap-2 pt-2.5 sm:pt-3 border-t border-[#0B2142]/8 text-xs text-[#314866]">
            <span className="inline-flex items-center gap-1 truncate min-w-0 font-medium">
              <Maximize2 className="w-3.5 h-3.5 text-[#5B7394] shrink-0" />
              <span className="truncate">{product.dimensions}</span>
            </span>

            <div className="flex items-center gap-1 shrink-0">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3.5 h-3.5 rounded-full border border-[#0B2142]/20"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                {product.originalPriceAed && product.originalPriceAed > product.priceAed && (
                  <span className="text-xs sm:text-[13px] text-[#5B7394] line-through tabular-nums">
                    {formatAed(product.originalPriceAed)}
                  </span>
                )}
                <span className="font-serif text-sm min-[375px]:text-base sm:text-lg text-[#0B2142] font-extrabold tabular-nums">
                  {product.priceRangeMaxAed
                    ? `${formatAed(product.priceAed)} – ${formatAed(product.priceRangeMaxAed)}`
                    : formatAed(product.priceAed)}
                </span>
              </div>
              {product.rating && (
                <div className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-[#1672C2]">
                  <Star className="w-3 h-3 fill-[#F5C242] text-[#F5C242]" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-[#5B7394] font-normal">
                    ({product.reviewCount ?? 5})
                  </span>
                </div>
              )}
            </div>
            <button
              onClick={() => onSelect(product)}
              className="hidden lg:inline-flex text-xs font-semibold text-[#0B2142] hover:text-[#1672C2] hover:underline cursor-pointer shrink-0"
            >
              View Details →
            </button>
          </div>

          {/* Mobile & Tablet Touch Quick Actions (Direct Access) */}
          <div className="flex lg:hidden items-center gap-1.5 pt-0.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product, defaultSize, defaultColor);
              }}
              disabled={!product.inStock}
              className="flex-1 min-h-[40px] px-2.5 py-2 rounded-full bg-[#0B2142] text-white text-xs font-semibold hover:bg-[#2B9DF4] disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              {product.inStock ? (
                <>
                  <span className="sm:hidden">Add</span>
                  <span className="hidden sm:inline">Add to Cart</span>
                </>
              ) : (
                'Out of Stock'
              )}
            </button>
            {onQuickView && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickView(product);
                }}
                aria-label={`Quick view ${product.name}`}
                className="w-10 h-10 shrink-0 rounded-full border border-[#0B2142]/20 bg-[#EDF4FC] text-[#0B2142] flex items-center justify-center hover:bg-[#DCEBFA] transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
