'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

type Slide = {
  image: string;
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  /** Focal point of the image, e.g. '55% 25%'. Defaults to centre-top. */
  focal?: string;
};

type Props = {
  slides: Slide[];
  /** Auto-advance interval in ms. 0 disables autoplay. Default 6000. */
  interval?: number;
};

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export default function ApparelsHeroCarousel({ slides, interval = 6000 }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number) => {
      const safe = ((next % slides.length) + slides.length) % slides.length;
      setIndex(safe);
    },
    [slides.length],
  );

  // Autoplay — honours prefers-reduced-motion by not kicking off the
  // interval when the user asks for less motion.
  useEffect(() => {
    if (slides.length < 2 || !interval || paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    timerRef.current = window.setTimeout(() => {
      goTo(index + 1);
    }, interval);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [index, interval, paused, slides.length, goTo]);

  return (
    <section
      className="relative w-full h-[88vh] min-h-[460px] sm:min-h-[560px] md:min-h-[640px] max-h-[920px] bg-[#1B0E0A] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Apparels highlights"
    >
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.image + i}
            aria-hidden={!active}
            className="absolute inset-0"
            style={{
              opacity: active ? 1 : 0,
              transition: `opacity 1100ms ${EASE}`,
            }}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              style={{ objectPosition: slide.focal ?? '55% 25%' }}
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(27,14,10,0.92) 0%, rgba(27,14,10,0.72) 35%, rgba(27,14,10,0.2) 65%, rgba(27,14,10,0.0) 100%)',
              }}
            />
            <div className="relative z-10 h-full flex items-center px-6 md:px-14 lg:px-20">
              <div
                className="max-w-xl text-ivory"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? 'translateY(0)' : 'translateY(16px)',
                  transition: `opacity 900ms ${EASE} 200ms, transform 900ms ${EASE} 200ms`,
                }}
              >
                <div className="eyebrow text-[#E0AE6D] text-[0.6rem] tracking-[0.45em] mb-4">
                  {slide.eyebrow}
                </div>
                <h1 className="text-display text-[2.6rem] sm:text-[3.4rem] md:text-[4rem] lg:text-[4.6rem] leading-[0.95] tracking-tight mb-5">
                  {slide.title}
                </h1>
                <p className="font-sans text-base md:text-lg text-ivory/80 leading-relaxed font-light max-w-md">
                  {slide.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}

      {/* Dot indicators — bottom-left so they don't clash with the copy */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 md:bottom-8 left-6 md:left-14 lg:left-20 z-20 flex items-center gap-2.5">
          {slides.map((_, i) => {
            const active = i === index;
            return (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show slide ${i + 1}`}
                aria-current={active}
                className="group p-2 -m-2"
              >
                <span
                  className="block h-[2px] transition-all duration-500"
                  style={{
                    width: active ? '44px' : '18px',
                    backgroundColor: active ? '#E0AE6D' : 'rgba(247,234,217,0.45)',
                  }}
                />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
