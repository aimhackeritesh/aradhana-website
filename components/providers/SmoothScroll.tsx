'use client';

import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import type { ReactNode } from 'react';

/**
 * Global smooth-scroll powered by Lenis (darkroomengineering/lenis).
 *
 * `root` mounts a single Lenis instance on the document scroller. `autoRaf`
 * (Lenis default) drives its own requestAnimationFrame loop, so scrolling stays
 * buttery even under heavy Framer Motion work. `anchors: true` routes in-page
 * `#hash` links (e.g. "Explore Services") through Lenis for a smooth glide
 * instead of a native jump.
 *
 * `lerp` controls the follow-through: lower = silkier/longer, higher = snappier.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
