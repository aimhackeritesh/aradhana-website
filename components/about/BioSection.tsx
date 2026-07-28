import Image from 'next/image';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';

export default function BioSection() {
  return (
    <section className="py-16 px-4 bg-[var(--color-cream-50)]" aria-labelledby="bio-heading">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Portrait */}
          <div className="flex justify-center lg:justify-start lg:col-span-1">
            <div className="w-64 md:w-72 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/40 shadow-lg sticky top-24">
              <Image
                src="/images/aradhana-portrait.jpg"
                alt="Dr. Aradhana Bhatnagar"
                width={288}
                height={360}
                className="object-cover w-full"
                style={{ aspectRatio: '4/5' }}
              />
              <div
                className="absolute inset-0 mix-blend-multiply pointer-events-none"
                style={{ background: 'var(--color-gold-100)', opacity: 0.08 }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Bio content */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <OrnamentalDivider width={160} />
              <h1
                id="bio-heading"
                className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)] mt-4 leading-tight"
              >
                About Dr. Aradhana Bhatnagar
              </h1>
            </div>

            {[
              {
                heading: 'Born of Wisdom',
                body: `Dr. Aradhana Bhatnagar was born and raised in Gwalior, Madhya Pradesh. From childhood she was drawn to astrology — sitting beside her father as he worked, listening to the questions clients brought, and watching how a chart could be read as a map of a life. What began as fascination became, over years of patient study, a discipline.`,
              },
              {
                heading: 'Academic Foundations',
                body: `Her education reflects an unusual breadth: a B.Tech in Electronics & Communication, an MBA in Human Resource Management, and an MA in Astrology. The technical training taught her precision; the management training taught her how people make decisions; the astrological training gave her the language to bring both to bear on a client's life.`,
              },
              {
                heading: 'Mastering the Art',
                body: `She learned the principles of Krishnamurti Paddhati by heart from her father, the eminent Astro Lion Ashok Bhatnagar. Alongside KP, she developed deep expertise in Tarot card reading.\n\nIn 2015 she was awarded an Honorary Ph.D. for her research on Career — Job or Business through Krishnamurti Paddhati. In 2020 she authored Enrich Your Future Through Tarot Cards — a practical guide drawn from her years of consultation work.`,
              },
              {
                heading: 'Recognition',
                body: `Her contributions to the field have been recognized through several honorary titles awarded at astrological seminars across India.`,
              },
            ].map(({ heading, body }) => (
              <div key={heading} className="space-y-3">
                <h2 className="font-display text-2xl text-[var(--color-maroon-800)]">{heading}</h2>
                {body.split('\n\n').map((para, i) => (
                  <p key={i} className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
