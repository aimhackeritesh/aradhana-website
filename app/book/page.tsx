import type { Metadata } from 'next';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Enrich Your Future Through Tarot Cards — by Dr. Aradhana Bhatnagar',
  description:
    'Practical guide to Tarot reading by published astrologer Dr. Aradhana Bhatnagar (2020).',
  path: '/book',
});

export default function BookPage() {
  return (
    <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="book-page-heading">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <OrnamentalDivider width={160} className="mx-auto" />

        {/* Designed book card (placeholder until cover image is provided) */}
        <div className="inline-block bg-[var(--color-maroon-900)] border border-[var(--color-gold-500)]/40 rounded-sm px-10 py-10 shadow-xl text-left max-w-xs mx-auto">
          <div className="font-display text-xs tracking-[0.2em] text-[var(--color-gold-400)] uppercase mb-3">
            Dr. Aradhana Bhatnagar
          </div>
          <h1
            id="book-page-heading"
            className="font-display text-2xl text-[var(--color-gold-100)] leading-snug"
          >
            Enrich Your Future Through Tarot Cards
          </h1>
          <div className="mt-4 border-t border-[var(--color-gold-500)]/30 pt-4">
            <p className="font-sans text-xs text-[var(--color-gold-400)]/80">
              Published 2020
            </p>
          </div>
        </div>

        <div className="space-y-4 text-left">
          <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
            Tarot is often misunderstood as fortune-telling. In practice, it is a tool for clarity
            — a structured way to look at a question from angles you might not have considered.{' '}
            <em>Enrich Your Future Through Tarot Cards</em> is a practical introduction drawn from
            years of reading for clients.
          </p>
          <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
            The book covers card meanings in plain language, common spreads and when to use them,
            and — most importantly — how to ask a question that the cards can actually answer.
          </p>
        </div>

        <div className="flex justify-center">
          <WhatsAppButton variant="large" message="book">
            Get a copy
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
