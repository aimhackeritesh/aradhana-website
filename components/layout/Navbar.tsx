'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, buildWhatsAppLink, WA_MESSAGES } from '@/lib/constants';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 bg-[var(--color-cream-50)] border-b ${
        scrolled
          ? 'border-[var(--color-gold-500)]/60 shadow-sm'
          : 'border-[var(--color-gold-500)]/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo + wordmark */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-full border border-[var(--color-gold-500)]/60 bg-[var(--color-gold-100)] flex items-center justify-center overflow-hidden">
              <Image
                src="/images/logo.png"
                alt="Aradhana Astro Research Society logo"
                width={40}
                height={40}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-display text-[var(--color-maroon-900)] text-lg leading-tight hidden sm:block">
              Aradhana Astro Research Society
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="font-sans text-sm text-[var(--color-ink-600)] hover:text-[var(--color-maroon-800)] transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href={buildWhatsAppLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[var(--color-maroon-800)] text-[var(--color-gold-100)] border border-[var(--color-gold-500)] px-4 py-2 rounded-sm font-sans text-sm font-medium hover:bg-[var(--color-maroon-700)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)]"
            >
              Consult Now
            </Link>
            <button
              className="lg:hidden p-2 text-[var(--color-maroon-900)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold-500)] rounded"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[var(--color-gold-500)]/20 bg-[var(--color-cream-50)]">
          <nav className="flex flex-col px-4 py-4 gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="font-sans text-base text-[var(--color-ink-900)] hover:text-[var(--color-maroon-800)] py-2 border-b border-[var(--color-gold-500)]/10 last:border-0 transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link
              href={buildWhatsAppLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 bg-[var(--color-maroon-800)] text-[var(--color-gold-100)] border border-[var(--color-gold-500)] px-4 py-3 rounded-sm font-sans text-sm font-medium"
            >
              Consult on WhatsApp
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
