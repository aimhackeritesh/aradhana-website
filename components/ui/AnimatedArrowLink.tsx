'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { AnimateIcon } from '@/components/animate-ui/icons/icon';
import { ArrowRight } from '@/components/animate-ui/icons/arrow-right';

/**
 * Text link with an Animate UI arrow that glides right on hover.
 * The AnimateIcon wrapper attaches the hover trigger to the whole link so the
 * arrow reacts to a hover anywhere on it, not just on the glyph.
 */
export default function AnimatedArrowLink({
  href,
  children,
  className,
  iconSize = 16,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  iconSize?: number;
}) {
  return (
    <AnimateIcon animateOnHover>
      <Link href={href} className={className}>
        <span>{children}</span>
        <ArrowRight size={iconSize} className="shrink-0" />
      </Link>
    </AnimateIcon>
  );
}
