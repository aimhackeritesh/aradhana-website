import Link from 'next/link';
import BookCard from './BookCard';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import { BOOKS } from '@/lib/books';

// Show first 4 books (Vols. I–IV) as a featured strip; link to /books for all 10.
const STRIP_BOOKS = BOOKS.slice(0, 4);

export default function BooksStrip() {
  return (
    <section className="py-20 px-4 bg-[var(--color-gold-100)]" aria-labelledby="books-strip-heading">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-3">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h2
            id="books-strip-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Published Works
          </h2>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-lg mx-auto leading-relaxed">
            More than 10 books on astrology authored by Dr. Aradhana Bhatnagar — available
            on Amazon.
          </p>
        </div>

        {/* 2 cols mobile → 4 cols desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STRIP_BOOKS.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/books"
            className="inline-block font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
          >
            View all 10 books →
          </Link>
        </div>
      </div>
    </section>
  );
}
