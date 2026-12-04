// ─────────────────────────────────────────────────────────────────────────
// pages/public/marketing/freeContest/FreeContestDemo.tsx
// ─────────────────────────────────────────────────────────────────────────
// The four-step "free marketing contest" experience, shown by InterviewHub:
//   1 Start Here  2 The Competition Example  3 How We Track Every Contestant
//   4 How It Works
// Presentation only: no Supabase, auth or user context. Videos and the
// WhatsApp / Try-free links come from freeContestConfig.ts.
// ─────────────────────────────────────────────────────────────────────────

import React, { useCallback, useState } from 'react';
import {
  APPLICANT_MESSAGE, COMPETITION_VIDEO_URL, INTRO_VSL_URL, TRACKING_VIDEO_URL,
} from './freeContestConfig';
import {
  ACCENT, CtaButtons, INK, LINE, MONO, MUTED, SANS, SERIF, Mono, VideoFrame, buttonStyle, useDisplayFont, useIsMobile,
} from './freeContestShared';

type StepKey = 'start' | 'example' | 'tracking' | 'how';

const STEPS: { key: StepKey; short: string; label: string }[] = [
  { key: 'start', short: 'Start Here', label: 'Start Here' },
  { key: 'example', short: 'Example', label: 'Competition Example' },
  { key: 'tracking', short: 'Tracking', label: 'Tracking' },
  { key: 'how', short: 'How It Works', label: 'How It Works' },
];

function Heading({ children, size }: { children: React.ReactNode; size: number }) {
  return (
    <h2 style={{ fontFamily: SERIF, fontWeight: 800, fontSize: `clamp(${Math.round(size * 0.68)}px, 4.4vw, ${size}px)`, lineHeight: 1.05, letterSpacing: '-0.01em', margin: '12px 0 0' }}>
      {children}
    </h2>
  );
}

const lead: React.CSSProperties = { fontSize: 16, lineHeight: 1.55, color: MUTED, margin: '16px 0 0' };

function StartStep({ isMobile }: { isMobile: boolean }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '5fr 7fr', gap: isMobile ? 24 : 56, alignItems: 'center' }}>
      <div>
        <Mono color={ACCENT}>Start here</Mono>
        <Heading size={44}>Get Free Marketing. Find Your Next Marketing Hire.</Heading>
        <p style={lead}>
          We produce a free YouTube video promoting your business. Ten of your applicants compete for seven days, and you decide who, if anyone, to hire.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 24 }}>
          {[
            'You’re not obligated to hire the winner.',
            'Applicants can take part without showing their face.',
            'All we need from you: invite your applicants.',
          ].map((t) => (
            <div key={t} style={{ display: 'flex', gap: 12, fontSize: 15, lineHeight: 1.45 }}>
              <span style={{ color: ACCENT, fontWeight: 800 }}>—</span>
              <span>{t}</span>
            </div>
          ))}
        </div>
      </div>
      <VideoFrame url={INTRO_VSL_URL} title="VSTRK introduction" placeholderLabel="New VSL placeholder · 60–90 sec" caption="Founder introduction" />
    </div>
  );
}

function ExampleStep({ isMobile }: { isMobile: boolean }) {
  const stats: [string, string][] = [['10', 'marketers compete'], ['7', 'days to publish'], ['1', 'business promoted']];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '7fr 5fr', gap: isMobile ? 24 : 56, alignItems: 'center' }}>
      <div style={{ order: isMobile ? 2 : 1 }}>
        <VideoFrame url={COMPETITION_VIDEO_URL} title="10 Marketers. 7 Days. 1 Business." placeholderLabel="Competition example video" overlayTitle="10 Marketers. 7 Days. 1 Business." />
      </div>
      <div style={{ order: isMobile ? 1 : 2 }}>
        <Mono color={ACCENT}>The Competition Example</Mono>
        <Heading size={40}>This is what your video will look like.</Heading>
        <p style={{ ...lead, margin: '16px 0 28px' }}>Ten marketers each promote one business for seven days. Their results are compared in a single YouTube video.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {stats.map(([n, t]) => (
            <div key={n} style={{ borderTop: `2px solid ${INK}`, paddingTop: 12 }}>
              <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 34 }}>{n}</div>
              <div style={{ fontSize: 14, color: MUTED, marginTop: 2 }}>{t}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TrackingStep() {
  const items: [string, string][] = [
    ['Content and links', 'Content and promotional links across supported platforms, tied to each contestant.'],
    ['Leads and sign-ups', 'Newsletter sign-ups and other lead actions that follow a contestant’s content.'],
    ['Calls and consultations', 'Sales calls and consultations booked from a contestant’s promotion.'],
    ['Conversions and revenue', 'Attributable conversions and revenue, where they are available.'],
  ];
  return (
    <div style={{ maxWidth: 980, margin: '0 auto', width: '100%' }}>
      <Mono color={ACCENT}>Tracking</Mono>
      <Heading size={42}>How We Track Every Contestant</Heading>
      <p style={{ ...lead, maxWidth: 720, margin: '14px 0 24px' }}>
        Every contestant gets measurable results. We track the journey from content to leads, conversions, and revenue.
      </p>
      <VideoFrame url={TRACKING_VIDEO_URL} title="How VSTRK tracks every contestant" placeholderLabel="Tracking video" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: 20, marginTop: 28 }}>
        {items.map(([t, d], i) => (
          <div key={t} style={{ borderTop: `2px solid ${INK}`, paddingTop: 12 }}>
            <Mono color={ACCENT}>{`0${i + 1}`}</Mono>
            <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 21, lineHeight: 1.15, margin: '8px 0 6px' }}>{t}</div>
            <div style={{ fontSize: 14, lineHeight: 1.5, color: MUTED }}>{d}</div>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 13, lineHeight: 1.5, color: MUTED, margin: '20px 0 0' }}>
        This is not just a video competition. VSTRK measures and compares marketing performance, using the data connected platforms make available.
      </p>
    </div>
  );
}

function HowStep({ isMobile, onDiy }: { isMobile: boolean; onDiy: () => void }) {
  const [copied, setCopied] = useState(false);
  const steps: [string, string, string][] = [
    ['01', 'You tell your applicants', 'Forward one short message asking who is willing to take part.'],
    ['02', 'They opt in', 'Participation is voluntary. Faces can be hidden or blurred.'],
    ['03', 'They compete for 7 days', 'Each records their thought process, posting and strategy.'],
    ['04', 'I publish one video', 'You see all ten approaches. Hire the best, or nobody.'],
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(APPLICANT_MESSAGE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the message is visible and selectable */
    }
  };
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}>
      <Mono color={ACCENT}>How it works</Mono>
      <Heading size={42}>Your applicants do the work. You choose the winner.</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)', gap: 24, marginTop: 28 }}>
        {steps.map(([n, t, d]) => (
          <div key={n} style={{ borderTop: `2px solid ${INK}`, paddingTop: 14 }}>
            <Mono color={ACCENT}>{n}</Mono>
            <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 23, lineHeight: 1.15, margin: '10px 0 8px' }}>{t}</div>
            <div style={{ fontSize: 14, lineHeight: 1.5, color: MUTED }}>{d}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '7fr 5fr', gap: 24, marginTop: 28 }}>
        <div style={{ background: '#fafafa', border: `1px solid ${LINE}`, borderRadius: 12, padding: '22px 24px' }}>
          <Mono>Message to forward to applicants</Mono>
          <p style={{ fontSize: 14.5, lineHeight: 1.55, margin: '10px 0 14px' }}>“{APPLICANT_MESSAGE}”</p>
          <button type="button" onClick={copy} style={buttonStyle('dark', true)}>{copied ? 'Copied ✓' : 'Copy message'}</button>
        </div>
        <div style={{ border: `1.5px solid ${INK}`, borderRadius: 12, padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Mono>Voluntary participation</Mono>
          <div style={{ fontSize: 14.5, lineHeight: 1.55 }}>Applicants choose whether to take part. They can stay off camera, or record and have their face blurred before publishing.</div>
          <button type="button" onClick={onDiy} style={{ all: 'unset', cursor: 'pointer', fontSize: 14, fontWeight: 700, color: ACCENT, marginTop: 'auto' }}>
            Prefer to sort applicants yourself? See the tracking walkthrough →
          </button>
        </div>
      </div>
      {isMobile && (
        <div style={{ marginTop: 24 }}>
          <CtaButtons fill />
        </div>
      )}
    </div>
  );
}

export default function FreeContestDemo({ onHub, onDiy }: { onHub: () => void; onDiy: () => void }) {
  useDisplayFont();
  const isMobile = useIsMobile();
  const [index, setIndex] = useState(0);
  const step = STEPS[index];
  const isLast = index === STEPS.length - 1;
  const num = String(index + 1).padStart(2, '0');

  const goNext = useCallback(() => setIndex((i) => Math.min(i + 1, STEPS.length - 1)), []);
  const goBack = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  const pill = (active: boolean): React.CSSProperties => ({
    flex: '0 0 auto', padding: '7px 13px', borderRadius: 999, whiteSpace: 'nowrap', cursor: 'pointer',
    border: active ? `1px solid ${ACCENT}` : `1px solid ${LINE}`, background: active ? ACCENT : '#fff', color: active ? '#fff' : MUTED,
    fontFamily: MONO, fontSize: 10.5, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase',
  });

  let body: React.ReactNode;
  if (step.key === 'start') body = <StartStep isMobile={isMobile} />;
  else if (step.key === 'example') body = <ExampleStep isMobile={isMobile} />;
  else if (step.key === 'tracking') body = <TrackingStep />;
  else body = <HowStep isMobile={isMobile} onDiy={onDiy} />;

  const pad = isMobile ? 16 : 48;
  return (
    <div className="fixed inset-0 z-40 flex flex-col" style={{ background: '#fff', color: INK, fontFamily: SANS }}>
      {/* Top: step pills + back to the two options */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: `14px ${pad}px`, borderBottom: `1px solid ${LINE}`, background: '#fafafa', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', minWidth: 0 }}>
          {STEPS.map((s, i) => (
            <button key={s.key} type="button" onClick={() => setIndex(i)} style={pill(i === index)} aria-current={i === index ? 'step' : undefined}>
              {s.short}
            </button>
          ))}
        </div>
        <button type="button" onClick={onHub} style={{ all: 'unset', cursor: 'pointer', flexShrink: 0, fontFamily: MONO, fontSize: 10.5, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', color: ACCENT, whiteSpace: 'nowrap' }}>
          ← {isMobile ? 'Options' : 'All options'}
        </button>
      </div>

      {/* Body: key restarts the embedded video when a step is revisited */}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        <div key={step.key} style={{ margin: 'auto 0', padding: `${isMobile ? 24 : 32}px ${pad}px`, boxSizing: 'border-box' }}>{body}</div>
      </div>

      {/* Footer: Back / step indicator / Next (WhatsApp on the last step, desktop) */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', padding: `12px ${pad}px`, paddingBottom: 'calc(12px + env(safe-area-inset-bottom, 0px))', borderTop: `1px solid ${LINE}`, background: '#fafafa', flexShrink: 0 }}>
        <button type="button" onClick={goBack} disabled={index === 0} style={{ padding: '9px 16px', borderRadius: 8, border: `1px solid ${LINE}`, background: '#fff', color: INK, fontSize: 13, fontWeight: 600, cursor: index === 0 ? 'default' : 'pointer', opacity: index === 0 ? 0.4 : 1 }}>
          ← Back
        </button>
        <Mono style={{ textAlign: 'center' }}>{isMobile ? `${index + 1} / ${STEPS.length}` : `${num} ${step.label} · ${index + 1} / ${STEPS.length}`}</Mono>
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