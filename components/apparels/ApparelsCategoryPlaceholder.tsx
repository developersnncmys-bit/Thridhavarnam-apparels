import Link from 'next/link';

export default function ApparelsCategoryPlaceholder({
  eyebrow,
  title,
  blurb,
  backHref = '/apparels',
  backLabel = 'All apparels',
}: {
  eyebrow: string;
  title: string;
  blurb: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <section className="bg-ivory no-pattern">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <div className="eyebrow text-maroon/70 text-[0.6rem] tracking-[0.4em] mb-4">
            {eyebrow}
          </div>
          <h1 className="text-display text-[2.4rem] md:text-[3rem] lg:text-[3.6rem] leading-[1] tracking-tight text-ink mb-5">
            {title}
          </h1>
          <p className="font-sans text-base md:text-lg text-ink/65 leading-relaxed font-light max-w-2xl mx-auto">
            {blurb}
          </p>
        </div>

        <div className="relative border border-ink/10 bg-maroon-deep text-ivory overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none opacity-[0.06]"
            style={{
              backgroundImage: "url('/brand/pattern-title.webp')",
              backgroundRepeat: 'repeat',
              backgroundSize: '280px auto',
            }}
          />
          <div className="relative px-6 md:px-12 py-16 md:py-20 text-center">
            <div className="eyebrow text-[#E0AE6D]/80 text-[0.55rem] tracking-[0.45em] mb-4">
              The collection
            </div>
            <div className="text-display text-2xl md:text-3xl text-ivory mb-3">
              Pieces land here soon.
            </div>
            <p className="font-sans text-sm md:text-base text-ivory/70 max-w-lg mx-auto mb-7">
              Our first {title.toLowerCase()} drop is being finished by
              hand. Check back shortly, or explore the rest of the
              apparels house.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href={backHref}
                className="group inline-flex items-center gap-3 border border-[#E0AE6D]/60 text-ivory px-6 py-3 hover:bg-[#E0AE6D]/10 hover:border-[#E0AE6D] transition-colors"
              >
                <span className="text-base leading-none translate-y-[-1px] transition-transform duration-300 group-hover:-translate-x-1">
                  ←
                </span>
                <span className="eyebrow text-[0.65rem] tracking-[0.4em]">
                  {backLabel}
                </span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-3 text-ivory/75 hover:text-[#F2C99E] transition-colors py-2"
              >
                <span className="eyebrow text-[0.65rem] tracking-[0.4em]">
                  Shop sarees
                </span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
