import { ImageResponse } from 'next/og';

export const alt =
  'Dr. Aradhana Bhatnagar — KP & Vedic Astrologer, Tarot Reader, Gwalior';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Brand tokens (from PLAN.md)
const MAROON_900 = '#5C0A0A';
const MAROON_800 = '#7A1212';
const GOLD_500 = '#D4A537';
const GOLD_100 = '#FBF1D6';
const CREAM_50 = '#FFF9EC';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          background: `radial-gradient(circle at 50% 0%, ${MAROON_800} 0%, ${MAROON_900} 70%)`,
          color: CREAM_50,
          padding: '64px',
        }}
      >
        {/* Ornamental gold frame */}
        <div
          style={{
            position: 'absolute',
            top: 28,
            right: 28,
            bottom: 28,
            left: 28,
            border: `2px solid ${GOLD_500}`,
            borderRadius: '16px',
          }}
        />

        {/* Ornamental gold flourish */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '34px',
          }}
        >
          <div style={{ width: 90, height: 2, background: GOLD_500 }} />
          <div
            style={{
              width: 14,
              height: 14,
              background: GOLD_500,
              transform: 'rotate(45deg)',
            }}
          />
          <div style={{ width: 90, height: 2, background: GOLD_500 }} />
        </div>

        <div
          style={{
            fontSize: 26,
            letterSpacing: 6,
            textTransform: 'uppercase',
            color: GOLD_500,
            marginBottom: '18px',
          }}
        >
          President Astrologer
        </div>

        <div
          style={{
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.05,
            color: GOLD_100,
          }}
        >
          Dr. Aradhana Bhatnagar
        </div>

        <div style={{ fontSize: 32, marginTop: '20px', color: CREAM_50 }}>
          Krishnamurti Paddhati · Tarot · Vedic Astrology
        </div>

        <div
          style={{
            fontSize: 24,
            marginTop: '32px',
            color: GOLD_500,
          }}
        >
          Aradhana Astro Research Society · Gwalior
        </div>
      </div>
    ),
    { ...size }
  );
}
