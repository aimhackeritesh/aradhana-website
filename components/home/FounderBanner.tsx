import Image from 'next/image';
import Link from 'next/link';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';

const FOUNDER_TITLES = [
  'Jyotishacharya',
  'Jyotish Martand',
  'Jyotish Ratna',
  'Jyotish Shiromani',
  'Jyotish Mahamahopadhyaya',
  'Doctor in Law',
];

export default function FounderBanner() {
  return (
    <section
      className="py-20 px-4 bg-[var(--color-maroon-900)]"
      aria-labelledby="founder-banner-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="text-center mb-12 space-y-3">
          {/* Divider tinted for dark background */}
          <div className="opacity-50">
            <OrnamentalDivider width={160} className="mx-auto" />
          </div>
          <p className="font-sans text-xs tracking-[0.25em] text-[var(--color-gold-500)] uppercase">
            Our Founder &amp; Guiding Light
          </p>
          <h2
            id="founder-banner-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-gold-100)] leading-tight"
          >
            AstroLion Ashok Bhatnagar
          </h2>
          <p className="font-display text-lg md:text-xl text-[var(--color-gold-400)] italic">
            Shri Ashok Kumar Bhatnagar &nbsp;·&nbsp; 6 January 1952 — 25 August 2020
          </p>
        </div>

        {/* Founder banner image — full-width landscape */}
        <div className="mb-12 rounded-2xl overflow-hidden ring-2 ring-[var(--color-gold-500)]/40 shadow-2xl max-w-3xl mx-auto">
          <Image
            src="/images/founder-ashok-bhatnagar.jpg"
            alt="AstroLion Ashok Bhatnagar — Founder, Aradhana Astro Research Society"
            width={900}
            height={290}
            className="w-full h-auto"
            priority
          />
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto space-y-6">
            {/* Honorary titles */}
            <div>
              <p className="font-sans text-[10px] tracking-[0.25em] text-[var(--color-gold-500)] uppercase mb-3">
                Honorary Titles
              </p>
              <div className="flex flex-wrap gap-2">
                {FOUNDER_TITLES.map((title) => (
                  <span
                    key={title}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-gold-500)]/40 bg-[var(--color-gold-500)]/10 text-[var(--color-gold-400)] font-sans text-xs tracking-wide rounded-sm"
                  >
                    <span aria-hidden="true" className="text-[var(--color-gold-500)]">
                      ★
                    </span>
                    {title}
                  </span>
                ))}
              </div>
            </div>

            <p className="font-sans text-base text-[var(--color-cream-50)]/80 leading-relaxed">
              Founder of the Aradhana Astro Research Society, Shri Ashok Kumar Bhatnagar spent a
              lifetime bringing clarity and hope to countless seekers through Krishnamurti Paddhati
              astrology. His life&#8217;s work — from earning honorary doctorates to chairing
              international astrological conferences — reflects decades of rigorous scholarship and
              compassionate service.
            </p>

            {/* Quote from Aradhana */}
            {/* TODO: Confirm exact wording of this quote with the client */}
            <blockquote className="border-l-2 border-[var(--color-gold-500)] pl-5 py-1">
              <p className="font-display text-xl text-[var(--color-gold-200)] italic leading-relaxed">
                &ldquo;Everything I know of astrology, I learned from my father. This Society is
                his vision, and I am honoured to carry it forward.&rdquo;
              </p>
              <footer className="mt-2 font-sans text-xs text-[var(--color-gold-400)]/70">
                — Aradhana Bhatnagar
              </footer>
            </blockquote>

            <Link
              href="/founder"
              className="inline-flex items-center gap-2 bg-[var(--color-gold-500)] text-[var(--color-ink-900)] px-6 py-3 rounded-sm font-sans text-sm font-medium hover:bg-[var(--color-gold-400)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-100)]"
            >
              Read full biography →
            </Link>
          </div>
        </div>
    </section>
  );
}
