// ─────────────────────────────────────────────────────────────────────────
// pages/public/marketing/freeContest/DiyDemo.tsx
// ─────────────────────────────────────────────────────────────────────────
// PUBLIC, login-free SIMPLIFIED version of the /insights/2u walkthrough:
// only "Start Here" and "Landing Page", then the two closing CTAs.
// Reuses InterviewLandingPage (embedded) and the founder video from
// interviewDemoConfig.ts. The original /insights/2u page is untouched.
// Presentation only: no Supabase, auth or user context.
// ─────────────────────────────────────────────────────────────────────────

import React, { useCallback, useState } from 'react';
import { FOUNDER_VIDEO_URL } from '../interviewmarketers/interviewDemoConfig';
import InterviewLandingPage from '../interviewmarketers/InterviewLandingPage';
import { HUB_PATH } from './freeContestConfig';
import { ACCENT, CtaButtons, INK, LINE, MONO, MUTED, SANS, Mono, VideoFrame, useIsMobile } from './freeContestShared';

const STEPS = [
  { key: 'start', label: 'Start Here' },
  { key: 'landing', label: 'Landing Page' },
] as const;

export default function DiyDemo() {
  const isMobile = useIsMobile();
  const [index, setIndex] = useState(0);
  const step = STEPS[index];
  const isLast = index === STEPS.length - 1;
  const pad = isMobile ? 16 : 48;

  const goNext = useCallback(() => setIndex((i) => Math.min(i + 1, STEPS.length - 1)), []);
  const goBack = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  const pill = (active: boolean): React.CSSProperties => ({
    flex: '0 0 auto', padding: '7px 13px', borderRadius: 999, whiteSpace: 'nowrap', cursor: 'pointer',
    border: active ? `1px solid ${ACCENT}` : `1px solid ${LINE}`, background: active ? ACCENT : '#fff', color: active ? '#fff' : MUTED,
    fontFamily: MONO, fontSize: 10.5, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase',
  });

  return (
    <div className="fixed inset-0 z-40 flex flex-col" style={{ background: '#fff', color: INK, fontFamily: SANS }}>
      {/* Top: the two step pills + link back to the options */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: `14px ${pad}px`, borderBottom: `1px solid ${LINE}`, background: '#fafafa', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', minWidth: 0 }}>
          {STEPS.map((s, i) => (
            <button key={s.key} type="button" onClick={() => setIndex(i)} style={pill(i === index)} aria-current={i === index ? 'step' : undefined}>
              {s.label}
            </button>
          ))}
        </div>
        <a href={HUB_PATH} style={{ flexShrink: 0, fontFamily: MONO, fontSize: 10.5, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', color: ACCENT, textDecoration: 'none', whiteSpace: 'nowrap' }}>
          ← {isMobile ? 'Options' : 'All options'}
        </a>
      </div>

      {/* Body */}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {step.key === 'start' ? (
          <div key="start" style={{ width: '100%', maxWidth: 980, margin: 'auto', padding: `28px ${isMobile ? 16 : 16}px`, boxSizing: 'border-box' }}>
            <VideoFrame url={FOUNDER_VIDEO_URL} title="VSTRK founder introduction" placeholderLabel="Founder video not added yet" />
          </div>
        ) : (
          <div key="landing">
            <InterviewLandingPage embedded />
            {isMobile && (
              <div style={{ padding: '8px 16px 24px' }}>
                <CtaButtons fill />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer: Back / step indicator / Next, with both CTAs on the last step (desktop) */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', padding: `12px ${pad}px`, paddingBottom: 'calc(12px + env(safe-area-inset-bottom, 0px))', borderTop: `1px solid ${LINE}`, background: '#fafafa', flexShrink: 0 }}>
        <button type="button" onClick={goBack} disabled={index === 0} style={{ padding: '9px 16px', borderRadius: 8, border: `1px solid ${LINE}`, background: '#fff', color: INK, fontSize: 13, fontWeight: 600, cursor: index === 0 ? 'default' : 'pointer', opacity: index === 0 ? 0.4 : 1 }}>
          ← Back
        </button>
        <Mono style={{ textAlign: 'center' }}>
          {isMobile ? `${index + 1} / ${STEPS.length}` : `0${index + 1} ${step.label} · ${index + 1} / ${STEPS.length}`}
        </Mono>
        {isLast && !isMobile ? (
          <CtaButtons compact />
        ) : (
          <button type="button" onClick={goNext} disabled={isLast} style={{ padding: '9px 16px', borderRadius: 8, border: 'none', background: ACCENT, color: '#fff', fontSize: 13, fontWeight: 700, cursor: isLast ? 'default' : 'pointer', opacity: isLast ? 0.4 : 1 }}>
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
