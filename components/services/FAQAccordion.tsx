type FAQItem = {
  question: string;
  answer: string;
};

type Props = {
  items: FAQItem[];
};

export default function FAQAccordion({ items }: Props) {
  return (
    <div className="space-y-2">
      {items.map(({ question, answer }) => (
        <details
          key={question}
          className="group border border-[var(--color-gold-500)]/20 rounded-sm bg-[var(--color-cream-50)] open:border-[var(--color-gold-500)]/40"
        >
          <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer font-display text-lg text-[var(--color-maroon-900)] list-none select-none hover:text-[var(--color-maroon-700)]">
            {question}
            <span className="flex-shrink-0 text-[var(--color-gold-500)] transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <div className="px-6 pb-5">
            <p className="font-sans text-sm text-[var(--color-ink-900)] leading-relaxed">
              {answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
