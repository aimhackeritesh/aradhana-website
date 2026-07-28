type IconProps = {
  className?: string;
  size?: number;
};

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 48 48',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true as const,
});

export function KPIcon({ size = 48, className = '' }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      {/* Central star */}
      <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" />
      {/* Nakshatra dots radiating */}
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = (i * 360) / 9;
        const rad = (angle * Math.PI) / 180;
        const x = 24 + 14 * Math.cos(rad);
        const y = 24 + 14 * Math.sin(rad);
        return <circle key={i} cx={x} cy={y} r="1.5" fill="currentColor" />;
      })}
      {/* Outer ring */}
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = (i * 360) / 9;
        const rad = (angle * Math.PI) / 180;
        const x1 = 24 + 8 * Math.cos(rad);
        const y1 = 24 + 8 * Math.sin(rad);
        const x2 = 24 + 14 * Math.cos(rad);
        const y2 = 24 + 14 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" />;
      })}
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function TarotIcon({ size = 48, className = '' }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      {/* Card outline */}
      <rect x="14" y="6" width="20" height="28" rx="2" stroke="currentColor" strokeWidth="1.5" />
      {/* Sun */}
      <circle cx="24" cy="18" r="5" stroke="currentColor" strokeWidth="1.2" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8;
        const rad = (angle * Math.PI) / 180;
        const x1 = 24 + 6.5 * Math.cos(rad);
        const y1 = 18 + 6.5 * Math.sin(rad);
        const x2 = 24 + 9 * Math.cos(rad);
        const y2 = 18 + 9 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" />;
      })}
      {/* Moon */}
      <path d="M20 28 Q24 24 28 28" stroke="currentColor" strokeWidth="1.2" fill="none" />
      {/* Stars below card */}
      <line x1="20" y1="38" x2="24" y2="42" stroke="currentColor" strokeWidth="1" />
      <line x1="24" y1="38" x2="24" y2="42" stroke="currentColor" strokeWidth="1" />
      <line x1="28" y1="38" x2="24" y2="42" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function KundliIcon({ size = 48, className = '' }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      {/* 12-house square chart */}
      <rect x="8" y="8" width="32" height="32" stroke="currentColor" strokeWidth="1.5" />
      <line x1="8" y1="8" x2="24" y2="24" stroke="currentColor" strokeWidth="1" />
      <line x1="40" y1="8" x2="24" y2="24" stroke="currentColor" strokeWidth="1" />
      <line x1="8" y1="40" x2="24" y2="24" stroke="currentColor" strokeWidth="1" />
      <line x1="40" y1="40" x2="24" y2="24" stroke="currentColor" strokeWidth="1" />
      <line x1="8" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="0.75" />
      <line x1="24" y1="8" x2="24" y2="40" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}

export function VastuIcon({ size = 48, className = '' }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      {/* House outline */}
      <path d="M8 22 L24 8 L40 22 L40 42 L8 42 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Compass rose inside */}
      <line x1="24" y1="28" x2="24" y2="34" stroke="currentColor" strokeWidth="1" />
      <line x1="24" y1="28" x2="24" y2="22" stroke="currentColor" strokeWidth="1.5" />
      <line x1="18" y1="28" x2="30" y2="28" stroke="currentColor" strokeWidth="1" />
      <polygon points="24,20 22,25 24,24 26,25" fill="currentColor" />
      <circle cx="24" cy="28" r="3" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}

export function ReikiIcon({ size = 48, className = '' }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      {/* Left hand */}
      <path
        d="M10 32 Q8 24 12 18 Q14 14 16 18 L16 26"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Right hand */}
      <path
        d="M38 32 Q40 24 36 18 Q34 14 32 18 L32 26"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Glowing dot centre */}
      <circle cx="24" cy="26" r="5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="26" r="2" fill="currentColor" />
      {/* Energy rays */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i * 60);
        const rad = (angle * Math.PI) / 180;
        const x1 = 24 + 7 * Math.cos(rad);
        const y1 = 26 + 7 * Math.sin(rad);
        const x2 = 24 + 10 * Math.cos(rad);
        const y2 = 26 + 10 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" />;
      })}
    </svg>
  );
}

export function CareerIcon({ size = 48, className = '' }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      {/* Rising chart line */}
      <polyline
        points="8,38 16,30 24,20 32,26 40,10"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Points */}
      <circle cx="8" cy="38" r="2" fill="currentColor" />
      <circle cx="16" cy="30" r="2" fill="currentColor" />
      <circle cx="24" cy="20" r="2" fill="currentColor" />
      <circle cx="32" cy="26" r="2" fill="currentColor" />
      <circle cx="40" cy="10" r="2" fill="currentColor" />
      {/* Arrow */}
      <path d="M36 8 L42 10 L40 16" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Base line */}
      <line x1="8" y1="42" x2="42" y2="42" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function MarriageIcon({ size = 48, className = '' }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      {/* Two interlinked circles forming infinity */}
      <circle cx="17" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="31" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Hearts in each circle */}
      <path
        d="M14 23 Q14 20 17 20 Q20 20 20 23 Q20 26 17 28 Q14 26 14 23 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
      />
      <path
        d="M28 23 Q28 20 31 20 Q34 20 34 23 Q34 26 31 28 Q28 26 28 23 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
      />
    </svg>
  );
}

export function GemstoneIcon({ size = 48, className = '' }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      {/* Faceted gem */}
      <polygon
        points="24,8 38,18 34,36 14,36 10,18"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Facet lines */}
      <line x1="24" y1="8" x2="24" y2="36" stroke="currentColor" strokeWidth="0.75" />
      <line x1="10" y1="18" x2="38" y2="18" stroke="currentColor" strokeWidth="0.75" />
      <line x1="10" y1="18" x2="34" y2="36" stroke="currentColor" strokeWidth="0.5" />
      <line x1="38" y1="18" x2="14" y2="36" stroke="currentColor" strokeWidth="0.5" />
      <line x1="24" y1="8" x2="10" y2="18" stroke="currentColor" strokeWidth="0.5" />
      <line x1="24" y1="8" x2="38" y2="18" stroke="currentColor" strokeWidth="0.5" />
      {/* Sparkle */}
      <line x1="40" y1="10" x2="44" y2="6" stroke="currentColor" strokeWidth="1" />
      <line x1="38" y1="8" x2="44" y2="8" stroke="currentColor" strokeWidth="1" />
      <line x1="42" y1="6" x2="42" y2="12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
