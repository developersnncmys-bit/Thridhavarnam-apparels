'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useScrollLock } from '@/lib/scroll-lock';

type Tab = 'guide' | 'measure';
type Unit = 'inches' | 'cm';

// Reference size chart — matches the standard women's measurement
// grid shown in the designer-site reference. Values in inches.
const SIZE_ROWS: {
  size: string;
  us: string;
  bust: number;
  waist: number;
  hip: number;
  armhole: number;
  uk: number;
}[] = [
  { size: 'XS',  us: 'US 2',  bust: 34,   waist: 28,   hip: 38.5, armhole: 15.5, uk: 6 },
  { size: 'S',   us: 'US 6',  bust: 36,   waist: 30,   hip: 40,   armhole: 16.5, uk: 10 },
  { size: 'M',   us: 'US 10', bust: 38,   waist: 32,   hip: 44,   armhole: 18,   uk: 14 },
  { size: 'L',   us: 'US 12', bust: 39.5, waist: 33.5, hip: 45,   armhole: 18.5, uk: 16 },
  { size: 'XL',  us: 'US 16', bust: 42,   waist: 36,   hip: 48,   armhole: 20,   uk: 20 },
  { size: 'XXL', us: 'US 18', bust: 44,   waist: 39,   hip: 50,   armhole: 21,   uk: 24 },
];

function toCm(inches: number): number {
  return Math.round(inches * 2.54);
}

export default function ApparelsSizeGuideModal({
  open,
  onClose,
  product,
}: {
  open: boolean;
  onClose: () => void;
  product: { name: string; image: string; mrp: number; category: string };
}) {
  const [tab, setTab] = useState<Tab>('guide');
  const [unit, setUnit] = useState<Unit>('inches');

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-0 md:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      data-lenis-prevent
    >
      <button
        type="button"
        aria-label="Close size guide"
        onClick={onClose}
        className="absolute inset-0 bg-black/55"
      />

      <div className="relative bg-white w-full max-w-3xl md:rounded-sm max-h-[95vh] md:max-h-[78vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Tab header */}
        <div className="relative grid grid-cols-2 border-b border-ink/10 shrink-0">
          <button
            type="button"
            onClick={() => setTab('guide')}
            className={`py-5 text-xs md:text-sm font-semibold tracking-[0.25em] uppercase transition-colors ${
              tab === 'guide'
                ? 'text-ink border-b-2 border-ink'
                : 'text-ink/50 hover:text-ink'
            }`}
          >
            Size Guide
          </button>
          <button
            type="button"
            onClick={() => setTab('measure')}
            className={`py-5 text-xs md:text-sm font-semibold tracking-[0.25em] uppercase transition-colors ${
              tab === 'measure'
                ? 'text-ink border-b-2 border-ink'
                : 'text-ink/50 hover:text-ink'
            }`}
          >
            How to Measure
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-ink/55 hover:text-ink"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-5 md:p-7" data-lenis-prevent>
          {tab === 'guide' ? (
            <>
              {/* Product summary */}
              <div className="flex items-center gap-4 border border-ink/10 rounded-sm p-3 md:p-4 mb-6">
                <div className="relative w-14 h-16 shrink-0 overflow-hidden bg-bone rounded-sm">
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="56px"
                    style={{ objectPosition: '50% 20%' }}
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[0.6rem] tracking-[0.3em] uppercase text-ink/55 font-semibold mb-1">
                    Thridha Varnam Apparels
                  </div>
                  <h2 id="size-guide-title" className="text-base font-semibold text-ink truncate">
                    {product.name}
                  </h2>
                  <div className="text-xs text-ink/60 mt-0.5">
                    MRP ₹{new Intl.NumberFormat('en-IN').format(product.mrp)} · Incl. of all taxes
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <div>
                  <div className="text-[0.6rem] tracking-[0.3em] uppercase text-ink/55 font-semibold mb-1">
                    Reference Chart
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-ink">
                    Women&apos;s Size Guide
                  </h3>
                </div>

                {/* Unit toggle */}
                <div className="inline-flex items-center bg-ink/[0.06] rounded-full p-1">
                  <button
                    type="button"
                    onClick={() => setUnit('inches')}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                      unit === 'inches' ? 'bg-ink text-ivory' : 'text-ink/70 hover:text-ink'
                    }`}
                  >
                    Inches
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit('cm')}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                      unit === 'cm' ? 'bg-ink text-ivory' : 'text-ink/70 hover:text-ink'
                    }`}
                  >
                    cm
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto -mx-5 md:-mx-7 px-5 md:px-7">
                <table className="w-full border-collapse text-sm text-ink/85">
                  <thead>
                    <tr className="text-[0.6rem] uppercase tracking-[0.22em] text-ink/55 border-b border-ink/15 bg-ink/[0.025]">
                      <th className="text-left font-bold py-2.5 pl-3 pr-2 w-[72px]">Size</th>
                      <th className="text-center font-bold py-2.5 px-2">US</th>
                      <th className="text-center font-bold py-2.5 px-2">Bust</th>
                      <th className="text-center font-bold py-2.5 px-2">Waist</th>
                      <th className="text-center font-bold py-2.5 px-2">Hip</th>
                      <th className="text-center font-bold py-2.5 px-2">Armhole</th>
                      <th className="text-center font-bold py-2.5 px-2 pr-3">UK</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_ROWS.map((r, i) => {
                      const v = (n: number) =>
                        unit === 'inches' ? (Number.isInteger(n) ? n : n.toFixed(1)) : toCm(n);
                      return (
                        <tr
                          key={r.size}
                          className={`border-b border-ink/10 hover:bg-ink/[0.03] transition-colors ${
                            i % 2 === 1 ? 'bg-ink/[0.015]' : ''
                          }`}
                        >
                          <td className="py-2.5 pl-3 pr-2">
                            <span className="inline-flex items-center justify-center min-w-[44px] h-7 px-2 border border-ink/25 rounded-full text-xs font-semibold text-ink">
                              {r.size}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-center tabular-nums text-ink/70">{r.us}</td>
                          <td className="py-2.5 px-2 text-center tabular-nums font-medium">{v(r.bust)}</td>
                          <td className="py-2.5 px-2 text-center tabular-nums font-medium">{v(r.waist)}</td>
                          <td className="py-2.5 px-2 text-center tabular-nums font-medium">{v(r.hip)}</td>
                          <td className="py-2.5 px-2 text-center tabular-nums font-medium">{v(r.armhole)}</td>
                          <td className="py-2.5 px-2 pr-3 text-center tabular-nums text-ink/70">{r.uk}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <p className="mt-5 text-xs text-ink/60 leading-relaxed">
                A standard size guide for basic body measurements. Some variations
                may apply by garment category. Talk to our stylists at{' '}
                <a href="mailto:care@thridhavarnam.com" className="text-ink font-semibold hover:text-maroon">
                  care@thridhavarnam.com
                </a>{' '}
                or +91 99005 66466.
              </p>
            </>
          ) : (
            <div className="flex items-center justify-center py-2">
              <div className="relative w-full max-w-2xl aspect-[4/3]">
                <Image
                  src="/Apparels/size-chart.png"
                  alt="How to measure — chest/bust, drop waist, hip, and height diagram"
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
