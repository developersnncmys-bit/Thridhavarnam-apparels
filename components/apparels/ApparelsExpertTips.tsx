'use client';

type Tip = {
  title: string;
  body: string;
  icon: 'ruler' | 'thread' | 'hanger' | 'sparkle';
};

const TIPS: Tip[] = [
  {
    icon: 'ruler',
    title: 'Find Your Fit',
    body: 'Measure bust, waist and hip relaxed over a thin layer. Our kurtas run true to size; for lehengas, check the waist band range and skirt length twice.',
  },
  {
    icon: 'thread',
    title: 'Hand-Finish Care',
    body: 'Dry clean only for silks and zari pieces. Air-dry cottons away from direct sun, iron on reverse, and never steam over zardozi or mirror work.',
  },
  {
    icon: 'hanger',
    title: 'Store It Right',
    body: 'Fold heirloom pieces in muslin and refold every three months. Hang kurta sets on padded hangers to keep shoulders from creasing.',
  },
  {
    icon: 'sparkle',
    title: 'Styling It Up',
    body: 'A statement maang tikka lifts an anarkali, a potli finishes a lehenga. For kurtas, go belted with a dupatta pleat for a modern silhouette.',
  },
];

export default function ApparelsExpertTips() {
  return (
    <section className="bg-bone border-t border-ink/10">
      <div className="max-w-[1720px] mx-auto px-4 lg:px-8 py-8 lg:py-10">
        <div className="mb-5">
          <h2 className="text-xl md:text-2xl font-bold text-ink mb-2">
            Expert Tips: How to Wear &amp; Care For Your Apparel
          </h2>
          <p className="text-sm text-ink/75 max-w-3xl">
            Little things that make the difference between a piece you wear once
            and one that stays in the wardrobe for a decade.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {TIPS.map((tip) => (
            <article
              key={tip.title}
              className="bg-white border border-ink/10 p-5 hover:border-ink transition-colors"
            >
              <div className="text-maroon mb-3">
                <TipIcon name={tip.icon} />
              </div>
              <h3 className="text-base font-bold text-ink mb-1.5">
                {tip.title}
              </h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                {tip.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TipIcon({ name }: { name: Tip['icon'] }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'ruler':
      return (
        <svg {...common}>
          <path d="M3 17 17 3l4 4L7 21l-4-4Z" />
          <path d="M8 12l2 2M11 9l2 2M14 6l2 2" />
        </svg>
      );
    case 'thread':
      return (
        <svg {...common}>
          <path d="M6 3v6a6 6 0 0 0 12 0V3" />
          <path d="M9 21c0-3 2-4 3-6s-1-3-1-5" />
          <circle cx="12" cy="3" r="1" />
        </svg>
      );
    case 'hanger':
      return (
        <svg {...common}>
          <path d="M12 7V5a2 2 0 1 1 2 2" />
          <path d="M3 17 12 10l9 7v2H3v-2Z" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          <path d="m6 6 2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
        </svg>
      );
  }
}
