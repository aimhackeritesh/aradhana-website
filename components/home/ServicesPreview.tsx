import ServiceCard from '@/components/services/ServiceCard';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import AnimatedArrowLink from '@/components/ui/AnimatedArrowLink';
import { Sparkles } from '@/components/animate-ui/icons/sparkles';
import { SERVICES } from '@/lib/services';

export default function ServicesPreview() {
  return (
    <section
      id="services"
      className="py-20 px-4 bg-[var(--color-cream-50)]"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <OrnamentalDivider width={200} className="mx-auto" />
          <h2
            id="services-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)] flex items-center justify-center gap-3"
          >
            Areas of Guidance
            <Sparkles
              size={28}
              className="text-[var(--color-gold-500)]"
              animateOnView
              loop
              loopDelay={2200}
            />
          </h2>
          <p className="font-sans text-[var(--color-ink-600)] text-base max-w-lg mx-auto">
            Eight pathways to clarity, drawn from ancient wisdom and modern research.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              title={service.title}
              shortDescription={service.shortDescription}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <AnimatedArrowLink
            href="/services"
            className="inline-flex items-center gap-1.5 font-sans text-sm text-[var(--color-maroon-800)] hover:text-[var(--color-maroon-900)] transition-colors"
          >
            View all services in detail
          </AnimatedArrowLink>
        </div>
      </div>
    </section>
  );
}
