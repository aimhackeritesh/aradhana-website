// Books by Dr. Aradhana Bhatnagar
// TODO: Drop cover image files into /public/images/books/ (one per book) and set hasCover: true.
// File names correspond to the `cover` path of each entry below.

export type Book = {
  id: string;
  title: string;
  subtitle?: string;
  series?: string;
  seriesVolume?: string;
  cover: string;
  link: string;
  author: string;
  hasCover?: boolean;
};

export const BOOKS: Book[] = [
  {
    id: 'vol-1-sun',
    title: 'Advanced Stellar Astrology — Planet SUN',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    seriesVolume: 'Vol. I',
    cover: '/images/books/vol-1-sun.jpg',
    link: 'https://amzn.in/d/0dt5Wdg2',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'vol-2-moon',
    title: 'Advanced Stellar Astrology — Planet MOON',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    seriesVolume: 'Vol. II',
    cover: '/images/books/vol-2-moon.jpg',
    link: 'https://amzn.in/d/0i0hFLGB',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'vol-3-mercury',
    title: 'Advanced Stellar Astrology — Planet MERCURY',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    seriesVolume: 'Vol. III',
    cover: '/images/books/vol-3-mercury.jpg',
    link: 'https://amzn.in/d/0bZgRbwa',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'vol-4-mars',
    title: 'Advanced Stellar Astrology — Planet MARS',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    seriesVolume: 'Vol. IV',
    cover: '/images/books/vol-4-mars.jpg',
    link: 'https://amzn.in/d/03Wv7Rwe',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'vol-5-venus',
    title: 'Advanced Stellar Astrology — Planet VENUS',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    seriesVolume: 'Vol. V',
    cover: '/images/books/vol-5-venus.jpg',
    link: 'https://amzn.in/d/0c6VZ1lz',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'vol-6-jupiter',
    title: 'Advanced Stellar Astrology — Planet JUPITER',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    seriesVolume: 'Vol. VI',
    cover: '/images/books/vol-6-jupiter.jpg',
    link: 'https://amzn.in/d/04O4mxqK',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'vol-7-saturn',
    title: 'Advanced Stellar Astrology — Planet SATURN',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    seriesVolume: 'Vol. VII',
    cover: '/images/books/vol-7-saturn.jpg',
    link: 'https://amzn.in/d/01PAtAGh',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'vol-8-nodes',
    title: 'Advanced Stellar Astrology — The Nodes RAHU / KETU',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    seriesVolume: 'Vol. VIII',
    cover: '/images/books/vol-8-nodes.jpg',
    link: 'https://amzn.in/d/0aM10Spn',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'transit',
    title: 'Advanced Stellar Astrology — Planets Transit',
    subtitle: 'Nakshatra Based Analysis',
    series: 'Advanced Stellar Astrology',
    cover: '/images/books/transit.jpg',
    link: 'https://amzn.in/d/0i1If4n0',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
  {
    id: 'prosperity-gems',
    title: 'Prosperity Through Gems',
    subtitle: 'Advanced Stellar Astrology',
    cover: '/images/books/prosperity-gems.jpg',
    link: 'https://amzn.in/d/00vR4PfQ',
    author: 'Dr. Aradhana Bhatnagar',
    hasCover: false,
  },
];
