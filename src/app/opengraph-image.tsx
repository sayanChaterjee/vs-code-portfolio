import { ImageResponse } from 'next/og';

import { profile } from '@/content/profile';

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const token = (color: string, text: string) => <span style={{ color }}>{text}</span>;

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: '#090b10',
        padding: 48,
        fontFamily: 'monospace',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          borderRadius: 20,
          border: '1px solid #1b2030',
          background: '#10131b',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', gap: 10, padding: '18px 24px', background: '#0d1017' }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#ff5f57' }} />
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#febc2e' }} />
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#28c840' }} />
          <div style={{ marginLeft: 24, color: '#6b7386', fontSize: 20 }}>home.tsx</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '48px 64px', gap: 18 }}>
          <div style={{ display: 'flex', fontSize: 28, color: '#4d576b' }}>{'// hello, world'}</div>
          <div
            style={{
              display: 'flex',
              fontSize: 92,
              fontWeight: 700,
              color: '#f4f6fb',
              letterSpacing: -3,
            }}
          >
            {profile.name}
          </div>
          <div style={{ display: 'flex', fontSize: 34 }}>
            {token('#c792ea', 'const ')}
            {token('#f07178', 'role')}
            {token('#89ddff', ' = ')}
            {token('#c3e88d', `'${profile.role}'`)}
            {token('#89ddff', ';')}
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#6b7386', marginTop: 24 }}>
            {profile.tagline}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
