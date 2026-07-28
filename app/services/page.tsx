import type { Metadata } from 'next';
import ServiceCard from '@/components/services/ServiceCard';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import CTABand from '@/components/ui/CTABand';
import { SERVICES } from '@/lib/services';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Astrology Services — KP, Vedic, Tarot, Vastu, Reiki',
  description:
    'Eight consultation areas with Dr. Aradhana Bhatnagar — Krishnamurti Paddhati, Tarot, Vedic Kundli, Vastu, Reiki, career, marriage, gemstones.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="services-page-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-4">
            <OrnamentalDivider width={160} className="mx-auto" />
            <h1
              id="services-page-heading"
              className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
            >
              Areas of Guidance
            </h1>
            <p className="font-sans text-base text-[var(--color-ink-600)] max-w-xl mx-auto leading-relaxed">
              Dr. Aradhana Bhatnagar offers consultations across eight connected disciplines — each
              grounded in traditional practice, each adapted to the questions people bring today.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.slug}
                slug={service.slug}
                title={service.title}
                shortDescription={service.shortDescription}
              />
            ))}
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
