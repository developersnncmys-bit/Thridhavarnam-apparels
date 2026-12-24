'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APPARELS,
  CATEGORY_IMAGE_POOL,
  type Apparel,
  apparelDiscount,
  formatApparelPrice,
} from '@/lib/apparels';
import WishlistButton from '@/components/shop/WishlistButton';
import AddToCartButton from '@/components/shop/AddToCartButton';
import FloatIn from '@/components/ui/FloatIn';
import ApparelsSizeGuideModal from '@/components/apparels/ApparelsSizeGuideModal';

const SIZE_CHOICES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ApparelsProductDetail({
  apparel,
  similar,
}: {
  apparel: Apparel;
  similar: Apparel[];
}) {
  const discount = apparelDiscount(apparel);
  const lowStock = apparel.stock > 0 && apparel.stock <= 4;
  const soldOut = apparel.stock <= 0;

  const [size, setSize] = useState<string>('M');
  const [activeImage, setActiveImage] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  // Stand-in gallery — the apparel's hero plus three lifestyle shots
  // picked deterministically from the shared photo pool so each SKU gets
  // a stable (but visibly different) set of thumbnails. Swap this for a
  // per-apparel image array once the real shoot lands.
  const galleryImages = useMemo(() => {
    // Primary pool: every photo we have on hand for the current category
    // (see CATEGORY_IMAGE_POOL). This lets categories like Lehenga surface
    // all 9 of their folder photos even though only 5 are assigned as
    // product mains. Fallback: other apparels' mains, then any main at
    // all — so new categories without a declared pool still get thumbs.
    const categoryPool = (CATEGORY_IMAGE_POOL[apparel.category] ?? []).filter(
      (src) => src !== apparel.image,
    );
    const sameCategoryMains = APPARELS
      .filter((a) => a.category === apparel.category && a.image !== apparel.image)
      .map((a) => a.image);
    const anyMain = APPARELS
      .filter((a) => a.image !== apparel.image)
      .map((a) => a.image);
    const pool =
      categoryPool.length >= 3
        ? categoryPool
        : sameCategoryMains.length >= 3
          ? sameCategoryMains
          : anyMain;
    // If the pool has enough photos, show one thumb per photo (so a
    // Lehenga PDP ends up with the full set of 8 companion thumbs). Cap
    // at 8 so Kurta/Salwar PDPs don't balloon beyond what fits the rail.
    const thumbCount = Math.min(pool.length, 8);
    // De-duped sequential walk through the pool keyed off the id so each
    // SKU gets a stable starting point in the sequence.
    const seed = apparel.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const seen = new Set<string>();
    const picks: string[] = [];
    for (let i = 0; picks.length < thumbCount && i < pool.length * 2; i++) {
      const src = pool[(seed + i) % pool.length];
      if (!seen.has(src)) {
        seen.add(src);
        picks.push(src);
      }
    }
    return [apparel.image, ...picks];
  }, [apparel.id, apparel.image, apparel.category]);
  const mainImage = galleryImages[activeImage] ?? galleryImages[0];
  // Stable viewer count derived from the id — adds light social proof
  // without fabricating a new value on every render.
  const viewers = useMemo(() => {
    const seed = apparel.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    return 24 + (seed % 72);
  }, [apparel.id]);

  // Derive a stable delivery window from the id so refresh doesn't shuffle it.
  const deliveryDate = useMemo(() => {
    const seed = apparel.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const offsetDays = 5 + (seed % 5);
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  }, [apparel.id]);

  return (
    <div className="bg-white min-h-screen text-ink">
      <div className="max-w-[1480px] mx-auto px-4 lg:px-10 py-5 lg:py-7">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-ink/55 mb-5">
          <Link href="/apparels" className="hover:text-ink">Apparels</Link>
          <span className="mx-1.5">/</span>
          <Link
            href={categoryHref(apparel.category)}
            className="hover:text-ink"
          >
            {apparel.category}s
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-ink">{apparel.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <FloatIn as="div" className="flex flex-col-reverse md:flex-row gap-3 md:gap-4">
            {/* Thumbnail rail */}
            <div className="flex md:flex-col gap-2 md:gap-3 overflow-x-auto md:overflow-x-visible md:w-20 no-scrollbar shrink-0">
              {galleryImages.map((src, i) => {
                const isActive = i === activeImage;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    aria-pressed={isActive}
                    className={`relative w-16 md:w-full aspect-[4/5] overflow-hidden bg-bone rounded-sm shrink-0 border transition-colors ${
                      isActive ? 'border-ink' : 'border-transparent hover:border-ink/40'
                    }`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="80px"
                      style={{ objectPosition: '50% 20%' }}
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* Main image */}
            <div className="relative flex-1 aspect-[4/5] overflow-hidden bg-bone rounded-sm">
              <Image
                src={mainImage}
                alt={apparel.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                style={{ objectPosition: '50% 20%' }}
                className={`object-cover ${soldOut ? 'opacity-60 grayscale' : ''}`}
              />
              {soldOut && (
                <div className="absolute top-3 left-3 bg-black/85 text-ivory px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm">
                  Out of Stock
                </div>
              )}
              {!soldOut && lowStock && (
                <div className="absolute top-3 left-3 bg-maroon text-ivory px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm">
                  Only {apparel.stock} Left
                </div>
              )}
              {discount > 0 && !soldOut && (
                <div className="absolute top-3 right-3 bg-maroon-deep text-ivory px-3 py-1.5 text-xs font-bold rounded-sm">
                  {discount}% OFF
                </div>
              )}
              <img
                src="/brand/logomark-cream.svg"
                alt=""
                aria-hidden
                draggable={false}
                className="absolute bottom-3 left-3 w-6 h-6 opacity-75 pointer-events-none select-none z-10"
              />
            </div>
          </FloatIn>

          {/* Info */}
          <FloatIn as="div" delay={80} className="flex flex-col lg:sticky lg:top-[200px] lg:self-start">
            <div className="eyebrow text-maroon/80 text-[0.6rem] tracking-[0.4em] uppercase mb-3">
              {apparel.category} · {occasionLabel(apparel.occasion)}
            </div>
            <h1 className="font-display text-2xl md:text-3xl leading-tight tracking-tight text-ink mb-4">
              {apparel.name}
            </h1>

            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center gap-1 bg-bone text-ink px-2 py-0.5 rounded-sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-gold-deep" aria-hidden>
                  <path d="m12 2 2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1L12 2Z" />
                </svg>
                <span className="text-xs font-bold tabular-nums">{apparel.rating.toFixed(1)}</span>
              </div>
              <span className="text-xs text-ink/55 tabular-nums">
                ({apparel.reviews} reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-ink tabular-nums">
                {formatApparelPrice(apparel.price)}
              </span>
              {apparel.mrp > apparel.price && (
                <>
                  <span className="text-lg text-ink/45 line-through tabular-nums">
                    {formatApparelPrice(apparel.mrp)}
                  </span>
                  <span className="text-sm font-bold text-maroon">
                    {discount}% off
                  </span>
                </>
              )}
            </div>
            <div className="text-xs text-ink/55 mb-7">
              Inclusive of all taxes · Free shipping across India
            </div>

            {/* Size selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ink">
                  Select Size
                </div>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs text-maroon underline underline-offset-4 hover:text-maroon-deep"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {SIZE_CHOICES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    disabled={soldOut}
                    className={`min-w-[52px] px-4 py-2.5 text-sm font-semibold border rounded-sm transition-colors ${
                      size === s
                        ? 'border-ink bg-ink text-ivory'
                        : 'border-ink/20 text-ink hover:border-ink'
                    } ${soldOut ? 'opacity-40 cursor-not-allowed' : ''}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA row */}
            <div className="flex items-stretch gap-3 mb-4">
              <AddToCartButton
                productId={apparel.id}
                variant="primary"
                className={`flex-1 !py-4 ${soldOut ? 'opacity-50 pointer-events-none' : ''}`}
              >
                {soldOut ? 'Sold Out' : 'Add to Bag'}
              </AddToCartButton>
              <WishlistButton
                productId={apparel.id}
                variant="pill"
                className="shrink-0"
              />
            </div>

            {/* Live social proof */}
            {!soldOut && (
              <div className="flex items-center gap-2 text-sm text-ink/80 mb-7">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-maroon shrink-0" aria-hidden>
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span>
                  <strong className="font-semibold text-ink">{viewers}</strong>{' '}
                  people are viewing this piece right now.
                </span>
              </div>
            )}

            {/* Delivery estimate */}
            <div className="border-t border-ink/10 pt-5 space-y-2.5">
              <div className="flex items-start gap-3 text-sm text-ink/80">
                <IconTruck />
                <div>
                  <span className="font-semibold text-ink">Free shipping.</span>{' '}
                  Delivery by{' '}
                  <span className="font-semibold text-ink">{deliveryDate}</span>.
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-ink/80">
                <IconReturn />
                <div>
                  <span className="font-semibold text-ink">7-day returns.</span>{' '}
                  Try at home, ship it back if it does not fit.
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-ink/80">
                <IconShield />
                <div>
                  <span className="font-semibold text-ink">
                    Hand-finished in our atelier.
                  </span>{' '}
                  Each piece inspected before dispatch.
                </div>
              </div>
            </div>

            {/* Accordion-style product details */}
            <div className="mt-8 border-t border-ink/10">
              <DetailRow label="Product details">
                <p>
                  {apparel.name} — a {apparel.category.toLowerCase()} cut for the{' '}
                  {occasionLabel(apparel.occasion).toLowerCase()} wardrobe.
                  Hand-finished by the same atelier that shapes our sarees,
                  with the same regard for seam, drape and trim.
                </p>
              </DetailRow>
              <DetailRow label="Care instructions">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Dry clean only for best results.</li>
                  <li>Store folded in muslin, away from direct sunlight.</li>
                  <li>Iron on reverse, low heat, no steam over zari.</li>
                </ul>
              </DetailRow>
              <DetailRow label="Shipping &amp; returns">
                <p>
                  Ships from our Chennai atelier within 2 business days.
                  Insured delivery across India (free) and worldwide (tracked).
                  Returns accepted within 7 days of delivery if unworn, with
                  tags and original packaging.
                </p>
              </DetailRow>
            </div>
          </FloatIn>
        </div>

        {/* Similar pieces — horizontal carousel with prev/next arrows */}
        {similar.length > 0 && (
          <SimilarRail
            apparel={apparel}
            similar={similar}
          />
        )}

        {/* Customer Reviews — placeholder empty state until the reviews
            backend lands. Matches the sarees product detail layout. */}
        <CustomerReviews />
      </div>

      <ApparelsSizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        product={{
          name: apparel.name,
          image: apparel.image,
          mrp: apparel.mrp,
          category: apparel.category,
        }}
      />
    </div>
  );
}

function SimilarRail({
  apparel,
  similar,
}: {
  apparel: Apparel;
  similar: Apparel[];
}) {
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
    const card = el.querySelector('[data-rail-card]') as HTMLElement | null;
    const step = (card?.offsetWidth ?? 240) + 16;
    el.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
  };

  return (
    <FloatIn as="section" className="mt-16 lg:mt-20">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink">
          Similar Products
        </h2>
        <div className="flex items-center gap-4">
          <Link
            href={categoryHref(apparel.category)}
            className="text-sm font-semibold text-ink hover:text-maroon transition-colors underline underline-offset-4"
          >
            View all {apparel.category.toLowerCase()}s
          </Link>
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={!canPrev}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-maroon-deep hover:text-ivory disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ‹
            </button>
            <button
              type="button"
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
        className="flex gap-4 md:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
      >
        {similar.map((p) => (
          <div
            key={p.id}
            data-rail-card
            className="shrink-0 w-[180px] md:w-[210px] lg:w-[230px] snap-start"
          >
            <SimilarCard apparel={p} />
          </div>
        ))}
      </div>
    </FloatIn>
  );
}

function CustomerReviews() {
  return (
    <FloatIn as="section" className="mt-16 lg:mt-20">
      <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink text-center mb-8">
        Customer Reviews
      </h2>
      <div className="max-w-3xl mx-auto border border-ink/10 bg-white rounded-sm p-5 md:p-7 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                width={18}
                height={18}
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-ink/20"
                aria-hidden
              >
                <path d="m12 2 2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1L12 2Z" />
              </svg>
            ))}
          </div>
          <span className="text-sm text-ink/70">Be the first to write a review</span>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center bg-ink text-ivory px-6 py-3 text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-maroon-deep transition-colors"
        >
          Write a Review
        </button>
      </div>
    </FloatIn>
  );
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-4 text-left text-sm font-semibold text-ink hover:text-maroon transition-colors"
        aria-expanded={open}
      >
        <span>{label}</span>
        <span className={`transition-transform duration-200 ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      {open && (
        <div className="pb-5 text-sm text-ink/75 leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}

function SimilarCard({ apparel }: { apparel: Apparel }) {
  const discount = apparelDiscount(apparel);
  return (
    <Link
      href={`/apparels/shop/${apparel.id}`}
      className="group block bg-white"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-bone rounded-sm">
        <Image
          src={apparel.image}
          alt={apparel.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          style={{ objectPosition: '50% 20%' }}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {discount > 0 && (
          <div className="absolute top-2.5 right-2.5 bg-maroon-deep text-ivory px-2 py-1 text-[0.65rem] font-bold rounded-sm">
            {discount}% OFF
          </div>
        )}
        <WishlistButton
          productId={apparel.id}
          className="absolute bottom-2.5 right-2.5 w-9 h-9"
          size={14}
        />
      </div>
      <div className="pt-3 px-1">
        <div className="text-[0.7rem] text-ink/55 font-medium mb-1 uppercase tracking-wide">
          {apparel.category}
        </div>
        <h3 className="text-sm font-medium text-ink leading-tight line-clamp-2 min-h-[2.5em] group-hover:text-maroon transition-colors mb-2">
          {apparel.name}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-bold text-ink tabular-nums">
            {formatApparelPrice(apparel.price)}
          </span>
          {apparel.mrp > apparel.price && (
            <span className="text-xs text-ink/45 line-through tabular-nums">
              {formatApparelPrice(apparel.mrp)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function categoryHref(category: Apparel['category']): string {
  switch (category) {
    case 'Kurta':
      return '/apparels/kurtas';
    case 'Lehenga':
      return '/apparels/lehengas';
    case 'Anarkali':
    case 'Churidar':
    case 'Sharara':
      return '/apparels/salwar-suits';
  }
}

function occasionLabel(o: Apparel['occasion']): string {
  switch (o) {
    case 'everyday':
      return 'Everyday';
    case 'festive':
      return 'Festive';
    case 'bridal':
      return 'Bridal';
  }
}

function IconTruck() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-maroon mt-0.5 shrink-0" aria-hidden>
      <path d="M3 7h13l3 4v6h-3" />
      <path d="M3 7v10h3" />
      <circle cx="8" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function IconReturn() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-maroon mt-0.5 shrink-0" aria-hidden>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-maroon mt-0.5 shrink-0" aria-hidden>
      <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
