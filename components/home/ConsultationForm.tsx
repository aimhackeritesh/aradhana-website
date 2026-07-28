'use client';

import { useState } from 'react';
import { buildWhatsAppLink, PHONE_DISPLAY } from '@/lib/constants';
import { SERVICES } from '@/lib/services';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';

/**
 * Consultation enquiry form.
 *
 * There is no backend on this site by design — submitting composes the visitor's
 * answers into a WhatsApp message and opens their own WhatsApp client. Nothing is
 * posted, stored, or transmitted anywhere until the visitor presses send themselves.
 */
export default function ConsultationForm() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [tob, setTob] = useState('');
  const [pob, setPob] = useState('');
  const [topic, setTopic] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const lines = [
      'Namaste Dr. Aradhana, I would like to book a consultation.',
      '',
      `Name: ${name}`,
      dob ? `Date of birth: ${dob}` : null,
      tob ? `Time of birth: ${tob}` : null,
      pob ? `Place of birth: ${pob}` : null,
      topic ? `I need help with: ${topic}` : null,
      details ? `Details: ${details}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const fieldClass =
    'w-full rounded-sm border border-[var(--color-gold-500)]/40 bg-[var(--color-cream-50)] px-4 py-2.5 font-sans text-base text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-600)]/50 focus:border-[var(--color-maroon-800)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)]/30';
  const labelClass =
    'block font-sans text-xs tracking-[0.15em] text-[var(--color-maroon-800)] uppercase mb-2';

  return (
    <section
      id="enquiry"
      className="py-20 px-4 bg-[var(--color-gold-100)] scroll-mt-20"
      aria-labelledby="enquiry-heading"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 space-y-3">
          <OrnamentalDivider width={180} className="mx-auto" />
          <h2
            id="enquiry-heading"
            className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]"
          >
            Request a Consultation
          </h2>
          <p className="font-sans text-base text-[var(--color-ink-600)] max-w-xl mx-auto leading-relaxed">
            Share a few details and your message will open in WhatsApp, ready to send to
            Dr. Aradhana directly. Every consultation is treated in strict confidence.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[var(--color-cream-50)] border border-[var(--color-gold-500)]/40 rounded-2xl p-6 md:p-8 shadow-sm space-y-5"
        >
          <div>
            <label htmlFor="enq-name" className={labelClass}>
              Your name <span aria-hidden="true">*</span>
            </label>
            <input
              id="enq-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className={fieldClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="enq-dob" className={labelClass}>
                Date of birth
              </label>
              <input
                id="enq-dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="enq-tob" className={labelClass}>
                Time of birth
              </label>
              <input
                id="enq-tob"
                type="time"
                value={tob}
                onChange={(e) => setTob(e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="enq-pob" className={labelClass}>
              Place of birth
            </label>
            <input
              id="enq-pob"
              type="text"
              value={pob}
              onChange={(e) => setPob(e.target.value)}
              placeholder="City, state"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="enq-topic" className={labelClass}>
              I need help with
            </label>
            <select
              id="enq-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={fieldClass}
            >
              <option value="">Select a subject…</option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Something else">Something else</option>
            </select>
          </div>

          <div>
            <label htmlFor="enq-details" className={labelClass}>
              Anything you would like to add
            </label>
            <textarea
              id="enq-details"
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Briefly describe what you are seeking guidance on"
              className={`${fieldClass} resize-y`}
            />
          </div>

          <div className="pt-1 space-y-3">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--color-maroon-800)] text-[var(--color-gold-100)] border border-[var(--color-gold-500)]/50 px-8 py-3.5 rounded-sm font-sans text-base font-medium hover:bg-[var(--color-maroon-900)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-maroon-800)]"
            >
              Send on WhatsApp
            </button>
            <p className="font-sans text-xs text-[var(--color-ink-600)]/80 leading-relaxed">
              This opens WhatsApp with your details filled in — nothing is submitted or
              stored on this website. You can review and edit before sending. Prefer to
              call? {PHONE_DISPLAY}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
