import Image from 'next/image';
import Link from 'next/link';
import CredentialChip from '@/components/ui/CredentialChip';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';

const credentials = ['B.Tech (Electronics)', 'MBA (HR)', 'MA (Astrology)', 'Hon. Ph.D.'];

export default function AboutTeaser() {
  return (
    <section className="py-20 px-4 bg-[var(--color-gold-100)]" aria-labelledby="about-teaser-heading">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Portrait */}
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="relative w-72 md:w-80 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/40 shadow-lg">
              <Image
                src="/images/aradhana-portrait.jpg"
                alt="Dr. Aradhana Bhatnagar"
                width={320}
                height={400}
                className="object-cover w-full"
                style={{ aspectRatio: '4/5' }}
              />
              <div
                className="absolute inset-0 mix-blend-multiply pointer-events-none"
                style={{ background: 'var(--color-gold-100)', opacity: 0.08 }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="space-y-6 order-1 lg:order-2">
            <OrnamentalDivider width={160} />
            <h2
              id="about-teaser-heading"
              className="font-display text-3xl md:text-4xl text-[var(--color-maroon-900)] leading-snug"
            >
              A Journey Across Generations of Wisdom
            </h2>

            <div className="space-y-4 font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
              <p>
                Born in Gwalior, Madhya Pradesh, Dr. Aradhana Bhatnagar grew up in a household where
                astrology was studied with the seriousness of a science. Her father, the eminent Astro
                Lion Ashok Bhatnagar, taught her the principles of Krishnamurti Paddhati from a young age
                — not as belief, but as a discipline.
              </p>
              <p>
                Her academic path is unusually broad: a B.Tech in Electronics & Communication, an MBA in
                Human Resources, and an MA in Astrology. This combination of analytical training and
                traditional knowledge shapes every consultation she gives.
              </p>
              <p>
                In 2015 she was awarded an Honorary Ph.D. for her research on career and business
                prediction through KP. In 2020, she authored{' '}
                <em>Enrich Your Future Through Tarot Cards</em> and convened the 1st International Vedic
                and Modern Astrological Seminar.
              </p>
            </div>

            {/* Credential chips */}
            <div className="flex flex-wrap gap-2">
              {credentials.map((c) => (
                <CredentialChip key={c} label={c} />
              ))}
            </div>

            <Link
              href="/about"
              className="inline-block font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
            >
              Read full story →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
