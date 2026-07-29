import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import Hero from '@/components/home/Hero';
import TrustStrip from '@/components/home/TrustStrip';
import ServicesPreview from '@/components/home/ServicesPreview';
import AboutTeaser from '@/components/home/AboutTeaser';
import FounderBanner from '@/components/home/FounderBanner';
import SecretaryCard from '@/components/about/SecretaryCard';
import RecognitionHighlights from '@/components/home/RecognitionHighlights';
import BlogPreview from '@/components/home/BlogPreview';
import PhotoWall from '@/components/home/PhotoWall';
import ConsultationForm from '@/components/home/ConsultationForm';
import BooksStrip from '@/components/books/BooksStrip';
import CertificatesSection from '@/components/home/CertificatesSection';
import Testimonials from '@/components/home/Testimonials';
import FinalCTA from '@/components/home/FinalCTA';

export const metadata: Metadata = buildMetadata({
  title: 'Best Astrologer in Gwalior — Dr. Aradhana Bhatnagar | KP, Vedic & Tarot',
  description:
    'Consult Dr. Aradhana Bhatnagar (Hon. Ph.D.) — President, Aradhana Astro Research Society, Gwalior. KP astrology, Vedic, Tarot, Vastu, Reiki, matchmaking, love & marriage guidance. Author of 10+ books. Book on WhatsApp.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      {/* Social proof sits high — Sonu Sood felicitation and Justdial standing
          build trust before the visitor has to decide anything. */}
      <RecognitionHighlights />
      {/* Latest writings sit above the photo wall. */}
      <BlogPreview />
      {/* Every supplied photograph. */}
      <PhotoWall />
      <ServicesPreview />
      {/* Lead capture immediately after services, while intent is highest. */}
      <ConsultationForm />
      <AboutTeaser />
      <FounderBanner />
      <SecretaryCard />
      <BooksStrip />
      <CertificatesSection />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
