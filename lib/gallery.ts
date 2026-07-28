export type GalleryImage = {
  id: string;
  src: string;
  caption: string;
  alt: string;
  placeholder?: boolean;
};

// All images are student certificates issued by Aradhana Astro Research Society (Regd.), Gwalior.
// Stored at /public/images/gallery/certificates/
// "Correction" versions are the final/corrected certificates; earlier drafts are excluded.
export const CERTIFICATES: GalleryImage[] = [
  {
    id: 'harman-channa',
    src: '/images/gallery/certificates/artboard-1-1.jpg',
    caption: 'Harman Channa — Advance Tarot Card Reading Course',
    alt: 'Certificate awarded to Harman Channa for completing Advance Tarot Card Reading Course from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'amita-bhatnagar',
    src: '/images/gallery/certificates/artboard-2.jpg',
    caption: 'Mrs. Amita Bhatnagar — Modern Vastu Course',
    alt: 'Certificate awarded to Mrs. Amita Bhatnagar for completing Modern Vastu Course from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'anuj-bhatnagar',
    src: '/images/gallery/certificates/artboard-4-1.jpg',
    caption: 'Anuj Bhatnagar — KP Course & Astro Lion Ashok Bhatnagar KP Gold Medal',
    alt: 'Certificate and KP Gold Medal awarded to Anuj Bhatnagar for completing Krishnamurti Paddhati Course',
    placeholder: false,
  },
  {
    id: 'seema-mishra',
    src: '/images/gallery/certificates/certificate---1.jpg',
    caption: 'Smt. Seema Mishra — KP Course & Astro Lion Ashok Bhatnagar KP Gold Medal',
    alt: 'Certificate and KP Gold Medal awarded to Smt. Seema Mishra for completing Krishnamurti Paddhati Course',
    placeholder: false,
  },
  {
    id: 'sarika-neeraj-mishra',
    src: '/images/gallery/certificates/img-whatsapp-image-2026-05-15-at-95452-am.jpg',
    caption: 'Mrs. Sarika Neeraj Mishra — Modern Vastu Course',
    alt: 'Certificate awarded to Mrs. Sarika Neeraj Mishra for completing Modern Vastu Course from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'sunita-verman',
    src: '/images/gallery/certificates/certificate---acharya-sunita-verman-1.jpg',
    caption: 'Acharya Sunita Verman — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Acharya Sunita Verman from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'dr-shreya-singh',
    src: '/images/gallery/certificates/certificate---dr-shreya-singh.jpg',
    caption: 'Dr. Shreya Singh — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Dr. Shreya Singh from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'kalpesh-kharod',
    src: '/images/gallery/certificates/certificate---kalpesh-kharod.jpg',
    caption: 'Kalpesh Kharod — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Kalpesh Kharod from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'meenal-arora-vastu',
    src: '/images/gallery/certificates/certificate---meenal-arora---modern-vaastu.jpg',
    caption: 'Meenal Arora — Modern Vastu Course',
    alt: 'Certificate awarded to Meenal Arora for completing Modern Vastu Course from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'meenal-arora-tarot',
    src: '/images/gallery/certificates/certificate---meenal-arora---tarod-card.jpg',
    caption: 'Meenal Arora — Tarot Card Reading Course',
    alt: 'Certificate awarded to Meenal Arora for completing Tarot Card Reading Course from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'suyash-mathur',
    src: '/images/gallery/certificates/certificate---mr-suyash-mathur-1.jpg',
    caption: 'Mr. Suyash Mathur — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Mr. Suyash Mathur from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'anu-verma',
    src: '/images/gallery/certificates/certificate---mrs-anu-verma-2.jpg',
    caption: 'Mrs. Anu Verma — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Mrs. Anu Verma from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'shilpa-agarwal',
    src: '/images/gallery/certificates/certificate---ms-shilpa-agarwal.jpg',
    caption: 'Ms. Shilpa Agarwal — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Ms. Shilpa Agarwal from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'mukesh-bramhane',
    src: '/images/gallery/certificates/certificate---mukesh-kumar-bramhane.jpg',
    caption: 'Mukesh Kumar Bramhane — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Mukesh Kumar Bramhane from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'prateek-bhadouriya',
    src: '/images/gallery/certificates/certificate---prateek-bhadouriya.jpg',
    caption: 'Prateek Bhadouriya — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Prateek Bhadouriya from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'shreya-singh',
    src: '/images/gallery/certificates/certificate---shreya-singh.jpg',
    caption: 'Shreya Singh — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Shreya Singh from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'monika-nigam',
    src: '/images/gallery/certificates/monika-nigam-correction-3.jpg',
    caption: 'Monika Nigam — KP Course & Astro Lion Ashok Bhatnagar KP Gold Medal',
    alt: 'Certificate and KP Gold Medal awarded to Monika Nigam for completing Krishnamurti Paddhati Course',
    placeholder: false,
  },
  {
    id: 'archana-jindal',
    src: '/images/gallery/certificates/mrs-archana-jindal-2.jpg',
    caption: 'Mrs. Archana Jindal — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Mrs. Archana Jindal from Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'neha-duggal',
    src: '/images/gallery/certificates/neha-duggal-correction-7.jpg',
    caption: 'Neha Duggal — KP Course & Astro Lion Ashok Bhatnagar KP Gold Medal',
    alt: 'Certificate and KP Gold Medal awarded to Neha Duggal for completing Krishnamurti Paddhati Course',
    placeholder: false,
  },
  {
    id: 'priti-bharatwaj',
    src: '/images/gallery/certificates/priti-bharatwaj-correction-6.jpg',
    caption: 'Priti Bharatwaj — KP Course & Astro Lion Ashok Bhatnagar KP Gold Medal',
    alt: 'Certificate and KP Gold Medal awarded to Priti Bharatwaj for completing Krishnamurti Paddhati Course',
    placeholder: false,
  },
  {
    id: 'sandeep-nigam',
    src: '/images/gallery/certificates/sandeep-nigam-correction-6.jpg',
    caption: 'Sandeep Nigam — KP Course & Astro Lion Ashok Bhatnagar KP Gold Medal',
    alt: 'Certificate and KP Gold Medal awarded to Sandeep Nigam for completing Krishnamurti Paddhati Course',
    placeholder: false,
  },
  {
    id: 'bhavika-chotrani',
    src: '/images/gallery/certificates/bhavika-sunder-chotrani-2.jpg',
    caption: 'Bhavika Sunder Chotrani — Aradhana Astro Research Society',
    alt: 'Certificate awarded to Bhavika Sunder Chotrani from Aradhana Astro Research Society',
    placeholder: false,
  },
];

// Award images are pending from the client.
// TODO: Drop award/honor certificate images into /public/images/gallery/awards/
// and update the entries below with real src, caption, alt, and placeholder: false.
export const AWARDS: GalleryImage[] = [
  {
    id: 'award-1',
    src: '/images/gallery/awards/award-1.jpg',
    caption: 'Jyotishacharya — Late Shri Ashok Kumar Bhatnagar',
    alt: 'Certificate of Jyotishacharya awarded to Ashok Kumar Bhatnagar',
    placeholder: true,
  },
  {
    id: 'award-2',
    src: '/images/gallery/awards/award-2.jpg',
    caption: 'Jyotish Martand — Late Shri Ashok Kumar Bhatnagar',
    alt: 'Certificate of Jyotish Martand awarded to Ashok Kumar Bhatnagar',
    placeholder: true,
  },
  {
    id: 'award-3',
    src: '/images/gallery/awards/award-3.jpg',
    caption: 'Jyotish Mahamahopadhyaya — Barkatullah Vishvidyalaya, Bhopal, 2001',
    alt: 'Honorary degree of Jyotish Mahamahopadhyaya conferred on Ashok Kumar Bhatnagar',
    placeholder: true,
  },
  {
    id: 'award-4',
    src: '/images/gallery/awards/award-4.jpg',
    caption: 'Doctor in Law — Astrological Conference, Gwalior, 2007',
    alt: 'Honorary Doctor in Law degree conferred on Ashok Kumar Bhatnagar',
    placeholder: true,
  },
  {
    id: 'award-5',
    src: '/images/gallery/awards/award-5.jpg',
    caption: '23rd International Astrological Conference, Kolkata University, 2013',
    alt: 'Ashok Kumar Bhatnagar as Special Guest at 23rd International Astrological Conference',
    placeholder: true,
  },
  {
    id: 'award-6',
    src: '/images/gallery/awards/award-6.jpg',
    caption: 'Chairman — 24th International Astrological Conference, Kolkata, 2014',
    alt: 'Ashok Kumar Bhatnagar as Chairman at 24th International Astrological Conference',
    placeholder: true,
  },
  {
    id: 'award-7',
    src: '/images/gallery/awards/award-7.jpg',
    caption: '1st International Vedic & Modern Astrological Seminar, Gwalior, 2020',
    alt: 'Award ceremony at the 1st International Vedic and Modern Astrological Seminar',
    placeholder: true,
  },
  {
    id: 'award-8',
    src: '/images/gallery/awards/award-8.jpg',
    caption: 'Aradhana Bhatnagar — Hon. Ph.D. in Krishnamurti Paddhati, 2015',
    alt: 'Honorary Ph.D. awarded to Aradhana Bhatnagar for research in Krishnamurti Paddhati',
    placeholder: true,
  },
];

// Real photographs supplied by the client (July 2026) — award ceremonies, seminars,
// and public recognition. Unlike the AWARDS entries above (which are still text-only
// placeholders awaiting scans), every image here exists on disk.
// Stored at /public/images/gallery/highlights/
export const HIGHLIGHTS: GalleryImage[] = [
  {
    id: 'sonu-sood',
    src: '/images/gallery/highlights/sonu-sood-aradhana.jpg',
    caption: 'Dr. Aradhana Bhatnagar felicitated by actor Sonu Sood',
    alt: 'Dr. Aradhana Bhatnagar receiving an award trophy from actor Sonu Sood at an awards ceremony',
    placeholder: false,
  },
  {
    id: 'jyotish-mahasammelan-2020',
    src: '/images/gallery/highlights/jyotish-mahasammelan-2020.jpg',
    caption: '10th International Jyotish Mahasammelan — New Delhi, 23 February 2020',
    alt: 'Award presentation at the 10th International Jyotish Mahasammelan in New Delhi, February 2020',
    placeholder: false,
  },
  {
    id: 'akshay-excellence-awards',
    src: '/images/gallery/highlights/akshay-excellence-awards.jpg',
    caption: 'Akshay Excellence Awards — felicitation ceremony',
    alt: 'Award being presented on stage at the Akshay Excellence Awards ceremony',
    placeholder: false,
  },
  {
    id: 'amar-ujala-felicitation',
    src: '/images/gallery/highlights/amar-ujala-award.jpg',
    caption: 'Felicitation at an Amar Ujala ceremony',
    alt: 'Award plaque being presented at a felicitation ceremony hosted by Amar Ujala',
    placeholder: false,
  },
  {
    id: 'kolkata-international-seminar',
    src: '/images/gallery/highlights/kolkata-international-seminar.jpg',
    caption:
      'International Astrological Seminar — Krishnamurti Institute of Astrology, Kolkata',
    alt: 'Trophy and certificate presented at the International Astrological Seminar organised by the Krishnamurti Institute of Astrology, Kolkata',
    placeholder: false,
  },
  {
    id: 'founder-with-guest',
    src: '/images/gallery/highlights/founder-with-guest.jpg',
    caption: 'Astro Lion Ashok Bhatnagar with a visiting guest',
    alt: 'Astro Lion Ashok Bhatnagar, founder of Aradhana Astro Research Society, photographed with a visiting guest',
    placeholder: false,
  },
];
