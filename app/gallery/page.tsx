import type { Metadata } from 'next';
import GallerySection from '@/components/gallery/GallerySection';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import {
  CERTIFICATES,
  AWARDS,
  HIGHLIGHTS,
  FOUNDER_PHOTOS,
  EVENTS,
  PORTRAITS,
} from '@/lib/gallery';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Gallery — Certificates & Awards | Aradhana Astro Research Society',
  description:
    'Certificates and awards earned by Late Shri Ashok Kumar Bhatnagar, Aradhana Bhatnagar, and members of Aradhana Astro Research Society, Gwalior.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <section className="py-20 px-4 bg-[var(--color-cream-50)] min-h-screen" aria-labelledby="gallery-heading">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 space-y-4">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h1
            id="gallery-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Gallery
          </h1>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-xl mx-auto leading-relaxed">
            A record of the achievements, certificates, and honours of Aradhana Astro Research
            Society and its members.
          </p>
        </div>

        <GallerySection
          sections={[
            {
              key: 'founder',
              label: 'Astro Lion Ashok Bhatnagar',
              blurb:
                'Photographs of the late Shri Ashok Kumar Bhatnagar (1952–2020) — founder of the Society, chairing seminars, honouring scholars, and welcoming delegates from India and abroad.',
              images: FOUNDER_PHOTOS,
            },
            {
              key: 'events',
              label: 'Events & Felicitations',
              blurb:
                'Seminars, book launches, conferences and felicitations involving Dr. Aradhana Bhatnagar and the Aradhana Astro Research Society.',
              images: EVENTS,
            },
            {
              key: 'highlights',
              label: 'Recognition & Honours',
              blurb:
                'Felicitations and honours received on national and international stages.',
              images: HIGHLIGHTS,
            },
            {
              key: 'certificates',
              label: 'Student Certificates',
              blurb:
                'Certificates awarded to students who successfully completed courses at Aradhana Astro Research Society (Regd.), Gwalior.',
              images: CERTIFICATES,
            },
            {
              key: 'portraits',
              label: 'Portraits',
              images: PORTRAITS,
            },
            {
              key: 'awards',
              label: "Founder's Honorary Titles",
              blurb:
                'Honorary titles received by the late Shri Ashok Kumar Bhatnagar — Jyotishacharya, Jyotish Martand, Jyotish Mahamahopadhyaya, and more.',
              images: AWARDS,
            },
          ]}
        />
      </div>
    </section>
  );
}
