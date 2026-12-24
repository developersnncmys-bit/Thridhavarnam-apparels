'use client';

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useScrollLock } from '@/lib/scroll-lock';
import WishlistButton from '@/components/shop/WishlistButton';
import FloatIn from '@/components/ui/FloatIn';
import ApparelsExploreMore from '@/components/apparels/ApparelsExploreMore';
import ApparelsExpertTips from '@/components/apparels/ApparelsExpertTips';
import ApparelsSeoContent from '@/components/apparels/ApparelsSeoContent';
import {
  APPARELS,
  APPAREL_CATEGORIES,
  APPAREL_OCCASIONS,
  APPAREL_PRICE_BUCKETS,
  apparelDiscount,
  formatApparelPrice,
  type Apparel,
  type ApparelCategory,
  type ApparelOccasion,
} from '@/lib/apparels';

type Sort = 'newest' | 'price-asc' | 'price-desc' | 'rating';

const SORT_LABELS: Record<Sort, string> = {
  newest: 'Newest First',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  rating: 'Top Rated',
};

const PAGE_SIZE = 12;

type FilterState = {
  categories: ApparelCategory[];
  occasions: ApparelOccasion[];
  minPrice: number;
  maxPrice: number;
  q: string;
};

const EMPTY_FILTERS: FilterState = {
  categories: [],
  occasions: [],
  minPrice: 0,
  maxPrice: 0,
  q: '',
};

// Search aliases — keep singular + plural + common synonyms per category/
// occasion so a shopper typing "kurtas", "salwar suits", or "wedding"
// still finds the right pieces. Add to this list when a search comes up
// empty but the shopper's intent is obvious.
const CATEGORY_ALIASES: Record<ApparelCategory, string[]> = {
  Kurta: ['kurta', 'kurtas', 'kurti', 'kurtis', 'tunic'],
  Lehenga: ['lehenga', 'lehengas', 'lehnga', 'ghagra', 'choli'],
  Anarkali: ['anarkali', 'anarkalis', 'salwar', 'salwars', 'suit', 'suits', 'salwar suit', 'salwar suits'],
  Churidar: ['churidar', 'churidars', 'salwar', 'salwars', 'suit', 'suits'],
  Sharara: ['sharara', 'shararas', 'gharara', 'ghararas', 'salwar'],
};

const OCCASION_ALIASES: Record<ApparelOccasion, string[]> = {
  everyday: ['everyday', 'daily', 'casual', 'office', 'work'],
  festive: ['festive', 'festival', 'party', 'celebration', 'diwali', 'sangeet'],
  bridal: ['bridal', 'wedding', 'bride', 'reception', 'marriage'],
};

// Build the haystack once per product rather than per query token.
function apparelHaystack(a: {
  name: string;
  category: ApparelCategory;
  occasion: ApparelOccasion;
}): string {
  const categoryWords = CATEGORY_ALIASES[a.category] ?? [a.category];
  const occasionWords = OCCASION_ALIASES[a.occasion] ?? [a.occasion];
  return [a.name, a.category, a.occasion, ...categoryWords, ...occasionWords]
    .join(' ')
    .toLowerCase();
}

// Lenient token match: direct substring, with plural→singular and
// singular→plural attempts so "kurtas" matches a "Kurta" product and
// vice versa.
function tokenMatches(hay: string, token: string): boolean {
  if (token.length < 2) return hay.includes(token);
  if (hay.includes(token)) return true;
  if (token.endsWith('s') && hay.includes(token.slice(0, -1))) return true;
  if (!token.endsWith('s') && hay.includes(token + 's')) return true;
  return false;
}

// Filler words that carry no shopping intent. Dropping them means
// "lehengas for wedding" and "lehenga wedding" behave identically — the
// customer doesn't need to speak keyword-ese.
const STOP_WORDS = new Set([
  'a', 'an', 'the', 'for', 'with', 'in', 'on', 'at', 'to', 'of',
  'and', 'or', 'but', 'my', 'your', 'our', 'is', 'are', 'was', 'were',
  'from', 'by', 'as', 'that', 'this', 'these', 'those', 'some', 'any',
  'all', 'just', 'need', 'want', 'wanted', 'looking', 'show', 'me',
  'please', 'plz', 'find', 'give', 'something', 'anything', 'new',
]);

// Colour families — typing a hue should surface everything in the same
// family even when the product name uses a different shade word.
// "maroon" → matches a Rani Pink Silk Kurta (red family); "green" →
// matches Jade / Sage / Mehendi / Emerald / Peacock pieces. Keep each
// list in sync with the colour vocabulary used in product names.
const COLOR_FAMILIES: Record<string, string[]> = {
  red: ['red', 'maroon', 'wine', 'crimson', 'ruby', 'scarlet', 'cherry', 'burgundy', 'rani', 'raktarani'],
  maroon: ['maroon', 'wine', 'crimson', 'burgundy', 'ruby', 'red', 'rani', 'raktarani'],
  wine: ['wine', 'maroon', 'crimson', 'burgundy', 'ruby', 'red'],
  crimson: ['crimson', 'maroon', 'wine', 'ruby', 'red'],
  burgundy: ['burgundy', 'maroon', 'wine', 'crimson'],
  pink: ['pink', 'rani', 'blush', 'rose', 'coral', 'peach', 'magenta'],
  rani: ['rani', 'pink', 'magenta', 'rose'],
  blush: ['blush', 'pink', 'rose', 'peach'],
  coral: ['coral', 'pink', 'peach', 'orange'],
  peach: ['peach', 'pink', 'coral', 'blush', 'orange'],
  magenta: ['magenta', 'pink', 'rani', 'purple', 'fuchsia'],
  green: ['green', 'jade', 'mint', 'sage', 'mehendi', 'emerald', 'olive', 'peacock'],
  jade: ['jade', 'green', 'emerald', 'mint'],
  emerald: ['emerald', 'green', 'jade'],
  sage: ['sage', 'green', 'mint', 'olive'],
  mehendi: ['mehendi', 'green', 'olive'],
  mint: ['mint', 'green', 'jade'],
  blue: ['blue', 'indigo', 'teal', 'navy', 'royal', 'peacock'],
  indigo: ['indigo', 'blue', 'navy'],
  teal: ['teal', 'blue', 'peacock'],
  peacock: ['peacock', 'teal', 'blue', 'green'],
  yellow: ['yellow', 'mustard', 'butter', 'gold', 'ochre'],
  mustard: ['mustard', 'yellow', 'ochre', 'gold'],
  white: ['white', 'ivory', 'cream', 'pearl', 'chanderi', 'off-white'],
  ivory: ['ivory', 'white', 'cream', 'pearl'],
  cream: ['cream', 'ivory', 'white', 'pearl', 'off-white'],
  purple: ['purple', 'magenta', 'plum', 'mauve', 'violet', 'wine'],
  orange: ['orange', 'coral', 'peach', 'sunset', 'rust'],
  gold: ['gold', 'bronze', 'zari', 'golden', 'butter', 'mustard'],
  black: ['black', 'onyx', 'charcoal', 'noir'],
  grey: ['grey', 'gray', 'charcoal', 'silver'],
  silver: ['silver', 'grey', 'gray'],
};

// For a single query token, return every substring worth trying against
// the product haystack. Colour tokens expand to their whole family;
// non-colour tokens expand to just themselves.
function expandToken(token: string): string[] {
  return COLOR_FAMILIES[token] ?? [token];
}

function parseFilters(
  params: URLSearchParams,
  defaults: { categories?: ApparelCategory[] } = {},
): FilterState {
  const categoryCsv = params.get('category');
  const occasionCsv = params.get('occasion');
  const validCategories = new Set<ApparelCategory>(APPAREL_CATEGORIES);
  const validOccasions = new Set<ApparelOccasion>(APPAREL_OCCASIONS.map((o) => o.key));

  // URL param wins; falls through to the page's defaults (e.g. the Kurtas
  // route seeds `['Kurta']`) only when the URL has no explicit category
  // filter at all.
  const categories = categoryCsv
    ? (categoryCsv.split(',').filter((c) => validCategories.has(c as ApparelCategory)) as ApparelCategory[])
    : defaults.categories ?? [];
  const occasions = occasionCsv
    ? (occasionCsv.split(',').filter((o) => validOccasions.has(o as ApparelOccasion)) as ApparelOccasion[])
    : [];

  return {
    categories,
    occasions,
    minPrice: Math.max(0, Number(params.get('minPrice')) || 0),
    maxPrice: Math.max(0, Number(params.get('maxPrice')) || 0),
    q: (params.get('q') ?? '').trim(),
  };
}

function writeFilters(params: URLSearchParams, next: FilterState): URLSearchParams {
  const p = new URLSearchParams(params);
  if (next.categories.length) p.set('category', next.categories.join(','));
  else p.delete('category');
  if (next.occasions.length) p.set('occasion', next.occasions.join(','));
  else p.delete('occasion');
  if (next.minPrice > 0) p.set('minPrice', String(next.minPrice));
  else p.delete('minPrice');
  if (next.maxPrice > 0) p.set('maxPrice', String(next.maxPrice));
  else p.delete('maxPrice');
  if (next.q) p.set('q', next.q);
  else p.delete('q');
  return p;
}

export default function ApparelsShopView({
  defaultCategories,
}: {
  defaultCategories?: ApparelCategory[];
} = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(
    () =>
      parseFilters(new URLSearchParams(searchParams.toString()), {
        categories: defaultCategories,
      }),
    [searchParams, defaultCategories],
  );
  const rawSort = searchParams.get('sort');
  const sort: Sort = rawSort && rawSort in SORT_LABELS ? (rawSort as Sort) : 'newest';
  const requestedPage = Math.max(1, parseInt(searchParams.get('page') ?? '', 10) || 1);

  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  useScrollLock(filterDrawerOpen);
  useEffect(() => {
    if (!filterDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filterDrawerOpen]);

  const updateUrl = useCallback(
    (next: URLSearchParams) => {
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router],
  );

  const onFilterChange = useCallback(
    (next: FilterState) => {
      const params = writeFilters(new URLSearchParams(searchParams.toString()), next);
      params.delete('page');
      updateUrl(params);
    },
    [searchParams, updateUrl],
  );

  const onClearFilters = useCallback(() => onFilterChange(EMPTY_FILTERS), [onFilterChange]);

  const onSortChange = useCallback(
    (s: Sort) => {
      const params = new URLSearchParams(searchParams.toString());
      if (s === 'newest') params.delete('sort');
      else params.set('sort', s);
      params.delete('page');
      updateUrl(params);
    },
    [searchParams, updateUrl],
  );

  const gridTopRef = useRef<HTMLDivElement | null>(null);
  const goToPage = useCallback(
    (n: number) => {
      const params = new URLSearchParams(searchParams.toString());
      if (n <= 1) params.delete('page');
      else params.set('page', String(n));
      updateUrl(params);
      requestAnimationFrame(() => {
        gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },
    [searchParams, updateUrl],
  );

  const filtered = useMemo(() => {
    let items = APPARELS.slice();
    if (filters.categories.length) {
      items = items.filter((a) => filters.categories.includes(a.category));
    }
    if (filters.occasions.length) {
      items = items.filter((a) => filters.occasions.includes(a.occasion));
    }
    if (filters.minPrice > 0 || filters.maxPrice > 0) {
      items = items.filter((a) => {
        if (filters.minPrice > 0 && a.price < filters.minPrice) return false;
        if (filters.maxPrice > 0 && a.price >= filters.maxPrice) return false;
        return true;
      });
    }
    if (filters.q) {
      // Normalise punctuation so "size-guide" or "block.print" still splits
      // into useful tokens, drop filler words ("for", "with", "my"…) so
      // conversational phrasing — "lehengas for wedding" — survives, and
      // expand colour tokens to their family so "maroon kurtas" lands on
      // Rani Pink Silk Kurta. Each real token must match SOMEWHERE in the
      // apparel's alias-aware haystack (AND across tokens, OR across each
      // token's expansions).
      const rawTokens = filters.q
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
        .split(/\s+/)
        .filter(Boolean);
      const tokens = rawTokens.filter((t) => !STOP_WORDS.has(t));
      // If the query was pure filler ("for me"), fall back to all tokens
      // so we don't silently return the whole catalog.
      const effectiveTokens = tokens.length ? tokens : rawTokens;
      items = items.filter((a) => {
        const hay = apparelHaystack(a);
        return effectiveTokens.every((t) => {
          const candidates = expandToken(t);
          return candidates.some((c) => tokenMatches(hay, c));
        });
      });
    }
    switch (sort) {
      case 'price-asc':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        items.sort((a, b) => b.rating - a.rating);
        break;
      default:
        items.sort((a, b) => (a.addedOn < b.addedOn ? 1 : -1));
        break;
    }
    const inStock: Apparel[] = [];
    const outOfStock: Apparel[] = [];
    for (const a of items) (a.stock <= 0 ? outOfStock : inStock).push(a);
    return inStock.concat(outOfStock);
  }, [filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const paged = useMemo(
    () => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filtered, page],
  );
  useEffect(() => {
    if (requestedPage > totalPages) {
      const params = new URLSearchParams(searchParams.toString());
      if (totalPages <= 1) params.delete('page');
      else params.set('page', String(totalPages));
      updateUrl(params);
    }
  }, [requestedPage, totalPages, searchParams, updateUrl]);

  const counts = useMemo(() => {
    const category: Record<string, number> = {};
    const occasion: Record<string, number> = {};
    for (const a of APPARELS) {
      category[a.category] = (category[a.category] ?? 0) + 1;
      occasion[a.occasion] = (occasion[a.occasion] ?? 0) + 1;
    }
    return { category, occasion };
  }, []);

  const heading = useMemo(() => {
    if (filters.q) return `Results for “${filters.q}”`;
    if (filters.categories.length === 1) return `${filters.categories[0]}s · New In`;
    if (filters.occasions.length === 1) {
      const occ = APPAREL_OCCASIONS.find((o) => o.key === filters.occasions[0]);
      return `${occ?.label ?? ''} · New In`;
    }
    return 'New In · Apparels';
  }, [filters]);

  const hasPriceFilter = filters.minPrice > 0 || filters.maxPrice > 0;
  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.occasions.length > 0 ||
    hasPriceFilter ||
    !!filters.q;

  const priceChipLabel = (() => {
    if (!hasPriceFilter) return '';
    const { minPrice, maxPrice } = filters;
    if (minPrice > 0 && maxPrice > 0) return `${formatApparelPrice(minPrice)} – ${formatApparelPrice(maxPrice)}`;
    if (maxPrice > 0) return `Under ${formatApparelPrice(maxPrice)}`;
    return `${formatApparelPrice(minPrice)} and above`;
  })();

  const isDefaultBrowse = !hasActiveFilters;

  return (
    <div className="bg-white min-h-screen text-ink">
      {isDefaultBrowse && (
        <FloatIn>
          <NewInHero total={filtered.length} />
        </FloatIn>
      )}

      {/* Page header */}
      <FloatIn delay={80}>
      <header className="border-b border-ink/10 bg-white">
        <div className="max-w-[1720px] mx-auto px-4 lg:px-8 py-4 lg:py-5">
          <nav aria-label="Breadcrumb" className="text-xs text-ink/55 mb-2">
            <Link href="/apparels" className="hover:text-ink">Apparels</Link>
            <span className="mx-1.5">/</span>
            <span className="text-ink">New In</span>
          </nav>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h1 className="font-display text-2xl md:text-3xl text-ink leading-tight">
              {heading}
              <span className="ml-2 text-sm text-ink/55 font-sans font-normal tabular-nums">
                ({filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'})
              </span>
            </h1>
          </div>

          {hasActiveFilters ? (
            <div className="mt-3 flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-ink/55 uppercase tracking-wide mr-1">
                Filtered by:
              </span>
              {filters.q && (
                <FilterChip
                  label={`Search: “${filters.q}”`}
                  onRemove={() => onFilterChange({ ...filters, q: '' })}
                />
              )}
              {filters.categories.map((c) => (
                <FilterChip
                  key={`cat-${c}`}
                  label={c}
                  onRemove={() =>
                    onFilterChange({
                      ...filters,
                      categories: filters.categories.filter((x) => x !== c),
                    })
                  }
                />
              ))}
              {filters.occasions.map((o) => {
                const label = APPAREL_OCCASIONS.find((x) => x.key === o)?.label ?? o;
                return (
                  <FilterChip
                    key={`occ-${o}`}
                    label={label}
                    onRemove={() =>
                      onFilterChange({
                        ...filters,
                        occasions: filters.occasions.filter((x) => x !== o),
                      })
                    }
                  />
                );
              })}
              {hasPriceFilter && (
                <FilterChip
                  label={priceChipLabel}
                  onRemove={() => onFilterChange({ ...filters, minPrice: 0, maxPrice: 0 })}
                />
              )}
              <button
                type="button"
                onClick={onClearFilters}
                className="text-xs font-bold text-maroon hover:underline ml-1 uppercase"
              >
                Clear All
              </button>
            </div>
          ) : null}
        </div>
      </header>
      </FloatIn>

      {/* Sort + filter bar */}
      <div className="border-b border-ink/10 sticky top-0 z-20 bg-white/95 backdrop-blur-sm">
        <div className="max-w-[1720px] mx-auto px-4 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setFilterDrawerOpen(true)}
            className="lg:hidden flex items-center gap-1.5 border border-ink/30 px-3 py-1.5 text-sm font-bold text-ink hover:border-ink"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M3 6h18M6 12h12M10 18h4" strokeLinecap="round" />
            </svg>
            FILTERS
          </button>
          <div className="hidden lg:block text-sm text-ink/70">
            <strong className="text-ink font-bold">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'piece' : 'pieces'}
          </div>

          <div className="flex items-center gap-2 text-sm ml-auto">
            <span className="text-ink/65 hidden sm:inline font-medium">Sort by:</span>
            <SortSelect value={sort} onChange={onSortChange} />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-[1720px] mx-auto px-4 lg:px-8 py-5 lg:py-6">
        <div className="flex gap-6 lg:gap-8 items-start">
          <div className="hidden lg:block w-[260px] shrink-0 sticky top-[180px] max-h-[calc(100vh-200px)] overflow-y-auto overflow-x-hidden pr-1">
            <FilterRail
              filters={filters}
              counts={counts}
              onChange={onFilterChange}
              onClear={onClearFilters}
            />
          </div>

          <div className="flex-1 min-w-0 scroll-mt-20" ref={gridTopRef}>
            {filtered.length === 0 ? (
              <div className="text-center py-16 max-w-md mx-auto">
                <h2 className="text-lg font-bold text-ink mb-2">No pieces match</h2>
                <p className="text-sm text-ink/65 mb-5">
                  Try adjusting your filters to see more apparels.
                </p>
                <button
                  type="button"
                  onClick={onClearFilters}
                  className="inline-block bg-maroon-deep text-ivory px-6 py-2.5 text-sm font-bold uppercase tracking-wide hover:bg-maroon transition-colors rounded-sm"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-6 lg:gap-x-4 lg:gap-y-8">
                  {paged.map((apparel, i) => (
                    <FloatIn
                      key={apparel.id}
                      delay={Math.min(i, 7) * 60}
                      distance={28}
                    >
                      <ApparelCard apparel={apparel} priority={i < 4} />
                    </FloatIn>
                  ))}
                </div>
                <PageNav page={page} totalPages={totalPages} onChange={goToPage} />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <FloatIn delay={60}>
        <TrustStrip />
      </FloatIn>

      {filterDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex" data-lenis-prevent>
          <button
            type="button"
            aria-label="Close filters"
            className="flex-1 bg-black/40 backdrop-blur-sm"
            onClick={() => setFilterDrawerOpen(false)}
          />
          <div className="w-[320px] max-w-[85vw] bg-white h-full overflow-y-auto px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-base font-bold text-ink uppercase tracking-wide">Filters</div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setFilterDrawerOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-ink/55 hover:text-ink"
              >
                ✕
              </button>
            </div>
            <FilterRail
              filters={filters}
              counts={counts}
              onChange={onFilterChange}
              onClear={onClearFilters}
            />
            <button
              type="button"
              onClick={() => setFilterDrawerOpen(false)}
              className="mt-4 w-full bg-maroon-deep text-ivory py-3 text-sm font-bold uppercase tracking-wide hover:bg-maroon transition-colors rounded-sm"
            >              Show {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </button>
          </div>
        </div>
      )}

      {/* Browse-page footer sections — mirror the sarees ShopView bottom:
          cross-category explore, styling tips, and SEO content + FAQ. */}
      <ApparelsExploreMore />
      <ApparelsExpertTips />
      <ApparelsSeoContent />
    </div>
  );
}

function NewInHero({ total }: { total: number }) {
  return (
    <section className="relative w-full h-[42vh] min-h-[340px] max-h-[520px] bg-maroon-deep overflow-hidden">
      {/* Same brand tile as the cream pages (see globals.css .bg-ivory) —
          320px repeat, washed down to ~9% so it reads as a quiet woven
          watermark against the deep maroon field. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(77,0,21,0.91), rgba(77,0,21,0.91)), url('/brand/pattern-title.webp')",
          backgroundRepeat: 'repeat, repeat',
          backgroundSize: 'auto, 320px auto',
        }}
      />
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <div className="max-w-2xl text-ivory">
          <div className="eyebrow text-gold text-[0.6rem] tracking-[0.45em] mb-3">
            Just landed · {total} new pieces
          </div>
          <h1 className="font-display text-[2.4rem] md:text-[3.2rem] lg:text-[3.8rem] leading-[0.95] tracking-tight mb-3">
            New In.
          </h1>
          <p className="font-sans text-sm md:text-base text-ivory/85 leading-relaxed font-light max-w-lg mx-auto">
            Kurtas, lehengas, anarkalis, churidars and shararas — fresh from the
            atelier, hand-finished for the season.
          </p>
        </div>
      </div>
    </section>
  );
}

function FilterRail({
  filters,
  counts,
  onChange,
  onClear,
}: {
  filters: FilterState;
  counts: { category: Record<string, number>; occasion: Record<string, number> };
  onChange: (next: FilterState) => void;
  onClear: () => void;
}) {
  const hasPriceFilter = filters.minPrice > 0 || filters.maxPrice > 0;
  const activeCount =
    filters.categories.length +
    filters.occasions.length +
    (hasPriceFilter ? 1 : 0) +
    (filters.q ? 1 : 0);

  const toggleCategory = (c: ApparelCategory) => {
    onChange({
      ...filters,
      categories: filters.categories.includes(c)
        ? filters.categories.filter((x) => x !== c)
        : [...filters.categories, c],
    });
  };
  const toggleOccasion = (o: ApparelOccasion) => {
    onChange({
      ...filters,
      occasions: filters.occasions.includes(o)
        ? filters.occasions.filter((x) => x !== o)
        : [...filters.occasions, o],
    });
  };
  const setPrice = (min: number, max: number) => {
    const same = filters.minPrice === min && filters.maxPrice === max;
    onChange({ ...filters, minPrice: same ? 0 : min, maxPrice: same ? 0 : max });
  };

  return (
    <div className="text-ink">
      <div className="flex items-center justify-between pb-3 border-b border-ink/15">
        <div className="text-sm font-bold text-ink uppercase tracking-wide">
          Filters {activeCount > 0 && <span className="text-maroon">({activeCount})</span>}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-bold text-maroon hover:underline uppercase"
          >
            Clear
          </button>
        )}
      </div>

      <Section title="Category">
        {APPAREL_CATEGORIES.map((c) => (
          <Check
            key={c}
            label={c}
            checked={filters.categories.includes(c)}
            onChange={() => toggleCategory(c)}
            count={counts.category[c]}
          />
        ))}
      </Section>

      <Section title="Occasion">
        {APPAREL_OCCASIONS.map((o) => (
          <Check
            key={o.key}
            label={o.label}
            checked={filters.occasions.includes(o.key)}
            onChange={() => toggleOccasion(o.key)}
            count={counts.occasion[o.key]}
          />
        ))}
      </Section>

      <Section title="Price">
        {APPAREL_PRICE_BUCKETS.map((b) => {
          const checked = filters.minPrice === b.min && filters.maxPrice === b.max;
          return (
            <Radio
              key={b.id}
              label={b.label}
              checked={checked}
              onChange={() => setPrice(b.min, b.max)}
            />
          );
        })}
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="py-4 border-b border-ink/15">
      <div className="text-sm font-bold text-ink mb-2.5 uppercase tracking-wide">
        {title}
      </div>
      {children}
    </div>
  );
}

function Check({
  label,
  checked,
  onChange,
  count,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  count?: number;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group py-1">
      <span
        className={`w-4 h-4 border flex items-center justify-center transition-colors shrink-0 ${
          checked ? 'border-maroon-deep bg-maroon-deep' : 'border-ink/40 group-hover:border-ink'
        }`}
      >
        {checked && (
          <svg
            width="10"
            height="10"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-ivory"
            aria-hidden
          >
            <path d="M2 6.5 5 9l5-6.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span
        className={`text-sm leading-tight flex-1 ${
          checked ? 'text-ink font-medium' : 'text-ink/75 group-hover:text-ink'
        }`}
      >
        {label}
      </span>
      {typeof count === 'number' && (
        <span className="text-xs text-ink/55 tabular-nums">{count}</span>
      )}
    </label>
  );
}

function Radio({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group py-1">
      <span
        className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
          checked ? 'border-maroon-deep' : 'border-ink/40 group-hover:border-ink'
        }`}
      >
        {checked && <span className="w-2 h-2 rounded-full bg-maroon-deep" />}
      </span>
      <input type="radio" checked={checked} onChange={onChange} className="sr-only" />
      <span
        className={`text-sm leading-tight flex-1 ${
          checked ? 'text-ink font-medium' : 'text-ink/75 group-hover:text-ink'
        }`}
      >
        {label}
      </span>
    </label>
  );
}

function ApparelCard({ apparel, priority }: { apparel: Apparel; priority?: boolean }) {
  const discount = apparelDiscount(apparel);
  const lowStock = apparel.stock > 0 && apparel.stock <= 4;
  const soldOut = apparel.stock <= 0;

  return (
    <Link
      href={`/apparels/shop/${apparel.id}`}
      className="group block bg-white rounded-sm overflow-hidden border border-ink/10 hover:border-ink/30 transition-colors"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-bone">
        <Image
          src={apparel.image}
          alt={apparel.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
          style={{ objectPosition: '50% 20%' }}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {lowStock && (
            <span className="bg-maroon text-ivory px-2 py-1 text-[0.6rem] font-bold uppercase tracking-wider rounded-sm">
              Only {apparel.stock} Left
            </span>
          )}
          {apparel.flags.includes('new') && !lowStock && (
            <span className="bg-maroon-deep text-ivory px-2 py-1 text-[0.6rem] font-bold uppercase tracking-wider rounded-sm">
              New In
            </span>
          )}
          {apparel.flags.includes('bestseller') && (
            <span className="bg-gold-deep text-ivory px-2 py-1 text-[0.6rem] font-bold uppercase tracking-wider rounded-sm">
              Bestseller
            </span>
          )}
        </div>

        {discount > 0 && (
          <div className="absolute top-2.5 right-2.5 bg-peacock text-ivory px-2 py-1 text-[0.6rem] font-bold rounded-sm">
            {discount}% OFF
          </div>
        )}

        <WishlistButton
          productId={apparel.id}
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

        {soldOut && (
          <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
            <span className="bg-ink text-ivory px-3 py-1.5 text-xs font-bold uppercase tracking-widest">
              Sold Out
            </span>
          </div>
        )}
      </div>

      <div className="p-3 md:p-3.5">
        <div className="text-[0.7rem] text-ink/55 font-medium mb-1 lowercase">
          {apparel.category}
        </div>
        <h3 className="text-sm font-semibold text-ink leading-snug line-clamp-1 mb-2">
          {apparel.name}
        </h3>
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center gap-1 bg-bone text-ink px-1.5 py-0.5 rounded-sm">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gold-deep"
              aria-hidden
            >
              <path d="m12 2 2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1L12 2Z" />
            </svg>
            <span className="text-[0.7rem] font-semibold">{apparel.rating.toFixed(1)}</span>
          </div>
          <span className="text-[0.7rem] text-ink/55">({apparel.reviews})</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-ink tabular-nums">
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

function PageNav({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (n: number) => void;
}) {
  if (totalPages <= 1) return null;
  const windowed: number[] = [...new Set([1, totalPages, page, page - 1, page + 1])]
    .filter((n) => n >= 1 && n <= totalPages)
    .sort((a, b) => a - b);

  return (
    <nav
      aria-label="Shop pagination"
      className="mt-8 lg:mt-10 flex items-center justify-center gap-2 flex-wrap text-sm"
    >
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="px-3 py-1.5 border border-ink/30 font-semibold text-ink hover:border-ink disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-ink/30 rounded-sm"
      >
        ‹ Prev
      </button>
      {windowed.map((n, i) => {
        const gap = i > 0 && n - windowed[i - 1] > 1;
        return (
          <Fragment key={n}>
            {gap && <span aria-hidden className="px-1 text-ink/55">…</span>}
            <button
              type="button"
              onClick={() => onChange(n)}
              aria-current={n === page ? 'page' : undefined}
              className={
                n === page
                  ? 'min-w-[2.25rem] px-3 py-1.5 bg-maroon-deep text-ivory font-bold rounded-sm'
                  : 'min-w-[2.25rem] px-3 py-1.5 border border-ink/30 font-semibold text-ink hover:border-ink rounded-sm'
              }
            >
              {n}
            </button>
          </Fragment>
        );
      })}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="px-3 py-1.5 border border-ink/30 font-semibold text-ink hover:border-ink disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-ink/30 rounded-sm"
      >
        Next ›
      </button>
    </nav>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 bg-bone border border-ink/20 px-2 py-1 text-xs font-medium text-ink">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter ${label}`}
        className="text-ink/55 hover:text-maroon text-base leading-none ml-0.5"
      >
        ×
      </button>
    </span>
  );
}

function SortSelect({ value, onChange }: { value: Sort; onChange: (s: Sort) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center justify-between gap-2 bg-white border border-ink/30 pl-3 pr-3 py-1.5 text-sm font-semibold text-ink hover:border-ink cursor-pointer focus:outline-none focus:border-ink min-w-[160px]"
      >
        <span className="truncate">{SORT_LABELS[value]}</span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={`text-ink/55 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        >
          <path d="M3 4.5 6 8l3-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-1 min-w-[180px] bg-white border border-ink/15 shadow-lg z-30 py-1"
        >
          {(Object.keys(SORT_LABELS) as Sort[]).map((s) => {
            const selected = s === value;
            return (
              <li key={s}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(s);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                    selected
                      ? 'bg-bone font-semibold text-ink'
                      : 'text-ink/80 hover:bg-bone'
                  }`}
                >
                  {SORT_LABELS[s]}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function TrustStrip() {
  const promises = [
    { title: 'Free Shipping', body: 'Across India, no minimum' },
    { title: 'Insured Delivery', body: 'Tracked and signed worldwide' },
    { title: 'Easy Returns', body: '7-day no-question returns' },
    { title: 'Secure Checkout', body: 'Cards · UPI · Net banking' },
  ];
  return (
    <section className="bg-bone border-t border-ink/10">
      <div className="max-w-[1720px] mx-auto px-6 lg:px-10 py-6 md:py-7">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-4">
          {promises.map((p, i) => (
            <div
              key={p.title}
              className={`px-2 ${
                i < promises.length - 1 ? 'md:border-r md:border-ink/10' : ''
              }`}
            >
              <div className="text-[0.78rem] font-semibold text-ink leading-tight">
                {p.title}
              </div>
              <div className="text-[0.65rem] text-ink/60 mt-0.5">{p.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
