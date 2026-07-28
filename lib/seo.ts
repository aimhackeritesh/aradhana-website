import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

type SEOProps = {
  title: string;
  description: string;
  path?: string;
};

export function buildMetadata({ title, description, path = '' }: SEOProps): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: 'en_IN',
      siteName: 'Aradhana Astro Research Society',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: url,
    },
  };
}
