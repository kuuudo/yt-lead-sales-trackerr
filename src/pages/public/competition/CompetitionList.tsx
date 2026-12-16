import React from 'react';
import type { PublicCompetition } from './competitionConfig';
import { C, formatDate } from './competitionShared';

/**
 * One card per public competition. Buttons come only from the admin switches
 * (registration open / waitlist visible / waitlist enabled), never from how many people are approved.
 */
export default function CompetitionList({
  competitions,
  onPick,
}: {
  competitions: PublicCompetition[];
  onPick: (choice: string) => void;
}) {
  if (competitions.length === 0) return null;
  return (
    <section style={{ marginTop: 40 }}>
      <h2 style={{ fontSize: 14, color: C.yellow, margin: '0 0 16px' }}>Competitions</h2>
      <div style={{ display: 'grid', gap: 14 }}>
        {competitions.map((c) => (
          <div key={c.id} className="box">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ fontSize: 13, margin: '0 0 8px' }}>{c.title}</h3>
                <div style={{ fontSize: 14, color: C.mut, lineHeight: 1.6 }}>
                  {formatDate(c.start_date)} to {formatDate(c.end_date)}
                  {c.business_name && (
                    <div>Business: <span style={{ color: C.text }}>{c.business_name}</span>{c.business_industry ? ` (${c.business_industry})` : ''}</div>
                  )}
                </div>
              </div>
              <div className="px" style={{ fontSize: 12, color: C.yellow, textAlign: 'right' }}>
                {c.approved_count} / {c.marketer_limit}
                <div style={{ fontSize: 9, color: C.mut, marginTop: 6 }}>approved</div>
              </div>
            </div>
            {(c.marketer_registration_open || c.waitlist_visible) && (
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                {c.marketer_registration_open && (
                  <button type="button" className="btn coral" onClick={() => onPick(`apply:${c.id}`)}>Apply</button>
                )}
                {c.waitlist_visible && (
                  <button
                    type="button"
                    className="btn ghost"
                    disabled={!c.waitlist_enabled}
                    onClick={() => onPick(`waitlist:${c.id}`)}
                  >
                    {c.waitlist_enabled ? 'Join waitlist' : 'Waitlist (not open yet)'}
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
