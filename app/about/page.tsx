import type { Metadata } from 'next';
import BioSection from '@/components/about/BioSection';
import AwardsBand from '@/components/about/AwardsBand';
import LineageSection from '@/components/about/LineageSection';
import PhilosophySection from '@/components/about/PhilosophySection';
import CTABand from '@/components/ui/CTABand';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'About Dr. Aradhana Bhatnagar — Astrologer, Author, Researcher',
  description:
    "Learn about Dr. Aradhana Bhatnagar's lineage, qualifications, awards, and approach to astrology. KP specialist trained by Astro Lion Ashok Bhatnagar.",
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BioSection />
      <AwardsBand />
      <LineageSection />
      <PhilosophySection />
      <CTABand
        heading="Have questions about your chart?"
        subheading="Let's talk. Dr. Aradhana is available on WhatsApp."
      />
    </>
  );
}
