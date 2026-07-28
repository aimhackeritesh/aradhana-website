import {
  ASTROLOGER_NAME,
  BUSINESS_NAME_FULL,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  INSTAGRAM_URL,
  JUSTDIAL_URL,
} from '@/lib/constants';
import { SITE_URL } from '@/lib/site';

/**
 * JSON-LD structured data for Google — helps local search ("astrologer Gwalior")
 * and rich results. Emits a Person (Dr. Aradhana) linked to the ProfessionalService
 * (the Society), sharing one @graph so the entities reference each other.
 */
export default function StructuredData() {
  const personId = `${SITE_URL}/#astrologer`;
  const businessId = `${SITE_URL}/#business`;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: ASTROLOGER_NAME,
        jobTitle: 'Astrologer',
        honorificPrefix: 'Dr.',
        url: SITE_URL,
        image: `${SITE_URL}/images/aradhana-portrait.jpg`,
        sameAs: [INSTAGRAM_URL, JUSTDIAL_URL],
        worksFor: { '@id': businessId },
        knowsAbout: [
          'Krishnamurti Paddhati',
          'Vedic Astrology',
          'Tarot Card Reading',
          'Vastu Shastra',
          'Reiki Healing',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': businessId,
        name: BUSINESS_NAME_FULL,
        url: SITE_URL,
        image: `${SITE_URL}/images/logo.png`,
        sameAs: [INSTAGRAM_URL, JUSTDIAL_URL],
        telephone: `+${WHATSAPP_NUMBER}`,
        priceRange: '₹₹',
        founder: { '@id': personId },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Gwalior',
          addressRegion: 'Madhya Pradesh',
          addressCountry: 'IN',
        },
        areaServed: 'Worldwide',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: PHONE_DISPLAY,
          contactType: 'customer service',
          availableLanguage: ['English', 'Hindi'],
        },
        openingHours: 'Mo-Sa 09:00-19:00',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
