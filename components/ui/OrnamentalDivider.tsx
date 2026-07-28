type Props = {
  width?: number;
  className?: string;
};

export default function OrnamentalDivider({ width = 200, className = '' }: Props) {
  return (
    <svg
      width={width}
      height="20"
      viewBox="0 0 200 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <line x1="0" y1="10" x2="75" y2="10" stroke="var(--color-gold-500)" strokeWidth="0.75" />
      <path
        d="M85 10 L90 5 L95 10 L100 5 L105 10 L110 5 L115 10"
        stroke="var(--color-gold-500)"
        strokeWidth="0.75"
        fill="none"
      />
      <circle cx="100" cy="10" r="3" fill="var(--color-gold-500)" />
      <circle cx="88" cy="10" r="1.5" fill="var(--color-gold-500)" />
      <circle cx="112" cy="10" r="1.5" fill="var(--color-gold-500)" />
      <line x1="125" y1="10" x2="200" y2="10" stroke="var(--color-gold-500)" strokeWidth="0.75" />
    </svg>
  );
}
