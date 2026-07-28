import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import FAQAccordion from '@/components/services/FAQAccordion';
import OrnamentalDivider from '@/components/ui/OrnamentalDivider';
import CTABand from '@/components/ui/CTABand';
import { SERVICES, getServiceBySlug } from '@/lib/services';
import { WA_MESSAGES } from '@/lib/constants';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} — Dr. Aradhana Bhatnagar | Gwalior`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const waMessageKey = (
    Object.keys(WA_MESSAGES) as (keyof typeof WA_MESSAGES)[]
  ).find((k) => WA_MESSAGES[k].toLowerCase().includes(service.slug.split('-')[0])) ?? 'general';

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 px-4 bg-[var(--color-gold-100)] overflow-hidden">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <OrnamentalDivider width={160} className="mx-auto" />
          <h1 className="font-display text-4xl md:text-5xl text-[var(--color-maroon-900)]">
            {service.title}
          </h1>
          <p className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed max-w-2xl mx-auto">
            {service.heroDescription}
          </p>
          <WhatsAppButton variant="primary" message={waMessageKey}>
            Book a Consultation
          </WhatsAppButton>
        </div>
      </section>

      {/* What you'll receive */}
      <section className="py-16 px-4 bg-[var(--color-cream-50)]">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="font-display text-3xl text-[var(--color-maroon-900)]">
            What you'll receive
          </h2>
          <ul className="space-y-3">
            {service.whatYouReceive.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 text-[var(--color-gold-500)] flex-shrink-0" aria-hidden="true">
                  ✦
                </span>
                <span className="font-sans text-base text-[var(--color-ink-900)] leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-[var(--color-gold-100)]">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="font-display text-3xl text-[var(--color-maroon-900)]">How it works</h2>
          <ol className="space-y-4">
            {[
              {
                step: '1',
                title: 'Share your details on WhatsApp',
                desc: 'Date, time, and place of birth — and any specific questions you want to bring.',
              },
              {
                step: '2',
                title: 'Schedule your consultation',
                desc: 'Dr. Aradhana confirms a time that works for both of you.',
              },
              {
                step: '3',
                title: 'Receive your reading',
                desc: 'By phone, video call, or written summary, depending on the service.',
              },
            ].map(({ step, title, desc }) => (
              <li key={step} className="flex gap-5 items-start">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-maroon-900)] text-[var(--color-gold-400)] font-display text-sm flex items-center justify-center">
                  {step}
                </span>
                <div>
                  <p className="font-display text-lg text-[var(--color-maroon-900)]">{title}</p>
                  <p className="font-sans text-sm text-[var(--color-ink-600)] mt-1 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-[var(--color-cream-50)]">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="font-display text-3xl text-[var(--color-maroon-900)]">
            What clients ask
          </h2>
          <FAQAccordion items={service.faq} />
        </div>
      </section>

      <CTABand />
    </>
  );
}
