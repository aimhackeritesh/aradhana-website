import type { Metadata } from 'next';
import Image from 'next/image';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import {
  PHONE_DISPLAY,
  HOURS,
  LOCATION,
  buildWhatsAppLink,
  WA_MESSAGES,
  INSTAGRAM_URL,
  JUSTDIAL_URL,
} from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Dr. Aradhana Bhatnagar — Astrologer, Gwalior',
  description:
    'Reach Dr. Aradhana Bhatnagar on WhatsApp at +91 98263 44688. Mon–Sat, 9 AM – 7 PM IST.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <section className="py-20 px-4 bg-[var(--color-cream-50)]" aria-labelledby="contact-heading">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 space-y-4">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h1
            id="contact-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Get in Touch
          </h1>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-xl mx-auto leading-relaxed">
            The fastest way to reach Dr. Aradhana is on WhatsApp. For most consultations she'll begin
            with a few questions about what you're seeking guidance on, and ask for your birth details
            if relevant.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact details */}
          <div className="space-y-8">
            <div className="space-y-5">
              {[
                { label: 'WhatsApp / Phone', value: PHONE_DISPLAY, href: `tel:+919826344688` },
                { label: 'Hours', value: HOURS },
                { label: 'Location', value: LOCATION },
                { label: 'Instagram', value: '@aradhana28578', href: INSTAGRAM_URL },
                { label: 'Justdial', value: 'View our listing', href: JUSTDIAL_URL },
                { label: 'Email', value: 'Coming soon' },
              ].map(({ label, value, href }) => (
                <div key={label} className="flex flex-col gap-1 pb-4 border-b border-[var(--color-gold-500)]/20 last:border-0">
                  <span className="font-sans text-xs text-[var(--color-ink-600)]/60 tracking-widest uppercase">
                    {label}
                  </span>
                  {href ? (
                    <a
                      href={href}
                      className="font-display text-xl text-[var(--color-maroon-900)] hover:text-[var(--color-maroon-800)] transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="font-display text-xl text-[var(--color-maroon-900)]">
                      {value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <WhatsAppButton variant="large" message="general">
              Message on WhatsApp
            </WhatsAppButton>
          </div>

          {/* WhatsApp QR card + map placeholder */}
          <div className="space-y-6">
            {/* QR card */}
            <div className="bg-[var(--color-gold-100)] border border-[var(--color-gold-500)]/30 rounded-sm p-8 text-center space-y-4">
              <h2 className="font-display text-2xl text-[var(--color-maroon-900)]">Scan to chat</h2>
              {/* QR code — simplified SVG placeholder pointing to WhatsApp link */}
              <div className="flex justify-center">
                <div className="w-40 h-40 border-2 border-[var(--color-maroon-900)] bg-white flex items-center justify-center rounded-sm overflow-hidden">
                  <Image
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(buildWhatsAppLink(WA_MESSAGES.general))}`}
                    alt="QR code to open WhatsApp chat with Dr. Aradhana"
                    width={150}
                    height={150}
                    unoptimized
                  />
                </div>
              </div>
              <p className="font-sans text-xs text-[var(--color-ink-600)]">
                Opens WhatsApp directly to Dr. Aradhana
              </p>
            </div>

            {/* Map placeholder */}
            <div className="bg-[var(--color-gold-100)] border border-[var(--color-gold-500)]/20 rounded-sm overflow-hidden">
              <iframe
                title="Gwalior, Madhya Pradesh location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d229088.12745617856!2d77.86977!3d26.2183588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c5d94fc81e03%3A0x9cba5e3c49aed987!2sGwalior%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
