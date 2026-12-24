import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ApparelsBestSellers from '@/components/apparels/ApparelsBestSellers';
import ApparelsHeroCarousel from '@/components/apparels/ApparelsHeroCarousel';
import ApparelsNewArrivals from '@/components/apparels/ApparelsNewArrivals';
import ApparelsSellingFast from '@/components/apparels/ApparelsSellingFast';
import ApparelsInstagramFeed from '@/components/apparels/ApparelsInstagramFeed';
import BrandVerse from '@/components/home/BrandVerse';
import {
  APPAREL_BESTSELLERS as BESTSELLERS,
  APPAREL_NEW_ARRIVALS as NEW_ARRIVALS,
  APPAREL_SELLING_FAST as SELLING_FAST,
} from '@/lib/apparels-catalog';

export const metadata: Metadata = {
  title: 'Apparels · Thridha Varnam',
  description:
    'Thridha Varnam Apparels — hand-finished kurtas, lehengas, and salwar suits. Tradition, tailored.',
};

// Stand-in imagery — reuses the sarees lifestyle library so the apparels
// landing has the same editorial weight as /home from day one. Swap each
// path once we shoot the real apparels line.
const HERO_SLIDES = [
  {
    image: '/Apparels/banners/Banner1.png',
    eyebrow: 'Introducing · The apparels house',
    title: (
      <>
        Tradition,
        <br />
        tailored.
      </>
    ),
    body:
      'A curated line of kurtas, lehengas and salwar suits — hand-finished with the same craft that shapes our sarees.',
  },
  {
    image: '/Apparels/banners/Banner2.png',
    eyebrow: 'The bridal edit',
    title: (
      <>
        Heirloom-
        <br />
        ready.
      </>
    ),
    body:
      'Lehengas, anarkalis and shararas finished by the atelier for your ceremonies this season.',
  },
];
const CATEGORIES = [
  {
    href: '/apparels/kurtas',
    name: 'Kurtas',
    tagline: 'Kurta sets · everyday grace',
    image: '/Apparels/Kurta/Kurta2.png',
    priceLine: 'From ₹2,900',
  },
  {
    href: '/apparels/lehengas',
    name: 'Lehengas',
    tagline: 'Bridal · occasion wear',
    image: '/Apparels/Lehengas/Lehenga1.png',
    priceLine: 'From ₹24,000',
  },
  {
    href: '/apparels/salwar-suits',
    name: 'Salwar Suits',
    tagline: 'Suit sets · anarkalis',
    image: '/Apparels/Salwar/Salwar1.png',
    priceLine: 'From ₹4,500',
  },
];

// Instagram grid stand-ins — editorial social-proof tiles. First tile
// is the hero (col-span-2 row-span-2). Swap the `likes` counts and
// product bindings once the apparels catalog is on the backend.
const INSTA_TILES = [
  {
    id: 'insta-apparel-1',
    href: '/apparels/kurtas',
    image: '/Apparels/Kurta/Kurta3.png',
    likes: '12.4k',
    caption: 'Ivory Chanderi — the atelier picks for Diwali week.',
    category: 'Kurta',
    productName: 'Ivory Chanderi Kurta Set',
    price: '₹6,900',
    span: 'large' as const,
  },
  {
    id: 'insta-apparel-2',
    href: '/apparels/lehengas',
    image: '/Apparels/Lehengas/Lehenga2.png',
    likes: '8.2k',
    caption: 'Raktarani · the bridal lehenga in full zari.',
    category: 'Lehenga',
    productName: 'Raktarani Bridal Lehenga',
    price: '₹54,000',
  },
  {
    id: 'insta-apparel-3',
    href: '/apparels/salwar-suits',
    image: '/Apparels/Salwar/Salwar2.png',
    likes: '6.7k',
    caption: 'The Mayura anarkali, finished by hand.',
    category: 'Anarkali',
    productName: 'Mayura Anarkali Suit',
    price: '₹12,400',
  },
  {
    id: 'insta-apparel-4',
    href: '/apparels/kurtas',
    image: '/Apparels/Kurta/Kurta4.png',
    likes: '9.1k',
    caption: 'Jade silk — the new everyday kurta.',
    category: 'Kurta',
    productName: 'Jade Silk Kurta',
    price: '₹4,900',
  },
  {
    id: 'insta-apparel-5',
    href: '/apparels/salwar-suits',
    image: '/Apparels/Salwar/Salwar7.png',
    likes: '5.3k',
    caption: 'Chandrika churidar · mirror-work in cream.',
    category: 'Churidar',
    productName: 'Chandrika Churidar Set',
    price: '₹7,200',
  },
];

// Price bucket tiles — mirror the sarees PromoBanner. Href carries
// minPrice/maxPrice so the filter fires once the apparels catalog is
// wired up (currently the shop page is a placeholder).
const PRICE_BUCKETS = [
  {
    label: 'Under ₹3,000',
    subtitle: 'Everyday Kurtas',
    startingPrice: '₹2,400',
    image: '/Apparels/Kurta/Kurta7.png',
    href: '/apparels/shop?maxPrice=3000',
  },
  {
    label: 'Under ₹8,000',
    subtitle: 'Festive Edit',
    startingPrice: '₹4,900',
    image: '/Apparels/Kurta/Kurta5.png',
    href: '/apparels/shop?maxPrice=8000',
  },
  {
    label: 'Under ₹20,000',
    subtitle: 'Occasion Wear',
    startingPrice: '₹12,400',
    image: '/Apparels/Salwar/salwar4.png',
    href: '/apparels/shop?maxPrice=20000',
  },
  {
    label: '₹20,000 & above',
    subtitle: 'Bridal · Couture',
    startingPrice: '₹24,000',
    image: '/Apparels/Lehengas/Lehenga3.png',
    href: '/apparels/shop?minPrice=20000',
  },
];

const PROMISES = [
  {
    title: 'Free Shipping Across India',
    body: 'On every order, no minimum',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 7h13l3 4v6h-3" />
        <path d="M3 7v10h3" />
        <circle cx="8" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    ),
  },
  {
    title: 'Insured Worldwide Delivery',
    body: 'Every parcel tracked and signed for',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Secure Checkout',
    body: 'All major cards · UPI · Net banking',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M3 10h18M7 15h2M12 15h2" />
      </svg>
    ),
  },
];

const REVIEWS = [
  {
    customer: 'Priya M.',
    city: 'New Delhi',
    rating: 5,
    quote:
      'The kurta drapes beautifully — finished with a care you can see on the inside seams.',
    occasion: 'Sangeet',
    productName: 'Ivory Chanderi Kurta Set',
    category: 'Kurta',
    price: '₹6,900',
    image: '/Apparels/Kurta/Kurta3.png',
    href: '/apparels/kurtas',
  },
  {
    customer: 'Lakshmi I.',
    city: 'Chennai',
    rating: 5,
    quote: 'Lehenga arrived perfectly fit, the zari work is what sold it to my mother.',
    occasion: 'Saptapadi',
    productName: 'Raktarani Bridal Lehenga',
    category: 'Lehenga',
    price: '₹54,000',
    image: '/Apparels/Lehengas/Lehenga2.png',
    href: '/apparels/lehengas',
  },
  {
    customer: 'Anushka K.',
    city: 'London',
    rating: 5,
    quote: 'Reached London in 7 days, packed like a gift. The anarkali is a wardrobe staple now.',
    occasion: 'Diwali',
    productName: 'Mayura Anarkali Suit',
    category: 'Anarkali',
    price: '₹12,400',
    image: '/Apparels/Salwar/Salwar2.png',
    href: '/apparels/salwar-suits',
  },
];

export default function ApparelsHomePage() {
  return (
    <>
      {/* ─── Hero carousel ─── */}
      <ApparelsHeroCarousel slides={HERO_SLIDES} />

      {/* ─── Bestsellers — mirrors the sarees BestSellers card rail ─── */}
      <ApparelsBestSellers items={BESTSELLERS} />

      {/* ─── New arrivals — mirrors the sarees Featured card rail ─── */}
      <ApparelsNewArrivals items={NEW_ARRIVALS} />

      {/* ─── The Three Houses — featured categories ─── */}
      <section className="bg-ivory no-pattern py-10 md:py-14 border-t border-ink/10">
        <div className="max-w-[1720px] mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between mb-6 md:mb-8 flex-wrap gap-3">
            <div>
              <div className="eyebrow text-maroon/70 text-[0.6rem] tracking-[0.4em] mb-2">
                The three houses
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink">
                Find your silhouette.
              </h2>
            </div>
            <Link
              href="/apparels/shop"
              className="text-sm font-semibold text-ink hover:text-maroon transition-colors underline underline-offset-4"
            >
              View all apparels
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group relative block aspect-[3/4] overflow-hidden bg-[#1B0E0A]"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectPosition: '50% 20%' }}
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(27,14,10,0.15) 0%, rgba(27,14,10,0.4) 55%, rgba(27,14,10,0.92) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 text-ivory z-10">
                  <div className="eyebrow text-[#F2C99E]/75 text-[0.55rem] tracking-[0.4em] mb-2">
                    {cat.tagline}
                  </div>
                  <div className="text-display text-3xl md:text-4xl leading-tight mb-1">
                    {cat.name}
                  </div>
                  <div className="font-sans text-xs text-ivory/70 mb-3">
                    {cat.priceLine}
                  </div>
                  <span className="inline-flex items-center gap-2 text-[#E0AE6D] text-sm transition-transform duration-300 group-hover:translate-x-1">
                    <span className="eyebrow text-[0.6rem] tracking-[0.35em]">
                      Explore
                    </span>
                    <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Shop by price — mirrors the sarees PromoBanner ─── */}
      <section className="bg-ivory py-10 md:py-14 border-t border-ink/10">
        <div className="max-w-[1720px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between mb-6 md:mb-8 flex-wrap gap-3">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink">
              Shop by price
            </h2>
            <Link
              href="/apparels/shop"
              className="text-sm font-semibold text-ink hover:text-maroon transition-colors underline underline-offset-4"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {PRICE_BUCKETS.map((t) => (
              <Link
                key={t.label}
                href={t.href}
                className="group relative aspect-[3/4] overflow-hidden bg-maroon-deep rounded-sm"
              >
                <Image
                  src={t.image}
                  alt={t.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  style={{ objectPosition: '50% 20%' }}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B0E0A]/90 via-[#1B0E0A]/30 to-transparent" />
                <div className="absolute inset-0 p-5 flex flex-col justify-end text-ivory">
                  <div className="text-xs font-medium text-ivory/75 mb-1 uppercase tracking-wide">
                    {t.subtitle}
                  </div>
                  <div className="text-xl md:text-2xl font-bold leading-tight mb-3">
                    {t.label}
                  </div>
                  <div className="text-xs text-ivory/85 mb-3">
                    Starting at <span className="font-bold tabular-nums">{t.startingPrice}</span>
                  </div>
                  <span className="inline-flex items-center justify-center bg-ivory no-pattern text-ink px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm self-start group-hover:bg-gold transition-colors">
                    Shop Now
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Parallax brand banner ─── */}
      <section className="relative w-full h-[70vh] min-h-[480px] max-h-[760px] overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/Apparels/banners/parallax.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center 70%',
            backgroundAttachment: 'fixed',
          }}
        />
        {/* Gradient skewed to the right so the image stays readable on the
            left while the copy sits legibly on the right. */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(270deg, rgba(27,14,10,0.9) 0%, rgba(27,14,10,0.72) 35%, rgba(27,14,10,0.2) 70%, rgba(27,14,10,0) 100%)',
          }}
        />
        <div className="relative z-10 h-full flex items-center justify-end px-6 md:px-14 lg:px-20">
          <div className="max-w-xl text-ivory text-left">
            <div className="eyebrow text-[#E0AE6D] text-[0.6rem] tracking-[0.45em] mb-4">
              The Thridha Varnam pledge
            </div>
            <h2 className="text-display text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight tracking-tight mb-4">
              Woven by lineage. Cut for today.
            </h2>
            <p className="font-sans text-sm md:text-base text-ivory/80 leading-relaxed font-light">
              Every stitch finished by the hands that know the craft best.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Brand verse — meaning behind the name ─── */}
      <BrandVerse />

      {/* ─── Selling fast — low-stock urgency rail ─── */}
      <ApparelsSellingFast items={SELLING_FAST} />

      {/* ─── Testimonials — mirrors the sarees Testimonials layout ─── */}
      <section className="bg-ivory py-10 md:py-14">
        <div className="max-w-[1720px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between mb-6 md:mb-8 flex-wrap gap-3">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink">
              Top-rated by patrons
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {REVIEWS.map((r) => (
              <Link
                key={r.customer + r.productName}
                href={r.href}
                className="group bg-white block overflow-hidden border border-ink/10 hover:border-ink/30 rounded-sm transition-colors"
              >
                <div className="grid grid-cols-5">
                  <div className="col-span-2 lg:col-span-3 relative aspect-[3/4] bg-bone">
                    <Image
                      src={r.image}
                      alt={r.productName}
                      fill
                      sizes="(max-width: 768px) 40vw, 20vw"
                      style={{ objectPosition: '50% 20%' }}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-ivory/95 no-pattern backdrop-blur-sm px-2 py-1 text-[0.65rem] font-semibold text-ink uppercase tracking-wide rounded-sm">
                      {r.category}
                    </div>
                  </div>

                  <div className="col-span-3 lg:col-span-2 p-3 lg:p-4 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1 bg-bone px-1.5 py-0.5 rounded-sm">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-gold-deep" aria-hidden>
                          <path d="m12 2 2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1L12 2Z" />
                        </svg>
                        <span className="text-[0.7rem] font-bold text-ink">{r.rating}.0</span>
                      </div>
                      <span className="text-[0.65rem] bg-maroon text-ivory px-1.5 py-0.5 rounded-sm font-semibold uppercase tracking-wider">
                        {r.occasion}
                      </span>
                    </div>
                    <p className="text-[0.8rem] text-ink/75 leading-snug line-clamp-4 mb-3 flex-1">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                    <div className="text-[0.7rem] text-ink/60 mb-3 font-medium">
                      — {r.customer} · {r.city}
                    </div>
                    <div className="pt-3 border-t border-ink/10">
                      <h3 className="text-[0.8rem] font-semibold text-ink leading-tight mb-1.5 line-clamp-2 lg:line-clamp-1">
                        {r.productName}
                      </h3>
                      <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1 lg:gap-2">
                        <div className="text-sm font-bold text-ink tabular-nums">
                          {r.price}
                        </div>
                        <span className="text-[0.7rem] font-bold text-maroon group-hover:text-ink transition-colors whitespace-nowrap">
                          Shop Now →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Instagram feed — mirrors the sarees InstagramFeed ─── */}
      <ApparelsInstagramFeed tiles={INSTA_TILES} />

      {/* ─── Worldwide trust bar ─── */}
      <section className="bg-ivory no-pattern border-t border-ink/10">
        <div className="max-w-[1720px] mx-auto px-6 lg:px-10 py-7 md:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-4">
            {PROMISES.map((p, i) => (
              <div
                key={p.title}
                className={`flex items-center gap-3 px-2 ${
                  i < PROMISES.length - 1 ? 'md:border-r md:border-ink/10' : ''
                }`}
              >
                <div className="text-maroon shrink-0">{p.icon}</div>
                <div className="min-w-0">
                  <div className="text-[0.78rem] font-semibold text-ink leading-tight">
                    {p.title}
                  </div>
                  <div className="text-[0.65rem] text-ink/60 mt-0.5">
                    {p.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
