import { ImageResponse } from 'next/og';

import { profile } from '@/content/profile';

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const lines = [
  { sign: '-', text: '1.78 s', width: 560, color: '#f0777b', background: '#2c1f21' },
  { sign: '+', text: '~195 ms', width: 62, color: '#4cc38a', background: '#1b2a23' },
];

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#141415',
        color: '#ededed',
        padding: 72,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 92, letterSpacing: -2 }}>{profile.name}</div>
        <div style={{ display: 'flex', fontSize: 34, color: '#a9a9ae', marginTop: 12 }}>
          {profile.role} in Kolkata
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid #2b2b2d',
          borderRadius: 16,
          background: '#19191b',
          overflow: 'hidden',
        }}
      >
        <div
          style={{ display: 'flex', justifyContent: 'space-between', padding: 24, fontSize: 26 }}
        >
          <span>Autosave, p95</span>
          <span style={{ color: '#8b8b92' }}>FrameRush</span>
        </div>
        {lines.map((line) => (
          <div
            key={line.sign}
            style={{
              display: 'flex',
              alignItems: 'center',
              height: 60,
              padding: '0 24px',
              fontSize: 28,
              background: line.background,
            }}
          >
            <span style={{ width: 36, color: line.color }}>{line.sign}</span>
            <span style={{ width: 190 }}>{line.text}</span>
            <div
              style={{ width: line.width, height: 16, borderRadius: 3, background: line.color }}
            />
          </div>
        ))}
        <div style={{ display: 'flex', height: 20 }} />
      </div>
    </div>,
    size,
  );
}
