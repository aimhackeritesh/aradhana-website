import type { Metadata } from 'next';
import FounderSection from '@/components/about/FounderSection';
import CTABand from '@/components/ui/CTABand';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'AstroLion Ashok Bhatnagar — Founder | Aradhana Astro Research Society',
  description:
    'The life and legacy of the late Shri Ashok Kumar Bhatnagar (AstroLion) — Jyotish Mahamahopadhyaya, Doctor in Law (Honorary), founder of Aradhana Astro Research Society, Gwalior.',
  path: '/founder',
});

export default function FounderPage() {
  return (
    <>
      {/* Dark hero header — visually distinct from the body section */}
      <section className="py-16 px-4 bg-[var(--color-maroon-900)] text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="font-sans text-xs tracking-[0.3em] text-[var(--color-gold-500)] uppercase">
            In Loving Memory
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-[var(--color-gold-100)] leading-tight">
            AstroLion Ashok Bhatnagar
          </h1>
          <p className="font-display text-xl text-[var(--color-gold-400)] italic">
            Shri Ashok Kumar Bhatnagar
          </p>
          <p className="font-sans text-sm text-[var(--color-gold-400)]/70">
            6 January 1952 &mdash; 25 August 2020
          </p>
          <p className="font-sans text-sm text-[var(--color-cream-50)]/60 pt-1">
            Founder, Aradhana Astro Research Society (Regd.), Gwalior
          </p>
        </div>
      </section>

      {/* Full biography */}
      <FounderSection />

      <CTABand
        heading="Carrying the Legacy Forward"
        subheading="Book a consultation with Dr. Aradhana Bhatnagar, trained by the Founder himself."
      />
    </>
  );
}
