export const WHATSAPP_NUMBER = '919826344688';
export const PHONE_DISPLAY = '+91 98263 44688';
export const BUSINESS_NAME = 'Aradhana Astro Research Society';
export const BUSINESS_NAME_FULL = 'Aradhana Astro Research Society (Regd.)';
export const ASTROLOGER_NAME = 'Dr. Aradhana Bhatnagar';
export const FOUNDER_NAME = 'Astro Lion Ashok Bhatnagar';
export const LOCATION = 'Gwalior, Madhya Pradesh, India';
export const HOURS = '9:00 AM – 7:00 PM IST · Mon–Sat';

export const INSTAGRAM_URL =
  'https://www.instagram.com/aradhana28578?igsh=eDYzZXFkNDUwMmx2';
export const JUSTDIAL_URL = 'https://www.justdial.com/DT-99Y6MPLBS6V';

/**
 * Ranking claim shown beside the Justdial link.
 * CLIENT TO CONFIRM this is currently accurate before launch — Justdial ranks
 * shift over time, and a stale claim is worse than none. Set to null to hide
 * the badge everywhere without touching any component.
 */
export const JUSTDIAL_RANK_CLAIM: string | null = 'Ranked #1 on Justdial';

export const BOOKS_COUNT = 10;

export const SHOW_TESTIMONIALS = false;

export const buildWhatsAppLink = (message?: string) => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
};

export const WA_MESSAGES = {
  general: 'Namaste Dr. Aradhana, I would like to book a consultation.',
  kp: 'Namaste Dr. Aradhana, I would like to know more about Krishnamurti Paddhati consultation.',
  tarot: 'Namaste Dr. Aradhana, I would like to book a Tarot card reading.',
  kundli: 'Namaste Dr. Aradhana, I would like a Vedic birth chart analysis.',
  vastu: 'Namaste Dr. Aradhana, I would like to book a Vastu consultation.',
  reiki: 'Namaste Dr. Aradhana, I would like to book a Reiki healing session.',
  career: 'Namaste Dr. Aradhana, I would like career & business guidance.',
  marriage:
    'Namaste Dr. Aradhana, I would like matrimonial matchmaking / love relationship guidance.',
  divorce: 'Namaste Dr. Aradhana, I would like guidance regarding marriage / divorce matters.',
  childbirth: 'Namaste Dr. Aradhana, I would like guidance regarding childbirth / progeny.',
  gemstone: 'Namaste Dr. Aradhana, I would like a gemstone recommendation.',
  book: 'Namaste Dr. Aradhana, I would like to know how to get a copy of your Tarot book.',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/society', label: 'Society' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/books', label: 'Books' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
] as const;
