type Props = {
  className?: string;
  opacity?: number;
};

export default function MandalaBackground({ className = '', opacity = 0.06 }: Props) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
      style={{ opacity }}
    >
      <svg
        width="700"
        height="700"
        viewBox="0 0 700 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[var(--color-gold-500)]"
      >
        {[60, 110, 160, 210, 270, 320].map((r) => (
          <circle key={r} cx="350" cy="350" r={r} stroke="currentColor" strokeWidth="0.8" />
        ))}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          const rad = (angle * Math.PI) / 180;
          const x1 = 350 + 60 * Math.cos(rad);
          const y1 = 350 + 60 * Math.sin(rad);
          const x2 = 350 + 320 * Math.cos(rad);
          const y2 = 350 + 320 * Math.sin(rad);
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.5" />
          );
        })}
        {/* Petal layer */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          const rad = (angle * Math.PI) / 180;
          const cx = 350 + 135 * Math.cos(rad);
          const cy = 350 + 135 * Math.sin(rad);
          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="20"
              ry="40"
              stroke="currentColor"
              strokeWidth="0.5"
              fill="none"
              transform={`rotate(${angle}, ${cx}, ${cy})`}
            />
          );
        })}
        <circle cx="350" cy="350" r="15" stroke="currentColor" strokeWidth="1" />
        <circle cx="350" cy="350" r="5" fill="currentColor" opacity="0.5" />
      </svg>
    </div>
  );
}
