import Image from 'next/image';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';

export default function LineageSection() {
  return (
    <section className="py-20 px-4 bg-[var(--color-gold-100)]" aria-labelledby="lineage-heading">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 space-y-3">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h2
            id="lineage-heading"
            className="font-display text-3xl md:text-4xl text-[var(--color-maroon-900)]"
          >
            In the Lineage of My Guru and Father
          </h2>
        </div>

        {/* Pull quote */}
        <blockquote className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-display text-2xl md:text-3xl text-[var(--color-maroon-800)] italic leading-relaxed">
            "Since childhood I was fascinated towards Astrology, and learnt all the concepts of
            Krishnamurti Paddhati by heart from my father."
          </p>
        </blockquote>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Founder portrait */}
          <div className="flex justify-center">
            <div className="relative w-64 md:w-80 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/40 shadow-lg">
              <Image
                src="/images/ashok-bhatnagar.jpg"
                alt="Astro Lion Ashok Bhatnagar, founder of Aradhana Astro Research Society"
                width={320}
                height={480}
                className="w-full h-auto"
              />
              <div
                className="absolute inset-0 mix-blend-multiply pointer-events-none"
                style={{ background: 'var(--color-gold-100)', opacity: 0.08 }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="space-y-5">
            <h3 className="font-display text-2xl text-[var(--color-maroon-800)]">
              Astro Lion Ashok Bhatnagar
            </h3>
            <div className="space-y-4 font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
              <p>
                The Aradhana Astro Research Society was founded by my father,{' '}
                <strong>Astro Lion Ashok Bhatnagar</strong> — an eminent and proficient astrologer
                whose mastery of Krishnamurti Paddhati shaped not only my practice but the lives of
                countless clients across decades.
              </p>
              <p>
                What I offer today is built on the foundation he laid. Every consultation carries his
                teaching — the discipline of careful chart-reading, the patience to listen before
                predicting, and the responsibility that comes with being trusted at someone's most
                uncertain moments.
              </p>
              <p>
                It is my privilege to continue his work and lead the Society he founded.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
