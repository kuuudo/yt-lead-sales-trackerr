// ─────────────────────────────────────────────────────────────────────────
// pages/public/competition/competitionConfig.ts
// ─────────────────────────────────────────────────────────────────────────
// Constants and shared types for the VSTRK Competition feature.
// Everything under /m/: /m/competition, /m/competition/portal/:token, /m/account/competition
// ─────────────────────────────────────────────────────────────────────────

export const COMPETITION_PATH = '/m/competition';
export const PORTAL_PATH_PREFIX = '/m/competition/portal/';
export const ADMIN_PATH = '/m/account/competition';

export function portalUrl(token: string): string {
  return `${window.location.origin}${PORTAL_PATH_PREFIX}${token}`;
}

export const PLATFORMS = [
  'TikTok', 'Instagram', 'YouTube', 'LinkedIn', 'X', 'Threads', 'Facebook', 'Reddit', 'Twitch',
] as const;

export const HERO_TITLE = '10 Marketers. 1 Business. 7 Days.';
export const HERO_SUB = 'Everyone promotes the same business. The marketer who generates the most real results wins.';

export const WIN_CONDITIONS = ['Revenue', 'Sales calls', 'Email signups', 'Consultations'];

// ── Types ────────────────────────────────────────────────────────────────

export type ApplicationKind = 'apply' | 'waitlist' | 'interest';
export type MarketerStatus = 'pending' | 'approved' | 'waitlisted' | 'rejected';
export type BusinessStatus = 'pending' | 'approved' | 'rejected';
export type WhatsappVisibility = 'after_signup' | 'after_approval' | 'hidden';

export const WHATSAPP_VISIBILITY_LABELS: Record<WhatsappVisibility, string> = {
  after_signup: 'After signup (anyone who applied)',
  after_approval: 'After approval (approved only)',
  hidden: 'Hidden (nobody)',
};

export type PublicCompetition = {
  id: string;
  slug: string;
  title: string;
  start_date: string | null;
  end_date: string | null;
  marketer_limit: number;
  approved_count: number;
  marketer_registration_open: boolean;
  waitlist_visible: boolean;
  waitlist_enabled: boolean;
  business_name: string | null;
  business_industry: string | null;
};

export type PublicSettings = {
  business_registration_open: boolean;
  general_interest_open: boolean;
};

export type PublicState = {
  settings: PublicSettings;
  competitions: PublicCompetition[];
};

export type PortalCompetition = {
  title: string;
  start_date: string | null;
  end_date: string | null;
  phase: 'upcoming' | 'active' | 'completed';
  marketer_limit: number;
  approved_count: number;
  overview: string;
  rules: string;
  content_requirements: string;
  preparation_checklist: string | null;
  tracking_instructions: string | null;
  submission_instructions: string | null;
  business: {
    name: string;
    industry: string;
    website: string | null;
    description: string;
    promote_what: string;
  } | null;
  whatsapp_url: string | null;
};

export type PortalData =
  | { found: false }
  | {
      found: true;
      application: { name: string; kind: ApplicationKind; status: MarketerStatus; created_at: string };
      competition: PortalCompetition | null;
    };

// Admin rows (full tables, admin-only via RLS)
export type AdminCompetition = {
  id: string;
  slug: string;
  title: string;
  business_application_id: string | null;
  start_date: string | null;
  end_date: string | null;
  marketer_limit: number;
  marketer_registration_open: boolean;
  waitlist_visible: boolean;
  waitlist_enabled: boolean;
  is_public: boolean;
  show_business_publicly: boolean;
  overview: string;
  rules: string;
  content_requirements: string;
  preparation_checklist: string;
  tracking_instructions: string;
  submission_instructions: string;
  whatsapp_group_url: string | null;
  whatsapp_visibility: WhatsappVisibility;
  sort_order: number;
  created_at: string;
};

export type AdminBusiness = {
  id: string;
  business_name: string;
  contact_name: string;
  email: string;
  whatsapp: string;
  website: string | null;
  industry: string;
  description: string;
  promote_what: string;
  status: BusinessStatus;
  is_listed: boolean;
  admin_notes: string | null;
  created_at: string;
  reviewed_at: string | null;
};

export type AdminMarketer = {
  id: string;
  competition_id: string | null;
  kind: ApplicationKind;
  name: string;
  email: string;
  whatsapp: string;
  social_links: string;
  platforms: string[];
  experience: string;
  status: MarketerStatus;
  admin_notes: string | null;
  portal_token_hash: string | null;
  created_at: string;
  reviewed_at: string | null;
};

export type AdminSettings = PublicSettings;

export const ERROR_TEXT: Record<string, string> = {
  closed: 'Registration for this option is closed right now.',
  duplicate: 'We already have an application from this email for this option.',
  invalid_input: 'Please check the form. Some fields are missing or too long.',
  invalid_kind: 'That option is not available.',
  not_found: 'That competition is no longer available.',
};
