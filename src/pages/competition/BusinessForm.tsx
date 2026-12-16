import React, { useState } from 'react';
import { C, Field, Honeypot, Notice } from './competitionShared';
import { submitBusinessApplication } from './submitApplication';

export default function BusinessForm({ open }: { open: boolean }) {
  const [v, setV] = useState({
    businessName: '', contactName: '', email: '', whatsapp: '', website: '',
    industry: '', description: '', promoteWhat: '', honeypot: '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((cur) => ({ ...cur, [k]: e.target.value }));

  if (!open) {
    return <Notice kind="info">Business sign-ups are closed at the moment. Check back soon.</Notice>;
  }

  if (done) {
    return (
      <div>
        <h3 style={{ fontSize: 14, color: C.yellow, margin: '0 0 14px' }}>Business received</h3>
        <p style={{ lineHeight: 1.6, margin: 0 }}>
          Thanks! We review every business by hand. If your business is a good fit for a competition, we will contact you on
          the email or WhatsApp you gave us.
        </p>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await submitBusinessApplication({
        businessName: v.businessName.trim(), contactName: v.contactName.trim(), email: v.email.trim(),
        whatsapp: v.whatsapp.trim(), website: v.website.trim(), industry: v.industry.trim(),
        description: v.description.trim(), promoteWhat: v.promoteWhat.trim(), honeypot: v.honeypot,
      });
      setDone(true);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit}>
      {error && <Notice kind="error">{error}</Notice>}
      <div className="grid2">
        <Field label="Business name"><input required maxLength={200} value={v.businessName} onChange={set('businessName')} /></Field>
        <Field label="Contact person"><input required maxLength={120} value={v.contactName} onChange={set('contactName')} autoComplete="name" /></Field>
      </div>
      <div className="grid2">
        <Field label="Email"><input required type="email" maxLength={254} value={v.email} onChange={set('email')} autoComplete="email" /></Field>
        <Field label="WhatsApp"><input required maxLength={40} value={v.whatsapp} onChange={set('whatsapp')} autoComplete="tel" /></Field>
      </div>
      <div className="grid2">
        <Field label="Website"><input maxLength={500} value={v.website} onChange={set('website')} placeholder="https://" /></Field>
        <Field label="Industry" hint="For example: landscaping, restaurant, pressure washing.">
          <input required maxLength={200} value={v.industry} onChange={set('industry')} />
        </Field>
      </div>
      <Field label="Business description">
        <textarea required rows={4} maxLength={4000} value={v.description} onChange={set('description')} />
      </Field>
      <Field label="What products or services should marketers promote?">
        <textarea required rows={3} maxLength={4000} value={v.promoteWhat} onChange={set('promoteWhat')} />
      </Field>
      <Honeypot value={v.honeypot} onChange={(x) => setV((cur) => ({ ...cur, honeypot: x }))} />
      <button className="btn" type="submit" disabled={busy}>{busy ? 'Sending...' : 'Submit my business'}</button>
    </form>
  );
}
