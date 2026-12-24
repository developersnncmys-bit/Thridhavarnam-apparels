'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import WishlistButton from '@/components/shop/WishlistButton';

type Bestseller = {
  id: string;
  href: string;
  name: string;
  category: string;
  image: string;
  price: string;
  mrp: string;
  discount: number;
  rating: number;
  reviews: number;
  badge?: string;
};

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={12}
          height={12}
          viewBox="0 0 24 24"
          fill="currentColor"
          className={i < count ? 'text-gold-deep' : 'text-ink/15'}
          aria-hidden
        >
          <path d="m12 2 2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1L12 2Z" />
        </svg>
      ))}
    </div>
  );
}

export default function ApparelsBestSellers({ items }: { items: Bestseller[] }) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateButtons();
    const el = railRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    return () => {
      el.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, [updateButtons]);

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth + 16), behavior: 'smooth' });
  };

  return (
    <section className="bg-ivory no-pattern py-10 md:py-14">
      <div className="max-w-[1720px] mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between mb-6 md:mb-8 flex-wrap gap-3">
          <div>
            <div className="eyebrow text-maroon/70 text-[0.6rem] tracking-[0.4em] mb-2">
              The atelier picks
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink">
              Bestsellers
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/apparels/shop"
              className="text-sm font-semibold text-ink hover:text-maroon transition-colors underline underline-offset-4"
            >
              View all
            </Link>
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => scrollBy(-1)}
                disabled={!canPrev}
                aria-label="Scroll left"
                className="w-9 h-9 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-maroon-deep hover:text-ivory disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                ‹
              </button>
              <button
                onClick={() => scrollBy(1)}
                disabled={!canNext}
                aria-label="Scroll right"
                className="w-9 h-9 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-maroon-deep hover:text-ivory disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                ›
              </button>
            </div>
          </div>
        </div>

        <div
          ref={railRef}
          className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {items.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group shrink-0 w-[calc((100%-12px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-48px)/4)] xl:w-[calc((100%-64px)/5)] snap-start bg-white"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-bone rounded-sm">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 768px) 46vw, (max-width: 1024px) 30vw, (max-width: 1280px) 23vw, 18vw"
                  style={{ objectPosition: '50% 20%' }}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {p.badge && (
                  <div className="absolute top-2.5 left-2.5 bg-maroon text-ivory px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider rounded-sm">
                    {p.badge}
                  </div>
                )}
                {p.discount > 0 && (
                  <div className="absolute top-2.5 right-2.5 bg-maroon-deep text-ivory px-2 py-1 text-[0.65rem] font-bold rounded-sm">
                    {p.discount}% OFF
                  </div>
                )}
                <WishlistButton
                  productId={p.id}
                  className="absolute bottom-2.5 right-2.5 w-9 h-9"
                  size={14}
                />
                <img
                  src="/brand/logomark-cream.svg"
                  alt=""
                  aria-hidden
                  draggable={false}
                  className="absolute bottom-2.5 left-2.5 w-5 h-5 md:w-6 md:h-6 opacity-75 pointer-events-none select-none z-10"
                />
              </div>
              <div className="pt-3 px-1">
                <div className="eyebrow text-[0.55rem] text-ink/50 tracking-[0.3em] mb-1">
                  {p.category}
                </div>
                <div className="text-sm font-medium text-ink leading-tight line-clamp-2 min-h-[2.5em] group-hover:text-maroon transition-colors">
                  {p.name}
                </div>
                <div className="flex items-center gap-1 mt-1.5">
                  <Stars count={Math.round(p.rating)} />
                  <span className="text-[0.65rem] text-ink/55 tabular-nums">
                    {p.rating.toFixed(1)} ({p.reviews})
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-ink tabular-nums">
                    {p.price}
                  </span>
                  <span className="text-xs text-ink/45 line-through tabular-nums">
                    {p.mrp}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
