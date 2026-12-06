import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Box,
  Gem,
  Headphones,
  LayoutGrid,
  ShieldCheck,
  ShoppingCart,
  Smile,
  Truck,
} from 'lucide-react';
import { PageRoute, Product } from '../types/store';
import { formatAed, HERO_CHAPTERS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroEditorialProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export function HeroEditorial({
  onNavigate,
  onSelectProduct,
  products,
}: HeroEditorialProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_CHAPTERS.length);
    }, 6800);
    return () => window.clearInterval(id);
  }, []);

  const currentChapter = HERO_CHAPTERS[activeSlide];
  const featuredProduct =
    products.find((p) => p.id === currentChapter.featuredProductId) || products[0];

  const [headlineTop, headlineBottom] = currentChapter.headline.split('\n');
  const bottomWords = (headlineBottom || '').split(' ');
  const lastWord = bottomWords.pop() || '';
  const leadBottomWords = bottomWords.join(' ');

  return (
    <section
      className="relative w-full overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: currentChapter.bgColor }}
    >
      {/* MOBILE-FIRST HERO (< lg) */}
      <div className="lg:hidden relative pt-[70px] pb-6">
        <div className="px-4 sm:px-6 max-w-xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white/95">
            <ShieldCheck className="w-3.5 h-3.5 text-[#3BA9F8] shrink-0" />
            <span className="truncate">{currentChapter.kicker}</span>
          </div>

          <h1
            className="font-serif font-extrabold text-white leading-[1.08] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(1.9rem, 7.5vw, 2.5rem)', textWrap: 'balance' }}
          >
            <span className="block">{headlineTop}</span>
            <span className="block mt-0.5">
              {leadBottomWords && (
                <span className="text-[#3BA9F8]">{leadBottomWords} </span>
              )}
              <span className="relative inline-block">
                {lastWord}
                <svg
                  viewBox="0 0 180 14"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#F5C242]"
                >
                  <path
                    d="M3 10.5C45 3.5 128 2 177 7.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="text-[15px] text-[#D7E6F7] leading-relaxed pt-1">
            {currentChapter.description}
          </p>

          {/* Clean Full-Bleed Playpen Showcase Frame */}
          <div className="pt-1">
            <div
              className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-[0_22px_50px_rgba(5,14,32,0.45)] border border-white/15"
              style={{ backgroundColor: currentChapter.surfaceColor }}
            >
              {HERO_CHAPTERS.map((chap, idx) => (
                <div
                  key={`mob-${chap.id}`}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    idx === activeSlide
                      ? 'opacity-100'
                      : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <ResilientImage
                    src={chap.image}
                    alt={chap.headline.replace('\n', ' ')}
                    fallbackTitle={chap.kicker}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ))}
            </div>

            {/* Chapter Switcher */}
            <div className="mt-2 flex items-center justify-center gap-2">
              {HERO_CHAPTERS.map((chap, idx) => (
                <button
                  key={`mob-dot-${chap.id}`}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View slide ${chap.indexLabel}`}
                  className="min-h-[40px] px-2.5 flex items-center gap-1.5 cursor-pointer"
                >
                  <span
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      idx === activeSlide ? 'w-8 bg-[#3BA9F8]' : 'w-4 bg-white/25'
                    }`}
                  />
                  <span
                    className={`text-xs tabular-nums ${
                      idx === activeSlide
                        ? 'text-[#3BA9F8] font-bold'
                        : 'text-[#B9D5F4] font-medium'
                    }`}
                  >
                    {chap.indexLabel}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="w-full min-h-[48px] px-6 py-3.5 rounded-full bg-[#2B9DF4] hover:bg-[#198CE3] text-white text-sm font-semibold active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2.5 shadow-[0_12px_28px_rgba(43,157,244,0.35)] cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="w-full min-h-[44px] px-6 py-3 rounded-full border border-white/30 bg-white/8 text-white text-sm font-semibold hover:bg-white/15 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Explore Collections</span>
            </button>
          </div>

          {/* Featured Specification Card */}
          {featuredProduct && (
            <div className="mt-4 rounded-2xl bg-white p-4 shadow-[0_18px_40px_rgba(8,22,46,0.28)] text-[#0B2142]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#2B9DF4] text-white text-[11px] font-semibold">
                    {featuredProduct.categoryLabel}
                  </span>
                  <h2 className="font-serif text-base font-bold text-[#0B2142] leading-snug mt-2 line-clamp-2">
                    {featuredProduct.name}
                  </h2>
                </div>
                <span className="text-sm font-extrabold text-[#0B2142] whitespace-nowrap tabular-nums pt-0.5">
                  {featuredProduct.priceRangeMaxAed
                    ? `${formatAed(featuredProduct.priceAed)} – ${formatAed(featuredProduct.priceRangeMaxAed)}`
                    : formatAed(featuredProduct.priceAed)}
                </span>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#0B2142]/10 flex items-center justify-between gap-3 text-xs text-[#314866]">
                <span className="inline-flex items-center gap-1.5 truncate font-medium">
                  <Box className="w-3.5 h-3.5 text-[#5B7394] shrink-0" />
                  <span className="truncate">{featuredProduct.dimensions}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProduct(featuredProduct)}
                  className="min-h-[36px] px-4 py-1.5 rounded-full bg-[#0B2142] text-white inline-flex items-center gap-1.5 font-semibold whitespace-nowrap cursor-pointer hover:bg-[#2B9DF4] transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Trust Strip */}
        <div className="mt-6 mx-4 rounded-2xl bg-white p-4 grid grid-cols-3 gap-2 text-center shadow-sm">
          <div className="flex flex-col items-center gap-1.5">
            <span className="w-8 h-8 rounded-full bg-[#E8F4FE] text-[#2B9DF4] flex items-center justify-center">
              <Gem className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold text-[#0B2142] leading-tight">
              Premium Quality
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <span className="w-8 h-8 rounded-full bg-[#E8F4FE] text-[#2B9DF4] flex items-center justify-center">
              <Smile className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold text-[#0B2142] leading-tight">
              Happy Parents
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <span className="w-8 h-8 rounded-full bg-[#E8F4FE] text-[#2B9DF4] flex items-center justify-center">
              <Award className="w-4 h-4" />
            </span>
            <span className="text-[11px] font-bold text-[#0B2142] leading-tight">
              Trusted Brand
            </span>
          </div>
        </div>
      </div>

      {/* DESKTOP HERO (lg+) — Full-Bleed Nursery Scene with Deep Navy Directional Gradient */}
      <div className="hidden lg:block relative min-h-[700px] xl:min-h-[740px]">
        {/* Full-bleed background imagery anchored right */}
        <div className="absolute inset-0">
          {HERO_CHAPTERS.map((chap, idx) => (
            <div
              key={chap.id}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                idx === activeSlide
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-[1.02] pointer-events-none'
              }`}
            >
              <ResilientImage
                src={chap.image}
                alt={chap.headline.replace('\n', ' ')}
                fallbackTitle={chap.kicker}
                className="w-full h-full object-cover object-[76%_center]"
              />
            </div>
          ))}

          {/* Directional Navy Gradient Scrim preserving crisp left-side readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B2142] via-[#0E2952]/92 via-[42%] to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B2142]/75 to-transparent"
          />
        </div>

        {/* Hero Foreground Container */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 xl:px-12 pt-32 pb-28">
          <div className="grid grid-cols-12 gap-8 items-end">
            {/* Left Copy & CTAs */}
            <div className="col-span-6 xl:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-medium text-white/95">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3BA9F8] shrink-0" />
                <span>{currentChapter.kicker}</span>
              </div>

              <h1
                className="font-serif font-extrabold text-[46px] xl:text-[56px] leading-[1.08] tracking-[-0.02em] text-white"
                style={{ textWrap: 'balance' }}
              >
                <span className="block">{headlineTop}</span>
                <span className="block mt-1">
                  {leadBottomWords && (
                    <span className="text-[#3BA9F8]">{leadBottomWords} </span>
                  )}
                  <span className="relative inline-block text-white">
                    {lastWord}
                    <svg
                      viewBox="0 0 220 14"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -bottom-2.5 left-0 w-full h-3.5 text-[#F5C242]"
                    >
                      <path
                        d="M3 10.5C58 3 156 2 217 7.5"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>

              <p className="text-[16.5px] text-[#D7E6F7] leading-relaxed max-w-lg pt-1">
                {currentChapter.description}
              </p>

              {/* CTA Pair */}
              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2B9DF4] hover:bg-[#198CE3] text-white text-sm font-semibold transition-all duration-200 shadow-[0_12px_28px_rgba(43,157,244,0.36)] cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/35 bg-white/8 text-white text-sm font-semibold hover:bg-white/16 transition-colors cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Explore Collections</span>
                </button>
              </div>

              {/* 3 Inline Trust Highlights */}
              <div className="pt-3 flex items-center gap-6 text-xs text-[#D7E6F7]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#3BA9F8] shrink-0" />
                  <span className="leading-tight font-medium">
                    100% Safe
                    <br />
                    &amp; Non-Toxic
                  </span>
                </div>
                <div className="h-7 w-px bg-white/20" aria-hidden="true" />
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#3BA9F8] shrink-0" />
                  <span className="leading-tight font-medium">
                    Fast Delivery
                    <br />
                    Across UAE
                  </span>
                </div>
                <div className="h-7 w-px bg-white/20" aria-hidden="true" />
                <div className="flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-[#3BA9F8] shrink-0" />
                  <span className="leading-tight font-medium">24/7 Support</span>
                </div>
              </div>

              {/* Slide Switcher */}
              <div className="pt-2 flex items-center gap-3">
                {HERO_CHAPTERS.map((chap, idx) => (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`group flex items-center gap-2 py-1 transition-all cursor-pointer ${
                      idx === activeSlide
                        ? 'text-[#3BA9F8]'
                        : 'text-[#9CC5EE] hover:text-white'
                    }`}
                  >
                    <span
                      className={`h-[2.5px] rounded-full transition-all duration-300 ${
                        idx === activeSlide
                          ? 'w-9 bg-[#3BA9F8]'
                          : 'w-4 bg-white/25 group-hover:w-6'
                      }`}
                    />
                    <span className="text-xs font-semibold tabular-nums">
                      {chap.indexLabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Floating White Product Card */}
            <div className="col-span-6 xl:col-span-6 flex justify-end items-end pb-2">
              {featuredProduct && (
                <div className="w-[330px] rounded-2xl bg-white/96 backdrop-blur-md p-5 border border-white shadow-[0_24px_55px_rgba(8,22,46,0.3)] text-[#0B2142]">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#2B9DF4] text-white text-[11px] font-semibold">
                    {featuredProduct.categoryLabel}
                  </span>

                  <p className="mt-2.5 font-serif text-xl font-extrabold text-[#0B2142] tabular-nums">
                    {featuredProduct.priceRangeMaxAed
                      ? `${formatAed(featuredProduct.priceAed)} – ${formatAed(featuredProduct.priceRangeMaxAed)}`
                      : formatAed(featuredProduct.priceAed)}
                  </p>

                  <h2
                    title={featuredProduct.name}
                    className="mt-0.5 text-xs font-medium text-[#5B7394] line-clamp-1"
                  >
                    {featuredProduct.name}
                  </h2>

                  <div className="mt-3.5 pt-3 border-t border-[#0B2142]/10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#314866] truncate">
                      <Box className="w-3.5 h-3.5 text-[#5B7394] shrink-0" />
                      <span className="truncate">{featuredProduct.dimensions}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(featuredProduct)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B2142] hover:bg-[#2B9DF4] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Docked White Trust Ribbon matching the reference bottom bar */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 xl:px-12">
          <div className="inline-flex flex-wrap items-center gap-8 xl:gap-12 bg-white text-[#0B2142] px-8 py-4.5 rounded-t-3xl shadow-[0_-10px_30px_rgba(8,22,46,0.12)]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#E8F4FE] text-[#2B9DF4] flex items-center justify-center shrink-0">
                <Gem className="w-5 h-5" />
              </span>
              <span className="text-sm font-bold text-[#0B2142]">Premium Quality</span>
            </div>

            <div className="h-7 w-px bg-[#0B2142]/10" aria-hidden="true" />

            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#E8F4FE] text-[#2B9DF4] flex items-center justify-center shrink-0">
                <Smile className="w-5 h-5" />
              </span>
              <span className="text-sm font-bold text-[#0B2142]">
                Happy Customers Across UAE
              </span>
            </div>

            <div className="h-7 w-px bg-[#0B2142]/10" aria-hidden="true" />

            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#E8F4FE] text-[#2B9DF4] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </span>
              <span className="text-sm font-bold text-[#0B2142]">Trusted Brand</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
