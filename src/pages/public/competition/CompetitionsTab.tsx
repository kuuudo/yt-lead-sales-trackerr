import React, { useState } from 'react';
import { Loader2, Plus } from 'lucide-react';
import type { TabProps } from './AdminCompetition';
import { createCompetition, updateCompetition } from './adminApi';
import { WHATSAPP_VISIBILITY_LABELS, type AdminCompetition, type WhatsappVisibility } from './competitionConfig';
import { A, AdminToggle } from './competitionShared';

type Draft = Omit<AdminCompetition, 'id' | 'created_at'>;

const EMPTY: Draft = {
  slug: '', title: '', business_application_id: null, start_date: null, end_date: null,
  marketer_limit: 10, marketer_registration_open: false, waitlist_visible: false, waitlist_enabled: false,
  is_public: false, show_business_publicly: false,
  overview: '', rules: '',
  content_requirements:
    'Create content promoting the assigned business.\nDocument your marketing process and your results.\nShowing your face is NOT required. Screen recordings, voiceovers, animations, faceless videos and other creative formats are all fine.\nSave the link to every piece of content you publish so you can share it.\nDo not make misleading claims about the business or its products/services.',
  preparation_checklist: '', tracking_instructions: '', submission_instructions: '',
  whatsapp_group_url: null, whatsapp_visibility: 'after_signup', sort_order: 0,
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

function toDraft(c: AdminCompetition): Draft {
  const { id: _id, created_at: _c, ...rest } = c;
  return rest;
}

function CompetitionForm({
  initial, id, bundle, onSaved, onCancel, notify,
}: {
  initial: Draft; id: string | null; bundle: TabProps['bundle'];
  onSaved: () => Promise<void>; onCancel: () => void; notify: TabProps['notify'];
}) {
  const [d, setD] = useState<Draft>(initial);
  const [slugTouched, setSlugTouched] = useState(!!id);
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((cur) => ({ ...cur, [k]: v }));
  const approvedBusinesses = bundle.businesses.filter((b) => b.status === 'approved' || b.id === d.business_application_id);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload: Draft = {
        ...d,
        title: d.title.trim(),
        slug: (d.slug || slugify(d.title)).trim(),
        whatsapp_group_url: d.whatsapp_group_url?.trim() ? d.whatsapp_group_url.trim() : null,
        start_date: d.start_date || null,
        end_date: d.end_date || null,
      };
      if (id) await updateCompetition(id, payload);
      else await createCompetition(payload);
      await onSaved();
      notify('ok', id ? 'Competition saved.' : 'Competition created. It is unpublished until you turn on "Published".');
      onCancel();
    } catch (err: any) {
      notify('error', err?.message || 'Could not save');
    } finally {
      setBusy(false);
    }
  };

  const text = (label: string, k: 'overview' | 'rules' | 'content_requirements' | 'preparation_checklist' | 'tracking_instructions' | 'submission_instructions', rows = 4, hint?: string) => (
    <div className="space-y-1">
      <label className={A.label}>{label}</label>
      <textarea rows={rows} value={d[k]} onChange={(e) => set(k, e.target.value)} className={A.input} />
      {hint && <p className="text-[11px] text-zinc-600">{hint}</p>}
    </div>
  );

  return (
    <form onSubmit={save} className="space-y-5 border-t border-zinc-800 pt-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label className={A.label}>Title</label>
          <input required value={d.title} className={A.input} placeholder="Competition #001"
            onChange={(e) => { set('title', e.target.value); if (!slugTouched) set('slug', slugify(e.target.value)); }} />
        </div>
        <div className="space-y-1">
          <label className={A.label}>Slug (unique)</label>
          <input required value={d.slug} className={A.input} onChange={(e) => { setSlugTouched(true); set('slug', slugify(e.target.value)); }} />
        </div>
        <div className="space-y-1">
          <label className={A.label}>Start date</label>
          <input type="date" value={d.start_date ?? ''} className={A.input} onChange={(e) => set('start_date', e.target.value || null)} />
        </div>
        <div className="space-y-1">
          <label className={A.label}>End date</label>
          <input type="date" value={d.end_date ?? ''} className={A.input} onChange={(e) => set('end_date', e.target.value || null)} />
        </div>
        <div className="space-y-1">
          <label className={A.label}>Marketer limit (approved)</label>
          <input type="number" min={1} value={d.marketer_limit} className={A.input} onChange={(e) => set('marketer_limit', Math.max(1, Number(e.target.value) || 1))} />
        </div>
        <div className="space-y-1">
          <label className={A.label}>Business (approved applications only)</label>
          <select value={d.business_application_id ?? ''} className={A.input} onChange={(e) => set('business_application_id', e.target.value || null)}>
            <option value="">No business yet</option>
            {approvedBusinesses.map((b) => <option key={b.id} value={b.id}>{b.business_name} ({b.industry})</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 rounded-xl border border-zinc-800 p-4">
        <AdminToggle label="Published" hint="Shown on /m/competition." checked={d.is_public} onChange={(v) => set('is_public', v)} />
        <AdminToggle label="Marketer registration open" hint="People can apply directly." checked={d.marketer_registration_open} onChange={(v) => set('marketer_registration_open', v)} />
        <AdminToggle label="Waitlist visible" hint="Show the waitlist option. Independent of how full it is." checked={d.waitlist_visible} onChange={(v) => set('waitlist_visible', v)} />
        <AdminToggle label="Waitlist enabled" hint="Accept waitlist submissions (needs visible too)." checked={d.waitlist_enabled} onChange={(v) => set('waitlist_enabled', v)} />
        <AdminToggle label="Show business name publicly" hint="Off = hidden on public cards." checked={d.show_business_publicly} onChange={(v) => set('show_business_publicly', v)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label className={A.label}>WhatsApp group invite URL</label>
          <input value={d.whatsapp_group_url ?? ''} className={A.input} placeholder="https://chat.whatsapp.com/..." onChange={(e) => set('whatsapp_group_url', e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className={A.label}>WhatsApp visibility</label>
          <select value={d.whatsapp_visibility} className={A.input} onChange={(e) => set('whatsapp_visibility', e.target.value as WhatsappVisibility)}>
            {(Object.keys(WHATSAPP_VISIBILITY_LABELS) as WhatsappVisibility[]).map((k) => (
              <option key={k} value={k}>{WHATSAPP_VISIBILITY_LABELS[k]}</option>
            ))}
          </select>
        </div>
      </div>

      {text('Competition overview', 'overview', 4)}
      {text('Competition rules', 'rules', 5)}
      {text('Content requirements', 'content_requirements', 6, 'One line per point.')}
      {text('Preparation checklist (approved participants only)', 'preparation_checklist', 4)}
      {text('VSTRK tracking instructions (approved participants only)', 'tracking_instructions', 4)}
      {text('How to submit or share content links (approved participants only)', 'submission_instructions', 3)}

      <div className="flex gap-2">
        <button type="submit" disabled={busy} className={A.primary}>{busy ? <Loader2 className="animate-spin" size={12} /> : id ? 'Save changes' : 'Create competition'}</button>
        <button type="button" onClick={onCancel} className={A.btn}>Cancel</button>
      </div>
    </form>
  );
}

export default function CompetitionsTab({ bundle, reload, notify }: TabProps) {
  const [editing, setEditing] = useState<string | 'new' | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-bold text-white uppercase tracking-widest">Competitions</h2>
        <button type="button" className={A.btn} onClick={() => setEditing('new')}><Plus size={12} className="inline mr-1" />New competition</button>
      </div>

      {editing === 'new' && (
        <div className="bento-card">
          <CompetitionForm initial={EMPTY} id={null} bundle={bundle} onSaved={reload} onCancel={() => setEditing(null)} notify={notify} />
        </div>
      )}

      {bundle.competitions.length === 0 && editing !== 'new' && <p className="text-xs text-zinc-500">No competitions yet.</p>}

      {bundle.competitions.map((c) => {
        const approved = bundle.marketers.filter((m) => m.competition_id === c.id && m.status === 'approved').length;
        const pending = bundle.marketers.filter((m) => m.competition_id === c.id && m.status === 'pending').length;
        const waitlisted = bundle.marketers.filter((m) => m.competition_id === c.id && m.status === 'waitlisted').length;
        const biz = bundle.businesses.find((b) => b.id === c.business_application_id);
        const flag = (on: boolean, label: string) => (
          <span className={`text-[10px] font-bold uppercase tracking-widest border rounded-full px-2 py-0.5 ${on ? 'border-green-500/30 text-green-400 bg-green-500/10' : 'border-zinc-800 text-zinc-600'}`}>{label}</span>
        );
        return (
          <div key={c.id} className="bento-card space-y-3">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-sm font-bold text-white">{c.title}</div>
                <div className="text-[11px] text-zinc-400 mt-1">
                  Approved {approved} / {c.marketer_limit} · Pending {pending} · Waitlisted {waitlisted}
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">Business: {biz ? biz.business_name : 'none assigned'} · /m/competition ({c.slug})</div>
              </div>
              <button type="button" className={A.btn} onClick={() => setEditing(editing === c.id ? null : c.id)}>
                {editing === c.id ? 'Close' : 'Edit'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {flag(c.is_public, 'Published')}
              {flag(c.marketer_registration_open, 'Registration open')}
              {flag(c.waitlist_visible, 'Waitlist visible')}
              {flag(c.waitlist_enabled, 'Waitlist enabled')}
              {flag(c.show_business_publicly, 'Business public')}
            </div>
            {editing === c.id && (
              <CompetitionForm initial={toDraft(c)} id={c.id} bundle={bundle} onSaved={reload} onCancel={() => setEditing(null)} notify={notify} />
            )}
          </div>
        );
      })}
    </div>
  );
}
