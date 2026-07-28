import Link from 'next/link';

type Props = {
  title: string;
  excerpt?: string;
  slug: string;
  date?: string;
  comingSoon?: boolean;
};

export default function BlogCard({ title, excerpt, slug, date, comingSoon }: Props) {
  return (
    <article className="bg-[var(--color-cream-50)] border border-[var(--color-gold-500)]/20 rounded-sm p-6 flex flex-col gap-3 hover:border-[var(--color-gold-500)]/60 hover:shadow-sm transition-all">
      {date && (
        <time className="font-sans text-xs text-[var(--color-ink-600)]/60 tracking-wide uppercase">
          {date}
        </time>
      )}
      <h3 className="font-display text-xl text-[var(--color-maroon-900)] leading-snug">
        {title}
      </h3>
      {excerpt && (
        <p className="font-sans text-sm text-[var(--color-ink-600)] leading-relaxed line-clamp-3">
          {excerpt}
        </p>
      )}
      {comingSoon ? (
        <span className="font-sans text-xs text-[var(--color-ink-600)]/50 italic mt-auto">
          Coming soon
        </span>
      ) : (
        <Link
          href={`/blog/${slug}`}
          className="font-sans text-sm text-[var(--color-gold-500)] hover:text-[var(--color-maroon-800)] transition-colors mt-auto"
        >
          Read article →
        </Link>
      )}
    </article>
  );
}
