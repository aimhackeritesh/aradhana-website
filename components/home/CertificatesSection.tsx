import Link from 'next/link';
import CertificatesCarousel from '@/components/gallery/CertificatesCarousel';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import { CERTIFICATES, AWARDS } from '@/lib/gallery';

export default function CertificatesSection() {
  return (
    <section
      className="py-20 px-4 bg-[var(--color-cream-50)]"
      aria-labelledby="certs-section-heading"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Section header */}
        <div className="text-center space-y-3">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h2
            id="certs-section-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Our Certifications &amp; Recognitions
          </h2>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-xl mx-auto leading-relaxed">
            Recognized credentials of the Aradhana Astro Research Society and our students.
          </p>
        </div>

        {/* Carousel A — student certificates */}
        <CertificatesCarousel
          items={CERTIFICATES}
          heading="Student Certificates"
          subheading="Certificates awarded to students who completed courses at Aradhana Astro Research Society (Regd.), Gwalior."
          speed={38}
        />

        {/* Carousel B — founder & society honour awards (placeholders until images are provided) */}
        <CertificatesCarousel
          items={AWARDS}
          heading="Founder's Honours &amp; Awards"
          subheading="Honorary titles and national recognition received by the late Shri Ashok Kumar Bhatnagar."
          speed={45}
        />

        <div className="text-center pt-2">
          <Link
            href="/gallery"
            className="inline-block font-sans text-sm text-[var(--color-maroon-800)] border-b border-[var(--color-gold-500)] hover:border-[var(--color-maroon-800)] pb-0.5 transition-colors"
          >
            View full gallery →
          </Link>
        </div>
      </div>
    </section>
  );
}
