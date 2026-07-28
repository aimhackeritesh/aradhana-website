'use client';

import { useState, useCallback, useEffect } from 'react';
import type { GalleryImage } from '@/lib/gallery';

// Each card is CARD_W px wide + CARD_GAP px right margin = SLOT px per item.
// The doubled track is exactly 2× one set; translateX(var(--marquee-dist)) scrolls one full set.
const CARD_W = 260;
const CARD_GAP = 16;
const SLOT = CARD_W + CARD_GAP;

type Props = {
  items: GalleryImage[];
  heading: string;
  subheading?: string;
  /** Duration in seconds for one full cycle. Default: 40 */
  speed?: number;
};

export default function CertificatesCarousel({
  items,
  heading,
  subheading,
  speed = 40,
}: Props) {
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const doubled = [...items, ...items];
  const isOpen = lightboxIdx !== null;

  const close = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(
    () => setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length)),
    [items.length],
  );
  const next = useCallback(
    () => setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Section header */}
      <div className="text-center mb-8 space-y-2">
        <h3 className="font-display text-2xl md:text-3xl text-[var(--color-maroon-900)]">
          {heading}
        </h3>
        {subheading && (
          <p className="font-sans text-sm text-[var(--color-ink-600)] max-w-xl mx-auto">
            {subheading}
          </p>
        )}
      </div>

      {/* Scrolling track */}
      <div
        className="relative overflow-hidden"
        role="region"
        aria-label={heading}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Fade edges so cards blend into the background */}
        <div
          className="absolute inset-y-0 left-0 w-16 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--color-cream-50), transparent)' }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 right-0 w-16 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--color-cream-50), transparent)' }}
          aria-hidden="true"
        />

        <div
          className="flex py-2"
          style={{
            animation: `marquee-scroll ${speed}s linear infinite`,
            animationPlayState: isPaused ? 'paused' : 'running',
            /* Each set is items.length × SLOT px; animate exactly one set width */
            // @ts-expect-error CSS custom property
            '--marquee-dist': `-${items.length * SLOT}px`,
          }}
        >
          {doubled.map((img, idx) => {
            const originalIdx = idx % items.length;
            return (
              <button
                key={`${img.id}-${idx}`}
                onClick={() => setLightboxIdx(originalIdx)}
                aria-label={`View: ${img.caption}`}
                className="flex-none rounded-sm overflow-hidden border border-[var(--color-gold-500)]/20 hover:border-[var(--color-gold-500)]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)] transition-colors group bg-[var(--color-cream-50)]"
                style={{ width: CARD_W, marginRight: CARD_GAP }}
              >
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] bg-[var(--color-gold-100)] flex flex-col items-center justify-center text-center p-4 overflow-hidden">
                  {img.placeholder ? (
                    <>
                      <span className="font-sans text-[10px] text-[var(--color-ink-600)]/40 tracking-widest uppercase">
                        Certificate
                      </span>
                      <span className="font-display text-sm text-[var(--color-maroon-900)]/60 leading-snug mt-1 px-2">
                        {img.caption}
                      </span>
                      <span className="font-sans text-[10px] text-[var(--color-ink-600)]/30 mt-2">
                        {/* TODO: Drop real image at {img.src} */}
                        Image coming soon
                      </span>
                    </>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
                {/* Caption bar */}
                <div className="px-3 py-2 border-t border-[var(--color-gold-500)]/10">
                  <p className="font-sans text-xs text-[var(--color-ink-900)] line-clamp-1 text-left">
                    {img.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-ink-900)]/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={items[lightboxIdx].caption}
          onClick={close}
        >
          <div
            className="relative max-w-3xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={close}
              aria-label="Close"
              className="absolute -top-10 right-0 text-[var(--color-gold-400)] hover:text-white text-2xl font-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)]"
            >
              ✕
            </button>

            {/* Image */}
            <div className="w-full max-h-[70vh] flex items-center justify-center rounded-sm overflow-hidden border border-[var(--color-gold-500)]/30">
              {items[lightboxIdx].placeholder ? (
                <div className="w-full min-h-[40vh] bg-[var(--color-gold-100)] flex flex-col items-center justify-center p-8 text-center">
                  <p className="font-display text-xl text-[var(--color-maroon-900)]/60">
                    {items[lightboxIdx].caption}
                  </p>
                  {/* TODO: Drop real image at {items[lightboxIdx].src} */}
                  <p className="font-sans text-sm text-[var(--color-ink-600)]/50 mt-2">
                    Image coming soon
                  </p>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={items[lightboxIdx].src}
                  alt={items[lightboxIdx].alt}
                  className="max-w-full max-h-[70vh] object-contain"
                />
              )}
            </div>

            <p className="font-display text-lg text-[var(--color-gold-400)] text-center">
              {items[lightboxIdx].caption}
            </p>
            <p className="font-sans text-xs text-[var(--color-cream-50)]/50">
              {lightboxIdx + 1} / {items.length}
            </p>
          </div>

          {/* Prev / Next */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[var(--color-gold-400)] hover:text-white border border-[var(--color-gold-500)]/40 rounded-sm hover:bg-[var(--color-maroon-900)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)]"
          >
            ←
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[var(--color-gold-400)] hover:text-white border border-[var(--color-gold-500)]/40 rounded-sm hover:bg-[var(--color-maroon-900)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)]"
          >
            →
          </button>
        </div>
      )}
    </>
  );
}
