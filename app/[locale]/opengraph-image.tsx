import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'OmniSync';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #020617 0%, #0f172a 60%, #083344 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
          padding: '60px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: '-2px',
            background: 'linear-gradient(90deg, #22d3ee, #3b82f6)',
            backgroundClip: 'text',
            color: 'transparent',
            marginBottom: 24,
          }}
        >
          OmniSync
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 600,
            color: '#f1f5f9',
            marginBottom: 16,
            maxWidth: 900,
          }}
        >
          {isEn
            ? 'Plan Around Your Mental Energy'
            : 'Zihinsel Enerjine Göre Planla'}
        </div>
        <div
          style={{
            fontSize: 24,
            color: '#94a3b8',
            maxWidth: 800,
          }}
        >
          {isEn
            ? 'AI Rhythm Engine • Sleep & Caffeine Balance • Live Focus Rooms'
            : 'AI Ritim Motoru • Uyku & Kafein Dengesi • Canlı Odak Odaları'}
        </div>
      </div>
    ),
    { ...size }
  );
}
