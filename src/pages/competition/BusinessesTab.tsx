import React, { useState } from 'react';
import type { TabProps } from './AdminCompetition';
import { createCompetition, setBusinessNotes, setBusinessStatus } from './adminApi';
import type { AdminBusiness, BusinessStatus } from './competitionConfig';
import { A } from './competitionShared';

const STATUS_STYLE: Record<BusinessStatus, string> = {
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  approved: 'bg-green-500/10 text-green-400 border-green-500/30',
  rejected: 'bg-zinc-800 text-zinc-500 border-zinc-700',
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50);

function Row({ b, tp }: { b: AdminBusiness; tp: TabProps }) {
  const [busy, setBusy] = useState(false);
  const [notes, setNotes] = useState(b.admin_notes ?? '');
  const used = tp.bundle.competitions.filter((c) => c.business_application_id === b.id).length;

  const run = async (fn: () => Promise<void>, ok: string) => {
    setBusy(true);
    try {
      await fn();
      await tp.reload();
      tp.notify('ok', ok);
    } catch (e: any) {
      tp.notify('error', e?.message || 'Action failed');
    } finally {
      setBusy(false);
    }
  };

  const createComp = () =>
    run(async () => {
      // Same approved business can back many competitions: slug gets a short random suffix.
      await createCompetition({
        title: `${b.business_name} Competition`,
        slug: `${slugify(b.business_name)}-${Math.random().toString(36).slice(2, 6)}`,
        business_application_id: b.id,
      });
      tp.goTab('competitions');
    }, 'Competition created (unpublished). Finish setting it up in the Competitions tab.');

  const url = b.website && /^https?:\/\//i.test(b.website) ? b.website : null;

  return (
    <div className="bento-card space-y-3">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-white">{b.business_name}</span>
            <span className={`text-[10px] font-bold uppercase tracking-widest border rounded-full px-2 py-0.5 ${STATUS_STYLE[b.status]}`}>{b.status}</span>
            {used > 0 && <span className="text-[10px] uppercase tracking-widest text-zinc-500">used in {used} competition{used > 1 ? 's' : ''}</span>}
          </div>
          <div className="text-[11px] text-zinc-400 mt-1">
            {b.contact_name} · {b.email} · {b.whatsapp} · {new Date(b.created_at).toLocaleDateString()}
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button disabled={busy || b.status === 'approved'} className={A.btnOn} onClick={() => run(() => setBusinessStatus(b.id, 'approved'), `${b.business_name}: approved`)}>Approve</button>
          <button disabled={busy || b.status === 'rejected'} className={A.btnDanger} onClick={() => run(() => setBusinessStatus(b.id, 'rejected'), `${b.business_name}: rejected`)}>Reject</button>
          {b.status !== 'pending' && <button disabled={busy} className={A.btn} onClick={() => run(() => setBusinessStatus(b.id, 'pending'), 'Reset to pending')}>Reset</button>}
          {b.status === 'approved' && <button disabled={busy} className={A.primary} onClick={createComp}>Create competition</button>}
        </div>
      </div>

      <div className="grid gap-2 text-xs text-zinc-300 sm:grid-cols-2">
        <div><span className={A.label}>Industry</span><div className="mt-1">{b.industry}</div></div>
        <div><span className={A.label}>Website</span><div className="mt-1 break-words">{url ? <a className="underline" href={url} target="_blank" rel="noopener noreferrer">{url}</a> : b.website || '-'}</div></div>
        <div className="sm:col-span-2"><span className={A.label}>Description</span><div className="mt-1 whitespace-pre-wrap">{b.description}</div></div>
        <div className="sm:col-span-2"><span className={A.label}>Wants marketers to promote</span><div className="mt-1 whitespace-pre-wrap">{b.promote_what}</div></div>
      </div>

      <div className="border-t border-zinc-800 pt-3 space-y-2">
        <label className={A.label}>Admin notes (private)</label>
        <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={A.input} />
        <button disabled={busy || notes === (b.admin_notes ?? '')} className={A.btn} onClick={() => run(() => setBusinessNotes(b.id, notes), 'Notes saved')}>Save notes</button>
      </div>
    </div>
  );
}

export default function BusinessesTab(tp: TabProps) {
  const [status, setStatus] = useState('all');
  const rows = tp.bundle.businesses.filter((b) => status === 'all' || b.status === status);
  return (
    <div className="space-y-4">
      <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${A.input} !w-auto`}>
        {['all', 'pending', 'approved', 'rejected'].map((s) => <option key={s} value={s}>{s === 'all' ? 'All statuses' : s}</option>)}
      </select>
      {rows.length === 0 && <p className="text-xs text-zinc-500">No business applications.</p>}
      {rows.map((b) => <Row key={b.id} b={b} tp={tp} />)}
    </div>
  );
}
