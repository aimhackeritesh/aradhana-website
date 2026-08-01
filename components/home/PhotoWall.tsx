import Link from 'next/link';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import { FOUNDER_PHOTOS, EVENTS } from '@/lib/gallery';

/**
 * Every supplied photograph, shown on the home page directly beneath the
 * Justdial / recognition band. The founder's photographs lead, then Society
 * events. Personal portraits are deliberately excluded.
 *
 * Plain <img loading="lazy"> rather than next/image: there are ~47 images here
 * and they are decorative thumbnails linking through to /gallery, so the
 * optimizer round-trip costs more than it saves. Only the first row is eager.
 */
const ALL = [...FOUNDER_PHOTOS, ...EVENTS];

export default function PhotoWall() {
  return (
    <section
      id="photographs"
      className="py-20 px-4 bg-[var(--color-gold-100)] scroll-mt-20"
      aria-labelledby="photowall-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-3">
          <OrnamentalDivider width={200} className="mx-auto" />
          <h2
            id="photowall-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            In Pictures
          </h2>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-2xl mx-auto leading-relaxed">
            Astro Lion Ashok Bhatnagar, the seminars he chaired, and decades of the
            Society&rsquo;s work in Gwalior and beyond.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {ALL.map((img, i) => (
            <Link
              key={img.id}
              href="/gallery"
              className="group relative aspect-square overflow-hidden rounded-sm border border-[var(--color-gold-500)]/30 hover:border-[var(--color-gold-500)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)] transition-colors"
              aria-label={`${img.caption} — view in gallery`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading={i < 4 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--color-ink-900)]/85 to-transparent px-3 pt-6 pb-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                <span className="block font-sans text-[11px] leading-snug text-[var(--color-cream-50)]">
                  {img.caption}
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 bg-[var(--color-maroon-800)] text-[var(--color-gold-100)] border border-[var(--color-gold-500)]/50 px-7 py-3 rounded-sm font-sans text-sm font-medium hover:bg-[var(--color-maroon-900)] transition-colors"
          >
            Open the full gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
