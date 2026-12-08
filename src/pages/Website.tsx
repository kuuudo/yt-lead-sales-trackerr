import React, { useCallback, useEffect, useState, useRef, Suspense, lazy, type ComponentType } from 'react'
import { Loader2 } from 'lucide-react'
import TestimonialCard from '../components/testimonial/TestimonialCard'
import {
  fetchWebsiteTestimonials,
  type PublicTestimonial,
} from '../services/testimonial/publicTestimonials'
import LoopVideoPreview from '../components/marketing/LoopVideoPreview'
import VideoLightbox from '../components/marketing/VideoLightbox'
import PublicPlansSection from './public/WebsitePricing/PublicPlansSection'

/* Flip these to true when Workspace (Section 05) / Marketplace (Section 06)
   are ready to show on the public landing page. Until then they stay out of
   the DOM and are never downloaded. */
const SHOW_WORKSPACE_VIDEO = false
const SHOW_MARKETPLACE_VIDEO = false
const SHOW_TESTIMONIALS = false // set to true when you have testimonials to show
const SHOW_PRICING_LINK = true // set to true to show the Pricing link in the header nav

const LazySection01 = lazy(() => import('../components/onboarding/OnboardingVideo/OnboardingVideoSection01'))
const LazySection02 = lazy(() => import('../components/onboarding/OnboardingVideo/OnboardingVideoSection02'))
const LazySection03 = lazy(() => import('../components/onboarding/OnboardingVideo/OnboardingVideoSection03'))
const LazySection04 = lazy(() => import('../components/onboarding/OnboardingVideo/OnboardingVideoSection04'))
const LazySection05 = lazy(() => import('../components/onboarding/OnboardingVideo/OnboardingVideoSection05'))
const LazySection06 = lazy(() => import('../components/onboarding/OnboardingVideo/OnboardingVideoSection06'))
const LazyTrackingJourney = lazy(() => import('../components/onboarding/OnboardingVideo/TrackingJourneyOnboardingVideo'))

type VideoComp = ComponentType<{ embedded?: boolean; onSkip?: () => void; onComplete?: () => void }>

/* "Daylight" palette: warm off-white page, white panels, purple brand accent. */
const C = {
  bg: '#ffffff', panel: '#ffffff', card: '#ffffff', line: '#e4e0ec', text: '#14131a', mut: '#4d4c58', dim: '#5c5b66',
  red: '#d11a1a', purple: '#5b3df0', lp: '#3b24b8', green: '#15803d', teal: '#0f766e', amber: '#8a5a00',
  blue: '#1d6fd1', orange: '#c2410c',
  tint: '#ece8ff', tintStroke: '#cfcad9', greenTint: '#e8f7ee',
}
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const SANS = '"Bricolage Grotesque", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif'
const CTA_HREF = '/start' // every "Start tracking" button goes to the onboarding flow

/* Brand structured data. VSTRK is pronounced "views track", so people also type "views track" / "vs track". */
const BRAND_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.vstrk.com/#organization',
      name: 'VSTRK',
      alternateName: ['Views Track', 'vs track'],
      url: 'https://www.vstrk.com/',
      logo: 'https://www.vstrk.com/favicon/logo.png',
      description: 'VSTRK (pronounced "views track") tracks content across Instagram, X, YouTube, LinkedIn, Facebook, Reddit, TikTok, Threads and Twitch to leads, calls, purchases and Stripe revenue.',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.vstrk.com/#website',
      name: 'VSTRK',
      alternateName: ['Views Track', 'vs track'],
      url: 'https://www.vstrk.com/',
      publisher: { '@id': 'https://www.vstrk.com/#organization' },
    },
  ],
}

const mono = (color = C.mut, size = 11): React.CSSProperties => ({
  fontFamily: MONO, fontSize: size, color, letterSpacing: '0.12em', textTransform: 'uppercase',
})

function Btn({ children, solid = true }: { children: React.ReactNode; solid?: boolean }) {
  return (
    <a href={CTA_HREF} style={{
      ...mono(solid ? '#fff' : C.text), fontWeight: 600, padding: '11px 20px', borderRadius: 10, textDecoration: 'none',
      background: solid ? C.text : 'transparent', border: solid ? 'none' : `1.5px solid ${C.tintStroke}`, display: 'inline-block',
    }}>{children}</a>
  )
}

/* ---------- Hero headline: "video" → backspace → 9 platforms → "video" → repeat ----------
   One CSS timeline (HT_CYCLE seconds) drives every moving part, so the loop can never drift.
   React only measures the word widths once (in em, so it stays responsive) so the highlighted
   slot can glide between the width of "video" and the width of the widest platform name. */
const HERO_FIRST_WORD = 'video'
const HERO_PLATFORMS = ['YouTube', 'TikTok', 'Instagram', 'LinkedIn', 'X', 'Threads', 'Facebook', 'Reddit', 'Twitch']
const HERO_HL = 'linear-gradient(transparent 62%, #d9ceff 62%)' // the existing lavender highlight
const HERO_H1: React.CSSProperties = { fontSize: 'clamp(38px,5.4vw,62px)', fontWeight: 700, lineHeight: 1.04, letterSpacing: '-0.025em', margin: 0 }

// Timeline in seconds. Everything below is derived from these numbers.
const HT = {
  hold: 1.5,      // "video" stays readable
  del: 0.12,      // time between backspace key presses (5 letters = 0.6s)
  delFade: 0.06,  // each letter's own quick fade-out
  expand: 0.4,    // empty slot widens from "video" to the widest platform name
  show: 2.2,      // each platform's slot
  fade: 0.35,     // fade + vertical move in / out
  ret: 0.5,       // Twitch → "video": slot narrows while "video" rises back in
}
const HT_DEL_END = HT.hold + HT.del * HERO_FIRST_WORD.length         // 2.1s
const HT_PLAT_START = HT_DEL_END + HT.expand                          // 2.5s
const HT_PLAT_END = HT_PLAT_START + HT.show * HERO_PLATFORMS.length   // 22.3s
const HT_CYCLE = HT_PLAT_END + HT.ret                                 // 22.8s, then it repeats

const HERO_ROTATOR_CSS = (() => {
  const pct = (s: number) => `${+((s / HT_CYCLE) * 100).toFixed(3)}%`
  const T = `${HT_CYCLE}s`
  const restore = HT_PLAT_END + 0.1 // letters come back while the "video" layer is still invisible
  const letters = [...HERO_FIRST_WORD].map((_, j) => {
    const t = HT.hold + HT.del * (HERO_FIRST_WORD.length - 1 - j) // last letter is deleted first
    return `@keyframes lp-c${j}{0%,${pct(t)}{opacity:1}${pct(t + HT.delFade)},${pct(restore)}{opacity:0}${pct(restore + 0.05)},100%{opacity:1}}`
      + `.lp-anim .lp-c${j}{animation:lp-c${j} ${T} linear infinite}`
  }).join('')
  return `
        .lp-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
        .lp-slot{display:inline-grid;white-space:nowrap;user-select:none;overflow-x:clip}
        .lp-slot>*{grid-area:1/1}
        .lp-v{justify-self:start}
        .lp-w{justify-self:center;opacity:0;animation:lp-w ${T} cubic-bezier(.22,.61,.36,1) var(--d,0s) infinite backwards}
        .lp-anim .lp-slot{width:var(--lp-wv);animation:lp-slot-w ${T} cubic-bezier(.65,0,.35,1) infinite}
        .lp-anim .lp-v{animation:lp-v ${T} cubic-bezier(.22,.61,.36,1) infinite}
        @keyframes lp-slot-w{0%,${pct(HT_DEL_END)}{width:var(--lp-wv)}${pct(HT_PLAT_START)},${pct(HT_PLAT_END)}{width:var(--lp-wm)}${pct(HT_PLAT_END + HT.ret - 0.1)},100%{width:var(--lp-wv)}}
        @keyframes lp-v{0%,${pct(HT_DEL_END)}{opacity:1;transform:none}${pct(HT_DEL_END + 0.02)},${pct(HT_CYCLE - HT.fade)}{opacity:0;transform:translateY(.35em)}100%{opacity:1;transform:none}}
        @keyframes lp-w{0%{opacity:0;transform:translateY(.35em)}${pct(HT.fade)},${pct(HT.show - HT.fade)}{opacity:1;transform:none}${pct(HT.show)},100%{opacity:0;transform:translateY(-.35em)}}
        ${letters}
        @media(prefers-reduced-motion:reduce){
          .lp-anim .lp-slot,.lp-anim .lp-v,.lp-anim .lp-c{animation:none !important}
          .lp-anim .lp-slot{width:auto !important}
          .lp-anim .lp-w,.lp-anim .lp-sizer{display:none !important}
        }
      `
})()

function HeroHeadline() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [dims, setDims] = useState<{ wv: number; wm: number } | null>(null)

  // Measure "video" and the widest platform name once (in em), and again when web fonts finish loading.
  useEffect(() => {
    const h1 = wrapRef.current?.querySelector('h1')
    if (!h1) return
    let off = false
    let timer = 0
    const measure = () => {
      if (off) return
      const fs = parseFloat(getComputedStyle(h1).fontSize)
      if (!fs) return
      const probe = document.createElement('span')
      probe.setAttribute('aria-hidden', 'true')
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none'
      h1.appendChild(probe)
      const em = (txt: string) => {
        const s = document.createElement('span')
        s.style.display = 'inline-block'
        s.textContent = txt
        probe.appendChild(s)
        return s.getBoundingClientRect().width / fs
      }
      const wv = Math.round(em(HERO_FIRST_WORD) * 1000) / 1000
      const wm = Math.round(Math.max(...HERO_PLATFORMS.map((p) => em(p))) * 1000) / 1000
      h1.removeChild(probe)
      setDims((prev) => (prev && prev.wv === wv && prev.wm === wm ? prev : { wv, wm }))
    }
    const fonts = document.fonts
    if (fonts && fonts.load) {
      Promise.race([
        fonts.load('700 1em "Bricolage Grotesque"'),
        new Promise((r) => { timer = window.setTimeout(r, 1500) }),
      ]).then(measure, measure)
      fonts.addEventListener?.('loadingdone', measure)
    } else {
      measure()
    }
    return () => {
      off = true
      window.clearTimeout(timer)
      fonts?.removeEventListener?.('loadingdone', measure)
    }
  }, [])

  const ready = dims !== null
  const vars = dims ? ({ '--lp-wv': `${dims.wv}em`, '--lp-wm': `${dims.wm}em` } as React.CSSProperties) : undefined

  return (
    <div ref={wrapRef} className={ready ? 'lp-anim' : undefined} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', margin: '20px 0 0', ...vars }}>
      {/* The real headline. Screen readers and crawlers get one stable sentence; the animated copy is hidden from them. */}
      <h1 style={{ ...HERO_H1, gridArea: '1 / 1', alignSelf: 'start' }}>
        <span className="lp-sr">Track the whole path from video to sale.</span>
        <span aria-hidden="true">
          Track the whole path from{' '}
          <span style={{ background: HERO_HL }}>
            <span className="lp-slot">
              <span className="lp-v">{[...HERO_FIRST_WORD].map((ch, j) => <span key={j} className={`lp-c lp-c${j}`}>{ch}</span>)}</span>
              {ready && HERO_PLATFORMS.map((p, i) => (
                <span key={p} className="lp-w" style={{ '--d': `${HT_PLAT_START + i * HT.show}s` } as React.CSSProperties}>{p}</span>
              ))}
            </span>{' '}to sale.
          </span>
        </span>
      </h1>
      {/* Invisible copy of the headline with the slot at its widest. It shares the grid cell, so the block never
          changes height (and nothing below it moves) even if "video" would wrap onto fewer lines than "Instagram". */}
      {ready && (
        <div className="lp-sizer" aria-hidden="true" style={{ ...HERO_H1, gridArea: '1 / 1', visibility: 'hidden', pointerEvents: 'none' }}>
          Track the whole path from{' '}
          <span style={{ background: HERO_HL }}>
            <span style={{ display: 'inline-grid', width: 'var(--lp-wm)', whiteSpace: 'nowrap' }}>{HERO_FIRST_WORD}</span>{' '}to sale.
          </span>
        </div>
      )}
    </div>
  )
}

function Section({ label, title, sub, children }: { label: string; title: React.ReactNode; sub: string; children: React.ReactNode }) {
  return (
    <section style={{ marginTop: 96 }}>
      <div style={{ ...mono(C.purple), marginBottom: 8 }}>{label}</div>
      <h2 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.02em', margin: 0 }}>{title}</h2>
      <p style={{ fontSize: 16, color: C.mut, lineHeight: 1.6, margin: '12px 0 24px', maxWidth: 580 }}>{sub}</p>
      {children}
    </section>
  )
}

function Frame({ title, children, example = true }: { title: string; children: React.ReactNode; example?: boolean }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16, padding: '14px 16px 12px', boxShadow: '0 24px 50px -32px rgba(59,36,184,0.35)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
        <span style={mono(C.dim)}>{title}</span>

      </div>
      {children}
    </div>
  )
}

const T = (p: React.SVGProps<SVGTextElement>) => <text fontFamily={MONO} fontSize={11} fill={C.mut} {...p} />
const Arrow = ({ x1, x2, y, color = C.purple }: { x1: number; x2: number; y: number; color?: string }) => (
  <path d={`M${x1},${y} L${x2},${y} M${x2 - 4},${y - 4} L${x2},${y} L${x2 - 4},${y + 4}`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
)

/* ---------- Hero journey card ---------- */
function HeroJourney() {
  const bars = [
    { p: 'YouTube video', v: '200k', w: '100%', bg: C.tint, fg: C.text },
    { p: 'Facebook post', v: '100k', w: '50%', bg: '#d9ceff', fg: C.text },
    { p: 'TikTok', v: '50k', w: '25%', bg: '#b9a8ff', fg: C.text },
    { p: 'Sales call page', v: '25k', w: '13%', bg: C.purple, fg: '#fff' },
  ]
  const outs = [
    { p: 'Sales call', v: '10k', s: 'booked' },
    { p: 'Purchase page', v: '500', s: 'purchased' },
    { p: 'Consult', v: '20', s: 'booked' },
  ]
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 20, padding: 22, boxShadow: '0 30px 60px -28px rgba(59,36,184,0.35)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={mono(C.dim)}>Marketing journey</span>
        <span style={mono(C.dim, 11)}>Marketing journey</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {bars.map((b) => (
          <div key={b.p} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 112, flex: 'none', fontSize: 13, color: C.mut }}>{b.p}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ width: b.w, minWidth: 64, height: 34, borderRadius: 8, background: b.bg, color: b.fg, display: 'flex', alignItems: 'center', padding: '0 12px', boxSizing: 'border-box', fontWeight: 600 }}>{b.v}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10, marginTop: 18 }}>
        {outs.map((o) => (
          <div key={o.p} style={{ border: `1px solid ${C.line}`, borderRadius: 12, padding: 12 }}>
            <div style={{ fontSize: 12, color: C.dim }}>{o.p}</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>{o.v}</div>
            <div style={{ fontSize: 12, color: C.dim }}>{o.s}</div>
          </div>
        ))}
      </div>
           <div style={{ marginTop: 14, fontSize: 12, color: C.dim, lineHeight: 1.45 }}>Every step tracked. Every path connected. Know exactly what's happening across your entire marketing journey.</div>
    </div>
  )
}

/* ---------- 01 Link it ---------- */
function LibraryRow({ platform, color, title, meta }: { platform: string; color: string; title: string; meta: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 10, border: `1px solid ${C.line}`, borderRadius: 12, background: '#faf9fc' }}>
      <div style={{ width: 64, height: 40, borderRadius: 6, background: C.line, flex: 'none' }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14 }}><span style={{ color, fontWeight: 600 }}>{platform}</span> · {title}</div>
        <div style={{ ...mono(C.dim), letterSpacing: '0.06em', marginTop: 3 }}>{meta}</div>
      </div>
      <span style={{ ...mono(C.text), border: `1.5px solid ${C.tintStroke}`, padding: '6px 12px', borderRadius: 8, background: '#fff' }}>Link</span>
    </div>
  )
}

/* ---------- 02 Build backward ---------- */
function BuildBackward() {
  const L = 'ABCDEF'
  const sx = (i: number) => 26 + i * 86
  const rows = [
    { label: '1. Start with your final step', from: 5, to: 5, nw: 5, tags: [] as number[] },
    { label: '2. Connect the step before it', from: 4, to: 5, nw: 4, tags: [] as number[] },
    { label: '3. Keep connecting', from: 1, to: 5, nw: 1, tags: [] as number[] },
    { label: '4. One journey, every step tracked', from: 0, to: 5, nw: 0, tags: [] as number[] },
  ]
  return (
    <Frame title="Building a journey" example={false}>
      <svg viewBox="0 0 640 304" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Build a journey backward from Video F to Video A, each video becoming an asset the previous one promotes, ending in revenue">
        {rows.map((r, ri) => {
          const y0 = 14 + ri * 72, ny = y0 + 24
          const idx = Array.from({ length: r.to - r.from + 1 }, (_, k) => r.from + k)
          return (
            <g key={ri}>
              <T x={26} y={y0 + 10} letterSpacing={1}>{r.label.toUpperCase()}</T>
              {idx.map((i) => {
                const isNew = i === r.nw
                return (
                  <g key={i}>
                    <rect x={sx(i)} y={ny} width={72} height={40} rx={9} fill={isNew ? '#ffffff' : C.tint} stroke={isNew ? C.text : C.purple} strokeWidth={isNew ? 1.5 : 1} />
                    <T x={sx(i) + 10} y={ny + 25} fill={isNew ? C.text : C.lp}>VIDEO {L[i]}</T>
                    {r.tags.includes(i) && (
                      <g>
                        <rect x={sx(i) + 30} y={ny - 8} width={40} height={15} rx={4} fill="#ffffff" stroke={C.purple} />
                        <T x={sx(i) + 36} y={ny + 3} fill={C.lp}>ASSET</T>
                      </g>
                    )}
                    {(i < r.to || i === 5) && <Arrow x1={sx(i) + 72} x2={sx(i + 1)} y={ny + 20} color={i === 5 ? C.green : C.purple} />}
                  </g>
                )
              })}
              <rect x={sx(6)} y={ny} width={72} height={40} rx={9} fill={C.greenTint} stroke={C.green} />
              <T x={sx(6) + 9} y={ny + 25} fill={C.green}>REVENUE</T>
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/* ---------- 03 Build any journey ---------- */
const JCOL = [14, 140, 266, 392, 518]
const JROW = [34, 122, 210]
type JNode = { c: number; r: number; p: string; n: string; red?: boolean; acc?: boolean; rev?: boolean; ext?: boolean }
const JNODES: Record<string, JNode> = {
  a: { c: 0, r: 0, p: 'YouTube', n: 'Video A', red: true },
  b: { c: 1, r: 0, p: 'TikTok', n: 'Video B' },
  c: { c: 2, r: 0, p: 'Instagram', n: 'Reel C' },
  d: { c: 3, r: 0, p: 'Facebook', n: 'Post D' },
  nl: { c: 4, r: 0, p: 'Newsletter', n: 'signup', acc: true },
  g: { c: 2, r: 1, p: 'Threads', n: 'Post G' },
  h: { c: 3, r: 1, p: 'Reddit', n: 'Post H' },
  k: { c: 4, r: 1, p: 'LinkedIn', n: 'Post K' },
  x: { c: 1, r: 2, p: 'TikTok', n: 'Video X', ext: true },
  n: { c: 2, r: 2, p: 'X', n: 'Video N', ext: true },
  rev: { c: 4, r: 2, p: 'Revenue', n: '$12,400', rev: true },
}
const HEDGES = [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'nl'], ['g', 'h'], ['h', 'k']]
const VArrow = ({ x, y1, y2, color = C.purple, dashed = false }: { x: number; y1: number; y2: number; color?: string; dashed?: boolean }) => {
  const dir = y2 > y1 ? 1 : -1
  return <path d={`M${x},${y1} L${x},${y2} M${x - 4},${y2 - 4 * dir} L${x},${y2} L${x + 4},${y2 - 4 * dir}`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeDasharray={dashed ? '4 4' : undefined} />
}

function MultiPlatform() {
  return (
    <Frame title="One campaign, many branches">
      <svg viewBox="0 0 640 262" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="A main path from Video A to a newsletter signup, a branch at Video C across Threads, Reddit and LinkedIn that leads to revenue, and another marketer's Video X promoting Video B">
        {HEDGES.map(([a, b]) => { const A = JNODES[a], B = JNODES[b]; return <Arrow key={a + b} x1={JCOL[A.c] + 100} x2={JCOL[B.c]} y={JROW[A.r] + 20} /> })}
        <VArrow x={316} y1={74} y2={122} />
        <VArrow x={568} y1={162} y2={210} color={C.green} />
        <VArrow x={190} y1={210} y2={74} dashed />
        <path d="M240,230 L266,230 M262,226 L266,230 L262,234" fill="none" stroke={C.purple} strokeWidth={1.8} strokeLinecap="round" strokeDasharray="4 4" />
        <T x={14} y={JROW[1] + 25} letterSpacing={1}>NEW BRANCH</T>
        <T x={14} y={JROW[2] + 17} letterSpacing={1}>ANOTHER</T>
        <T x={14} y={JROW[2] + 31} letterSpacing={1}>MARKETER</T>
        {Object.entries(JNODES).map(([k, n]) => (
          <g key={k}>
            <rect x={JCOL[n.c]} y={JROW[n.r]} width={100} height={40} rx={9} fill={n.rev ? C.greenTint : n.acc ? C.tint : '#ffffff'} stroke={n.rev ? C.green : n.acc ? C.purple : C.tintStroke} strokeDasharray={n.ext ? '4 3' : undefined} />
            <T x={JCOL[n.c] + 9} y={JROW[n.r] + 17} fill={n.rev ? C.green : n.red ? C.red : n.acc ? C.lp : C.mut}>{n.p.toUpperCase()}</T>
            <text x={JCOL[n.c] + 9} y={JROW[n.r] + 33} fontFamily={SANS} fontSize={12} fontWeight={600} fill={C.text}>{n.n}</text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}



/* ---------- 04 Share it ---------- */
const SH_ROWS: { steps: [string, string][]; to: 0 | 1 }[] = [
  { steps: [['YouTube', 'Video']], to: 0 },
  { steps: [['TikTok', 'Video']], to: 0 },
  { steps: [['TikTok', 'Short'], ['YouTube', 'Video']], to: 0 },
  { steps: [['Instagram', 'Reel'], ['YouTube', 'Video 1'], ['YouTube', 'Video 2']], to: 0 },
  { steps: [['Instagram', 'Post']], to: 1 },
  { steps: [['TikTok', 'Video'], ['Instagram', 'Reel'], ['YouTube', 'Video 1'], ['YouTube', 'Video 2']], to: 1 },
]
const SH_X = 82, SH_PITCH = 98, SH_W = 84, SH_BOX = 508

function TopAssets() {
  const boxes = [
    { y: 28, h: 218, a: 'Direct purchase', b: 'page' },
    { y: 254, h: 106, a: 'Sales page', b: '' },
  ]
  return (
    <Frame title="One asset, many marketers">
      <svg viewBox="0 0 640 374" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Six marketers each promote the same direct purchase page or sales page using different paths across YouTube, TikTok and Instagram, and every piece of content also promotes the page">
        <T x={SH_X} y={14} fontSize={10} letterSpacing={1}>EACH MARKETER’S CONTENT</T>
        <T x={SH_BOX} y={14} fontSize={10} letterSpacing={1}>YOUR ASSETS</T>
        {boxes.map((bx) => {
          const cy = bx.y + bx.h / 2
          return (
            <g key={bx.a}>
              <rect x={SH_BOX} y={bx.y} width={126} height={bx.h} rx={12} fill={C.tint} stroke={C.purple} />
              <T x={SH_BOX + 10} y={cy - 12} fill={C.lp} fontSize={10}>ASSET</T>
              <text x={SH_BOX + 10} y={cy + 6} fontFamily={SANS} fontSize={13} fontWeight={700} fill={C.text}>{bx.a}</text>
              {bx.b && <text x={SH_BOX + 10} y={cy + 22} fontFamily={SANS} fontSize={13} fontWeight={700} fill={C.text}>{bx.b}</text>}
            </g>
          )
        })}
        {SH_ROWS.map((r, i) => {
          const y = 28 + i * 56, cy = y + 19, last = r.steps.length - 1
          const cx = (k: number) => SH_X + k * SH_PITCH
          return (
            <g key={i}>
              <T x={8} y={cy + 4} fontSize={10}>{`MARKETER ${i + 1}`}</T>
              {r.steps.map(([p, n], k) => (
                <g key={k}>
                  <rect x={cx(k)} y={y} width={SH_W} height={38} rx={9} fill="#ffffff" stroke={C.tintStroke} />
                  <T x={cx(k) + 8} y={y + 15} fill={p === 'YouTube' ? C.red : C.mut}>{p.toUpperCase()}</T>
                  <text x={cx(k) + 8} y={y + 30} fontFamily={SANS} fontSize={12} fontWeight={600} fill={C.text}>{n}</text>
                  {k < last && <Arrow x1={cx(k) + SH_W} x2={cx(k + 1)} y={cy} />}
                </g>
              ))}
              <Arrow x1={cx(last) + SH_W} x2={SH_BOX} y={cy} />
              {last > 0 && (
                <g>
                  <path d={`M${cx(0) + 42},${y + 46} L${SH_BOX},${y + 46}${r.steps.slice(0, last).map((_, k) => ` M${cx(k) + 42},${y + 38} L${cx(k) + 42},${y + 46}`).join('')}`} fill="none" stroke={C.purple} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.7} />
                  <path d={`M${SH_BOX - 4},${y + 42} L${SH_BOX},${y + 46} L${SH_BOX - 4},${y + 50}`} fill="none" stroke={C.purple} strokeWidth={1.4} strokeLinecap="round" opacity={0.7} />
                </g>
              )}
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/* ---------- 05 Your domain ---------- */
function CrossDomain() {
  return (
    <>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
        {[['Default', 'vstrk.com/kVMt', C.dim, C.line, C.mut], ['Your domain', 'go.yourbrand.com/kVMt', C.purple, C.purple, C.text]].map(([l, u, lc, bc, tc]) => (
          <div key={l} style={{ flex: 1, minWidth: 220, border: `1.5px solid ${bc}`, borderRadius: 12, background: C.panel, padding: '10px 12px' }}>
            <div style={{ ...mono(lc), marginBottom: 4 }}>{l}</div>
            <div style={{ fontFamily: MONO, fontSize: 14, color: tc }}>{u}</div>
          </div>
        ))}
      </div>
      <Frame title="One journey, two domains">
        <svg viewBox="0 0 640 290" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="A journey starts on novashop.com, hands off to fitnessbrand.com, and ends in revenue">
          <rect x={6} y={20} width={300} height={262} rx={12} fill="none" stroke="#5b3df0" strokeDasharray="4 4" />
          <rect x={334} y={20} width={300} height={262} rx={12} fill="none" stroke="#0f9d8f" strokeDasharray="4 4" />
          <T x={22} y={46} fill={C.lp} fontSize={12}>NOVASHOP.COM</T>
          <T x={350} y={46} fill={C.teal} fontSize={12}>FITNESSBRAND.COM</T>
          <Arrow x1={136} x2={170} y={130} />
          <Arrow x1={280} x2={346} y={130} color={C.text} />
          <Arrow x1={422} x2={436} y={130} color={C.teal} />
          <Arrow x1={512} x2={526} y={130} color={C.teal} />
          <path d="M564,160 L564,214" stroke={C.green} strokeWidth={1.6} />
          <rect x={284} y={112} width={58} height={16} fill={C.panel} />
          <T x={313} y={124} textAnchor="middle" fill={C.text}>HANDOFF</T>
          {[['A', 26, 110, 'Intro', C.purple, C.lp], ['D', 170, 110, 'Offer', C.purple, C.lp], ['N', 346, 76, '', '#0f9d8f', C.teal], ['B', 436, 76, '', '#0f9d8f', C.teal], ['V', 526, 76, '', '#0f9d8f', C.teal]].map(([id, x, w, sub, s, t]) => (
            <g key={id as string}>
              <rect x={x as number} y={100} width={w as number} height={60} rx={9} fill="#ffffff" stroke={s as string} />
              <T x={(x as number) + 10} y={124} fill={t as string}>VIDEO {id}</T>
              {sub && <text x={(x as number) + 10} y={145} fontFamily={SANS} fontSize={15} fontWeight={600} fill={C.text}>{sub}</text>}
            </g>
          ))}
          <rect x={526} y={214} width={76} height={52} rx={9} fill={C.greenTint} stroke={C.green} />
          <T x={535} y={234} fill={C.green}>REVENUE</T>
          <text x={535} y={256} fontFamily={SANS} fontSize={15} fontWeight={600} fill={C.text}>$4,860</text>
          <T x={26} y={184}>go.novashop.com</T><T x={170} y={184}>fly.novashop.com</T>
          <T x={26} y={266} fill={C.dim}>2 subdomains, 1 root domain</T><T x={346} y={266} fill={C.dim}>1 root domain</T>
        </svg>
      </Frame>
    </>
  )
}

/* ---------- Story videos ---------- */
type StoryVideo = {
  id: string
  title: string
  description: string
  Component: VideoComp
  hidden?: boolean
}

/* Full story list. hidden:true entries are built into the page structure
   but never rendered until you flip the flags at the top of this file. */
const STORY_VIDEOS: StoryVideo[] = [
  {
    id: 's01',
    title: '01 · Track the whole journey',
    description:
      'Post on any platform and still know which video led to a sale. VSTRK puts a tracking link on your content, and tracking starts the moment someone clicks.',
    Component: LazySection01 as VideoComp,
  },
  {
    id: 's02',
    title: '02 · Turn winners into assets',
    description:
      'When a video works, turn it into an asset and create new content to promote it. You track the whole network of content behind a result, not just a single link.',
    Component: LazySection02 as VideoComp,
  },
  {
    id: 'journey',
    title: '03 · Build a journey backward',
    description:
      'Start with your final video, make it an asset, and let each earlier video promote the next — all the way back to Video A. Also covers tracking domains, and how one journey can cross into a second domain.',
    Component: LazyTrackingJourney as VideoComp,
  },
  {
    id: 's03',
    title: '04 · Work with other people',
    description:
      'Hire an agency, sponsor influencers, or have a teammate do your marketing. Each person gets their own promotion and tracking link, so you can compare them by revenue instead of views.',
    Component: LazySection03 as VideoComp,
  },
  {
    id: 's04',
    title: '05 · Operator Mode',
    description:
      'Add team members or clients and see what they are actually doing — content, clicks, leads, and revenue. Then teach them what is working and why something did not.',
    Component: LazySection04 as VideoComp,
  },
  {
    id: 's05',
    title: '06 · Workspace',
    description:
      'Pull out only the charts that answer today’s question. Investigate who is working harder, which content keeps earning, where revenue comes from, and how risk is distributed across platforms.',
    Component: LazySection05 as VideoComp,
    hidden: !SHOW_WORKSPACE_VIDEO,
  },
  {
    id: 's06',
    title: '07 · Where we’re heading',
    description:
      'We’re building toward a marketplace where businesses find proven marketers and results speak for themselves. Track. Attribute. Grow.',
    Component: LazySection06 as VideoComp,
    hidden: !SHOW_MARKETPLACE_VIDEO,
  },
]

/* ---------- Tabbed story player ----------
   One framed player with a chapter list. Only the selected chapter is ever
   mounted, and only while the player is roughly on screen, so at most one
   rAF loop runs. Switching chapters (or scrolling away and back) remounts
   the video from the start. Lazy + Suspense keeps each video's JS off the
   critical path until it is first played. */
function TabbedStory({ items }: { items: StoryVideo[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
const io = new IntersectionObserver(
  ([entry]) => { if (entry.isIntersecting) setVisible(true) },
  { rootMargin: '200px 0px', threshold: 0 },
)
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const last = items.length - 1
  const goNext = useCallback(() => setActive((i) => Math.min(i + 1, last)), [last])

  const cur = items[Math.min(active, last)]
  if (!cur) return null
  const Cur = cur.Component
  const [curNum, curName] = cur.title.split(' · ')

  return (
    <div ref={ref} style={{ border: `1px solid ${C.line}`, borderRadius: 18, background: C.panel, overflow: 'hidden', boxShadow: '0 40px 80px -44px rgba(59,36,184,0.4)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '12px 18px', borderBottom: `1px solid ${C.line}`, background: '#f6f4fb' }}>
        <div style={{ display: 'flex', gap: 7 }} aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: '#d7d2e3' }} />)}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.text, textAlign: 'center' }}>{curNum} · {curName}</div>
        <div style={mono(C.dim)}>{Math.min(active, last) + 1} / {items.length}</div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        <div style={{ flex: '2 1 560px', minWidth: 0, padding: 20, boxSizing: 'border-box' }}>
          <div style={{ background: '#fff', border: `1px solid ${C.line}`, borderRadius: 12, overflow: 'hidden', minHeight: 280, position: 'relative' }}>
            {visible ? (
              <Suspense
                fallback={
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 280, color: '#6b6b78', fontFamily: MONO, fontSize: 12 }}>
                    Loading…
                  </div>
                }
              >
                <Cur key={cur.id} embedded onComplete={goNext} />
              </Suspense>
            ) : (
              <div style={{ minHeight: 280, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b6b78', fontFamily: MONO, fontSize: 11, letterSpacing: '0.08em' }}>
                SCROLL TO PLAY
              </div>
            )}
          </div>
          <p style={{ fontSize: 15, color: C.mut, lineHeight: 1.65, margin: '16px 4px 0', maxWidth: 640 }}>{cur.description}</p>
        </div>

        <div className="lp-chapters" style={{ flex: '1 1 280px', minWidth: 0, padding: 20, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ ...mono(C.dim), marginBottom: 4 }}>Chapters</div>
          {items.map((v, i) => {
            const [num, name] = v.title.split(' · ')
            const on = i === active
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => { setActive(i); setVisible(true) }}
                aria-current={on ? 'true' : undefined}
                style={{
                  display: 'flex', gap: 12, alignItems: 'center', padding: 12, borderRadius: 12, cursor: 'pointer', textAlign: 'left',
                  border: `1.5px solid ${on ? C.purple : 'transparent'}`, background: on ? C.tint : 'transparent',
                  color: C.text, font: 'inherit',
                }}
              >
                <span style={{ width: 28, height: 28, flex: 'none', borderRadius: 8, background: on ? C.purple : '#f0edf7', color: on ? '#fff' : C.mut, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>{num}</span>
                <span style={{ fontSize: 14, lineHeight: 1.35, fontWeight: on ? 600 : 400 }}>{name}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ---------- Product loop previews ----------
   Silent MP4 loops, shown as a card grid. `hero` cards are wider.
   The first VISIBLE_LOOPS cards show by default; the rest sit behind a button. */
const VISIBLE_LOOPS = 7
const PRODUCT_LOOPS: { src: string; title: string; about: string; hero?: boolean }[] = [
  {
    src: '/videoloop/treejourney.mp4',
    title: 'Tree journey',
    about: 'See how videos chain into a journey tree that leads toward revenue.',
    hero: true,
  },
  {
    src: '/videoloop/9platforms.mp4',
    title: '9 platforms',
    about: 'Track the same campaign across YouTube, TikTok, Instagram, X, and more.',
  },
  {
    src: '/videoloop/track4events.mp4',
    title: 'Track 4 events',
    about: 'Attribute key business events — clicks, leads, calls, and purchases — along the path.',
  },
  {
    src: '/videoloop/assetanalyticschart.mp4',
    title: 'Asset analytics chart',
    about: 'Charts for how each asset performs: attention, conversions, and revenue.',
    hero: true,
  },
  {
    src: '/videoloop/trackingdomainloopvideo.mp4',
    title: 'Tracking domain',
    about: 'Put tracking links on your own domain (and subdomains) while VSTRK still attributes.',
  },
  {
    src: '/videoloop/partnerjourneymap.mp4',
    title: 'Partner journey map',
    about: 'Map how partners and collaborators move traffic through a shared journey.',
  },
  {
    src: '/videoloop/trackcomplexjourn.mp4',
    title: 'Track complex journey',
    about: 'Follow longer, branching customer paths — not only a single linear click.',
  },
  {
    src: '/videoloop/easytogeneratetrackinglink.mp4',
    title: 'Easy to generate tracking link',
    about: 'Paste a content URL and get a tracking link in a few clicks.',
  },
  {
    src: '/videoloop/trackyourselforotherpeopletrackstillwork.mp4',
    title: 'Track yourself or other people',
    about: 'Whether you promote it or someone else does, tracking still ties back to the result.',
  },
  {
    src: '/videoloop/workspacechartsallinoneplace.mp4',
    title: 'Workspace charts all in one place',
    about: 'Pull the views you care about into one workspace board instead of scattered tabs.',
  },
]

/* ---------- Page ---------- */
export default function Website() {
  // Testimonials the owner marks "show on website" appear in the strip below.
  const [items, setItems] = useState<PublicTestimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [showAllLoops, setShowAllLoops] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const rows = await fetchWebsiteTestimonials(6)
        if (!cancelled) setItems(rows)
      } catch {
        // Silent fail: the landing page still renders without testimonials
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  // Adds the brand structured data while the landing page is mounted, removes it on leave.
  useEffect(() => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = 'vstrk-brand-jsonld'
    el.text = JSON.stringify(BRAND_JSONLD)
    document.head.appendChild(el)
    return () => { el.remove() }
  }, [])

  // "/" and "/website" show the same landing page, so both point search engines at "/".
  // Set per page (not in index.html) because index.html is shared by every route in the app.
  useEffect(() => {
    const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const prevHref = existing?.getAttribute('href') ?? null
    const link = existing ?? document.createElement('link')
    link.setAttribute('rel', 'canonical')
    link.setAttribute('href', 'https://www.vstrk.com/')
    if (!existing) document.head.appendChild(link)
    return () => {
      if (!existing) link.remove()
      else if (prevHref !== null) link.setAttribute('href', prevHref)
    }
  }, [])

  const visibleStory = STORY_VIDEOS.filter((v) => !v.hidden)
  const loops = showAllLoops ? PRODUCT_LOOPS : PRODUCT_LOOPS.slice(0, VISIBLE_LOOPS)

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200, overflowY: 'auto', background: C.bg, color: C.text, fontFamily: SANS }}>
      <VideoLightbox />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700&display=swap');
        .lp-nav-links{display:flex;gap:22px}
        @media(max-width:640px){
          .lp-header{gap:14px 12px !important;margin-bottom:36px !important}
          .lp-head-cta a{padding:9px 14px !important;font-size:11px !important;letter-spacing:0.06em}
          .lp-nav-links{order:3;width:100%;gap:0;border-top:1px solid ${C.line};border-bottom:1px solid ${C.line};font-size:13px !important}
          .lp-nav-links a{flex:1;text-align:center;padding:13px 0;letter-spacing:0.08em;color:${C.text} !important}
          .lp-nav-links a + a{border-left:1px solid ${C.line}}
        }
        .lp-chapters{border-left:1px solid ${C.line}}
        @media(max-width:880px){.lp-chapters{border-left:none;border-top:1px solid ${C.line}}}
        .lp-card{transition:border-color .15s}
        .lp-card:hover{border-color:${C.purple}}
        ${HERO_ROTATOR_CSS}
      `}</style>
      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '24px 24px 72px' }}>
        <header className="lp-header" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center', marginBottom: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: C.purple }} />
            <span style={{ fontFamily: MONO, fontSize: 14, fontWeight: 600, letterSpacing: '0.2em' }}>Vstrk</span>
          </div>
          <nav className="lp-nav-links" style={{ ...mono(C.mut), fontSize: 12 }}><a href="#link" style={{ color: 'inherit', textDecoration: 'none' }}>How it works</a><a href="#previews" style={{ color: 'inherit', textDecoration: 'none' }}>See Product in Action</a><a href="/m/" style={{ color: 'inherit', textDecoration: 'none' }}>Guides</a>{SHOW_PRICING_LINK && <a href="#plans" style={{ color: 'inherit', textDecoration: 'none' }}>Pricing</a>}</nav>
          <span className="lp-head-cta"><Btn>Start tracking</Btn></span>
        </header>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
          <div style={{ flex: '1 1 440px', minWidth: 0 }}>
            <div style={{ display: 'inline-block', padding: '7px 14px', borderRadius: 999, background: C.tint, color: C.lp, fontSize: 13, fontWeight: 600, letterSpacing: '0.06em' }}>CONTENT → CONVERSIONS → REVENUE</div>
            <HeroHeadline />
            <p style={{ fontSize: 18, color: C.mut, margin: '20px 0 0', maxWidth: 520, lineHeight: 1.6 }}>Track content across 9 platforms, discover which videos and posts drive leads and sales across complex, multi-platform customer journeys, and let others promote your content, products, or offers through unique tracking links while measuring the results they generate.</p>
            <p style={{ fontSize: 14, color: C.dim, margin: '10px 0 0' }}>VSTRK is pronounced “views track”.</p>
            
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
              <a href={CTA_HREF} style={{ padding: '15px 26px', borderRadius: 12, background: C.purple, color: '#fff', fontSize: 16, fontWeight: 700, textDecoration: 'none' }}>Start tracking →</a>
              <a href="#link" style={{ padding: '15px 26px', borderRadius: 12, border: `1.5px solid ${C.tintStroke}`, color: C.text, fontSize: 16, fontWeight: 600, textDecoration: 'none' }}>See how it works</a>
            </div>
            <div style={{ marginTop: 12, fontSize: 14, color: C.mut }}>✓ 3-day free trial &nbsp;·&nbsp; ✓ No credit card required &nbsp;·&nbsp; ✓ Cancel anytime
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '18px 24px', marginTop: 34 }}>
              {[
                { t: 'Track Content Across 9 Platforms', d: 'Track videos, posts, Stories, and Shorts across all 9 supported platforms. See which content leads to newsletter signups, leads, sales calls, consultations, and revenue.' },
                { t: 'Track the Entire Marketing Journey', d: 'See how content across multiple platforms works together to generate results, from the first interaction to the final sale.', j: 'YouTube video → Facebook post → TikTok → LinkedIn post → Revenue', jn: '' },
                { t: 'Let Others Promote. Track Every Result.', d: <>You can also let other people promote your content or offers using your own branded tracking domain. For example, share <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 600, color: C.lp, background: C.tint, padding: '2px 7px', borderRadius: 6, whiteSpace: 'nowrap' }}>go.yourdomain.com/</span> with your promoters, and they can generate unique tracking links like <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 600, color: C.lp, background: C.tint, padding: '2px 7px', borderRadius: 6, whiteSpace: 'nowrap' }}>go.yourdomain.com/1234</span> to promote your products. Track who drives signups, leads, consultations, and sales — all under your own domain.</> },
              ].map((f) => (
                <div key={f.t} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.purple} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none', marginTop: 2 }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{f.t}</div>
                    <div style={{ fontSize: 14, color: C.mut, lineHeight: 1.5, marginTop: 2 }}>{f.d}</div>
                    {f.j && <div style={{ fontSize: 14, fontWeight: 600, color: C.lp, lineHeight: 1.5, marginTop: 8 }}>{f.j}</div>}
                    {f.jn && <div style={{ fontSize: 12, color: C.dim, lineHeight: 1.45, marginTop: 4 }}>{f.jn}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: '1 1 440px', minWidth: 0 }}><HeroJourney /></div>
        </div>

        <div id="link"><Section label="01 / Link it" title={<>Add any video or post.<br />Get a tracking link.</>} sub="Paste your content URL. We add the tracking magic and give you a tracking link. Paste it into your content description, and you’re done. It’s that easy to learn, that easy to use, and now you can track what happens next.">
          <div style={{ border: `1.5px solid ${C.tintStroke}`, borderRadius: 16, background: `linear-gradient(135deg, ${C.tint} 0%, #ffffff 70%)`, padding: '22px 22px 20px', marginBottom: 18 }}>
            <div style={{ ...mono(C.purple), marginBottom: 8, letterSpacing: '0.14em' }}>Custom tracking domain</div>
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em', color: C.text }}>Make tracking links your own.</div>
            <div style={{ display: 'inline-block', maxWidth: '100%', marginTop: 14, padding: '12px 18px', borderRadius: 12, background: '#fff', border: `2px solid ${C.purple}`, boxShadow: '0 6px 18px rgba(91,61,240,0.18)', fontFamily: MONO, fontSize: 'clamp(15px,4.6vw,24px)', fontWeight: 700, color: C.purple, wordBreak: 'break-all' }}>go.yourdomain.com/1234</div>
            <p style={{ fontSize: 15, color: C.mut, lineHeight: 1.6, margin: '14px 0 0', maxWidth: 560 }}>Vstrk supports custom tracking domains. Replace <b style={{ color: C.text }}>go</b> with any word that fits your brand:</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              {['go', 'shop', 'ai', 'fly'].map((w) => (
                <span key={w} style={{ fontFamily: MONO, fontSize: 13, fontWeight: 600, color: C.lp, background: '#fff', border: `1px solid ${C.tintStroke}`, borderRadius: 999, padding: '5px 12px' }}>{w}.yourdomain.com</span>
              ))}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginTop: 14 }}>Your links, your domain, your brand.</div>
          </div>
          <Frame title="Content library" example={false}>
            <div style={{ display: 'grid', gap: 8 }}>
              <LibraryRow platform="YouTube" color={C.red} title="Your video title goes here" meta="Goal: direct sales" />
              <LibraryRow platform="LinkedIn" color="#0a66c2" title="Your post title goes here" meta="Goal: consultations" />
              <LibraryRow platform="Instagram" color="#c13584" title="Your Reel caption goes here" meta="Goal: leads" />
              <LibraryRow platform="Threads" color={C.text} title="Your thread goes here" meta="Goal: newsletter signups" />
              <LibraryRow platform="Reddit" color="#d93a00" title="Your post title goes here" meta="Goal: sales calls" />
            </div>
          </Frame>
        </Section></div>

        <Section label="02 / Track the Entire Journey" title={<>Complex campaigns.<br />Simple tracking.</>} sub="Your customers don’t always buy after watching one video. They may need multiple videos to learn about your product, build trust, and finally decide to buy.">
          <div style={{ display: 'grid', gap: 14, maxWidth: 640, marginBottom: 28, fontSize: 16, color: C.mut, lineHeight: 1.65 }}>
            <p style={{ margin: 0 }}>Imagine your YouTube Short is Step 3 of your marketing campaign, while your long-form video is Step 5. Between them, your audience might interact with content on TikTok, Facebook, or other platforms.</p>
            <p style={{ margin: 0 }}>With VSTRK, you can easily connect these pieces of content into one marketing journey and track what happens at every step, across all 9 platforms.</p>
            <p style={{ margin: 0, color: C.text, fontWeight: 600 }}>Is Video 3 converting poorly? Are people dropping off before booking a sales call? Which content brings people closer to a purchase?</p>
            <p style={{ margin: 0 }}>Instead of guessing, see the clicks, conversions, and conversion rates across your entire marketing journey — so you know what’s working, what’s not, and where to improve.</p>
          </div>
          <BuildBackward />
          <p style={{ margin: '28px 0 0', maxWidth: 640, fontSize: 18, fontWeight: 700, lineHeight: 1.5, letterSpacing: '-0.01em' }}>Every step tracked. Every path connected. Know exactly what’s happening across your entire marketing journey.</p>
        </Section>

        <Section label="03 / Build Any Marketing Journey" title={<>Connect the pieces.<br />Branch anywhere. Track everything.</>} sub="Your marketing campaign doesn’t have to follow one straight line.">
          <div style={{ display: 'grid', gap: 14, maxWidth: 640, marginBottom: 28, fontSize: 16, color: C.mut, lineHeight: 1.65 }}>
            <p style={{ margin: 0 }}>Start with Video A → Video B → Video C → Video D → Newsletter. Then create a branch at Video C that leads to Video G → Video H → Video K.</p>
            <p style={{ margin: 0 }}>Want to test another path? Add a new branch. Another marketer can create Video X, promote your Video B, and direct viewers to Video N — your own content asset. Every piece connects to the bigger picture.</p>
            <p style={{ margin: 0 }}>Think of it like LEGO. Connect your videos, posts, landing pages, and other content across 9 platforms. Create new branches, test different paths, and see how each part of your campaign performs.</p>
            <p style={{ margin: 0 }}>If a branch isn’t delivering results, build a different one. Track clicks, conversions, and revenue to understand which paths work best.</p>
          </div>
          <MultiPlatform />
        
          
          <p style={{ margin: '28px 0 0', maxWidth: 640, fontSize: 18, fontWeight: 700, lineHeight: 1.5, letterSpacing: '-0.01em' }}>Build freely. Connect easily. Test every path. Track the entire campaign.</p>
        </Section>

        <Section label="04 / Share it" title={<>TURN LINKS INTO ASSETS.<br />SHARE WITH MARKETERS.<br />TRACK EVERYTHING THEY DO.</>} sub="Turn your sales page, newsletter, consultation, or direct purchase link into an asset. Share it with marketers and track everything they do to promote it.">
          <div style={{ display: 'grid', gap: 14, maxWidth: 640, marginBottom: 28, fontSize: 16, color: C.mut, lineHeight: 1.65 }}>
            <p style={{ margin: 0 }}>Imagine you’re a sponsor with a product to promote. It has a direct purchase link and a sales page link. Turn those links into assets, then share them with 10 marketers.</p>
            <p style={{ margin: 0 }}>Each marketer promotes your asset in their own way. One uses a YouTube video. Another starts on TikTok, moves to YouTube, and then sends people to your direct purchase page. Another builds a longer path across Instagram and several YouTube videos.</p>
            <p style={{ margin: 0 }}>Every video and post along the way is already promoting your sales page or direct purchase page. You see all of it: every step, every click, every conversion.</p>
          </div>
          <TopAssets />
          <p style={{ margin: '28px 0 0', maxWidth: 640, fontSize: 18, fontWeight: 700, lineHeight: 1.5, letterSpacing: '-0.01em' }}>Your asset. Their content. Every result tracked.</p>
        </Section>

        <Section label="05 / CROSS-DOMAIN TRACKING" title={<>Track Customer Journeys Across Domains.</>} sub="Keep tracking as customers move between different websites and brands. From the first video they watch to the offer they purchase, VSTRK connects the journey across domains.">
          <CrossDomain />
        </Section>

        <div id="previews"><Section
          label="06 / Product previews"
          title={<>See the product in motion.</>}
          sub="Short silent loops from the real product. Each one plays when it scrolls into view; click any preview to expand with controls."
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {loops.map((v, i) => (
              <div
                key={v.src}
                className="lp-card"
                style={{ flex: v.hero ? '2 1 520px' : '1 1 260px', minWidth: 0, border: `1px solid ${C.line}`, borderRadius: 16, background: C.panel, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <LoopVideoPreview src={v.src} label={v.title} />
                <div style={{ padding: '14px 18px 18px' }}>
                  <div style={{ ...mono(C.purple), letterSpacing: '0.12em' }}>{String(i + 1).padStart(2, '0')}</div>
                  <div style={{ fontSize: 17, fontWeight: 700, marginTop: 6 }}>{v.title}</div>
                  <p style={{ fontSize: 14, color: C.mut, lineHeight: 1.55, margin: '6px 0 0' }}>{v.about}</p>
                </div>
              </div>
            ))}
          </div>
          {PRODUCT_LOOPS.length > VISIBLE_LOOPS && (
            <div style={{ marginTop: 28, textAlign: 'center' }}>
              <button
                type="button"
                onClick={() => setShowAllLoops((s) => !s)}
                style={{ padding: '13px 24px', borderRadius: 12, border: `1.5px solid ${C.tintStroke}`, background: '#fff', color: C.text, fontFamily: SANS, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
              >
                {showAllLoops ? 'Show fewer previews' : `Show all ${PRODUCT_LOOPS.length} previews`}
              </button>
            </div>
          )}
        </Section></div>

        <Section
          label="07 / The full story"
          title={<>Watch how it all fits together.</>}
          sub="Short explainers of every major piece of VSTRK. Pick a chapter on the right; only the one you choose plays."
        >
          <TabbedStory items={visibleStory} />
        </Section>

        <div id="plans"><Section
          label="08 / Pricing"
          title={<>One plan. Start free for 3 days.</>}
          sub="Simple weekly pricing. Try everything free, then keep tracking for $15 USD per week."
        >
          <PublicPlansSection />
        </Section></div>

        {/* Testimonial cards are styled for a dark surface, so they sit on a dark band. */}
        {SHOW_TESTIMONIALS && (
          <section className="flex flex-col gap-6" style={{ marginTop: 96, background: '#0b0b0e', borderRadius: 20, padding: '40px 24px' }}>
            <div className="text-center">
              <h2 className="text-lg font-bold text-white">Loved by creators</h2>
              <p className="text-zinc-400 text-sm mt-1">
                Selected feedback from the Vstrk community.
              </p>
            </div>

            {loading && (
              <div className="flex justify-center py-12">
                <Loader2 className="text-red-600 animate-spin" size={28} />
              </div>
            )}

            {!loading && items.length === 0 && (
              <p className="text-center text-zinc-500 text-sm py-8">
                No website testimonials selected yet.
              </p>
            )}

            {!loading && items.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((t) => (
                  <TestimonialCard key={t.id} testimonial={t} compact />
                ))}
              </div>
            )}
          </section>
        )}

        <section style={{ marginTop: 96, textAlign: 'center' }}>
          <div style={{ fontSize: 'clamp(24px,4vw,34px)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 18 }}>Stop guessing. Start tracking.</div>
          <p style={{ fontSize: 16, color: C.mut, margin: '0 0 22px' }}>Try Vstrk free for 3 days. No card needed.</p>
          <a href={CTA_HREF} style={{ display: 'inline-block', padding: '15px 28px', borderRadius: 12, background: C.purple, color: '#fff', fontSize: 16, fontWeight: 700, textDecoration: 'none' }}>Start your 3-day free trial</a>
          <div style={{ marginTop: 14, fontSize: 14, color: C.mut, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 18px' }}>
            <span>✓ No credit card required</span>
            <span>✓ Cancel anytime</span>
          </div>
        </section>

        <footer style={{ marginTop: 72, paddingTop: 24, borderTop: `1px solid ${C.line}`, textAlign: 'center', fontSize: 14, color: C.mut }}>
          <div style={{ marginBottom: 10 }}>VSTRK (pronounced “views track”) tracks content to leads, calls, purchases and Stripe revenue.</div>
          <nav aria-label="Footer" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 20px' }}>
            {[
              ['/m/', 'Guides'],
              ['/m/guides/what-is-vstrk/', 'What is VSTRK?'],
              ['/m/guides/utm-tracking-guide/', 'UTM tracking guide'],
              ['/m/features/partner-tracking-links/', 'Partner tracking links'],
              ['/m/tools/utm-link-builder/', 'UTM link builder'],
            ].map(([href, label]) => (
              <a key={href} href={href} style={{ color: 'inherit', textDecoration: 'none' }}>{label}</a>
            ))}
          </nav>
        </footer>
      </div>
    </div>
  )
}