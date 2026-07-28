export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  heroDescription: string;
  waMessage: string;
  whatYouReceive: string[];
  faq: { question: string; answer: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: 'kp-astrology',
    title: 'Krishnamurti Paddhati',
    shortDescription:
      'Precise predictive astrology using stellar Nakshatra sub-divisions — Dr. Aradhana\'s specialty, learned from her father.',
    heroDescription:
      'Krishnamurti Paddhati (KP) is a precise predictive system that uses Nakshatra sub-divisions to answer specific questions with clarity. It is the system Dr. Aradhana learned from her father and has practiced for over two decades.',
    waMessage: 'Namaste Dr. Aradhana, I would like to know more about Krishnamurti Paddhati consultation.',
    whatYouReceive: [
      'Detailed chart cast in KP method using your accurate birth details',
      'Answers to specific questions you bring (career, marriage, finance, health, timing)',
      'Guidance on cusp sub-lords relevant to your concerns',
      'Suggested timing windows where applicable',
      'Recommended remedies, only where genuinely needed',
      'A clear written summary you can reference later',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'Your date, time, and place of birth. The more accurate the birth time, the more precise the KP reading. If you have a specific question, share it in advance.',
      },
      {
        question: 'How long does a typical KP consultation last?',
        answer:
          'Most consultations run 45–60 minutes depending on the depth of your questions. Complex multi-topic readings may take longer.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Dr. Aradhana remains available for brief clarifications after the session via WhatsApp.',
      },
    ],
  },
  {
    slug: 'tarot-reading',
    title: 'Tarot Card Reading',
    shortDescription:
      'Insight on specific questions — career, relationships, decisions — drawn from her published methodology.',
    heroDescription:
      'Tarot is a discipline of asking the right question. Dr. Aradhana, who authored Enrich Your Future Through Tarot Cards in 2020, brings years of consultation experience to each reading.',
    waMessage: 'Namaste Dr. Aradhana, I would like to book a Tarot card reading.',
    whatYouReceive: [
      'A focused reading on your specific question or situation',
      'Card-by-card interpretation in plain, practical language',
      'Guidance on the likely direction and what to watch for',
      'Clarity on choices you are weighing',
      'Follow-up notes summarising the reading',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'The clearer and more specific your question, the more useful the reading. You don\'t need birth details for Tarot.',
      },
      {
        question: 'How long does a typical Tarot session last?',
        answer: 'A single-question reading typically takes 30 minutes; multi-topic sessions run 45–60 minutes.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Brief clarifications are available via WhatsApp after your session.',
      },
    ],
  },
  {
    slug: 'vedic-kundli',
    title: 'Vedic Birth Chart Analysis',
    shortDescription:
      'Traditional Janma Kundli reading covering life path, doshas, dashas, and remedies.',
    heroDescription:
      'Your Janma Kundli is a snapshot of the sky at your birth — a map of life patterns, periods, and potentials. A traditional Vedic reading covers life direction, current dasha, doshas if any, and applicable remedies.',
    waMessage: 'Namaste Dr. Aradhana, I would like a Vedic birth chart analysis.',
    whatYouReceive: [
      'Complete Janma Kundli cast and interpreted',
      'Analysis of your current Dasha and Antardasha period',
      'Assessment of doshas (Mangal, Kaal Sarp, etc.) where present',
      'Guidance on key life areas: career, marriage, health, finances',
      'Practical remedies where genuinely indicated',
      'Written summary of findings',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'Date, time, and place of birth. Accurate birth time (within 15 minutes) gives a much more reliable reading.',
      },
      {
        question: 'How long does a typical Kundli reading take?',
        answer: 'A comprehensive birth chart reading takes 60–90 minutes.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Dr. Aradhana is available for brief follow-up via WhatsApp after your session.',
      },
    ],
  },
  {
    slug: 'vastu',
    title: 'Modern Vastu Consultation',
    shortDescription:
      'Harmonizing your home or workplace energy using Vastu principles adapted for contemporary spaces.',
    heroDescription:
      'Vastu is the science of harmonizing your living and working spaces with the elements. Modern homes and offices need adaptations of classical Vastu — practical guidance you can actually apply.',
    waMessage: 'Namaste Dr. Aradhana, I would like to book a Vastu consultation.',
    whatYouReceive: [
      'Analysis of your home or office floor plan',
      'Room-by-room Vastu assessment',
      'Practical adjustments you can make without demolition',
      'Guidance on directions for key activities (sleeping, working, cooking)',
      'Remedies for Vastu defects that cannot be physically corrected',
      'Written report with prioritised recommendations',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'A floor plan or sketch of your home/office with compass direction marked. Photos of the space are helpful.',
      },
      {
        question: 'How long does a Vastu consultation take?',
        answer: 'Typically 60 minutes for a single property. Larger properties may take longer.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Clarifications on specific recommendations are available via WhatsApp after your session.',
      },
    ],
  },
  {
    slug: 'reiki-healing',
    title: 'Reiki Healing',
    shortDescription:
      'Energy healing sessions to restore balance, address stress, and support physical and emotional wellbeing.',
    heroDescription:
      'Reiki is an energy-based healing practice that supports physical and emotional balance. Sessions can address stress, sleep, recovery, and general wellbeing.',
    waMessage: 'Namaste Dr. Aradhana, I would like to book a Reiki healing session.',
    whatYouReceive: [
      'A focused Reiki healing session tailored to your needs',
      'Assessment of energy blocks and imbalances',
      'Channelling of healing energy through traditional hand positions',
      'Guidance on self-care practices to support ongoing balance',
      'Post-session notes on what was observed and addressed',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'A brief description of what you\'re seeking support with — physical discomfort, emotional stress, sleep, or general energy restoration.',
      },
      {
        question: 'How long does a Reiki session last?',
        answer: 'Sessions typically run 45–60 minutes.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Guidance on continuing practices is available via WhatsApp after your session.',
      },
    ],
  },
  {
    slug: 'career-business',
    title: 'Career & Business Guidance',
    shortDescription:
      'Job vs. business decisions, timing, and direction — backed by Dr. Aradhana\'s Honorary Ph.D. research in this domain.',
    heroDescription:
      'Should you take the job or start the business? Switch fields? Wait for the right time? Dr. Aradhana\'s Honorary Ph.D. research focused specifically on career questions through KP — this is her area of deepest study.',
    waMessage: 'Namaste Dr. Aradhana, I would like career & business guidance.',
    whatYouReceive: [
      'KP-based analysis of your career and business potential in your chart',
      'Assessment of the current planetary period for career decisions',
      'Timing guidance — when to move, when to wait',
      'Clarity on job vs. business suitability based on your chart',
      'Guidance on fields and directions aligned with your chart',
      'Written summary with specific timing windows',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'Date, time, and place of birth. A brief description of your current situation and the decision you\'re facing.',
      },
      {
        question: 'How long does a career guidance session last?',
        answer: 'Typically 45–60 minutes.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Brief clarifications are available via WhatsApp after your session.',
      },
    ],
  },
  {
    slug: 'matrimonial-matchmaking',
    title: 'Matrimonial Matchmaking & Love Relationship Guidance',
    shortDescription:
      'Matchmaking, love and relationship guidance — compatibility read through KP and Vedic methods.',
    heroDescription:
      'Whether you are considering a proposed match, navigating a love relationship, or seeking clarity on a partner, the charts show compatibility with far more nuance than a Guna count alone. Confidential guidance for prospective matches, couples, and anyone facing questions in love.',
    waMessage:
      'Namaste Dr. Aradhana, I would like matrimonial matchmaking / love relationship guidance.',
    whatYouReceive: [
      'Guna Milan score with detailed interpretation',
      'Chart-level compatibility assessment beyond the Guna count',
      'Love and relationship guidance — timing, obstacles, and direction',
      'Analysis of Mangal Dosha and other compatibility factors',
      'Assessment of planetary periods for both partners',
      'Honest assessment where concerns exist, with remedies where applicable',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'Date, time, and place of birth for both individuals. If you only have your own details, that is still enough to begin.',
      },
      {
        question: 'Can I consult about a love relationship, not just an arranged match?',
        answer:
          'Yes. Many who come to Dr. Aradhana are navigating love relationships, family resistance, or uncertainty about a partner. All consultations are treated in strict confidence.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Brief clarifications are available via WhatsApp after your session.',
      },
    ],
  },
  {
    slug: 'marriage-divorce-guidance',
    title: 'Marriage & Divorce Guidance',
    shortDescription:
      'Support through marital difficulty, separation, and divorce — with clarity on timing and the path ahead.',
    heroDescription:
      'Marriage brings questions that are rarely simple: delays, discord, separation, or the decision to part. The chart can show where the difficulty originates, which periods carry strain, and when conditions ease. Guidance offered with discretion and without judgement.',
    waMessage:
      'Namaste Dr. Aradhana, I would like guidance regarding marriage / divorce matters.',
    whatYouReceive: [
      'Analysis of the marriage house, its lord, and afflicting planets',
      'Understanding of why the current difficulty is arising',
      'Assessment of planetary periods driving strain, and when they ease',
      'Guidance on reconciliation prospects where they exist',
      'Clarity on timing if separation is being considered',
      'Remedies where genuinely applicable — never as a substitute for your own judgement',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'Date, time, and place of birth — yours, and your spouse’s if available. A brief note on the situation helps.',
      },
      {
        question: 'Is this consultation confidential?',
        answer:
          'Completely. Matters of marriage and separation are treated with strict discretion.',
      },
      {
        question: 'Will I be told what to do?',
        answer:
          'No. Dr. Aradhana offers clarity on what the chart indicates and how periods are likely to unfold. The decision always remains yours.',
      },
    ],
  },
  {
    slug: 'childbirth-progeny',
    title: 'Childbirth & Progeny Guidance',
    shortDescription:
      'Guidance on conception, delays in childbirth, and progeny-related questions through the chart.',
    heroDescription:
      'Questions of childbirth carry a weight few others do. Through the fifth house, its lord, and the relevant planetary periods, the chart offers insight into timing, obstacles, and favourable windows — offered gently, and always alongside, never instead of, medical care.',
    waMessage:
      'Namaste Dr. Aradhana, I would like guidance regarding childbirth / progeny.',
    whatYouReceive: [
      'Analysis of the fifth house, its lord, and progeny indicators',
      'Assessment of favourable periods for conception',
      'Understanding of any afflictions causing delay',
      'Guidance for both partners where charts are available',
      'Suggested remedies and observances where applicable',
      'A calm, confidential space to ask what you need to ask',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'Date, time, and place of birth for both partners where possible.',
      },
      {
        question: 'Does this replace medical advice?',
        answer:
          'No — and it is never presented as such. Astrological guidance on progeny is offered alongside proper medical care, not in place of it.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Brief clarifications are available via WhatsApp after your session.',
      },
    ],
  },
  {
    slug: 'gemstone',
    title: 'Gemstone Recommendation',
    shortDescription:
      'Personalized gemstone suggestions based on your chart, with guidance on selection, energization, and wearing.',
    heroDescription:
      'A gemstone, worn correctly, can support the right planetary energies in your chart — but the wrong stone, or the right stone worn carelessly, does nothing. Personalized recommendations based on your full chart, with guidance on selection, energization, and wearing.',
    waMessage: 'Namaste Dr. Aradhana, I would like a gemstone recommendation.',
    whatYouReceive: [
      'Chart analysis to identify beneficial planets and their gemstones',
      'Specific gemstone recommendations with quality guidance',
      'Instructions on how to energize and activate the stone',
      'Guidance on which finger and metal to use',
      'Timing recommendations for wearing',
      'Cautions on stones to avoid based on your chart',
    ],
    faq: [
      {
        question: 'What information do I need to share before the consultation?',
        answer:
          'Date, time, and place of birth.',
      },
      {
        question: 'How long does a gemstone consultation take?',
        answer: 'Typically 30–45 minutes.',
      },
      {
        question: 'Can I follow up with questions afterwards?',
        answer:
          'Yes. Questions about specific stones or sources are welcome via WhatsApp after your session.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
