import { ImageResponse } from 'next/og';

export const runtime = 'edge';

/**
 * Generates a simple OG image using only ASCII-safe characters so the build stays portable.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #09090b 0%, #1d4ed8 100%)',
          color: '#f4f4f5',
          fontFamily: 'Geist, Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <span style={{ fontSize: 24, letterSpacing: '4px', textTransform: 'uppercase' }}>
            Next 16 Lab
          </span>
          <strong style={{ fontSize: 56 }}>Master the latest Next.js features</strong>
        </div>
        <p style={{ fontSize: 28, maxWidth: '80%', lineHeight: 1.4 }}>
          Clerk + Proxy | Server Actions | SSR &amp; CSR | Metadata API
        </p>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
