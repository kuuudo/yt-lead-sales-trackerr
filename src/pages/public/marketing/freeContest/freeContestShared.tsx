// ─────────────────────────────────────────────────────────────────────────
// pages/public/marketing/freeContest/freeContestShared.tsx
// ─────────────────────────────────────────────────────────────────────────
// Tokens + small presentation helpers shared by InterviewHub and
// FreeContestDemo. Imports only React: no Supabase, auth or user context.
// Tokens mirror interviewmarketers/InterviewDemo.tsx.
// ─────────────────────────────────────────────────────────────────────────

import React, { useEffect, useMemo, useState } from 'react';
import { TRY_FREE_URL, WHATSAPP_URL } from './freeContestConfig';

export const ACCENT = '#5b3df0';
export const INK = '#15151f';
export const LINE = '#d9d9e3';
export const MUTED = '#6b6b78';
export const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
export const SANS = '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
export const SERIF = 'Fraunces, Georgia, "Times New Roman", serif';

/** Loads the Fraunces display font once; Georgia is the fallback. */
export function useDisplayFont() {
  useEffect(() => {
    const id = 'vstrk-fraunces-font';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&display=swap';
    document.head.appendChild(link);
  }, []);
}

/** True on narrow (phone) viewports. */
export function useIsMobile(breakpoint = 720): boolean {
  const query = `(max-width: ${breakpoint}px)`;
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false));
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return isMobile;
}

/** Safe youtube-nocookie embed URL, or null if the input isn't a valid YouTube link. */
export function toYouTubeEmbed(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;
  let id: string | null = null;
  try {
    const u = new URL(value);
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') id = u.pathname.split('/')[1] ?? null;
    else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') id = u.searchParams.get('v');
      else {
        const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/);
        id = m ? m[1] : null;
      }
    }
  } catch {
    return null;
  }
  return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1` : null;
}

export function Mono({ children, color = MUTED, style }: { children: React.ReactNode; color?: string; style?: React.CSSProperties }) {
  return (
    <span style={{ fontFamily: MONO, fontSize: 11, fontWeight: 700, letterSpacing: 0.7, textTransform: 'uppercase', color, ...style }}>
      {children}
    </span>
  );
}

export type ButtonKind = 'dark' | 'accent' | 'outline' | 'white';

export function buttonStyle(kind: ButtonKind, compact = false): React.CSSProperties {
  const kinds: Record<ButtonKind, React.CSSProperties> = {
    dark: { background: INK, color: '#fff', border: `1px solid ${INK}` },
    accent: { background: ACCENT, color: '#fff', border: `1px solid ${ACCENT}` },
    outline: { background: '#fff', color: INK, border: `1.5px solid ${INK}` },
    white: { background: '#fff', color: INK, border: '1px solid #fff' },
  };
  return {
    display: 'inline-block', padding: compact ? '10px 18px' : '15px 24px', borderRadius: 8, fontSize: compact ? 13 : 14,
    fontWeight: 700, textDecoration: 'none', cursor: 'pointer', fontFamily: SANS, textAlign: 'center', ...kinds[kind],
  };
}

/** 16:9 YouTube embed, or a dark placeholder frame when no valid URL is set. */
export function VideoFrame({
  url, title, placeholderLabel, caption, overlayTitle,
}: { url: string; title: string; placeholderLabel: string; caption?: string; overlayTitle?: string }) {
  const embed = useMemo(() => toYouTubeEmbed(url), [url]);
  const frame: React.CSSProperties = { position: 'relative', width: '100%', aspectRatio: '16 / 9', borderRadius: 14, overflow: 'hidden', background: INK };
  if (embed) {
    return (
      <div style={frame}>
        <iframe
          src={embed}
          title={title}
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      </div>
    );
  }
  return (
    <div style={{ ...frame, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 16, boxSizing: 'border-box' }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill={INK} /></svg>
      </div>
      {overlayTitle && <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 'clamp(20px, 3vw, 34px)', color: '#fff', textAlign: 'center', lineHeight: 1.1 }}>{overlayTitle}</div>}
      <Mono color="#c9c9d6" style={{ textAlign: 'center' }}>{placeholderLabel}</Mono>
      {caption && <span style={{ position: 'absolute', left: 16, bottom: 12, fontSize: 12, color: '#c9c9d6' }}>{caption}</span>}
    </div>
  );
}

/** The two closing calls to action. Wraps onto two lines on narrow screens. */
export function CtaButtons({ compact = false, fill = false }: { compact?: boolean; fill?: boolean }) {
  const item = (base: React.CSSProperties): React.CSSProperties => (fill ? { ...base, flex: '1 1 220px' } : base);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={item(buttonStyle('accent', compact))}>
        Contact VSTRK on WhatsApp →
      </a>
      <a href={TRY_FREE_URL} target="_blank" rel="noopener noreferrer" style={item(buttonStyle('dark', compact))}>
        Try VSTRK for Free →
      </a>
    </div>
  );
}
