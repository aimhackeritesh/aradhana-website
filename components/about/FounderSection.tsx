import Image from 'next/image';
import Link from 'next/link';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';

const FOUNDER_TITLES = [
  'Jyotishacharya',
  'Jyotish Martand',
  'Jyotish Ratna',
  'Jyotish Shiromani',
  'Jyotish Mahamahopadhyaya (Ph.D. equivalent)',
  'Doctor in Law (Honorary)',
];

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="py-20 px-4 bg-[var(--color-cream-50)] scroll-mt-20"
      aria-labelledby="founder-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 space-y-3">
          <OrnamentalDivider width={160} className="mx-auto" />
          <p className="font-sans text-xs tracking-[0.25em] text-[var(--color-gold-500)] uppercase">
            In Loving Memory
          </p>
          <h2
            id="founder-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)] leading-tight"
          >
            AstroLion Ashok Bhatnagar
          </h2>
          <p className="font-display text-xl text-[var(--color-ink-600)] italic">
            Shri Ashok Kumar Bhatnagar &nbsp;·&nbsp; 6 January 1952 — 25 August 2020
          </p>
          <p className="font-sans text-sm text-[var(--color-ink-600)]">
            Founder, Aradhana Astro Research Society
          </p>
        </div>

        {/* Founder banner image — landscape, shown full-width above biography */}
        <div className="mb-12 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/50 shadow-xl max-w-2xl mx-auto">
          <Image
            src="/images/founder-ashok-bhatnagar.jpg"
            alt="Late Shri Ashok Kumar Bhatnagar — AstroLion, Founder of Aradhana Astro Research Society"
            width={900}
            height={290}
            className="w-full h-auto"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Founder badge column */}
          <div className="lg:col-span-2 flex flex-col items-center gap-4 pt-2">
            <div className="bg-[var(--color-maroon-900)] text-[var(--color-gold-400)] border border-[var(--color-gold-500)]/40 rounded-sm px-5 py-4 text-center shadow w-full max-w-xs">
              <p className="font-display text-lg tracking-wide leading-snug">Founder</p>
              <p className="font-sans text-xs text-[var(--color-gold-100)]/70 mt-1">
                Aradhana Astro Research Society (Regd.)
              </p>
              <p className="font-sans text-xs text-[var(--color-gold-400)]/60 mt-2">
                6 January 1952 — 25 August 2020
              </p>
            </div>
          </div>

          {/* Bio column */}
          <div className="lg:col-span-3 space-y-8">
            {/* Honorary titles strip */}
            <div>
              <p className="font-sans text-xs tracking-[0.2em] text-[var(--color-gold-500)] uppercase mb-3">
                Honorary Titles
              </p>
              <div className="flex flex-wrap gap-2">
                {FOUNDER_TITLES.map((title) => (
                  <span
                    key={title}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-gold-500)]/50 bg-[var(--color-gold-100)] text-[var(--color-maroon-900)] font-sans text-xs tracking-wide rounded-sm"
                  >
                    <span aria-hidden="true" className="text-[var(--color-gold-500)]">
                      ★
                    </span>
                    {title}
                  </span>
                ))}
              </div>
            </div>

            {/* Biography */}
            <div className="space-y-5 font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
              <p>
                Shri Ashok Kumar Bhatnagar, popularly known as{' '}
                <strong>AstroLion Ashok Bhatnagar</strong>, was born on 6th January 1952 in Khair,
                District Aligarh, U.P. A meritorious student, he completed his B.Sc. from Agra
                University in 1970, his M.A. in Sociology in 1975, and his LLB in 1986 from Jiwaji
                University, Gwalior. He had a natural proclivity for Palmistry and Astrology from
                the very beginning.
              </p>

              <p>
                He followed the <strong>Krishnamurti Paddhati (KP)</strong> of Astrology
                religiously, assimilating the true values of the Krishnamurti System while making
                predictions and preparing horoscopes. He focused relentlessly on the accuracy of
                predictions and adopted the Horary System (Prashna Kundali as per KP) for effective
                prophecy.
              </p>

              <p>
                His success was remarkable. He earned many medals and numerous honorary titles —{' '}
                <strong>Jyotishacharya, Jyotish Martand, Jyotish Ratna, Jyotish Shiromani</strong>
                , among others — across astrological conferences nationwide. In 2001, the Honorary
                Degree of <strong>Jyotish Mahamahopadhyaya</strong> (equivalent to a Ph.D.) was
                bestowed on him at Barkatullah Vishvavidyalaya, Bhopal. In 2007, the Honorary
                Degree of <strong>&ldquo;Doctor in Law&rdquo;</strong> was conferred on him at an
                Astrological Conference in Gwalior. He was invited as Special Guest at the 23rd
                International Astrological Conference at Kolkata University in 2013, and was
                appointed Chairman of the 24th International Astrological Conference at the same
                venue in 2014. He was also a registered Advocate in the High Court of M.P.
              </p>

              <p>
                A man of strong conviction and steely resolve, he always wanted to serve society. In{' '}
                <strong>2017, he established the Aradhana Astro Research Society (Regd.) in Gwalior</strong>
                , which continues to work tirelessly for the benefit of the people. In an
                epoch-making event, he organised the{' '}
                <strong>1st International Vedic &amp; Modern Astrological Seminar in February 2020</strong>{' '}
                in Gwalior, attended by renowned astrologers from across the globe.
              </p>

              <p>
                AstroLion Ashok Bhatnagar contributed immensely to the field of Astrology. With his
                accurate astrological calculations, he guided countless people through depression and
                difficult times, strengthening their belief in astrology through his unmistakable
                foretelling. He firmly believed that every single incident is connected to the
                transit of planets, stars, and constellations, and that astrology, grounded in
                scientific principles, is a guiding force to lead people in the right direction.
              </p>

              {/* Founder's own words */}
              <blockquote className="border-l-2 border-[var(--color-gold-500)] pl-5 py-1 my-6">
                <p className="font-display text-xl text-[var(--color-maroon-800)] italic leading-relaxed">
                  &ldquo;We are not restricted to the expounded religious texts; rather, with the
                  fast-changing times, modern astrological predictions are also sprouting into
                  promising good futures.&rdquo;
                </p>
              </blockquote>

              <p>
                He left for his heavenly abode on <strong>25th August 2020</strong>, leaving behind
                a rich legacy — his values of astrology and the call to use our intellect in the
                right perspective. The Aradhana Astro Research Society proudly carries his vision
                forward.
              </p>
            </div>

            {/* Aradhana's tribute */}
            {/* TODO: Confirm exact wording of this quote with the client */}
            <div className="bg-[var(--color-gold-100)] border border-[var(--color-gold-500)]/30 rounded-sm px-6 py-5 space-y-2">
              <p className="font-display text-lg text-[var(--color-maroon-900)] italic leading-relaxed">
                &ldquo;Everything I know of astrology, I learned from my father. This Society is
                his vision, and I am honoured to carry it forward.&rdquo;
              </p>
              <p className="font-sans text-xs text-[var(--color-ink-600)]">
                — Aradhana Bhatnagar
              </p>
            </div>

            <Link
              href="/founder"
              className="inline-block font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
            >
              View dedicated founder page →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
