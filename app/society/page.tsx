import type { Metadata } from 'next';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import CTABand from '@/components/ui/CTABand';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Aradhana Astro Research Society, Gwalior — Founded by Astro Lion Ashok Bhatnagar',
  description:
    'Registered astrological research society dedicated to KP, Vedic astrology, Tarot, Vastu, and Reiki. Hosted the 1st International Vedic & Modern Astrological Seminar (2020).',
  path: '/society',
});

export default function SocietyPage() {
  return (
    <>
      <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="society-heading">
        <div className="max-w-3xl mx-auto space-y-14">
          <div className="text-center space-y-4">
            <OrnamentalDivider width={160} className="mx-auto" />
            <h1
              id="society-heading"
              className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
            >
              Aradhana Astro Research Society
            </h1>
          </div>

          {/* Intro */}
          <div className="space-y-5">
            <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
              Founded by Astro Lion Ashok Bhatnagar in Gwalior, the Aradhana Astro Research Society
              is a registered organization dedicated to the study, practice, and teaching of astrology.
              The Society is presently led by his daughter, Dr. Aradhana Bhatnagar.
            </p>
            <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
              The Society's work spans three connected areas: ongoing{' '}
              <strong>research</strong> into astrological methods (with particular focus on
              Krishnamurti Paddhati), individual <strong>consultation</strong> for clients seeking
              guidance, and <strong>education</strong> — sharing the discipline with serious students.
            </p>
          </div>

          {/* 2020 Seminar card */}
          <div className="bg-[var(--color-maroon-900)] text-[var(--color-cream-50)] rounded-sm p-8 space-y-4">
            <div className="font-sans text-xs tracking-[0.2em] text-[var(--color-gold-400)] uppercase">
              Landmark Event · 2020
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-[var(--color-gold-400)]">
              1st International Vedic &amp; Modern Astrological Seminar
            </h2>
            <p className="font-sans text-sm text-[var(--color-cream-50)]/80 leading-relaxed">
              Convened under the aegis of the Society, this landmark seminar brought together
              practitioners and scholars across Krishnamurti Paddhati, Tarot, Modern Vastu, Reiki
              Healing, and other allied disciplines.
            </p>
          </div>
        </div>
      </section>
      <CTABand
        heading="Connect with the Society"
        subheading="Reach Dr. Aradhana on WhatsApp to learn more."
      />
    </>
  );
}
