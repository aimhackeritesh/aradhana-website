import Link from 'next/link';
import {
  KPIcon,
  TarotIcon,
  KundliIcon,
  VastuIcon,
  ReikiIcon,
  CareerIcon,
  MarriageIcon,
  GemstoneIcon,
} from '@/components/icons/ServiceIcons';

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  'kp-astrology': KPIcon,
  'tarot-reading': TarotIcon,
  'vedic-kundli': KundliIcon,
  vastu: VastuIcon,
  'reiki-healing': ReikiIcon,
  'career-business': CareerIcon,
  'marriage-matching': MarriageIcon,
  gemstone: GemstoneIcon,
};

type Props = {
  slug: string;
  title: string;
  shortDescription: string;
};

export default function ServiceCard({ slug, title, shortDescription }: Props) {
  const Icon = iconMap[slug];

  return (
    <Link
      href={`/services/${slug}`}
      className="group flex flex-col gap-4 p-6 bg-[var(--color-cream-50)] border border-[var(--color-gold-500)]/20 rounded-sm hover:border-[var(--color-gold-500)]/60 hover:-translate-y-0.5 hover:shadow-md transition-all"
    >
      {Icon && (
        <div className="text-[var(--color-gold-500)] w-12 h-12">
          <Icon size={48} />
        </div>
      )}
      <h3 className="font-display text-xl text-[var(--color-maroon-900)] leading-snug group-hover:text-[var(--color-maroon-800)]">
        {title}
      </h3>
      <p className="font-sans text-sm text-[var(--color-ink-600)] leading-relaxed flex-1">
        {shortDescription}
      </p>
      <span className="font-sans text-sm text-[var(--color-gold-500)] group-hover:text-[var(--color-maroon-800)] transition-colors">
        Learn more →
      </span>
    </Link>
  );
}
