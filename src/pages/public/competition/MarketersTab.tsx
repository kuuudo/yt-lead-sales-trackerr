import React, { useMemo, useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { TabProps } from './AdminCompetition';
import {
  regeneratePortalLink, revokePortalLink, setMarketerCompetition, setMarketerStatus,
} from './adminApi';
import { portalUrl, type AdminMarketer, type MarketerStatus } from './competitionConfig';
import { A } from './competitionShared';

const STATUS_STYLE: Record<MarketerStatus, string> = {
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  approved: 'bg-green-500/10 text-green-400 border-green-500/30',
  waitlisted: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  rejected: 'bg-zinc-800 text-zinc-500 border-zinc-700',
};
const KIND_LABEL = { apply: 'Applied', waitlist: 'Waitlist request', interest: 'Future interest' } as const;

/** Shows http(s) links as real links; everything else stays plain text. */
function Links({ text }: { text: string }) {
  const parts = text.split(/(\s+)/);
  return (
    <span className="break-words">
      {parts.map((p, i) =>
        /^https?:\/\/\S+$/i.test(p)
          ? <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="underline text-zinc-300">{p}</a>
          : <React.Fragment key={i}>{p}</React.Fragment>,
      )}
    </span>
  );
}

function Row({ m, tp }: { m: AdminMarketer; tp: TabProps }) {
  const [busy, setBusy] = useState(false);
  const [newLink, setNewLink] = useState<string | null>(null);
  const comps = tp.bundle.competitions;
  const comp = comps.find((c) => c.id === m.competition_id);

  const run = async (fn: () => Promise<void>, okText?: string) => {
    setBusy(true);
    try {
      await fn();
      await tp.reload();
      if (okText) tp.notify('ok', okText);
    } catch (e: any) {
      tp.notify('error', e?.message || 'Action failed');
    } finally {
      setBusy(false);
    }
  };

  const setStatus = (s: MarketerStatus) => {
    if (s === 'approved' && !m.competition_id) {
      tp.notify('error', 'Assign this applicant to a competition before approving.');
      return;
    }
    void run(() => setMarketerStatus(m.id, s), `${m.name}: ${s}`);
  };

  return (
    <div className="bento-card space-y-3">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-white">{m.name}</span>
            <span className={`text-[10px] font-bold uppercase tracking-widest border rounded-full px-2 py-0.5 ${STATUS_STYLE[m.status]}`}>{m.status}</span>
            <span className="text-[10px] uppercase tracking-widest text-zinc-600">{KIND_LABEL[m.kind]}</span>
          </div>
          <div className="text-[11px] text-zinc-400 mt-1">{m.email} · {m.whatsapp} · {new Date(m.created_at).toLocaleDateString()}</div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button disabled={busy || m.status === 'approved'} className={A.btnOn} onClick={() => setStatus('approved')}>Approve</button>
          <button disabled={busy || m.status === 'waitlisted'} className={A.btn} onClick={() => setStatus('waitlisted')}>Waitlist</button>
          <button disabled={busy || m.status === 'rejected'} className={A.btnDanger} onClick={() => setStatus('rejected')}>Reject</button>
          {m.status !== 'pending' && <button disabled={busy} className={A.btn} onClick={() => setStatus('pending')}>Reset</button>}
        </div>
      </div>

      <div className="grid gap-2 text-xs text-zinc-300 sm:grid-cols-2">
        <div><span className={A.label}>Social links</span><div className="mt-1 whitespace-pre-wrap"><Links text={m.social_links} /></div></div>
        <div><span className={A.label}>Platforms</span><div className="mt-1">{m.platforms.length ? m.platforms.join(', ') : '-'}</div></div>
        <div className="sm:col-span-2"><span className={A.label}>Experience</span><div className="mt-1 whitespace-pre-wrap">{m.experience || '-'}</div></div>
      </div>

      <div className="flex items-center gap-2 flex-wrap border-t border-zinc-800 pt-3">
        <label className={A.label}>Competition</label>
        <select
          disabled={busy}
          value={m.competition_id ?? ''}
          onChange={(e) => void run(() => setMarketerCompetition(m.id, e.target.value || null), `${m.name} moved`)}
          className={`${A.input} !w-auto min-w-[200px]`}
        >
          <option value="">Not assigned (general interest)</option>
          {comps.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
        {comp && (
          <span className="text-[11px] text-zinc-500">
            {tp.bundle.marketers.filter((x) => x.competition_id === comp.id && x.status === 'approved').length} / {comp.marketer_limit} approved
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap border-t border-zinc-800 pt-3">
        <span className={A.label}>Portal link</span>
        <span className="text-[11px] text-zinc-500">{m.portal_token_hash ? 'active' : 'revoked'}</span>
        <button
          disabled={busy}
          className={A.btn}
          onClick={() => {
            if (m.portal_token_hash && !window.confirm('Regenerate? The old link stops working immediately.')) return;
            void run(async () => setNewLink(portalUrl(await regeneratePortalLink(m.id))));
          }}
        >
          {busy ? <Loader2 className="animate-spin inline" size={12} /> : m.portal_token_hash ? 'Regenerate' : 'Create new link'}
        </button>
        {m.portal_token_hash && (
          <button disabled={busy} className={A.btnDanger} onClick={() => { if (window.confirm('Revoke this link?')) void run(() => revokePortalLink(m.id), 'Link revoked'); setNewLink(null); }}>
            Revoke
          </button>
        )}
      </div>
      {newLink && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 space-y-2">
          <p className="text-[11px] text-amber-300">Copy it now: only a hash is stored, so this link cannot be shown again.</p>
          <input readOnly value={newLink} onFocus={(e) => e.currentTarget.select()} className={A.input} />
          <button className={A.btn} onClick={() => void navigator.clipboard?.writeText(newLink)}>Copy</button>
        </div>
      )}
    </div>
  );
}

export default function MarketersTab(tp: TabProps) {
  const [comp, setComp] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');

  const rows = useMemo(
    () => tp.bundle.marketers.filter((m) =>
      (comp === 'all' || (comp === 'none' ? m.competition_id === null : m.competition_id === comp)) &&
      (status === 'all' || m.status === status)),
    [tp.bundle.marketers, comp, status],
  );
  const selectedComp = tp.bundle.competitions.find((c) => c.id === comp);
  const approved = selectedComp ? tp.bundle.marketers.filter((m) => m.competition_id === comp && m.status === 'approved').length : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <select value={comp} onChange={(e) => setComp(e.target.value)} className={`${A.input} !w-auto`}>
          <option value="all">All competitions</option>
          <option value="none">Not assigned</option>
          {tp.bundle.competitions.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${A.input} !w-auto`}>
          {['all', 'pending', 'approved', 'waitlisted', 'rejected'].map((s) => <option key={s} value={s}>{s === 'all' ? 'All statuses' : s}</option>)}
        </select>
        {selectedComp && approved !== null && (
          <span className="text-sm font-bold text-white">{approved} / {selectedComp.marketer_limit} approved</span>
        )}
      </div>
      {rows.length === 0 && <p className="text-xs text-zinc-500">No applications match.</p>}
      {rows.map((m) => <Row key={m.id} m={m} tp={tp} />)}
    </div>
  );
}
