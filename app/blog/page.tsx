import type { Metadata } from 'next';
import BlogCard from '@/components/ui/BlogCard';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blog — Insights on Astrology, Tarot & Vastu',
  description:
    'Articles from Dr. Aradhana Bhatnagar on Krishnamurti Paddhati, Tarot, Vastu, gemstones, and practical astrology.',
  path: '/blog',
});

const comingSoonPosts = [
  { slug: 'what-is-kp-astrology', title: 'What is Krishnamurti Paddhati?' },
  { slug: 'choosing-a-gemstone', title: 'How to choose a gemstone — beyond birthstones' },
  { slug: 'vastu-modern-apartment', title: 'Vastu tips for a modern apartment' },
  { slug: 'tarot-beginners-mindset', title: 'Reading the Tarot: a beginner\'s mindset' },
];

export default function BlogPage() {
  return (
    <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="blog-heading">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 space-y-4">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h1
            id="blog-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Articles & Insights
          </h1>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-xl mx-auto leading-relaxed">
            Writing on Krishnamurti Paddhati, Tarot, Vastu, and practical astrology. Coming soon.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {comingSoonPosts.map((post) => (
            <BlogCard
              key={post.slug}
              slug={post.slug}
              title={post.title}
              comingSoon
            />
          ))}
        </div>
      </div>
    </section>
  );
}
