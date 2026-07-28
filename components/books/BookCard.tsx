import type { Book } from '@/lib/books';

type Props = {
  book: Book;
};

export default function BookCard({ book }: Props) {
  return (
    <article className="flex flex-col bg-[var(--color-cream-50)] border border-[var(--color-gold-500)]/20 rounded-sm overflow-hidden shadow-sm hover:shadow-md hover:border-[var(--color-gold-500)]/50 transition-all">
      {/* Cover */}
      <div className="bg-[var(--color-maroon-900)] aspect-[3/4] flex items-center justify-center relative overflow-hidden">
        {book.hasCover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          /* TODO: Drop real cover image at {book.cover} and set hasCover: true in lib/books.ts */
          <div className="w-full h-full flex flex-col items-center justify-center px-5 text-center gap-2 relative">
            {book.seriesVolume && (
              <span className="absolute top-3 right-3 bg-[var(--color-gold-500)] text-[var(--color-ink-900)] font-sans text-[10px] font-semibold px-2 py-0.5 rounded-sm">
                {book.seriesVolume}
              </span>
            )}
            <p className="font-sans text-[10px] tracking-[0.2em] text-[var(--color-gold-400)]/60 uppercase">
              {book.author}
            </p>
            <p className="font-display text-[var(--color-gold-100)] text-lg leading-snug">
              {book.title}
            </p>
            {book.subtitle && (
              <p className="font-sans text-xs text-[var(--color-gold-400)]/50 mt-1">
                {book.subtitle}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-2 p-5 flex-1">
        <div className="flex items-start gap-2">
          {book.seriesVolume && (
            <span className="shrink-0 font-sans text-[10px] text-[var(--color-gold-500)] border border-[var(--color-gold-500)]/40 px-1.5 py-0.5 rounded-sm mt-0.5 whitespace-nowrap">
              {book.seriesVolume}
            </span>
          )}
          <h3 className="font-display text-base text-[var(--color-maroon-900)] leading-snug">
            {book.title}
          </h3>
        </div>
        {book.subtitle && (
          <p className="font-sans text-xs text-[var(--color-ink-600)]/70">{book.subtitle}</p>
        )}

        <a
          href={book.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm font-sans text-sm font-medium transition-colors mt-auto bg-[var(--color-maroon-800)] text-[var(--color-gold-100)] border border-[var(--color-gold-500)] hover:bg-[var(--color-maroon-700)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)]"
        >
          View on Amazon
        </a>
      </div>
    </article>
  );
}
