import WhatsAppButton from './WhatsAppButton';
import { PHONE_DISPLAY } from '@/lib/constants';

type Props = {
  heading?: string;
  subheading?: string;
};

export default function CTABand({
  heading = 'Ready to find your path?',
  subheading = 'Speak directly with Dr. Aradhana on WhatsApp.',
}: Props) {
  return (
    <section className="relative bg-[var(--color-maroon-900)] py-16 px-4 overflow-hidden">
      {/* Mandala overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none select-none" aria-hidden="true">
        <MandalaSmall />
      </div>
      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
        <h2 className="font-display text-3xl md:text-4xl text-[var(--color-cream-50)]">
          {heading}
        </h2>
        <p className="font-sans text-[var(--color-cream-50)]/80 text-base">
          {subheading}
        </p>
        <WhatsAppButton variant="large" message="general">
          Message on WhatsApp
        </WhatsAppButton>
        <p className="font-sans text-sm text-[var(--color-gold-400)]/70">
          {PHONE_DISPLAY} · Available 9 AM – 7 PM IST
        </p>
      </div>
    </section>
  );
}

function MandalaSmall() {
  return (
    <svg width="480" height="480" viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="240" cy="240" r="220" stroke="white" strokeWidth="1" />
      <circle cx="240" cy="240" r="180" stroke="white" strokeWidth="0.5" />
      <circle cx="240" cy="240" r="140" stroke="white" strokeWidth="0.5" />
      <circle cx="240" cy="240" r="100" stroke="white" strokeWidth="0.5" />
      <circle cx="240" cy="240" r="60" stroke="white" strokeWidth="0.5" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        const rad = (angle * Math.PI) / 180;
        const x1 = 240 + 60 * Math.cos(rad);
        const y1 = 240 + 60 * Math.sin(rad);
        const x2 = 240 + 220 * Math.cos(rad);
        const y2 = 240 + 220 * Math.sin(rad);
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="0.5" />
        );
      })}
    </svg>
  );
}
