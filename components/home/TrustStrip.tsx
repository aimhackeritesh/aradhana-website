const stats = [
  { value: '25+ Years', label: 'of family lineage in Krishnamurti Paddhati' },
  { value: 'Hon. Ph.D.', label: 'for research in KP astrology, 2015' },
  { value: 'Published Author', label: 'of more than 10 books on astrology' },
  { value: 'International Seminar Host', label: '1st Vedic & Modern Astro Seminar, 2020' },
];

export default function TrustStrip() {
  return (
    <section className="bg-[var(--color-maroon-900)] py-6 px-4" aria-label="Credentials at a glance">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-y-2 md:divide-y-0 md:divide-x divide-[var(--color-gold-500)]/20">
          {stats.map(({ value, label }, i) => (
            <div key={i} className="flex flex-col items-center text-center px-4 py-4">
              <span className="font-display text-[var(--color-gold-400)] text-xl md:text-2xl font-semibold leading-tight">
                {value}
              </span>
              <span className="font-sans text-[var(--color-cream-50)]/60 text-xs mt-1 leading-snug">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
