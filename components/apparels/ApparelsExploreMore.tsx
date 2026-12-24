'use client';

import Image from 'next/image';
import Link from 'next/link';

type Block = {
  key: string;
  href: string;
  title: string;
  subtitle: string;
  image: string;
};

const BLOCKS: Block[] = [
  {
    key: 'kurtas',
    href: '/apparels/kurtas',
    title: 'Kurtas',
    subtitle: 'Everyday grace · Studio to street',
    image: '/Apparels/Kurta/Kurta2.png',
  },
  {
    key: 'lehengas',
    href: '/apparels/lehengas',
    title: 'Lehengas',
    subtitle: 'Bridal · Occasion wear',
    image: '/Apparels/Lehengas/Lehenga1.png',
  },
  {
    key: 'salwar-suits',
    href: '/apparels/salwar-suits',
    title: 'Salwar Suits',
    subtitle: 'Anarkalis · Churidars · Shararas',
    image: '/Apparels/Salwar/Salwar1.png',
  },
  {
    key: 'new-in',
    href: '/apparels/shop',
    title: 'New In',
    subtitle: 'Fresh from the atelier',
    image: '/Apparels/Lehengas/l1.png',
  },
];

export default function ApparelsExploreMore() {
  return (
    <section className="bg-white border-t border-ink/10">
      <div className="max-w-[1720px] mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <h2 className="text-base md:text-lg font-bold uppercase tracking-wider text-ink mb-4">
          Explore More
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
          {BLOCKS.map((b) => (
            <Link
              key={b.key}
              href={b.href}
              className="group relative block aspect-[4/3] md:aspect-[5/4] overflow-hidden bg-bone"
            >
              <Image
                src={b.image}
                alt={b.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                style={{ objectPosition: '50% 18%' }}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-y-0 left-0 flex flex-col justify-center pl-6 lg:pl-8 max-w-md text-white">
                <div className="text-lg lg:text-xl font-bold mb-1">{b.title}</div>
                <div className="text-sm text-white/85 mb-2.5">{b.subtitle}</div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase">
                  Shop Now
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
