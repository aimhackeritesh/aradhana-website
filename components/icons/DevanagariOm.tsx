type Props = {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const sizeClass = {
  sm: 'text-2xl',
  md: 'text-4xl',
  lg: 'text-6xl',
};

export default function DevanagariOm({ size = 'md', className = '' }: Props) {
  return (
    <span
      className={`font-devanagari text-[var(--color-gold-500)] select-none ${sizeClass[size]} ${className}`}
      aria-hidden="true"
    >
      ॐ
    </span>
  );
}
