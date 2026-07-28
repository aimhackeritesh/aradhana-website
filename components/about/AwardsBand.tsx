import AwardChip from '@/components/ui/AwardChip';

const awards = [
  'Jyotish Ratna Bhushan',
  'Jyotish Vibhushan',
  'Devagya Shiromani',
  'Kripacharya Award',
  'Uttarakhand Jyotish Gaurav Award',
];

export default function AwardsBand() {
  return (
    <section className="bg-[var(--color-maroon-900)] py-10 px-4" aria-label="Awards and honours">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-center text-[var(--color-gold-400)] text-2xl mb-6 tracking-wide">
          Honours & Titles
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {awards.map((award) => (
            <AwardChip key={award} label={award} />
          ))}
        </div>
      </div>
    </section>
  );
}
