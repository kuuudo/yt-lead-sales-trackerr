// src/pages/public/competition/CompetitionPage.tsx
// PUBLIC. One URL for YouTube descriptions and bios: /m/competition
// Two sign-up buttons reveal their form on this same page. No VSTRK account needed.
// Data comes only from the SECURITY DEFINER function get_competition_public_state().
import React, { useEffect, useRef, useState } from 'react';
import { HERO_SUB, HERO_TITLE, WIN_CONDITIONS, type PublicState } from './competitionConfig';
import { C, Notice, PixelPerson, PixelShell, PixelStore, SHIRTS } from './competitionShared';
import { fetchPublicState } from './publicCompetitions';
import CompetitionList from './CompetitionList';
import MarketerForm from './MarketerForm';
import BusinessForm from './BusinessForm';

type Path = 'marketer' | 'business' | null;

export default function CompetitionPage() {
  const [state, setState] = useState<PublicState | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [open, setOpen] = useState<Path>(null);
  const [choice, setChoice] = useState<string | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetchPublicState()
      .then((s) => !cancelled && setState(s))
      .catch(() => !cancelled && setLoadError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const reveal = (p: Exclude<Path, null>, pick: string | null = null) => {
    setOpen(p);
    setChoice(pick);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  return (
    <PixelShell>
      <header style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0 28px' }}>
        <span style={{ width: 12, height: 12, background: C.coral }} />
        <span className="px" style={{ fontSize: 14 }}>VSTRK</span>
      </header>

      {/* Hero */}
      <section style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(18px,4.4vw,34px)', margin: '0 0 16px' }}>{HERO_TITLE}</h1>
        <p style={{ color: C.mut, fontSize: 17, lineHeight: 1.55, maxWidth: 560, margin: '0 auto' }}>{HERO_SUB}</p>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'clamp(12px,4vw,40px)', margin: '30px 0 6px', flexWrap: 'wrap' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, auto)', gap: 12 }}>
            {SHIRTS.map((c) => <PixelPerson key={c} color={c} size={34} />)}
          </div>
          <span className="px" style={{ fontSize: 26 }}>VS</span>
          <PixelStore size={110} />
        </div>
      </section>

      {/* How you win */}
      <section style={{ marginTop: 34 }}>
        <div className="box" style={{ borderColor: C.yellow, maxWidth: 520, margin: '0 auto' }}>
          <h2 style={{ fontSize: 12, color: C.yellow, margin: '0 0 14px', textAlign: 'center' }}>How you win</h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
            {WIN_CONDITIONS.map((w) => (
              <li key={w} className="px" style={{ fontSize: 11, display: 'flex', justifyContent: 'space-between' }}>
                <span>{w}</span><span style={{ color: C.yellow }}>&#10003;</span>
              </li>
            ))}
          </ul>
          <p style={{ color: C.mut, fontSize: 13, margin: '14px 0 0', textAlign: 'center' }}>
            Views, likes and comments do not count. Real business results do.
          </p>
        </div>
      </section>

      {/* Two sign-up buttons */}
      <section style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 16, textAlign: 'center', margin: '0 0 20px' }}>Sign up</h2>
        <div className="grid2">
          <button
            type="button"
            onClick={() => reveal('marketer')}
            className="box"
            style={{ cursor: 'pointer', borderColor: C.coral, color: C.text, textAlign: 'center', outline: open === 'marketer' ? `3px solid ${C.coral}` : 'none' }}
          >
            <PixelPerson color={SHIRTS[3]} size={54} />
            <div className="px" style={{ fontSize: 14, color: C.yellow, margin: '14px 0 8px' }}>Marketers</div>
            <div className="px" style={{ fontSize: 10 }}>Sign up to compete</div>
          </button>
          <button
            type="button"
            onClick={() => reveal('business')}
            className="box"
            style={{ cursor: 'pointer', borderColor: C.yellow, color: C.text, textAlign: 'center', outline: open === 'business' ? `3px solid ${C.yellow}` : 'none' }}
          >
            <PixelStore size={86} />
            <div className="px" style={{ fontSize: 14, color: C.yellow, margin: '14px 0 8px' }}>Businesses</div>
            <div className="px" style={{ fontSize: 10 }}>Get 10 marketers</div>
          </button>
        </div>
      </section>

      {/* Form area (same page) */}
      <div ref={formRef} style={{ scrollMarginTop: 16 }}>
        {loadError && (
          <div style={{ marginTop: 24 }}>
            <Notice kind="error">We could not load sign-up options. Please refresh the page.</Notice>
          </div>
        )}
        {open && state && (
          <div className="box" style={{ marginTop: 24, borderColor: open === 'marketer' ? C.coral : C.yellow }}>
            <h2 style={{ fontSize: 13, margin: '0 0 18px', color: open === 'marketer' ? C.coral : C.yellow }}>
              {open === 'marketer' ? 'Marketer sign up' : 'Business owner sign up'}
            </h2>
            {open === 'marketer' ? (
              <MarketerForm state={state} initialChoice={choice} />
            ) : (
              <BusinessForm open={state.settings.business_registration_open} />
            )}
          </div>
        )}
      </div>

      {state && <CompetitionList competitions={state.competitions} onPick={(c) => reveal('marketer', c)} />}
    </PixelShell>
  );
}
