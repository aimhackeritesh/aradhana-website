type Props = {
  label: string;
};

export default function CredentialChip({ label }: Props) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full border border-[var(--color-gold-500)]/50 bg-[var(--color-gold-100)] text-[var(--color-maroon-900)] font-sans text-xs font-medium tracking-wide">
      {label}
    </span>
  );
}
