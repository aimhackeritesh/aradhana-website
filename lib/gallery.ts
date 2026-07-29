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

// Photographs of the late founder, Astro Lion Ashok Bhatnagar (1952–2020),
// supplied by the family July 2026. Stored at /public/images/gallery/founder/
export const FOUNDER_PHOTOS: GalleryImage[] = [
  {
    id: 'founder-portrait-sash',
    src: '/images/gallery/founder/founder-portrait-sash.jpg',
    caption: 'Astro Lion Ashok Bhatnagar — Founder, Aradhana Astro Research Society',
    alt: 'Portrait of Astro Lion Ashok Bhatnagar wearing a ceremonial sash and rudraksha mala',
    placeholder: false,
  },
  {
    id: 'founder-seminar-brochure-2020',
    src: '/images/gallery/founder/founder-seminar-brochure-2020.jpg',
    caption: '1st International Vedic & Modern Astrological Seminar — Gwalior, February 2020',
    alt: 'Ashok Bhatnagar holding the programme for the 1st International Vedic and Modern Astrological Seminar, February 2020',
    placeholder: false,
  },
  {
    id: 'founder-at-podium',
    src: '/images/gallery/founder/founder-at-podium.jpg',
    caption: 'Addressing an astrological gathering',
    alt: 'Ashok Bhatnagar speaking from a podium at an astrological conference',
    placeholder: false,
  },
  {
    id: 'founder-amar-ujala-mahakumbh-2018',
    src: '/images/gallery/founder/founder-amar-ujala-mahakumbh-2018.jpg',
    caption: 'Amar Ujala Jyotish Mahakumbh, 2018',
    alt: 'Ashok Bhatnagar speaking at the Amar Ujala Jyotish Mahakumbh in 2018',
    placeholder: false,
  },
  {
    id: 'founder-honoured-medal',
    src: '/images/gallery/founder/founder-honoured-medal.jpg',
    caption: 'Honoured at an astrological conference',
    alt: 'Ashok Bhatnagar being honoured with a medal at an astrological conference',
    placeholder: false,
  },
  {
    id: 'founder-receiving-award',
    src: '/images/gallery/founder/founder-receiving-award.jpg',
    caption: 'Receiving recognition for contribution to Jyotish',
    alt: 'Ashok Bhatnagar receiving an award plaque at an astrological ceremony',
    placeholder: false,
  },
  {
    id: 'founder-presenting-plaque',
    src: '/images/gallery/founder/founder-presenting-plaque.jpg',
    caption: 'Presenting an honour on behalf of the Society',
    alt: 'Ashok Bhatnagar presenting a commemorative plaque to a guest on stage',
    placeholder: false,
  },
  {
    id: 'founder-honouring-intl-delegate',
    src: '/images/gallery/founder/founder-honouring-intl-delegate.jpg',
    caption: 'Honouring an international delegate',
    alt: 'Ashok Bhatnagar honouring an international delegate at a seminar',
    placeholder: false,
  },
  {
    id: 'founder-lamp-lighting',
    src: '/images/gallery/founder/founder-lamp-lighting.jpg',
    caption: 'Lamp-lighting ceremony opening the seminar',
    alt: 'Traditional lamp-lighting ceremony opening an astrological seminar, with Ashok Bhatnagar among the dignitaries',
    placeholder: false,
  },
  {
    id: 'founder-welcoming-guest-1',
    src: '/images/gallery/founder/founder-welcoming-guest-1.jpg',
    caption: 'Welcoming a guest to the seminar',
    alt: 'Ashok Bhatnagar welcoming a garlanded guest at an astrological seminar',
    placeholder: false,
  },
  {
    id: 'founder-welcoming-guest-2',
    src: '/images/gallery/founder/founder-welcoming-guest-2.jpg',
    caption: 'Felicitating a senior astrologer',
    alt: 'Ashok Bhatnagar placing a garland on a senior astrologer',
    placeholder: false,
  },
  {
    id: 'founder-welcoming-guest-3',
    src: '/images/gallery/founder/founder-welcoming-guest-3.jpg',
    caption: 'Felicitating a visiting dignitary',
    alt: 'Ashok Bhatnagar garlanding a visiting dignitary at a conference',
    placeholder: false,
  },
  {
    id: 'founder-welcoming-intl-guest',
    src: '/images/gallery/founder/founder-welcoming-intl-guest.jpg',
    caption: 'Welcoming an international scholar',
    alt: 'Ashok Bhatnagar garlanding an international scholar attending the seminar',
    placeholder: false,
  },
  {
    id: 'founder-with-intl-guest',
    src: '/images/gallery/founder/founder-with-intl-guest.jpg',
    caption: 'With an international guest of the Society',
    alt: 'Ashok Bhatnagar standing with an international guest of the Aradhana Astro Research Society',
    placeholder: false,
  },
  {
    id: 'founder-garlanding-dignitary-1',
    src: '/images/gallery/founder/founder-garlanding-dignitary-1.jpg',
    caption: 'Receiving blessings at a conference',
    alt: 'Ashok Bhatnagar greeting a senior dignitary at an astrological conference',
    placeholder: false,
  },
  {
    id: 'founder-garlanding-dignitary-2',
    src: '/images/gallery/founder/founder-garlanding-dignitary-2.jpg',
    caption: 'Felicitation at an astrological gathering',
    alt: 'Ashok Bhatnagar felicitating a guest with a shawl at an astrological gathering',
    placeholder: false,
  },
  {
    id: 'founder-with-colleague',
    src: '/images/gallery/founder/founder-with-colleague.jpg',
    caption: 'With a fellow astrologer',
    alt: 'Ashok Bhatnagar photographed with a fellow astrologer',
    placeholder: false,
  },
  {
    id: 'founder-with-visitor',
    src: '/images/gallery/founder/founder-with-visitor.jpg',
    caption: 'With a visitor at his residence',
    alt: 'Ashok Bhatnagar photographed with a visitor at his residence in Gwalior',
    placeholder: false,
  },
];

// Society events, felicitations and publications — supplied by the client
// July 2026. Stored at /public/images/gallery/events/
export const EVENTS: GalleryImage[] = [
  { id: 'sonu-sood-1', src: '/images/gallery/events/sonu-sood-1.jpg', caption: 'Felicitated by actor Sonu Sood', alt: 'Dr. Aradhana Bhatnagar receiving an award from actor Sonu Sood', placeholder: false },
  { id: 'sonu-sood-2', src: '/images/gallery/events/sonu-sood-2.jpg', caption: 'Award presentation with Sonu Sood', alt: 'Dr. Aradhana Bhatnagar holding an award trophy with actor Sonu Sood', placeholder: false },
  { id: 'amar-ujala-award', src: '/images/gallery/events/amar-ujala-award.jpg', caption: 'Honoured at an Amar Ujala ceremony', alt: 'Dr. Aradhana Bhatnagar receiving a citation at an Amar Ujala felicitation ceremony', placeholder: false },
  { id: 'amar-ujala-mahakumbh-2018-podium', src: '/images/gallery/events/amar-ujala-mahakumbh-2018-podium.jpg', caption: 'Speaking at Amar Ujala Jyotish Mahakumbh, 2018', alt: 'Dr. Aradhana Bhatnagar addressing the Amar Ujala Jyotish Mahakumbh in 2018', placeholder: false },
  { id: 'lifetime-achievement-trophy', src: '/images/gallery/events/lifetime-achievement-trophy.jpg', caption: 'Life Time Achievement Award presentation, Aradhana Astro Research Society', alt: 'Dr. Aradhana Bhatnagar presenting a Life Time Achievement Award trophy and citation', placeholder: false },
  { id: 'jyotish-mahasammelan-2020-award', src: '/images/gallery/events/jyotish-mahasammelan-2020-award.jpg', caption: '10th International Jyotish Mahasammelan — New Delhi, 23 February 2020', alt: 'Award presentation at the 10th International Jyotish Mahasammelan, New Delhi, February 2020', placeholder: false },
  { id: 'jyotish-mahasammelan-2020-stage', src: '/images/gallery/events/jyotish-mahasammelan-2020-stage.jpg', caption: '10th International Jyotish Mahasammelan — on stage', alt: 'Dignitaries on stage at the 10th International Jyotish Mahasammelan, New Delhi', placeholder: false },
  { id: 'akshay-excellence-awards-board', src: '/images/gallery/events/akshay-excellence-awards-board.jpg', caption: 'Akshay Excellence Awards — Board Members of Trust', alt: 'Award presentation at the Akshay Excellence Awards ceremony', placeholder: false },
  { id: 'seminar-stage-group', src: '/images/gallery/events/seminar-stage-group.jpg', caption: '1st International Vedic & Modern Astrological Seminar — Gwalior, 2020', alt: 'Dignitaries on stage at the 1st International Vedic and Modern Astrological Seminar in Gwalior', placeholder: false },
  { id: 'aarti-ceremony', src: '/images/gallery/events/aarti-ceremony.jpg', caption: 'Inaugural ceremony of the international seminar', alt: 'Traditional inaugural ceremony at the international astrological seminar', placeholder: false },
  { id: 'book-launch-1', src: '/images/gallery/events/book-launch-1.jpg', caption: 'Book launch at the international seminar', alt: 'Dr. Aradhana Bhatnagar and dignitaries launching her books on stage', placeholder: false },
  { id: 'book-launch-2', src: '/images/gallery/events/book-launch-2.jpg', caption: 'Book launch — full gathering', alt: 'Dignitaries holding copies of Dr. Aradhana Bhatnagar books at the launch', placeholder: false },
  { id: 'book-launch-3', src: '/images/gallery/events/book-launch-3.jpg', caption: 'Publications released at the seminar', alt: 'Books being released on stage at the astrological seminar', placeholder: false },
  { id: 'publications-collage', src: '/images/gallery/events/publications-collage.jpg', caption: 'Published works and appearances', alt: 'Collage of books authored by Dr. Aradhana Bhatnagar alongside event photographs', placeholder: false },
  { id: 'award-presentation-group', src: '/images/gallery/events/award-presentation-group.jpg', caption: 'Award presentation at a national conference', alt: 'Dr. Aradhana Bhatnagar at an award presentation with fellow astrologers', placeholder: false },
  { id: 'felicitation-ceremony', src: '/images/gallery/events/felicitation-ceremony.jpg', caption: 'Felicitation at an astrological gathering', alt: 'Felicitation ceremony at an astrological gathering', placeholder: false },
  { id: 'felicitation-with-flowers', src: '/images/gallery/events/felicitation-with-flowers.jpg', caption: 'Felicitation at an All India Jyotish Mahasabha', alt: 'Dr. Aradhana Bhatnagar being felicitated with flowers at an All India Jyotish gathering', placeholder: false },
  { id: 'palmistry-workshop-2017', src: '/images/gallery/events/palmistry-workshop-2017.jpg', caption: 'Workshop on Secrets of Palmistry — Gwalior, 2017', alt: 'Dr. Aradhana Bhatnagar at a palmistry workshop in Gwalior, 2017', placeholder: false },
  { id: 'palmistry-workshop-award', src: '/images/gallery/events/palmistry-workshop-award.jpg', caption: 'Recognition at the palmistry workshop', alt: 'Award being presented at the palmistry workshop in Gwalior', placeholder: false },
  { id: 'seminar-address', src: '/images/gallery/events/seminar-address.jpg', caption: 'Addressing a seminar audience', alt: 'Dr. Aradhana Bhatnagar speaking from the podium at a seminar', placeholder: false },
  { id: 'with-family-and-colleagues', src: '/images/gallery/events/with-family-and-colleagues.jpg', caption: 'With family and colleagues of the Society', alt: 'Members of the Aradhana Astro Research Society photographed together', placeholder: false },
  { id: 'award-medal-plaque', src: '/images/gallery/events/award-medal-plaque.jpg', caption: 'Medal and citation received by the Society', alt: 'Framed award medal and citation presented to Aradhana Astro Research Society', placeholder: false },
  { id: 'at-work', src: '/images/gallery/events/at-work.jpg', caption: 'At work — consultations and research', alt: 'Dr. Aradhana Bhatnagar at her desk working on astrological research', placeholder: false },
];

// Portrait photographs. Stored at /public/images/gallery/portraits/
export const PORTRAITS: GalleryImage[] = [
  { id: 'aradhana-1', src: '/images/gallery/portraits/aradhana-1.jpg', caption: 'Dr. Aradhana Bhatnagar', alt: 'Portrait of Dr. Aradhana Bhatnagar', placeholder: false },
  { id: 'aradhana-2', src: '/images/gallery/portraits/aradhana-2.jpg', caption: 'Dr. Aradhana Bhatnagar', alt: 'Portrait of Dr. Aradhana Bhatnagar in a red and gold outfit', placeholder: false },
  { id: 'aradhana-3', src: '/images/gallery/portraits/aradhana-3.jpg', caption: 'Dr. Aradhana Bhatnagar', alt: 'Portrait of Dr. Aradhana Bhatnagar seated', placeholder: false },
  { id: 'aradhana-4', src: '/images/gallery/portraits/aradhana-4.jpg', caption: 'Dr. Aradhana Bhatnagar', alt: 'Portrait of Dr. Aradhana Bhatnagar in a floral outfit', placeholder: false },
  { id: 'aradhana-5', src: '/images/gallery/portraits/aradhana-5.jpg', caption: 'Dr. Aradhana Bhatnagar', alt: 'Portrait of Dr. Aradhana Bhatnagar', placeholder: false },
  { id: 'archana-rathore', src: '/images/gallery/portraits/archana-rathore.jpg', caption: 'Archana Rathore — Secretary, Aradhana Astro Research Society', alt: 'Portrait of Archana Rathore, Secretary of Aradhana Astro Research Society', placeholder: false },
];
