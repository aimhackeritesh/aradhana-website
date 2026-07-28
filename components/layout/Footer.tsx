import Link from 'next/link';
import Image from 'next/image';
import {
  BUSINESS_NAME_FULL,
  PHONE_DISPLAY,
  LOCATION,
  buildWhatsAppLink,
  WA_MESSAGES,
  INSTAGRAM_URL,
  JUSTDIAL_URL,
  JUSTDIAL_RANK_CLAIM,
} from '@/lib/constants';
import { SERVICES } from '@/lib/services';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-ink-900)] text-[var(--color-cream-50)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[var(--color-gold-500)]/40 bg-[var(--color-gold-100)]/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Aradhana Astro Research Society logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="font-display text-[var(--color-gold-400)] text-base leading-snug">
                {BUSINESS_NAME_FULL}
              </span>
            </div>
            <p className="font-sans text-sm text-[var(--color-cream-50)]/60 leading-relaxed">
              {LOCATION}
            </p>
            <p className="font-sans text-sm text-[var(--color-gold-400)]/80 italic">
              Guidance from a living tradition.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-[var(--color-gold-500)] text-lg mb-4 tracking-wide">
              Services
            </h3>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="font-sans text-sm text-[var(--color-cream-50)]/70 hover:text-[var(--color-gold-400)] transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-[var(--color-gold-500)] text-lg mb-4 tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About' },
                { href: '/society', label: 'Society' },
                { href: '/book', label: 'Book' },
                { href: '/blog', label: 'Blog' },
                { href: '/contact', label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-[var(--color-cream-50)]/70 hover:text-[var(--color-gold-400)] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-display text-[var(--color-gold-500)] text-lg mb-4 tracking-wide">
              Connect
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:+919826344688`}
                  className="font-sans text-sm text-[var(--color-cream-50)]/70 hover:text-[var(--color-gold-400)] transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <Link
                  href={buildWhatsAppLink(WA_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-[var(--color-gold-400)] hover:text-[var(--color-gold-500)] transition-colors"
                >
                  Message on WhatsApp
                </Link>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-[var(--color-cream-50)]/70 hover:text-[var(--color-gold-400)] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={JUSTDIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-[var(--color-cream-50)]/70 hover:text-[var(--color-gold-400)] transition-colors"
                >
                  {JUSTDIAL_RANK_CLAIM ?? 'View on Justdial'}
                </a>
              </li>
              <li className="font-sans text-sm text-[var(--color-cream-50)]/50">
                9 AM – 7 PM IST · Mon–Sat
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--color-gold-500)]/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-[var(--color-cream-50)]/40 text-center sm:text-left">
            © 2025 {BUSINESS_NAME_FULL}, Gwalior. All rights reserved.
          </p>
          <div
            aria-hidden="true"
            className="font-devanagari text-[var(--color-gold-500)]/30 text-2xl select-none"
          >
            ॐ
          </div>
        </div>
      </div>
    </footer>
  );
}
