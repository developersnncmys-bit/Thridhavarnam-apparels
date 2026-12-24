'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useShop } from '@/lib/shop-store';
import { useLoginModal } from '@/lib/login-modal';
import { useAuth } from '@/lib/auth';
import WishlistButton from '@/components/shop/WishlistButton';
import {
  getApparelProduct as getStandInProduct,
  type ApparelProduct,
} from '@/lib/apparels-catalog';
import {
  APPARELS,
  apparelDiscount,
  formatApparelPrice,
} from '@/lib/apparels';

function resolveApparel(id: string): ApparelProduct | undefined {
  // Prefer the home-page stand-in catalog (apparel-*), fall back to the
  // real /apparels/shop catalog (ap-*).
  const standIn = getStandInProduct(id);
  if (standIn) return standIn;
  const real = APPARELS.find((a) => a.id === id);
  if (!real) return undefined;
  return {
    id: real.id,
    href: real.href,
    name: real.name,
    category: real.category,
    image: real.image,
    price: formatApparelPrice(real.price),
    mrp: real.mrp > real.price ? formatApparelPrice(real.mrp) : undefined,
    discount: apparelDiscount(real),
  };
}

function isAnyApparelId(id: string): boolean {
  return id.startsWith('apparel-') || id.startsWith('ap-');
}

export default function ApparelsWishlistView() {
  const { wishlist, hydrated, clearWishlist } = useShop();
  const { openLogin } = useLoginModal();
  const { user, hydrated: authHydrated } = useAuth();
  const [shareNotice, setShareNotice] = useState<string | null>(null);

  const items = wishlist
    .filter(isAnyApparelId)
    .map((id) => resolveApparel(id))
    .filter((p): p is ApparelProduct => Boolean(p));

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    const title = 'My Thridha Varnam apparels wishlist';
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
    } catch {
      /* user cancelled — fall through to copy */
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareNotice('Link copied to clipboard');
      setTimeout(() => setShareNotice(null), 2200);
    } catch {
      setShareNotice('Could not copy — long-press to copy the URL');
      setTimeout(() => setShareNotice(null), 2800);
    }
  };

  return (
    <div className="bg-ivory min-h-screen text-ink">
      <div className="max-w-[1720px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
        <h1 className="text-center font-display text-4xl md:text-5xl font-semibold tracking-tight text-ink">
          Wishlist
        </h1>

        {!hydrated ? (
          <GridSkeleton />
        ) : items.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {authHydrated && !user && (
              <p className="mt-6 text-center text-sm md:text-base text-ink/70">
                To save your wishlist please{' '}
                <button
                  type="button"
                  onClick={() => openLogin()}
                  className="underline underline-offset-4 text-ink hover:text-maroon transition-colors"
                >
                  login
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={() => openLogin()}
                  className="underline underline-offset-4 text-ink hover:text-maroon transition-colors"
                >
                  sign up
                </button>
                .
              </p>
            )}

            <div className="mt-6 flex items-center justify-center gap-7 flex-wrap text-sm text-ink/85">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 hover:text-maroon transition-colors"
              >
                <IconShare />
                Share wishlist
              </button>
              <button
                type="button"
                onClick={clearWishlist}
                className="inline-flex items-center gap-2 hover:text-maroon transition-colors"
              >
                <IconClose />
                Clear wishlist
              </button>
            </div>

            {shareNotice && (
              <p className="mt-3 text-center text-xs text-maroon" role="status">
                {shareNotice}
              </p>
            )}

            <div className="mt-12 lg:mt-14 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-12">
              {items.map((p) => (
                <WishlistCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function WishlistCard({ product }: { product: ApparelProduct }) {
  return (
    <Link href={product.href} className="group block bg-white">
      <div className="relative aspect-[4/5] overflow-hidden bg-bone rounded-sm">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 46vw, (max-width: 768px) 32vw, (max-width: 1280px) 23vw, 18vw"
          style={{ objectPosition: '50% 20%' }}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.discount && product.discount > 0 && (
          <div className="absolute top-2.5 right-2.5 bg-maroon-deep text-ivory px-2 py-1 text-[0.65rem] font-bold rounded-sm">
            {product.discount}% OFF
          </div>
        )}
        <WishlistButton
          productId={product.id}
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
          {product.category}
        </div>
        <div className="text-sm font-medium text-ink leading-tight line-clamp-2 min-h-[2.5em] group-hover:text-maroon transition-colors">
          {product.name}
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-ink tabular-nums">
            {product.price}
          </span>
          {product.mrp && (
            <span className="text-xs text-ink/45 line-through tabular-nums">
              {product.mrp}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="text-center pt-10 pb-20 max-w-md mx-auto">
      <p className="text-base md:text-lg text-ink/70">Your wishlist is empty</p>
      <Link
        href="/apparels"
        className="mt-8 inline-block bg-maroon-deep text-ivory px-10 py-3.5 text-sm font-semibold tracking-wide hover:bg-maroon transition-colors"
      >
        Discover more
      </Link>
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="mt-12 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="aspect-[4/5] bg-bone animate-pulse" />
          <div className="h-3 bg-bone w-3/4 animate-pulse" />
          <div className="h-4 bg-bone w-1/2 animate-pulse" />
        </div>
      ))}
    </div>
  );
}

function IconShare() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 16V4" />
      <path d="m7 9 5-5 5 5" />
      <path d="M5 20h14" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}
