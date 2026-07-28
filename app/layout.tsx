import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter, Tiro_Devanagari_Hindi } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import StructuredData from '@/components/layout/StructuredData';
import SmoothScroll from '@/components/providers/SmoothScroll';
import { SITE_URL } from '@/lib/site';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

const tiro = Tiro_Devanagari_Hindi({
  variable: '--font-tiro',
  subsets: ['devanagari', 'latin'],
  weight: ['400'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Dr. Aradhana Bhatnagar — KP & Vedic Astrologer, Tarot Reader | Gwalior',
  description:
    'Consult Dr. Aradhana Bhatnagar (Hon. Ph.D.) — President, Aradhana Astro Research Society, Gwalior. KP astrology, Vedic, Tarot, Vastu, Reiki. Book on WhatsApp.',
  keywords: [
    'best astrologer in Gwalior',
    'astrologer Gwalior',
    'top astrologer Gwalior',
    'KP astrology',
    'Krishnamurti Paddhati',
    'Vedic astrology',
    'Tarot reading',
    'Vastu consultation',
    'Reiki healing',
    'matrimonial matchmaking',
    'love relationship guidance',
    'marriage and divorce guidance',
    'childbirth progeny astrology',
    'Dr. Aradhana Bhatnagar',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Aradhana Astro Research Society',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${tiro.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <StructuredData />
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
