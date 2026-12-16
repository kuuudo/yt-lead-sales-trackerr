// src/pages/public/competition/ParticipantPortal.tsx
// PUBLIC, no VSTRK account. /m/competition/portal/:token
// The token identifies ONE application (only its hash is stored). The database decides what
// this person may see, so edits made in the admin dashboard show up the next time they open the link.
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { MarketerStatus, PortalCompetition, PortalData } from './competitionConfig';
import { COMPETITION_PATH } from './competitionConfig';
import { C, formatDate, Lines, Notice, PixelShell } from './competitionShared';
import { fetchPortal } from './portalApi';

const STATUS_COPY: Record<MarketerStatus, { title: string; color: string; body: string }> = {
  pending: {
    title: 'Application received',
    color: C.yellow,
    body: 'Your application is being reviewed. Competition and business details may not be final yet, so please come back to this same link later for updates.',
  },
  approved: {
    title: "You're approved",
    color: C.green,
    body: 'Welcome to the competition. Everything you need is below. If we change anything, this page updates automatically.',
  },
  waitlisted: {
    title: "You're on the waitlist",
    color: C.yellow,
    body: 'You are on the waitlist, which is not the same as being approved. If a slot opens up we will contact you. Come back to this link for updates.',
  },
  rejected: {
    title: 'Not selected this time',
    color: C.mut,
    body: 'Thank you for applying. We were not able to offer you a place this time. We appreciate your interest and hope you will try again in a future competition.',
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="box" style={{ marginTop: 14 }}>
      <h3 style={{ fontSize: 11, color: C.yellow, margin: '0 0 12px' }}>{title}</h3>
      {children}
    </div>
  );
}

function CompetitionInfo({ c, approved }: { c: PortalCompetition; approved: boolean }) {
  const phaseLabel = { upcoming: 'Starts soon', active: 'Happening now', completed: 'Finished' }[c.phase];
  const safeWebsite = c.business?.website && /^https?:\/\//i.test(c.business.website) ? c.business.website : null;
  return (
    <>
      <Section title="Competition overview">
        <h2 style={{ fontSize: 14, margin: '0 0 8px' }}>{c.title}</h2>
        <div style={{ color: C.mut, fontSize: 14, marginBottom: c.overview ? 12 : 0 }}>
          {phaseLabel} · {c.approved_count} / {c.marketer_limit} marketers approved
        </div>
        {c.overview && <Lines text={c.overview} />}
      </Section>

      <Section title="Important dates">
        <div style={{ fontSize: 15 }}>Starts: {formatDate(c.start_date)}</div>
        <div style={{ fontSize: 15, marginTop: 6 }}>Ends: {formatDate(c.end_date)}</div>
      </Section>

      {c.business && (
        <Section title="Business information">
          <h2 style={{ fontSize: 13, margin: '0 0 6px' }}>{c.business.name}</h2>
          <div style={{ color: C.mut, fontSize: 14, marginBottom: 10 }}>{c.business.industry}</div>
          <Lines text={c.business.description} />
          <div className="px" style={{ fontSize: 10, color: C.yellow, margin: '14px 0 8px' }}>What you will promote</div>
          <Lines text={c.business.promote_what} />
          {safeWebsite && <p style={{ margin: '10px 0 0' }}><a href={safeWebsite} target="_blank" rel="noopener noreferrer">{safeWebsite}</a></p>}
        </Section>
      )}

      {c.rules && <Section title="Competition rules"><Lines text={c.rules} /></Section>}
      {c.content_requirements && <Section title="Content requirements"><Lines text={c.content_requirements} /></Section>}

      {approved && c.preparation_checklist && <Section title="Preparation checklist"><Lines text={c.preparation_checklist} /></Section>}
      {approved && c.tracking_instructions && <Section title="VSTRK tracking instructions"><Lines text={c.tracking_instructions} /></Section>}
      {approved && c.submission_instructions && <Section title="Sharing your content links"><Lines text={c.submission_instructions} /></Section>}

      {c.whatsapp_url && /^https?:\/\//i.test(c.whatsapp_url) && (
        <Section title="WhatsApp group">
          <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.5 }}>Join the group chat for this competition.</p>
          <a className="btn" href={c.whatsapp_url} target="_blank" rel="noopener noreferrer">Open WhatsApp group</a>
          <p style={{ margin: '12px 0 0', fontSize: 12, color: C.mut }}>Please do not share this invite link with others.</p>
        </Section>
      )}
    </>
  );
}

export default function ParticipantPortal() {
  const { token } = useParams<{ token: string }>();
  const [data, setData] = useState<PortalData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    setData(null);
    setError(false);
    fetchPortal(token)
      .then((d) => !cancelled && setData(d))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <PixelShell>
      <header style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0 24px' }}>
        <span style={{ width: 12, height: 12, background: C.coral }} />
        <span className="px" style={{ fontSize: 14 }}>VSTRK COMPETITION</span>
      </header>

      {error && <Notice kind="error">We could not load your page. Please refresh, or try again in a moment.</Notice>}
      {!error && !data && <p style={{ color: C.mut }}>Loading...</p>}

      {data && !data.found && (
        <div className="box">
          <h2 style={{ fontSize: 14, margin: '0 0 12px' }}>Link not found</h2>
          <p style={{ lineHeight: 1.6, margin: '0 0 16px', color: C.mut }}>
            This link is not valid any more. It may have been replaced or turned off. If you applied, message us and we can send you a new one.
          </p>
          <Link className="btn ghost" to={COMPETITION_PATH}>Go to the competition page</Link>
        </div>
      )}

      {data && data.found && (() => {
        const s = STATUS_COPY[data.application.status];
        const c = data.competition;
        const unassigned = !c && data.application.status !== 'rejected';
        return (
          <>
            <div className="box" style={{ borderColor: s.color }}>
              <div className="px" style={{ fontSize: 10, color: C.mut, marginBottom: 10 }}>Hi {data.application.name}</div>
              <h1 style={{ fontSize: 16, color: s.color, margin: '0 0 12px' }}>{s.title}</h1>
              <p style={{ margin: 0, lineHeight: 1.6, fontSize: 15 }}>{s.body}</p>
            </div>
            {unassigned && (
              <Section title="Your competition">
                <p style={{ margin: 0, lineHeight: 1.6, fontSize: 15 }}>
                  {data.application.kind === 'interest'
                    ? 'You are registered for future competitions. When we place you in one, it will appear right here on this same link.'
                    : 'You have not been placed in a competition yet. When you are, it will appear right here on this same link.'}
                </p>
              </Section>
            )}
            {c && <CompetitionInfo c={c} approved={data.application.status === 'approved'} />}
            <p style={{ color: C.mut, fontSize: 12, marginTop: 24, lineHeight: 1.5 }}>
              Keep this link private. Anyone who has it can see this page.
            </p>
          </>
        );
      })()}
    </PixelShell>
  );
}
