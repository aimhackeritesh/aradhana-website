'use client';

import { useState, useEffect, useCallback } from 'react';
import type { GalleryImage } from '@/lib/gallery';

type Tab = 'highlights' | 'certificates' | 'awards';

type Props = {
  certificates: GalleryImage[];
  awards: GalleryImage[];
  highlights?: GalleryImage[];
};

export default function GallerySection({ certificates, awards, highlights = [] }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>(
    highlights.length > 0 ? 'highlights' : 'certificates'
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images =
    activeTab === 'highlights'
      ? highlights
      : activeTab === 'certificates'
        ? certificates
        : awards;
  const isOpen = lightboxIndex !== null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeLightbox, goPrev, goNext]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* Tab selector */}
      <div className="flex justify-center mb-10" role="tablist" aria-label="Gallery categories">
        {(
          [
            ...(highlights.length > 0
              ? [{ key: 'highlights' as Tab, label: 'Recognition & Honours' }]
              : []),
            { key: 'certificates', label: 'Student Certificates' },
            { key: 'awards', label: "Founder's Honours & Awards" },
          ] as { key: Tab; label: string }[]
        ).map(({ key, label }) => (
          <button
            key={key}
            role="tab"
            aria-selected={activeTab === key}
            aria-controls={`gallery-panel-${key}`}
            id={`gallery-tab-${key}`}
            onClick={() => { setActiveTab(key); setLightboxIndex(null); }}
            className={`px-6 py-3 font-display text-base tracking-wide border-b-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)] ${
              activeTab === key
                ? 'border-[var(--color-gold-500)] text-[var(--color-maroon-900)]'
                : 'border-transparent text-[var(--color-ink-600)] hover:text-[var(--color-maroon-800)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Gallery panel */}
      <div
        id={`gallery-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`gallery-tab-${activeTab}`}
      >
        {activeTab === 'highlights' && (
          <p className="font-sans text-sm text-[var(--color-ink-600)] text-center mb-8 max-w-xl mx-auto">
            Felicitations and honours received by Dr. Aradhana Bhatnagar and the Aradhana Astro Research Society on national and international stages.
          </p>
        )}
        {activeTab === 'certificates' && (
          <p className="font-sans text-sm text-[var(--color-ink-600)] text-center mb-8 max-w-xl mx-auto">
            Certificates awarded to students who successfully completed courses at Aradhana Astro Research Society (Regd.), Gwalior.
          </p>
        )}
        {activeTab === 'awards' && (
          <p className="font-sans text-sm text-[var(--color-ink-600)] text-center mb-8 max-w-xl mx-auto">
            Honorary titles and national recognition received by the late Shri Ashok Kumar Bhatnagar — Jyotishacharya, Jyotish Martand, Jyotish Mahamahopadhyaya, and more.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <button
              key={img.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-[var(--color-gold-500)]/20 hover:border-[var(--color-gold-500)]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)] transition-all"
              aria-label={`View: ${img.caption}`}
            >
              {img.placeholder ? (
                <GalleryPlaceholder label={img.caption} index={idx + 1} type={activeTab} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}
              {/* Caption overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--color-ink-900)]/80 to-transparent px-3 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                <p className="font-sans text-xs text-[var(--color-gold-100)] leading-snug line-clamp-2">
                  {img.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-ink-900)]/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={images[lightboxIndex].caption}
          onClick={closeLightbox}
        >
          {/* Content — stop propagation so clicking image doesn't close */}
          <div
            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              aria-label="Close gallery"
              className="absolute -top-10 right-0 text-[var(--color-gold-400)] hover:text-white text-2xl font-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)]"
            >
              ✕
            </button>

            {/* Image */}
            <div className="w-full max-h-[70vh] flex items-center justify-center rounded-sm overflow-hidden border border-[var(--color-gold-500)]/30">
              {images[lightboxIndex].placeholder ? (
                <GalleryPlaceholder
                  label={images[lightboxIndex].caption}
                  index={lightboxIndex + 1}
                  type={activeTab}
                  large
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={images[lightboxIndex].src}
                  alt={images[lightboxIndex].alt}
                  className="max-w-full max-h-[70vh] object-contain"
                />
              )}
            </div>

            {/* Caption */}
            <p className="font-display text-lg text-[var(--color-gold-400)] text-center">
              {images[lightboxIndex].caption}
            </p>

            {/* Counter */}
            <p className="font-sans text-xs text-[var(--color-cream-50)]/50">
              {lightboxIndex + 1} / {images.length}
            </p>
          </div>

          {/* Prev / Next */}
          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[var(--color-gold-400)] hover:text-white border border-[var(--color-gold-500)]/40 rounded-sm hover:bg-[var(--color-maroon-900)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)]"
          >
            ←
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[var(--color-gold-400)] hover:text-white border border-[var(--color-gold-500)]/40 rounded-sm hover:bg-[var(--color-maroon-900)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)]"
          >
            →
          </button>
        </div>
      )}
    </>
  );
}

function GalleryPlaceholder({
  label,
  index,
  type,
  large,
}: {
  label: string;
  index: number;
  type: Tab;
  large?: boolean;
}) {
  const typeLabel = type === 'certificates' ? 'Certificate' : 'Award';
  return (
    <div
      className={`w-full bg-[var(--color-gold-100)] border border-dashed border-[var(--color-gold-500)]/40 flex flex-col items-center justify-center gap-2 text-center px-4 ${
        large ? 'min-h-[40vh]' : 'aspect-[4/3]'
      }`}
      aria-hidden="true"
    >
      <span className="font-sans text-xs text-[var(--color-ink-600)]/40 tracking-widest uppercase">
        {typeLabel} {index}
      </span>
      <span className="font-display text-sm text-[var(--color-maroon-900)]/50 leading-snug max-w-[200px]">
        {label}
      </span>
      <span className="font-sans text-[10px] text-[var(--color-ink-600)]/30 mt-1">
        Image coming soon
      </span>
    </div>
  );
}
