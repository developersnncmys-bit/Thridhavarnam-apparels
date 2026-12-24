'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type FloatInProps = {
  children: ReactNode;
  /** Delay in ms before the float-up kicks off once the section enters view */
  delay?: number;
  /** Distance (px) the content starts below its final resting position */
  distance?: number;
  /** Fraction of the section that must be visible before animating in (0–1) */
  threshold?: number;
  /** Extra classes applied to the outer wrapper */
  className?: string;
  /** Tag used for the outer wrapper — defaults to <div> */
  as?: 'div' | 'section' | 'article';
};

/**
 * Scroll-triggered float-up animation — content starts a few pixels low
 * and fully transparent, then smoothly rises into place the first time it
 * crosses into the viewport. Mirrors the quiet reveal cadence used on
 * https://ironova.webflow.io.
 *
 * Only animates once per mount, so a user scrolling back up doesn't see
 * the same section re-fade.
 * `prefers-reduced-motion: reduce` disables the float entirely — the
 * content renders in its final state immediately.
 */
export default function FloatIn({
  children,
  delay = 0,
  distance = 32,
  threshold = 0.15,
  className = '',
  as: Tag = 'div',
}: FloatInProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement & HTMLElement>}
      className={className}
      style={{
        transform: visible ? 'translate3d(0,0,0)' : `translate3d(0,${distance}px,0)`,
        opacity: visible ? 1 : 0,
        transition:
          'transform 900ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease-out',
        transitionDelay: `${delay}ms`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </Tag>
  );
}
