import type { Metadata } from 'next';
import FounderSection from '@/components/about/FounderSection';
import AradhanaAboutSection from '@/components/about/AradhanaAboutSection';
import SecretaryCard from '@/components/about/SecretaryCard';
import CTABand from '@/components/ui/CTABand';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'About Us — Aradhana Astro Research Society, Gwalior',
  description:
    'Meet the people behind Aradhana Astro Research Society — founded by the late AstroLion Ashok Kumar Bhatnagar and led today by Dr. Aradhana Bhatnagar.',
  path: '/about-us',
});

export default function AboutUsPage() {
  return (
    <>
      {/* Page header */}
      <section className="py-14 px-4 bg-[var(--color-gold-100)] text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h1 className="font-display text-5xl md:text-6xl text-[var(--color-maroon-900)]">
            About Us
          </h1>
          <p className="font-sans text-base text-[var(--color-ink-600)] leading-relaxed">
            Aradhana Astro Research Society (Regd.) was founded in Gwalior by the late{' '}
            Astro Lion Ashok Kumar Bhatnagar. Today it is led by his daughter, Dr. Aradhana Bhatnagar.
          </p>

          {/* In-page anchor nav */}
          <nav className="flex flex-wrap justify-center gap-4 pt-2" aria-label="About Us sections">
            {[
              { href: '#founder', label: 'Founder' },
              { href: '#aradhana', label: 'Aradhana Bhatnagar' },
              { href: '#secretary', label: 'Secretary' },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <FounderSection />

      {/* Section separator */}
      <div className="bg-[var(--color-maroon-900)] h-px" aria-hidden="true" />

      <AradhanaAboutSection />

      {/* Section separator */}
      <div className="bg-[var(--color-maroon-900)] h-px" aria-hidden="true" />

      <SecretaryCard />

      <CTABand
        heading="Speak with Dr. Aradhana"
        subheading="Book a consultation directly on WhatsApp."
      />
    </>
  );
}
