import type { Metadata } from 'next';
import Link from 'next/link';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import { BLOG_POSTS } from '@/lib/posts';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blog — Astrology Insights by Dr. Aradhana Bhatnagar',
  description:
    'Articles from Dr. Aradhana Bhatnagar on Krishnamurti Paddhati, planetary transits, nakshatras, Tarot, Vastu, gemstones, and practical astrology.',
  path: '/blog',
});

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function BlogPage() {
  return (
    <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="blog-heading">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 space-y-4">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h1
            id="blog-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Articles &amp; Insights
          </h1>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-xl mx-auto leading-relaxed">
            Planetary transits, nakshatra profiles, and practical guidance drawn from
            Krishnamurti Paddhati and Vedic astrology.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {BLOG_POSTS.map((post, i) => (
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
                  loading={i < 8 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4 space-y-2">
                <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-[var(--color-gold-500)]">
                  {formatDate(post.date)}
                </p>
                <p className="font-display text-base leading-snug text-[var(--color-maroon-900)] line-clamp-4">
                  {post.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
