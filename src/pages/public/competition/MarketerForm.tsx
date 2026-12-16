import React, { useEffect, useState } from 'react';
import { PLATFORMS, portalUrl, type ApplicationKind, type PublicState } from './competitionConfig';
import { C, Field, Honeypot, Notice } from './competitionShared';
import { submitMarketerApplication } from './submitApplication';

export type Choice = {
  value: string;
  label: string;
  kind: ApplicationKind;
  competitionId: string | null;
  disabled: boolean;
};

/** What a marketer can sign up for right now. Driven only by the admin switches, never by participant counts. */
export function buildChoices(state: PublicState): Choice[] {
  const out: Choice[] = [];
  for (const c of state.competitions) {
    if (c.marketer_registration_open) {
      out.push({ value: `apply:${c.id}`, label: `Apply: ${c.title}`, kind: 'apply', competitionId: c.id, disabled: false });
    }
  }
  for (const c of state.competitions) {
    if (c.waitlist_visible) {
      out.push({
        value: `waitlist:${c.id}`,
        label: c.waitlist_enabled ? `Join the waitlist: ${c.title}` : `Waitlist: ${c.title} (not accepting yet)`,
        kind: 'waitlist',
        competitionId: c.id,
        disabled: !c.waitlist_enabled,
      });
    }
  }
  if (state.settings.general_interest_open) {
    out.push({ value: 'interest', label: 'Notify me about future competitions', kind: 'interest', competitionId: null, disabled: false });
  }
  return out;
}

export default function MarketerForm({ state, initialChoice }: { state: PublicState; initialChoice: string | null }) {
  const choices = buildChoices(state);
  const firstEnabled = choices.find((c) => !c.disabled)?.value ?? '';
  const [choice, setChoice] = useState(initialChoice ?? firstEnabled);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [social, setSocial] = useState('');
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ token: string | null } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialChoice) setChoice(initialChoice);
  }, [initialChoice]);

  if (choices.length === 0) {
    return <Notice kind="info">Marketer registration is closed at the moment. Check back soon.</Notice>;
  }

  const selected = choices.find((c) => c.value === choice) ?? null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || selected.disabled) {
      setError('Please choose an option that is open.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await submitMarketerApplication({
        competitionId: selected.competitionId,
        kind: selected.kind,
        name: name.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        socialLinks: social.trim(),
        platforms,
        experience: experience.trim(),
        honeypot,
      });
      setDone({ token: res.portalToken });
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    const link = done.token ? portalUrl(done.token) : null;
    return (
      <div>
        <h3 style={{ fontSize: 14, color: C.yellow, margin: '0 0 14px' }}>Application received</h3>
        <p style={{ lineHeight: 1.6, margin: '0 0 14px' }}>
          Thanks! Your application is pending review. Nothing is automatic: we review every application by hand.
        </p>
        {link ? (
          <>
            <Notice kind="info">
              <strong>Save this private link now.</strong> It is how you check your status and see competition details,
              and we cannot show it again. If you lose it, message us and we can issue a new one.
            </Notice>
            <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} style={{ marginBottom: 10 }} />
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(link);
                    setCopied(true);
                  } catch {
                    /* clipboard blocked: the field above is selectable */
                  }
                }}
              >
                {copied ? 'Copied' : 'Copy link'}
              </button>
              <a className="btn ghost" href={link}>Open my page</a>
            </div>
          </>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      {error && <Notice kind="error">{error}</Notice>}
      <Field label="What do you want to do?">
        <select value={choice} onChange={(e) => setChoice(e.target.value)}>
          {choices.map((c) => (
            <option key={c.value} value={c.value} disabled={c.disabled}>{c.label}</option>
          ))}
        </select>
      </Field>
      {selected?.kind === 'waitlist' && (
        <Notice kind="info">The waitlist is not a place in the competition. You will only be considered if a slot opens up.</Notice>
      )}
      {selected?.kind === 'interest' && (
        <Notice kind="info">No competition is picked yet. We will assign you later and your private link will update.</Notice>
      )}
      <Field label="Name"><input required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></Field>
      <div className="grid2">
        <Field label="Email"><input required type="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></Field>
        <Field label="WhatsApp"><input required maxLength={40} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+1 555 000 0000" autoComplete="tel" /></Field>
      </div>
      <Field label="Social media profile links" hint="One per line is fine.">
        <textarea required rows={3} maxLength={2000} value={social} onChange={(e) => setSocial(e.target.value)} />
      </Field>
      <Field label="Platforms you use">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {PLATFORMS.map((p) => {
            const on = platforms.includes(p);
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPlatforms((cur) => (on ? cur.filter((x) => x !== p) : [...cur, p]))}
                style={{
                  cursor: 'pointer', padding: '8px 10px', fontSize: 13,
                  border: `2px solid ${on ? C.yellow : C.line}`, background: on ? C.yellow : 'transparent', color: on ? '#1a1202' : C.text,
                }}
              >
                {p}
              </button>
            );
          })}
        </div>
      </Field>
      <Field label="Marketing experience">
        <textarea rows={4} maxLength={4000} value={experience} onChange={(e) => setExperience(e.target.value)} />
      </Field>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <button className="btn coral" type="submit" disabled={busy || !selected || selected.disabled}>
        {busy ? 'Sending...' : 'Submit application'}
      </button>
    </form>
  );
}
