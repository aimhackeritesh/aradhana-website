import Link from 'next/link';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import AnimatedArrowLink from '@/components/ui/AnimatedArrowLink';
import { BLOG_POSTS } from '@/lib/posts';

const LATEST = BLOG_POSTS.slice(0, 5);

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function BlogPreview() {
  return (
    <section
      id="blog"
      className="py-20 px-4 bg-[var(--color-cream-50)] scroll-mt-20"
      aria-labelledby="blog-preview-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-3">
          <OrnamentalDivider width={200} className="mx-auto" />
          <h2
            id="blog-preview-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Latest Writings
          </h2>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-2xl mx-auto leading-relaxed">
            Transits, nakshatras and practical guidance — published regularly by
            Dr. Aradhana Bhatnagar.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {LATEST.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-sm overflow-hidden border border-[var(--color-gold-500)]/35 bg-[var(--color-gold-100)]/30 hover:border-[var(--color-gold-500)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)] transition-colors"
            >
              <div className="relative aspect-[9/16] overflow-hidden bg-[var(--color-gold-100)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-3 space-y-1.5">
                <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-[var(--color-gold-500)]">
                  {formatDate(post.date)}
                </p>
                <p className="font-display text-sm leading-snug text-[var(--color-maroon-900)] line-clamp-3">
                  {post.title}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <AnimatedArrowLink
            href="/blog"
            className="inline-flex items-center gap-1.5 font-sans text-sm text-[var(--color-maroon-800)] hover:text-[var(--color-maroon-900)] transition-colors"
          >
            Read all {BLOG_POSTS.length} articles
          </AnimatedArrowLink>
        </div>
      </div>
    </section>
  );
}
