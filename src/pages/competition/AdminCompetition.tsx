// src/pages/public/competition/AdminCompetition.tsx
// PRIVATE. /m/account/competition  — signs in with the normal VSTRK login.
// The frontend check below only decides what to SHOW. Real protection is in the database:
// RLS on every competition table + is_competition_admin() (allowlist table competition_admins).
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../../lib/auth';
import { loadAdminBundle, isCompetitionAdmin, type AdminBundle } from './adminApi';
import { A, } from './competitionShared';
import CompetitionsTab from './CompetitionsTab';
import MarketersTab from './MarketersTab';
import BusinessesTab from './BusinessesTab';
import SettingsTab from './SettingsTab';

type Tab = 'competitions' | 'marketers' | 'businesses' | 'settings';

export type TabProps = {
  bundle: AdminBundle;
  reload: () => Promise<void>;
  notify: (kind: 'ok' | 'error', text: string) => void;
  goTab: (t: Tab) => void;
};

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto bg-zinc-950 text-zinc-100 font-sans antialiased">
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 pb-24">{children}</div>
    </div>
  );
}

export default function AdminCompetition() {
  const { user, loading: authLoading } = useAuth();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [bundle, setBundle] = useState<AdminBundle | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('competitions');
  const [msg, setMsg] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setIsAdmin(false); return; }
    let cancelled = false;
    isCompetitionAdmin().then((ok) => !cancelled && setIsAdmin(ok));
    return () => { cancelled = true; };
  }, [user, authLoading]);

  const reload = useCallback(async () => {
    try {
      setLoadError(null);
      setBundle(await loadAdminBundle());
    } catch (e: any) {
      setLoadError(e?.message || 'Failed to load');
    }
  }, []);

  useEffect(() => {
    if (isAdmin) void reload();
  }, [isAdmin, reload]);

  const notify = useCallback((kind: 'ok' | 'error', text: string) => {
    setMsg({ kind, text });
    if (kind === 'ok') setTimeout(() => setMsg((m) => (m?.text === text ? null : m)), 4000);
  }, []);

  if (authLoading || isAdmin === null) {
    return <Shell><div className="flex justify-center py-24"><Loader2 className="text-red-600 animate-spin" size={32} /></div></Shell>;
  }

  if (!user) {
    return (
      <Shell>
        <div className="flex flex-col items-center text-center gap-3 py-24">
          <ShieldAlert className="text-amber-500" size={32} />
          <h1 className="text-lg font-bold text-white">Sign in required</h1>
          <p className="text-zinc-500 text-sm max-w-xs">Sign in to VSTRK with the admin account, then open this page again.</p>
          <Link to="/login" className={A.btn}>Go to sign in</Link>
        </div>
      </Shell>
    );
  }

  if (!isAdmin) {
    return (
      <Shell>
        <div className="flex flex-col items-center text-center gap-3 py-24">
          <ShieldAlert className="text-amber-500" size={32} />
          <h1 className="text-lg font-bold text-white">Not authorized</h1>
          <p className="text-zinc-500 text-sm max-w-xs">This page is restricted to competition admins.</p>
          <Link to="/tree" className={A.btn}>Back to VSTRK</Link>
        </div>
      </Shell>
    );
  }

  const pendingM = bundle?.marketers.filter((m) => m.status === 'pending').length ?? 0;
  const pendingB = bundle?.businesses.filter((b) => b.status === 'pending').length ?? 0;
  const tabs: { key: Tab; label: string; badge?: number }[] = [
    { key: 'competitions', label: 'Competitions', badge: bundle?.competitions.length },
    { key: 'marketers', label: 'Marketers', badge: pendingM },
    { key: 'businesses', label: 'Businesses', badge: pendingB },
    { key: 'settings', label: 'Settings' },
  ];

  return (
    <Shell>
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white">Competition Admin</h1>
        <p className="text-xs text-zinc-500 mt-1">
          Public page: <a className="underline" href="/m/competition" target="_blank" rel="noopener noreferrer">/m/competition</a>.
          Everything is manual: nothing is approved or promoted automatically.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest border transition-all ${
              tab === t.key ? 'bg-white text-zinc-950 border-white' : 'bg-zinc-900/50 text-zinc-500 border-zinc-800 hover:text-zinc-300'
            }`}
          >
            {t.label}
            {t.badge ? <span className="ml-1.5 opacity-60">{t.badge}</span> : null}
          </button>
        ))}
      </div>

      {msg && (
        <div className={`rounded-xl border px-4 py-3 text-xs mb-4 ${
          msg.kind === 'ok' ? 'border-green-500/30 bg-green-500/10 text-green-300' : 'border-red-500/30 bg-red-500/10 text-red-300'
        }`}>
          {msg.text}
        </div>
      )}
      {loadError && <div className="bento-card p-4 text-sm text-red-500 mb-4">{loadError}</div>}

      {!bundle ? (
        !loadError && <div className="flex justify-center py-16"><Loader2 className="text-red-600 animate-spin" size={28} /></div>
      ) : (
        <>
          {tab === 'competitions' && <CompetitionsTab bundle={bundle} reload={reload} notify={notify} goTab={setTab} />}
          {tab === 'marketers' && <MarketersTab bundle={bundle} reload={reload} notify={notify} goTab={setTab} />}
          {tab === 'businesses' && <BusinessesTab bundle={bundle} reload={reload} notify={notify} goTab={setTab} />}
          {tab === 'settings' && <SettingsTab bundle={bundle} reload={reload} notify={notify} goTab={setTab} />}
        </>
      )}
    </Shell>
  );
}
