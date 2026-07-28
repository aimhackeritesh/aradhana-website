import Image from 'next/image';
import Link from 'next/link';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';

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

export default function SecretaryCard() {
  return (
    <section
      id="secretary"
      className="py-20 px-4 bg-[var(--color-cream-50)] scroll-mt-20"
      aria-labelledby="secretary-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 space-y-3">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h2
            id="secretary-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Archana Rathore
          </h2>
          <p className="font-display text-xl text-[var(--color-ink-600)] italic">
            Secretary, Aradhana Astro Research Society
          </p>
          <p className="font-sans text-sm text-[var(--color-ink-600)]/80">
            14+ years in Astrology · Acharya · M.A. &amp; Ph.D. in Astrology
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Bio column */}
          <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
            {/* Credentials */}
            <div>
              <p className="font-sans text-xs tracking-[0.2em] text-[var(--color-gold-500)] uppercase mb-3">
                Expertise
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

            <div className="space-y-4 font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
              <p>
                Archana Rathore is the Secretary of <strong>Aradhana Astro Research Society</strong>.
                She brings over <strong>14 years of dedicated professional experience</strong> to the
                field of Astrology. Having completed her <strong>Acharya Certification</strong> and
                earned both an <strong>M.A. in Astrology</strong> and a <strong>Ph.D.</strong>, she
                combines profound academic scholarship with rigorous practical application.
              </p>
              <p>
                She is a recognised expert in{' '}
                <strong>Krishnamurti Paddhati (KP), Nadi Astrology, Numerology, Gemology</strong>,
                and is a respected <strong>spiritual healer</strong>. Her approach bridges the gap
                between ancient wisdom and analytical precision, helping individuals navigate
                life&rsquo;s complexity with clarity and purpose.
              </p>
            </div>

            <Link
              href="/secretary"
              className="inline-block font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
            >
              Read more →
            </Link>
          </div>

          {/* Photo column */}
          <div className="lg:col-span-2 flex flex-col items-center gap-4 order-1 lg:order-2">
            <div className="relative w-64 md:w-72 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/50 shadow-xl">
              <Image
                src="/images/secretary-archana-rathore.jpg"
                alt="Archana Rathore — Secretary, Aradhana Astro Research Society"
                width={288}
                height={360}
                className="w-full h-auto"
              />
            </div>
            {/* Role badge */}
            <div className="bg-[var(--color-maroon-900)] text-[var(--color-gold-400)] border border-[var(--color-gold-500)]/40 rounded-sm px-5 py-3 text-center shadow">
              <p className="font-display text-sm tracking-wide leading-snug">Secretary</p>
              <p className="font-sans text-xs text-[var(--color-gold-100)]/70 mt-0.5">
                Aradhana Astro Research Society
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
