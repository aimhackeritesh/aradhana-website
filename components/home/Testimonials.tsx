import { SHOW_TESTIMONIALS } from '@/lib/constants';

export default function Testimonials() {
  if (!SHOW_TESTIMONIALS) return null;

  return (
    <section className="py-20 px-4 bg-[var(--color-gold-100)]" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto">
        <h2 id="testimonials-heading" className="font-display text-4xl text-[var(--color-maroon-900)] text-center mb-12">
          Voices of Trust
        </h2>
        {/* Placeholder — replace with real testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-[var(--color-cream-50)] border border-[var(--color-gold-500)]/20 rounded-sm p-6 space-y-3">
              <div className="flex gap-0.5 text-[var(--color-gold-500)]" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} aria-hidden="true">★</span>
                ))}
              </div>
              <p className="font-sans text-sm text-[var(--color-ink-600)] italic leading-relaxed">
                Placeholder testimonial text. Replace with real client quote.
              </p>
              <p className="font-sans text-xs text-[var(--color-ink-900)] font-medium">
                — Client Name, City
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
