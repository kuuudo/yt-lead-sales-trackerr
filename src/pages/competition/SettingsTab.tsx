import React, { useState } from 'react';
import type { TabProps } from './AdminCompetition';
import { updateSettings } from './adminApi';
import { A, AdminToggle } from './competitionShared';

/** Global switches. Business registration and general future-interest are NOT per competition. */
export default function SettingsTab({ bundle, reload, notify }: TabProps) {
  const [busy, setBusy] = useState(false);
  const s = bundle.settings;

  const save = async (patch: Partial<typeof s>) => {
    setBusy(true);
    try {
      await updateSettings(patch);
      await reload();
      notify('ok', 'Settings saved.');
    } catch (e: any) {
      notify('error', e?.message || 'Could not save settings');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bento-card space-y-5 max-w-xl">
      <h2 className="text-sm font-bold text-white uppercase tracking-widest">Global registration</h2>
      <AdminToggle
        label="Business registration open"
        hint="Businesses can apply even when no competition exists."
        checked={s.business_registration_open}
        disabled={busy}
        onChange={(v) => save({ business_registration_open: v })}
      />
      <AdminToggle
        label="General future-interest open"
        hint="Marketers can register interest without picking a competition."
        checked={s.general_interest_open}
        disabled={busy}
        onChange={(v) => save({ general_interest_open: v })}
      />
      <p className={A.label}>Both switches start OFF until you turn them on.</p>
    </div>
  );
}
