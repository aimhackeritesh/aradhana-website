type Props = {
  size?: number;
  className?: string;
};

export default function ZodiacWheel({ size = 320, className = '' }: Props) {
  const signs = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer ring */}
      <circle cx="160" cy="160" r="148" stroke="currentColor" strokeWidth="1" />
      <circle cx="160" cy="160" r="120" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="160" cy="160" r="90" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="160" cy="160" r="40" stroke="currentColor" strokeWidth="0.75" />

      {/* 12 house divisions */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x1 = 160 + 40 * Math.cos(angle);
        const y1 = 160 + 40 * Math.sin(angle);
        const x2 = 160 + 148 * Math.cos(angle);
        const y2 = 160 + 148 * Math.sin(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.5" />;
      })}

      {/* Zodiac symbols */}
      {signs.map((sign, i) => {
        const angle = (i * 30 + 15 - 90) * (Math.PI / 180);
        const x = 160 + 134 * Math.cos(angle);
        const y = 160 + 134 * Math.sin(angle);
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="13"
            fill="currentColor"
            opacity="0.8"
          >
            {sign}
          </text>
        );
      })}

      {/* Centre dot */}
      <circle cx="160" cy="160" r="6" fill="currentColor" opacity="0.6" />
    </svg>
  );
}
