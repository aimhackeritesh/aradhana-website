import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { BLOG_POSTS, getPostBySlug } from '@/lib/posts';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return buildMetadata({ title: 'Not found', description: '', path: '/blog' });
  return buildMetadata({
    title: `${post.title} — Dr. Aradhana Bhatnagar`,
    description: post.title,
    path: `/blog/${post.slug}`,
  });
}

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const idx = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const others = BLOG_POSTS.filter((_, i) => i !== idx).slice(0, 4);

  return (
    <article className="py-16 px-4 bg-[var(--color-cream-50)]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 space-y-4">
          <OrnamentalDivider width={160} className="mx-auto" />
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-[var(--color-gold-500)]">
            {formatDate(post.date)}
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-[var(--color-maroon-900)] leading-snug">
            {post.title}
          </h1>
        </div>

        {/* The post itself is an infographic Dr. Aradhana designed. */}
        <div className="rounded-sm overflow-hidden border border-[var(--color-gold-500)]/40 shadow-sm mx-auto max-w-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt={post.title} className="w-full h-auto" />
        </div>

        <div className="mt-10 text-center space-y-5">
          <p className="font-sans text-sm text-[var(--color-ink-600)] leading-relaxed max-w-xl mx-auto">
            For guidance specific to your own chart, speak with Dr. Aradhana directly.
          </p>
          <WhatsAppButton variant="primary" message="general">
            Consult on WhatsApp
          </WhatsAppButton>
        </div>

        {/* More posts */}
        <div className="mt-16 pt-10 border-t border-[var(--color-gold-500)]/30">
          <h2 className="font-display text-2xl text-[var(--color-maroon-900)] text-center mb-6">
            More writings
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group rounded-sm overflow-hidden border border-[var(--color-gold-500)]/35 hover:border-[var(--color-gold-500)] transition-colors"
              >
                <div className="aspect-[9/16] overflow-hidden bg-[var(--color-gold-100)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/blog"
              className="font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
            >
              All articles
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
