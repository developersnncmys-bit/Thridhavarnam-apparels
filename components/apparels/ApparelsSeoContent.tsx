'use client';

import Link from 'next/link';
import { useState } from 'react';

const POPULAR_SEARCHES = [
  { label: 'Kurta Sets', href: '/apparels/kurtas' },
  { label: 'Bridal Lehenga', href: '/apparels/lehengas' },
  { label: 'Anarkali Suit', href: '/apparels/salwar-suits?category=Anarkali' },
  { label: 'Churidar', href: '/apparels/salwar-suits?category=Churidar' },
  { label: 'Sharara Set', href: '/apparels/salwar-suits?category=Sharara' },
  { label: 'Chanderi Kurta', href: '/apparels/kurtas' },
  { label: 'Zari Lehenga', href: '/apparels/lehengas' },
  { label: 'Silk Kurta', href: '/apparels/kurtas' },
];

const COLORS = ['Red', 'Maroon', 'Gold', 'Ivory', 'Blue', 'Green', 'Pink', 'Yellow', 'Pastel', 'Black'];
const OCCASIONS = ['Bridal', 'Wedding', 'Sangeet', 'Reception', 'Mehndi', 'Festive', 'Everyday'];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How do Thridha Varnam apparels fit?',
    a: 'Our kurtas run true to size with a relaxed cut at the shoulder. Lehenga waistbands are adjustable within a ~2-inch range. Anarkalis and shararas are cut for movement — if you are between sizes, size up.',
  },
  {
    q: 'What fabrics do you use?',
    a: 'Chanderi and mul cottons for everyday kurtas, silk and silk-blends for festive kurtas and anarkalis, raw silk and velvet for bridal lehengas. Every piece is hand-finished — no fused interfacings or machine over-locking.',
  },
  {
    q: 'Can I get a piece custom-sized?',
    a: 'Yes, write to us within 24 hours of ordering with your measurements. Custom sizing adds 4–7 working days to the dispatch window and is non-returnable except for a manufacturing fault.',
  },
  {
    q: 'How do I care for hand-finished apparels?',
    a: 'Dry clean only for silks, zari and embellished pieces. Hand-wash cold for cottons. Store folded in muslin, away from direct sunlight. Iron on reverse, low heat, and never run steam over mirror work or zardozi.',
  },
  {
    q: 'What is your returns policy?',
    a: 'Standard-sized apparels can be returned within 7 days of delivery, unworn with original tags and packaging. Free pickup across India. Custom-sized pieces are final sale.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard-size orders ship within 2 business days. Insured delivery across India (free) in 4–7 days. Worldwide tracked delivery in 7–12 days.',
  },
];

export default function ApparelsSeoContent() {
  return (
    <section className="bg-white border-t border-ink/10">
      <div className="max-w-[1720px] mx-auto px-4 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-xl md:text-2xl font-bold text-ink mb-3">
              Shop Apparels Online at Thridha Varnam
            </h2>
            <div className="space-y-3 text-sm text-ink/75 leading-relaxed max-w-3xl">
              <p>
                Thridha Varnam Apparels offers a curated line of hand-finished kurtas,
                lehengas, anarkalis, churidars and shararas — cut, stitched and
                finished by the same atelier that shapes our sarees. Lightweight
                cottons for everyday ease, silks and zari for festive moments,
                heirloom raw silk and velvet for the bridal wardrobe.
              </p>
              <p>
                Filter the collection by silhouette (kurta, lehenga, salwar), by
                occasion (everyday, festive, bridal), or by price. Save your
                favourites to the wishlist and add to bag in one click. Shipping is
                free and insured across India.
              </p>
            </div>

            <h3 className="text-base font-bold text-ink mt-6 mb-3 uppercase tracking-wide">
              Popular Apparel Categories
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink/75 max-w-3xl">
              <li>
                <strong className="text-ink">Kurta Sets:</strong> Chanderi, mul and
                silk-blend kurtas with matching dupatta and pant or palazzo.
              </li>
              <li>
                <strong className="text-ink">Bridal Lehengas:</strong> Raw silk and
                velvet with hand-done zardozi, zari and mirror work.
              </li>
              <li>
                <strong className="text-ink">Anarkalis &amp; Churidars:</strong>{' '}
                Festive silhouettes in silk and silk-blends, finished with gota
                and bead-work.
              </li>
              <li>
                <strong className="text-ink">Shararas:</strong> Festive
                silk-blend sets with wide-leg flow — a modern take on a classic.
              </li>
            </ul>

            <h3 className="text-base font-bold text-ink mt-6 mb-2 uppercase tracking-wide">
              Frequently Asked Questions
            </h3>
            <div className="border-t border-ink/15">
              {FAQS.map((f, i) => (
                <FaqItem key={i} q={f.q} a={f.a} />
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <Group title="Popular Searches">
              {POPULAR_SEARCHES.map((p) => (
                <Pill key={p.label} href={p.href} label={p.label} />
              ))}
            </Group>
            <Group title="Shop by Colour">
              {COLORS.map((c) => (
                <Pill key={c} href="/apparels/shop" label={c} />
              ))}
            </Group>
            <Group title="Shop by Occasion">
              {OCCASIONS.map((o) => (
                <Pill key={o} href="/apparels/shop" label={o} />
              ))}
            </Group>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-sm font-bold text-ink mb-2 uppercase tracking-wide">{title}</div>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Pill({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-block text-xs font-medium px-3 py-1.5 border border-ink/20 text-ink/80 hover:border-ink hover:bg-ink hover:text-ivory transition-colors"
    >
      {label}
    </Link>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/15">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-3 text-left group"
      >
        <span className="text-sm font-semibold text-ink group-hover:text-maroon transition-colors">
          {q}
        </span>
        <span className={`ml-4 text-xl text-ink/55 transition-transform shrink-0 ${open ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      {open && <p className="pb-3 pr-8 text-sm text-ink/75 leading-relaxed">{a}</p>}
    </div>
  );
}
