// ─────────────────────────────────────────────────────────────────────────
// pages/public/marketing/freeContest/InterviewHub.tsx
// ─────────────────────────────────────────────────────────────────────────
// PUBLIC, login-free entry page for companies hiring marketers. Two paths:
//   #free → FreeContestDemo   (free marketing contest, 4 steps)
//   #diy  → InterviewDemo     (the existing /insights/2u experience, unchanged)
// The hash keeps the browser Back button working between the three views.
// Presentation only: no Supabase, auth or user context.
// ─────────────────────────────────────────────────────────────────────────

import React, { useEffect, useState } from 'react';
import InterviewDemo from '../interviewmarketers/InterviewDemo';
import FreeContestDemo from './FreeContestDemo';
import { ACCENT, INK, MUTED, SANS, SERIF, Mono, buttonStyle, useDisplayFont } from './freeContestShared';

type View = 'hub' | 'free' | 'diy';

function readView(): View {
  const h = window.location.hash.replace('#', '');
  return h === 'free' || h === 'diy' ? h : 'hub';
}

function Point({ children, color, dot }: { children: React.ReactNode; color: string; dot: string }) {
  return (
    <div style={{ display: 'flex', gap: 12, fontSize: 15, lineHeight: 1.45, color }}>
      <span style={{ color: dot, fontWeight: 800 }}>—</span>
      <span>{children}</span>
    </div>
  );
}

export default function InterviewHub() {
  useDisplayFont();
  const [view, setView] = useState<View>(readView);

  useEffect(() => {
    const onHash = () => setView(readView());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (v: View) => {
    window.location.hash = v === 'hub' ? '' : v;
  };

  if (view === 'diy') return <InterviewDemo />;
  if (view === 'free') return <FreeContestDemo onHub={() => go('hub')} onDiy={() => go('diy')} />;

  const pad = 'clamp(20px, 4vw, 48px)';
  return (
    <div className="fixed inset-0 z-40" style={{ background: '#fff', color: INK, fontFamily: SANS, overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `18px ${pad}`, borderBottom: '1px solid #d9d9e3' }}>
        <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 15, fontWeight: 800, letterSpacing: 2 }}>
          VS<span style={{ color: ACCENT }}>·</span>TRK
        </span>
        <Mono style={{ textAlign: 'right' }}>For companies hiring marketing talent</Mono>
      </div>

      <div style={{ maxWidth: 1184 + 96, margin: '0 auto', padding: `clamp(32px, 6vw, 56px) ${pad} 40px`, boxSizing: 'border-box' }}>
        <Mono color={ACCENT}>To companies hiring marketing talent</Mono>
        <h1 style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 'clamp(36px, 6.4vw, 68px)', lineHeight: 1.0, letterSpacing: '-0.02em', margin: '16px 0 0', maxWidth: 980 }}>
          100 Applicants. Two Ways to Find the One Who Can Deliver.
        </h1>
        <p style={{ fontSize: 'clamp(16px, 1.8vw, 18px)', lineHeight: 1.55, color: MUTED, maxWidth: 720, margin: '20px 0 0' }}>
          Résumés show claims. A real challenge shows execution. Choose how you want to run it.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 24, marginTop: 40 }}>
          {/* Option 1 — primary */}
          <div style={{ background: INK, color: '#fff', borderRadius: 16, padding: 'clamp(24px, 4vw, 40px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <Mono color="#c9c9d6">Option 01</Mono>
              <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 10.5, fontWeight: 700, letterSpacing: 0.7, background: ACCENT, color: '#fff', padding: '4px 10px', borderRadius: 999 }}>
                FREE · RECOMMENDED
              </span>
            </div>
            <h2 style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 'clamp(28px, 4vw, 38px)', lineHeight: 1.05, margin: 0 }}>Get Free Marketing</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: '#e4e4ee' }}>
              I produce a YouTube contest video that promotes your business, and I help sort your applicants. No cost to you.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Point color="#fff" dot="#a99bff">10 marketers compete for 7 days on your business</Point>
              <Point color="#fff" dot="#a99bff">You invite your applicants with one forwardable message</Point>
              <Point color="#fff" dot="#a99bff">Pick the best, with no obligation to hire</Point>
            </div>
            <div style={{ marginTop: 'auto', paddingTop: 8 }}>
              <button type="button" onClick={() => go('free')} style={buttonStyle('white')}>See how it works →</button>
            </div>
          </div>

          {/* Option 2 — secondary */}
          <div style={{ background: '#fff', border: `1.5px solid ${INK}`, borderRadius: 16, padding: 'clamp(24px, 4vw, 40px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Mono>Option 02</Mono>
            <h2 style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 'clamp(28px, 4vw, 38px)', lineHeight: 1.05, margin: 0 }}>Do It Yourself with VSTRK</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: MUTED }}>
              Run the challenge yourself. Give every applicant the same real offer and compare their tracked results.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Point color={INK} dot={ACCENT}>One asset, handed to every candidate</Point>
              <Point color={INK} dot={ACCENT}>Clicks, conversions and revenue per person</Point>
              <Point color={INK} dot={ACCENT}>Works across nine social and content platforms</Point>
            </div>
            <div style={{ marginTop: 'auto', paddingTop: 8 }}>
              <button type="button" onClick={() => go('diy')} style={buttonStyle('outline')}>Watch the walkthrough →</button>
            </div>
          </div>
        </div>

        <p style={{ fontSize: 13, color: MUTED, margin: '24px 0 0', textAlign: 'center' }}>
          Not sure? Start with the free option. You can switch to the walkthrough at any time.
        </p>
      </div>
    </div>
  );
}
