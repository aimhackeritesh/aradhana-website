import Image from 'next/image';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import AnimatedArrowLink from '@/components/ui/AnimatedArrowLink';
import MandalaBackground from '@/components/icons/MandalaBackground';
import ZodiacWheel from '@/components/icons/ZodiacWheel';
import DevanagariOm from '@/components/icons/DevanagariOm';
import { BorderBeam } from '@/components/magicui/border-beam';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[var(--color-gold-100)]">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, var(--color-gold-100) 0%, var(--color-cream-50) 50%, var(--color-gold-100) 100%)',
        }}
        aria-hidden="true"
      />
      <MandalaBackground opacity={0.05} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left — copy (60%) */}
          <div className="lg:col-span-3 space-y-6">
            <DevanagariOm size="sm" />

            <div className="space-y-1">
              <p className="font-sans text-xs tracking-[0.25em] text-[var(--color-gold-500)] uppercase font-medium">
                President Astrologer
              </p>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-[var(--color-maroon-900)] leading-tight">
                Dr. Aradhana Bhatnagar
              </h1>
              <p className="font-sans text-base md:text-lg text-[var(--color-ink-600)] tracking-wide mt-3">
                Krishnamurti Paddhati · Tarot · Vedic Astrology
              </p>
            </div>

            <p className="font-display text-xl md:text-2xl text-[var(--color-ink-900)] italic leading-relaxed max-w-xl">
              Guidance drawn from a living tradition — passed down through generations, refined
              through decades of practice and research.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <WhatsAppButton variant="primary" message="general">
                Consult on WhatsApp
              </WhatsAppButton>
              <AnimatedArrowLink
                href="#services"
                className="group inline-flex items-center gap-1.5 font-sans text-sm text-[var(--color-maroon-800)] hover:text-[var(--color-maroon-900)] transition-colors"
              >
                Explore Services
              </AnimatedArrowLink>
            </div>
          </div>

          {/* Right — portrait (40%) */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Zodiac wheel behind photo */}
              <div className="absolute -inset-8 text-[var(--color-gold-500)]/15 flex items-center justify-center pointer-events-none select-none" aria-hidden="true">
                <ZodiacWheel size={340} />
              </div>

              {/* Portrait */}
              <div className="relative w-64 md:w-72 lg:w-80 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold-500)]/40 shadow-xl">
                <Image
                  src="/images/aradhana-portrait.jpg"
                  alt="Dr. Aradhana Bhatnagar, astrologer in Gwalior, wearing a red saree"
                  width={320}
                  height={400}
                  className="object-cover w-full"
                  priority
                  style={{ aspectRatio: '4/5' }}
                />
                {/* Gold overlay */}
                <div
                  className="absolute inset-0 mix-blend-multiply pointer-events-none"
                  style={{ background: 'var(--color-gold-100)', opacity: 0.08 }}
                  aria-hidden="true"
                />
                {/* Animated gold light tracing the frame (Magic UI BorderBeam) */}
                <BorderBeam
                  size={60}
                  duration={8}
                  borderWidth={1.5}
                  colorFrom="transparent"
                  colorTo="#D4A537"
                />
                <BorderBeam
                  size={60}
                  duration={8}
                  delay={4}
                  borderWidth={1.5}
                  colorFrom="transparent"
                  colorTo="#E5B94A"
                />
              </div>

              {/* Floating credential badge */}
              <div className="absolute -bottom-4 -left-4 bg-[var(--color-maroon-900)] text-[var(--color-gold-400)] border border-[var(--color-gold-500)]/40 rounded-sm px-4 py-2 shadow-lg">
                <p className="font-display text-xs tracking-wide leading-snug text-center">
                  Hon. Ph.D. · Jyotish Ratna Bhushan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
