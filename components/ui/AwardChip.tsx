type Props = {
  label: string;
};

export default function AwardChip({ label }: Props) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[var(--color-gold-500)] bg-transparent text-[var(--color-gold-400)] font-display text-sm tracking-wide">
      <span aria-hidden="true" className="text-[var(--color-gold-500)] text-xs">★</span>
      {label}
    </span>
  );
}
