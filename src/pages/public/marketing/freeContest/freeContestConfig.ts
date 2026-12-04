// ─────────────────────────────────────────────────────────────────────────
// pages/public/marketing/freeContest/freeContestConfig.ts
// ─────────────────────────────────────────────────────────────────────────
// Constants for the public "free marketing contest" pages
//   hub + contest: vstrk.com/insights/2f   (path set in App.tsx)
// No logic, no private data — just constants.
// ─────────────────────────────────────────────────────────────────────────

export { INTERVIEW_DEMO_WHATSAPP_URL as WHATSAPP_URL } from '../interviewmarketers/interviewDemoConfig';

/** Step 1 — 60–90 second introduction VSL. Set '' to show the placeholder instead. */
export const INTRO_VSL_URL = 'https://youtu.be/DQc4K8nwvgU';

/** Step 2 — "10 Marketers. 7 Days. 1 Business." example video. */
export const COMPETITION_VIDEO_URL = 'https://youtu.be/LhJf-FJ5r5U?si=pxb_keoC0hoZRoWn';

/** Step 3 — existing VSL explaining how VSTRK tracks each contestant. */
export const TRACKING_VIDEO_URL = 'https://www.youtube.com/watch?v=nWdR0U7KD9A';

/** Draft message the business owner forwards to applicants. Edit freely. */
export const APPLICANT_MESSAGE =
  '[Company name] is running an optional marketing contest. If you would like to take part, reply to this message. Taking part is voluntary, and you may stay off camera.';

/** Final call-to-action: "Try VSTRK for Free →". */
export const TRY_FREE_URL = 'https://www.vstrk.com/start';

/** Page URLs. Keep in sync with FREE_CONTEST_PATHS / DIY_PATHS in App.tsx. */
export const HUB_PATH = '/insights/2f';
export const DIY_PATH = '/insights/2d';