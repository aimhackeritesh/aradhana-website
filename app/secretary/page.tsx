import type { Metadata } from 'next';
import Image from 'next/image';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import CTABand from '@/components/ui/CTABand';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Archana Rathore — Secretary, Aradhana Astro Research Society',
  description:
    'Archana Rathore — Secretary of Aradhana Astro Research Society. 14+ years in Astrology, Acharya, M.A. and Ph.D. Expert in KP, Nadi Astrology, Numerology, Gemology, and spiritual healing.',
  path: '/secretary',
});

const CREDENTIALS = [
  'Acharya Certification',
  'M.A. in Astrology',
  'Ph.D. in Astrology',
  'Krishnamurti Paddhati (KP) Expert',
  'Nadi Astrology',
  'Numerology',
  'Gemologist',
  'Spiritual Healer',
];

export default function SecretaryPage() {
  return (
    <>
      {/* Dark hero header */}
      <section className="py-16 px-4 bg-[var(--color-maroon-900)] text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="font-sans text-xs tracking-[0.3em] text-[var(--color-gold-500)] uppercase">
            Secretary
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-[var(--color-gold-100)] leading-tight">
            Archana Rathore
          </h1>
          <p className="font-display text-xl text-[var(--color-gold-400)] italic">
            Aradhana Astro Research Society (Regd.), Gwalior
          </p>
          <p className="font-sans text-sm text-[var(--color-cream-50)]/60 pt-1">
            14+ years in Astrology · Acharya · M.A. &amp; Ph.D. in Astrology
          </p>
        </div>
      </section>

      {/* Full profile section */}
      <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="secretary-page-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <OrnamentalDivider width={160} className="mx-auto" />
            <h2
              id="secretary-page-heading"
              className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
            >
              Archana Rathore
            </h2>
            <p className="font-display text-xl text-[var(--color-ink-600)] italic">
              Secretary, Aradhana Astro Research Society
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Bio column */}
            <div className="lg:col-span-3 space-y-8 order-2 lg:order-1">
              {/* Expertise strip */}
              <div>
                <p className="font-sans text-xs tracking-[0.2em] text-[var(--color-gold-500)] uppercase mb-3">
                  Expertise &amp; Qualifications
                </p>
                <div className="flex flex-wrap gap-2">
                  {CREDENTIALS.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-gold-500)]/50 bg-[var(--color-gold-100)] text-[var(--color-maroon-900)] font-sans text-xs tracking-wide rounded-sm"
                    >
                      <span aria-hidden="true" className="text-[var(--color-gold-500)]">★</span>
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Biography */}
              <div className="space-y-5 font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
                <p>
                  Archana Rathore is the Secretary of{' '}
                  <strong>Aradhana Astro Research Society (Regd.), Gwalior</strong>. She brings over{' '}
                  <strong>14 years of dedicated professional experience</strong> to the field of
                  Astrology. Having completed her <strong>Acharya Certification</strong> and earned both
                  an <strong>M.A. in Astrology</strong> and a <strong>Ph.D.</strong>, she combines
                  profound academic scholarship with rigorous practical application.
                </p>
                <p>
                  She is a recognised expert in{' '}
                  <strong>Krishnamurti Paddhati (KP), Nadi Astrology, Numerology, Gemology</strong>, and
                  is a respected <strong>spiritual healer</strong>. Her approach bridges the gap between
                  ancient wisdom and analytical precision, helping individuals navigate life&rsquo;s
                  complexity with clarity and purpose.
                </p>
                <p>
                  As Secretary of the Society, Archana Rathore plays a pivotal role in shaping its
                  educational programmes and outreach. Her deep knowledge of multiple astrological
                  systems ensures that every student and client of the Society receives guidance grounded
                  in both tradition and rigorous scholarship.
                </p>
              </div>
            </div>

            {/* Photo column */}
            <div className="lg:col-span-2 flex flex-col items-center gap-6 order-1 lg:order-2">
              <div className="relative w-64 md:w-72 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/50 shadow-xl">
                <Image
                  src="/images/secretary-archana-rathore.jpg"
                  alt="Archana Rathore — Secretary, Aradhana Astro Research Society"
                  width={288}
                  height={360}
                  className="w-full h-auto"
                  priority
                />
              </div>

              {/* Role badge */}
              <div className="bg-[var(--color-maroon-900)] text-[var(--color-gold-400)] border border-[var(--color-gold-500)]/40 rounded-sm px-6 py-4 text-center shadow w-full max-w-[288px]">
                <p className="font-display text-base tracking-wide leading-snug">Secretary</p>
                <p className="font-sans text-xs text-[var(--color-gold-100)]/70 mt-1">
                  Aradhana Astro Research Society (Regd.)
                </p>
                <p className="font-sans text-xs text-[var(--color-gold-100)]/50 mt-0.5">
                  Gwalior, Madhya Pradesh
                </p>
              </div>

              {/* Credential highlight */}
              <div className="w-full max-w-[288px] border border-[var(--color-gold-500)]/30 bg-[var(--color-gold-100)] rounded-sm px-4 py-4 space-y-2">
                <p className="font-sans text-xs tracking-[0.15em] text-[var(--color-gold-500)] uppercase text-center">
                  Academic Credentials
                </p>
                {['Acharya Certification', 'M.A. in Astrology', 'Ph.D. in Astrology'].map((deg) => (
                  <p key={deg} className="font-sans text-xs text-[var(--color-maroon-900)] text-center leading-relaxed">
                    {deg}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="Consult with Our Team"
        subheading="Connect with the Aradhana Astro Research Society for expert astrological guidance."
      />
    </>
  );
}
