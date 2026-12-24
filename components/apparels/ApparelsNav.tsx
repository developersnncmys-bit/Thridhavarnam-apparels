'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useShop } from '@/lib/shop-store';
import { useCartDrawer } from '@/lib/cart-drawer';
import { useScrollLock } from '@/lib/scroll-lock';
import AccountMenu from '@/components/auth/AccountMenu';
import PromoStrip, { type Msg } from '@/components/PromoStrip';

// Apparel-specific promo copy — swapped in for the sarees defaults so
// the top strip reads to the apparels audience while reusing the same
// fade-rotate animation.
const APPAREL_PROMO_MESSAGES: Msg[] = [
  { icon: 'truck', text: 'Free shipping across India' },
  { icon: 'globe', text: 'Insured worldwide delivery' },
  { icon: 'shirt', text: 'Hand-finished designer apparels' },
  { icon: 'hand', text: 'Made for today, cut for tradition' },
];

type NavLink = { href: string; label: string; accent?: 'maroon' };

const CATEGORY_LINKS: NavLink[] = [
  { href: '/apparels', label: 'Home' },
  { href: '/apparels/shop', label: 'New In', accent: 'maroon' },
  { href: '/apparels/kurtas', label: 'Kurtas' },
  { href: '/apparels/lehengas', label: 'Lehengas' },
  { href: '/apparels/salwar-suits', label: 'Salwar Suits' },
];

// Mobile drawer still surfaces occasion shortcuts for discoverability —
// just the busy desktop row is gone.
const DRAWER_OCCASIONS: NavLink[] = [
  { href: '/apparels/shop?tier=bridal', label: 'Bridal' },
  { href: '/apparels/shop?tier=festive', label: 'Festive' },
  { href: '/apparels/shop?tier=everyday', label: 'Everyday' },
];

function isActive(href: string, pathname: string): boolean {
  const [path] = href.split('?');
  return pathname === path;
}

export default function ApparelsNav() {
  const pathname = usePathname();
  const { cartCount, wishlistCount, hydrated } = useShop();
  const { openCart } = useCartDrawer();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useScrollLock(menuOpen);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 inset-x-0 z-40 transition-shadow duration-300 bg-ivory no-pattern',
        scrolled && 'shadow-[0_1px_0_rgba(77,0,21,0.08)]',
      )}
    >
      {/* Promo strip — reuses the sarees rotating-message component with
          apparel-specific copy. */}
      <PromoStrip messages={APPAREL_PROMO_MESSAGES} />

      {/* Main row — same grid structure as sarees Nav */}
      <div className="border-b border-ink/10">
        <div className="max-w-[1720px] mx-auto px-6 lg:px-10 py-2 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
          {/* Left: Find a Store + mobile hamburger. Occasion shortcuts
              (Bridal/Festive/Everyday) live in the sub-row's "Shop by
              occasion" chips and the mobile drawer — removed here to
              keep the desktop row visually calm. */}
          <div className="flex items-center gap-6 min-w-0">
            <Link
              href="/apparels/stores"
              className="group hidden lg:flex items-center gap-1.5 text-sm text-ink hover:text-maroon transition-colors whitespace-nowrap leading-none"
            >
              <span className="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110">
                <IconStore />
              </span>
              <span>Find a Store</span>
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="group lg:hidden text-ink p-1 -ml-1"
            >
              <span className="inline-flex transition-transform duration-300 ease-out group-hover:scale-110">
                {menuOpen ? <IconClose /> : <IconMenu />}
              </span>
            </button>
          </div>

          {/* Centre: brand logo — links to apparels home */}
          <Link
            href="/apparels"
            aria-label="Thridha Varnam Apparels — home"
            className="flex items-center shrink-0 group px-2 sm:px-4"
          >
            <img
              src="/brand/nav.png"
              alt="Thridha Varnam Apparels"
              className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto select-none transition-opacity group-hover:opacity-85"
              draggable={false}
            />
          </Link>

          {/* Right: search + icons */}
          <div className="flex items-center justify-end gap-3 min-w-0">
            <div className="hidden lg:block flex-1 max-w-sm">
              <ApparelsSearchBar />
            </div>

            <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
              <AccountMenu />
              <Link
                href="/apparels/shop?wishlist=1"
                aria-label={`Wishlist (${hydrated ? wishlistCount : 0} items)`}
                className="group relative p-2 text-ink hover:text-maroon transition-colors"
              >
                <span className="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 origin-center">
                  <IconHeart
                    className={clsx(
                      'transition-[fill,stroke] duration-300',
                      hydrated && wishlistCount > 0
                        ? 'fill-maroon stroke-maroon'
                        : 'fill-transparent group-hover:fill-maroon/15',
                    )}
                  />
                </span>
                {hydrated && wishlistCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-maroon text-ivory text-[0.55rem] leading-none rounded-full min-w-4 h-4 px-1 flex items-center justify-center font-bold">
                    {wishlistCount > 99 ? '99+' : wishlistCount}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Bag (${hydrated ? cartCount : 0} items)`}
                className="group relative p-2 text-ink hover:text-maroon transition-colors"
              >
                <span className="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 origin-bottom">
                  <IconBag />
                </span>
                <span className="absolute top-0.5 right-0.5 bg-maroon text-ivory text-[0.55rem] leading-none rounded-full min-w-4 h-4 px-1 flex items-center justify-center font-bold">
                  {hydrated ? (cartCount > 99 ? '99+' : cartCount) : 0}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/tablet search row */}
      <div className="lg:hidden border-b border-ink/10">
        <div className="max-w-[1720px] mx-auto px-6 py-2">
          <ApparelsSearchBar />
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={clsx(
          'fixed inset-0 z-50 lg:hidden transition-opacity duration-300',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        )}
        aria-hidden={!menuOpen}
        data-lenis-prevent
      >
        <div
          className="absolute inset-0 bg-black/55"
          onClick={() => setMenuOpen(false)}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Apparels navigation"
          className={clsx(
            'absolute top-0 left-0 h-full w-[86%] max-w-[340px] bg-maroon-deep text-ivory shadow-2xl flex flex-col transition-transform duration-300 ease-out',
            menuOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-ivory/10 shrink-0">
            <span className="text-[0.75rem] tracking-[0.3em] uppercase text-gold-soft font-semibold">
              Apparels
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="w-9 h-9 flex items-center justify-center text-ivory/85 hover:text-ivory transition-colors"
            >
              <IconClose />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <div className="text-[0.72rem] tracking-[0.3em] uppercase text-ivory/55 font-semibold mb-3">
              Shop by occasion
            </div>
            <nav className="flex flex-col mb-7">
              {DRAWER_OCCASIONS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-semibold tracking-wide uppercase text-ivory py-2.5 border-b border-ivory/10 hover:text-gold transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="text-[0.72rem] tracking-[0.3em] uppercase text-ivory/55 font-semibold mb-3">
              Shop by category
            </div>
            <nav className="flex flex-col mb-7">
              {CATEGORY_LINKS.map((w) => {
                const active = isActive(w.href, pathname);
                return (
                  <Link
                    key={w.href}
                    href={w.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={clsx(
                      'text-sm tracking-[0.1em] uppercase py-2 border-b border-ivory/10 transition-colors',
                      active
                        ? 'text-gold font-bold bg-ivory/[0.06] -mx-5 px-5'
                        : w.accent === 'maroon'
                        ? 'text-gold font-semibold'
                        : 'text-ivory/90 hover:text-gold',
                    )}
                  >
                    {w.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 text-sm text-ivory/85 hover:text-gold transition-colors mb-4"
            >
              ← Back to the house
            </Link>
          </div>
        </aside>
      </div>

      {/* Sub-row — apparels categories */}
      <div className="hidden md:block border-b border-ink/10">
        <div className="max-w-[1720px] mx-auto px-6 lg:px-10">
          <div className="flex items-center [justify-content:safe_center] gap-3 lg:gap-5 py-2 overflow-x-auto no-scrollbar">
            {CATEGORY_LINKS.map((w) => {
              const active = isActive(w.href, pathname);
              const cls = active
                ? 'text-maroon font-semibold'
                : w.accent === 'maroon'
                ? 'text-gold-deep font-semibold hover:text-maroon'
                : 'text-ink/90 hover:text-maroon font-medium';
              return (
                <Link
                  key={w.href}
                  href={w.href}
                  aria-current={active ? 'page' : undefined}
                  className={clsx(
                    'relative text-[0.72rem] tracking-[0.12em] uppercase transition-colors whitespace-nowrap',
                    cls,
                  )}
                >
                  {w.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}

// Typewriter placeholder phrases — cycle across apparels categories so a
// visitor sees a live suggestion of what to search. Mirrors the sarees
// `AnimatedSearchBar` behaviour (lib/AnimatedSearchBar.tsx) but without the
// live product-suggestion dropdown — there are no apparels products in the
// catalogue yet, so submitting just routes to /apparels/shop?q=…
const SEARCH_PHRASES = [
  'Kurtas',
  'Kurta sets',
  'Lehengas',
  'Bridal lehengas',
  'Salwar suits',
  'Anarkalis',
  'Churidars',
  'Festive wear',
];

const TYPE_MS = 70;
const ERASE_MS = 35;
const HOLD_MS = 1400;

function ApparelsSearchBar() {
  const router = useRouter();
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const [placeholder, setPlaceholder] = useState('');
  const phraseRef = useRef(0);
  const charRef = useRef(0);
  const phaseRef = useRef<'typing' | 'holding' | 'erasing'>('typing');
  const timerRef = useRef<number | null>(null);

  const shouldAnimate = !focused && value.length === 0;

  useEffect(() => {
    if (!shouldAnimate) {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    const tick = () => {
      const phrase = SEARCH_PHRASES[phraseRef.current];
      if (phaseRef.current === 'typing') {
        if (charRef.current < phrase.length) {
          charRef.current += 1;
          setPlaceholder(phrase.slice(0, charRef.current));
          timerRef.current = window.setTimeout(tick, TYPE_MS);
        } else {
          phaseRef.current = 'holding';
          timerRef.current = window.setTimeout(tick, HOLD_MS);
        }
      } else if (phaseRef.current === 'holding') {
        phaseRef.current = 'erasing';
        timerRef.current = window.setTimeout(tick, ERASE_MS);
      } else {
        if (charRef.current > 0) {
          charRef.current -= 1;
          setPlaceholder(phrase.slice(0, charRef.current));
          timerRef.current = window.setTimeout(tick, ERASE_MS);
        } else {
          phaseRef.current = 'typing';
          phraseRef.current = (phraseRef.current + 1) % SEARCH_PHRASES.length;
          timerRef.current = window.setTimeout(tick, 250);
        }
      }
    };

    tick();
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [shouldAnimate]);

  const displayPlaceholder = focused
    ? 'Search for apparels…'
    : placeholder
    ? `Search for ${placeholder}`
    : 'Search for apparels…';

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    router.push(`/apparels/shop?q=${encodeURIComponent(q)}`);
  };

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className="flex items-stretch bg-white border border-gray-200 hover:border-gray-300 focus-within:border-gray-400 transition-colors w-full"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={displayPlaceholder}
        aria-label="Search apparels"
        className="flex-1 min-w-0 bg-transparent pl-4 pr-2 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none"
      />
      {value.length > 0 && (
        <button
          type="button"
          aria-label="Clear search"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setValue('')}
          className="shrink-0 w-9 flex items-center justify-center text-gray-500 hover:text-gray-900 focus:outline-none"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
      <button
        type="submit"
        aria-label="Search"
        className="shrink-0 w-12 bg-maroon-deep text-ivory flex items-center justify-center hover:bg-maroon transition-colors"
      >
        <IconSearch />
      </button>
    </form>
  );
}

function IconStore() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

function IconHeart({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M20.8 6.6a5.5 5.5 0 0 0-9-1.7l-.8.8-.8-.8a5.5 5.5 0 1 0-7.8 7.8l8.6 8.5 8.6-8.5a5.5 5.5 0 0 0 1.2-6.1Z" />
    </svg>
  );
}

function IconBag() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 7h14l-1 14H6L5 7Z" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M6 6l12 12M18 6l-12 12" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
