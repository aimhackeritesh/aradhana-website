import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import DevanagariOm from '@/components/icons/DevanagariOm';

export default function PhilosophySection() {
  return (
    <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="philosophy-heading">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <DevanagariOm size="md" className="mx-auto block" />
        <OrnamentalDivider width={160} className="mx-auto" />
        <h2
          id="philosophy-heading"
          className="font-display text-3xl md:text-4xl text-[var(--color-maroon-900)]"
        >
          A Living Tradition
        </h2>
        <div className="space-y-4 text-left">
          <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
            The Universe is infinite, and so is the field of astrology. Within every branch — Vedic,
            KP, Tarot, Vastu, Reiki — new research continues, drawn from traditional knowledge and
            tested against modern experience.
          </p>
          <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
            With increasing complexity in life, profession, and aspiration, the search for meaning and
            clarity matters more, not less. The effects of planets and stars on our lives deserve to be
            explored seriously and applied practically — to questions that actually shape how we live.
          </p>
        </div>
      </div>
    </section>
  );
}
