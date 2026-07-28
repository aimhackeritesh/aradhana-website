import Image from 'next/image';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import { HIGHLIGHTS } from '@/lib/gallery';
import { JUSTDIAL_URL, JUSTDIAL_RANK_CLAIM, INSTAGRAM_URL } from '@/lib/constants';

const [featured, ...rest] = HIGHLIGHTS;

export default function RecognitionHighlights() {
  return (
    <section
      id="recognition"
      className="py-20 px-4 bg-[var(--color-cream-50)] scroll-mt-20"
      aria-labelledby="recognition-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-3">
          <OrnamentalDivider width={200} className="mx-auto" />
          <h2
            id="recognition-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Recognition &amp; Honours
          </h2>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-2xl mx-auto leading-relaxed">
            Felicitated on national and international stages for research and practice in
            Krishnamurti Paddhati astrology.
          </p>
        </div>

        {/* Featured — Sonu Sood */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center mb-12">
          <div className="lg:col-span-2">
            <div className="relative rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/50 shadow-xl mx-auto max-w-sm">
              <Image
                src={featured.src}
                alt={featured.alt}
                width={853}
                height={1280}
                className="w-full h-auto"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>

          <div className="lg:col-span-3 space-y-5 text-center lg:text-left">
            <p className="font-sans text-xs tracking-[0.25em] text-[var(--color-gold-500)] uppercase">
              Featured Honour
            </p>
            <h3 className="font-display text-3xl md:text-4xl text-[var(--color-maroon-900)] leading-tight">
              Felicitated by Sonu Sood
            </h3>
            <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
              Dr. Aradhana Bhatnagar receiving recognition from actor and philanthropist
              Sonu Sood — one of several honours acknowledging her contribution to
              astrological research and public guidance.
            </p>

            {/* Social proof row */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-1">
              {JUSTDIAL_RANK_CLAIM && (
                <a
                  href={JUSTDIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--color-maroon-800)] text-[var(--color-gold-100)] border border-[var(--color-gold-500)]/50 px-5 py-2.5 rounded-sm font-sans text-sm font-medium hover:bg-[var(--color-maroon-900)] transition-colors"
                >
                  <span aria-hidden="true" className="text-[var(--color-gold-400)]">
                    ★
                  </span>
                  {JUSTDIAL_RANK_CLAIM}
                </a>
              )}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--color-gold-500)]/60 bg-[var(--color-gold-100)] text-[var(--color-maroon-900)] px-5 py-2.5 rounded-sm font-sans text-sm font-medium hover:bg-[var(--color-gold-400)]/40 transition-colors"
              >
                Follow on Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Remaining honours */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((img) => (
            <figure
              key={img.id}
              className="rounded-xl overflow-hidden border border-[var(--color-gold-500)]/40 bg-[var(--color-gold-100)]/40"
            >
              <div className="relative aspect-[4/3] bg-[var(--color-gold-100)]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                />
              </div>
              <figcaption className="p-4 font-sans text-sm text-[var(--color-ink-600)] leading-snug">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
