import type { Metadata } from 'next';
import BookCard from '@/components/books/BookCard';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import CTABand from '@/components/ui/CTABand';
import { BOOKS } from '@/lib/books';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Books by Dr. Aradhana Bhatnagar — Advanced Stellar Astrology Series',
  description:
    '10 books on Nakshatra-based astrology authored by Dr. Aradhana Bhatnagar. The Advanced Stellar Astrology series covers the Sun, Moon, Mercury, Mars, Venus, Jupiter, Saturn, Rahu/Ketu, Planets Transit, and Prosperity Through Gems.',
  path: '/books',
});

// Separate series volumes from standalone titles for visual grouping
const SERIES_VOLS = BOOKS.filter((b) => b.seriesVolume);
const STANDALONE = BOOKS.filter((b) => !b.seriesVolume);

export default function BooksPage() {
  return (
    <>
      <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="books-page-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 space-y-4">
            <OrnamentalDivider width={160} className="mx-auto" />
            <h1
              id="books-page-heading"
              className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
            >
              Books by Aradhana Bhatnagar
            </h1>
            <p className="font-sans text-base text-[var(--color-ink-600)] max-w-xl mx-auto leading-relaxed">
              Written from years of practice and research, these 10 books offer a comprehensive
              guide to Nakshatra-based stellar astrology. All titles are available on Amazon.
            </p>
          </div>

          {/* Advanced Stellar Astrology series — Vols. I–VIII */}
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-[var(--color-gold-500)]/20" aria-hidden="true" />
              <h2 className="font-sans text-xs tracking-[0.25em] text-[var(--color-gold-500)] uppercase whitespace-nowrap">
                Advanced Stellar Astrology Series — Vols. I–VIII
              </h2>
              <div className="flex-1 h-px bg-[var(--color-gold-500)]/20" aria-hidden="true" />
            </div>
            {/* TODO: Add real book cover images to /public/images/books/ — one file per book */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {SERIES_VOLS.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>

          {/* Companion titles */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-[var(--color-gold-500)]/20" aria-hidden="true" />
              <h2 className="font-sans text-xs tracking-[0.25em] text-[var(--color-gold-500)] uppercase whitespace-nowrap">
                Companion Titles
              </h2>
              <div className="flex-1 h-px bg-[var(--color-gold-500)]/20" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {STANDALONE.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="Have a question about a book?"
        subheading="Reach Dr. Aradhana directly on WhatsApp."
      />
    </>
  );
}
