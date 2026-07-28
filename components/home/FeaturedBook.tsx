import Link from 'next/link';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';

export default function FeaturedBook() {
  return (
    <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="book-heading">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <OrnamentalDivider width={160} className="mx-auto" />

        {/* Decorative book card */}
        <div className="inline-block bg-[var(--color-gold-100)] border border-[var(--color-gold-500)]/40 rounded-sm px-8 py-6 shadow-sm">
          <div
            className="font-display text-xs tracking-[0.2em] text-[var(--color-gold-500)] uppercase mb-2"
            aria-hidden="true"
          >
            Published 2020
          </div>
          <h2
            id="book-heading"
            className="font-display text-2xl md:text-3xl text-[var(--color-maroon-900)] leading-snug"
          >
            Enrich Your Future Through Tarot Cards
          </h2>
          <p className="font-sans text-sm text-[var(--color-ink-600)] mt-2">
            Authored by Dr. Aradhana Bhatnagar
          </p>
        </div>

        <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
          A practical companion for anyone curious about tarot — written from years of consultation
          experience. The book demystifies card meanings, spreads, and the discipline of asking the
          right question.
        </p>

        <Link
          href="/book"
          className="inline-block font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
        >
          Learn about the book →
        </Link>
      </div>
    </section>
  );
}
