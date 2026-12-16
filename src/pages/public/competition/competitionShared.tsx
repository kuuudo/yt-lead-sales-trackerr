// ─────────────────────────────────────────────────────────────────────────
// pages/public/competition/competitionShared.tsx
// Page-local pixel-art look (dark navy, yellow, coral) + small shared UI pieces.
// No new dependencies: the pixel font is loaded with an @import, like FounderLifetimePage.
// ─────────────────────────────────────────────────────────────────────────
import React from 'react';

export const C = {
  bg: '#070a14',
  panel: '#0d1222',
  line: '#26304d',
  text: '#f3f4f8',
  mut: '#9aa3bd',
  yellow: '#fbbf24',
  coral: '#ff5a5f',
  green: '#43a874',
  red: '#ef4444',
};
export const PIXEL_FONT = '"Press Start 2P", "Courier New", monospace';
export const BODY_FONT = '-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
.vc *{box-sizing:border-box}
.vc h1,.vc h2,.vc h3,.vc .px{font-family:${PIXEL_FONT};font-weight:400;letter-spacing:0;line-height:1.4}
.vc a{color:${C.yellow}}
.vc input,.vc textarea,.vc select{width:100%;background:#050813;color:${C.text};border:2px solid ${C.line};border-radius:0;padding:12px;font:15px ${BODY_FONT};outline:none}
.vc input:focus,.vc textarea:focus,.vc select:focus{border-color:${C.yellow}}
.vc label.lbl{display:block;margin:0 0 6px;font:11px ${PIXEL_FONT};color:${C.mut};text-transform:uppercase}
.vc .btn{display:inline-block;cursor:pointer;border:3px solid ${C.yellow};background:${C.yellow};color:#1a1202;padding:14px 18px;font:12px ${PIXEL_FONT};text-decoration:none;text-align:center}
.vc .btn:hover{filter:brightness(1.1)}
.vc .btn:disabled{opacity:.45;cursor:not-allowed}
.vc .btn.ghost{background:transparent;color:${C.yellow}}
.vc .btn.coral{border-color:${C.coral};background:${C.coral};color:#2a0508}
.vc .btn.coral.ghost{background:transparent;color:${C.coral}}
.vc .box{background:${C.panel};border:3px solid ${C.line};padding:20px}
.vc .grid2{display:grid;grid-template-columns:1fr;gap:16px}
@media (min-width:720px){.vc .grid2{grid-template-columns:1fr 1fr}}
.vc .stars{position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(1px 1px at 20px 30px,#fff6,transparent),radial-gradient(1px 1px at 120px 90px,#fff5,transparent),radial-gradient(1.5px 1.5px at 220px 50px,#fff4,transparent);background-size:260px 140px}
.vc .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
`;

/** Full-screen wrapper shared by the public page and the participant portal (hides the app chrome). */
export function PixelShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="vc"
      style={{ position: 'fixed', inset: 0, zIndex: 200, overflowY: 'auto', background: C.bg, color: C.text, fontFamily: BODY_FONT }}
    >
      <style>{CSS}</style>
      <div className="stars" />
      <div style={{ position: 'relative', maxWidth: 1000, margin: '0 auto', padding: 'max(20px, env(safe-area-inset-top)) 18px 80px' }}>
        {children}
      </div>
    </div>
  );
}

// ── Pixel art (inline SVG, crisp edges) ──────────────────────────────────

export const SHIRTS = ['#ff5a5f', '#ffa726', '#fbc02d', '#43a874', '#4a9af5', '#a56cf0', '#f48fc9', '#5ecfdd', '#ececec', '#b8864f'];

export function PixelPerson({ color, size = 40 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={(size * 11) / 8} viewBox="0 0 8 11" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="0" width="5" height="1" fill={color} opacity="0.75" />
      <rect x="6" y="1" width="1" height="1" fill={color} opacity="0.75" />
      <rect x="1" y="1" width="5" height="2" fill="#f2c9a0" />
      <rect x="2" y="2" width="1" height="1" fill="#1a1a2a" />
      <rect x="4" y="2" width="1" height="1" fill="#1a1a2a" />
      <rect x="0" y="3" width="8" height="4" fill={color} />
      <rect x="1" y="7" width="2" height="3" fill="#252a4a" />
      <rect x="4" y="7" width="2" height="3" fill="#252a4a" />
    </svg>
  );
}

export function PixelStore({ size = 90 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 20 17" shapeRendering="crispEdges" aria-hidden="true">
      {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((x, i) => (
        <rect key={x} x={x} y="0" width="2" height="3" fill={i % 2 ? '#f2f2f2' : '#ff5a5f'} />
      ))}
      <rect x="0" y="3" width="20" height="1" fill="#a03a42" />
      <rect x="1" y="4" width="18" height="13" fill="#232a3d" />
      <rect x="3" y="6" width="8" height="6" fill="#3a5a8c" />
      <rect x="3" y="13" width="7" height="2" fill="#fbbf24" />
      <rect x="12" y="6" width="5" height="11" fill="#3a4156" />
      <rect x="16" y="11" width="1" height="1" fill="#fbbf24" />
    </svg>
  );
}

// ── Form pieces ──────────────────────────────────────────────────────────

export function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label className="lbl">{label}</label>
      {children}
      {hint && <div style={{ fontSize: 12, color: C.mut, marginTop: 5 }}>{hint}</div>}
    </div>
  );
}

/** Hidden spam trap: humans never see or fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="hp" aria-hidden="true">
      <label>Leave this empty</label>
      <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function Notice({ kind, children }: { kind: 'error' | 'info' | 'ok'; children: React.ReactNode }) {
  const color = kind === 'error' ? C.red : kind === 'ok' ? C.green : C.yellow;
  return (
    <div style={{ border: `2px solid ${color}`, background: '#0a0e1c', padding: '12px 14px', fontSize: 14, lineHeight: 1.5, margin: '0 0 16px' }}>
      {children}
    </div>
  );
}

export function formatDate(d: string | null): string {
  if (!d) return 'TBA';
  // yyyy-mm-dd → local date without timezone drift
  const [y, m, day] = d.split('-').map(Number);
  return new Date(y, m - 1, day).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

/** Renders multi-line admin-edited text, one line per row (blank lines become gaps). */
export function Lines({ text }: { text: string }) {
  const rows = text.split('\n').map((s) => s.trim());
  return (
    <div style={{ fontSize: 15, lineHeight: 1.6 }}>
      {rows.map((r, i) => (r ? <p key={i} style={{ margin: '0 0 8px' }}>{r}</p> : <div key={i} style={{ height: 6 }} />))}
    </div>
  );
}

// ── Admin dashboard styling (matches the existing zinc admin pages: bento-card, label-caps) ──
export const A = {
  input: 'w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-3 text-sm text-white focus:border-red-600 outline-none',
  btn: 'px-3 py-1.5 rounded-md border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white text-[10px] font-bold uppercase tracking-widest disabled:opacity-40',
  btnOn: 'px-3 py-1.5 rounded-md border border-green-500/40 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-widest disabled:opacity-40',
  btnDanger: 'px-3 py-1.5 rounded-md border border-red-500/30 bg-red-500/10 text-red-400 hover:text-red-300 text-[10px] font-bold uppercase tracking-widest disabled:opacity-40',
  primary: 'px-4 py-2 rounded-lg bg-white text-zinc-950 text-[10px] font-black uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-40',
  label: 'text-[10px] font-bold uppercase tracking-widest text-zinc-500',
};

export function AdminToggle({ label, hint, checked, onChange, disabled }: {
  label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer select-none">
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 accent-red-600" style={{ width: 16 }} />
      <span>
        <span className="block text-sm text-white">{label}</span>
        {hint && <span className="block text-[11px] text-zinc-500">{hint}</span>}
      </span>
    </label>
  );
}
