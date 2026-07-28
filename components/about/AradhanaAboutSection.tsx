import Image from 'next/image';
import Link from 'next/link';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import CredentialChip from '@/components/ui/CredentialChip';

const credentials = ['B.Tech (Electronics)', 'MBA (HR)', 'MA (Astrology)', 'Hon. Ph.D.'];

export default function AradhanaAboutSection() {
  return (
    <section
      id="aradhana"
      className="py-20 px-4 bg-[var(--color-gold-100)] scroll-mt-20"
      aria-labelledby="aradhana-about-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 space-y-3">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h2
            id="aradhana-about-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Aradhana Bhatnagar
          </h2>
          {/* TODO: Confirm exact title with client — placeholder subtitle below */}
          <p className="font-display text-xl text-[var(--color-ink-600)] italic">
            Astrologer · Author · President, Aradhana Astro Research Society
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Bio column — reversed on desktop (text left, photo right) */}
          <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
            {/* Credential chips */}
            <div className="flex flex-wrap gap-2">
              {credentials.map((c) => (
                <CredentialChip key={c} label={c} />
              ))}
            </div>

            {/* TODO: Client to provide her personal intro paragraph.
                      Replace the placeholder text below with real copy. */}
            <div className="space-y-4 font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
              <p>
                <em className="text-[var(--color-ink-600)]/60 text-sm not-italic">
                  [Placeholder — client to provide bio paragraph 1]
                </em>
                <br />
                Aradhana Bhatnagar carries forward the rich tradition of Krishnamurti Paddhati
                astrology passed down by her father, the late AstroLion Ashok Bhatnagar. She
                brings to every consultation a rare blend of analytical precision — shaped by a
                B.Tech and MBA — and deep astrological knowledge acquired over decades of practice.
              </p>
              <p>
                <em className="text-[var(--color-ink-600)]/60 text-sm not-italic">
                  [Placeholder — client to provide bio paragraph 2]
                </em>
                <br />
                In 2015 she was awarded an Honorary Ph.D. for her research in career and business
                prediction through KP astrology. In 2020 she authored{' '}
                <em>Enrich Your Future Through Tarot Cards</em> and convened the 1st International
                Vedic and Modern Astrological Seminar in Gwalior.
              </p>
            </div>

            <Link
              href="/about"
              className="inline-block font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
            >
              Read full biography →
            </Link>
          </div>

          {/* Photo column */}
          <div className="lg:col-span-2 flex flex-col items-center order-1 lg:order-2">
            {/* TODO: Drop real portrait at /public/images/aradhana-bhatnagar.jpg
                      Currently using the existing aradhana-portrait.jpg as fallback */}
            <div className="relative w-64 md:w-72 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/40 shadow-lg">
              <Image
                src="/images/aradhana-portrait.jpg"
                alt="Aradhana Bhatnagar"
                width={288}
                height={360}
                className="w-full h-auto"
              />
              <div
                className="absolute inset-0 mix-blend-multiply pointer-events-none"
                style={{ background: 'var(--color-gold-100)', opacity: 0.08 }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
