import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';
import { siteConfig } from '@/lib/site';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') ?? siteConfig.name;

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 60%, #60a5fa 100%)',
          color: 'white',
          padding: '80px',
          fontFamily: 'Inter'
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontSize: 28, opacity: 0.85 }}>{siteConfig.description}</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 24 }}>
          <div
            style={{
              background: 'rgba(255,255,255,0.15)',
              padding: '12px 24px',
              borderRadius: 9999,
              fontWeight: 600
            }}
          >
            {siteConfig.shortName}
          </div>
          <span>{siteConfig.url.replace('https://', '')}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630
    }
  );
}
