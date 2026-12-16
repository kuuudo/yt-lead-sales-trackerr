import { supabase } from '../../../lib/supabase';
import { ERROR_TEXT, type ApplicationKind } from './competitionConfig';

export type MarketerInput = {
  competitionId: string | null;
  kind: ApplicationKind;
  name: string;
  email: string;
  whatsapp: string;
  socialLinks: string;
  platforms: string[];
  experience: string;
  honeypot: string;
};

export type BusinessInput = {
  businessName: string;
  contactName: string;
  email: string;
  whatsapp: string;
  website: string;
  industry: string;
  description: string;
  promoteWhat: string;
  honeypot: string;
};

type RpcResult = { ok: boolean; error?: string; portal_token?: string | null };

function friendly(code?: string): string {
  return (code && ERROR_TEXT[code]) || 'Something went wrong. Please try again.';
}

/** Returns the raw portal token (shown to the applicant ONCE; only its hash is stored). */
export async function submitMarketerApplication(input: MarketerInput): Promise<{ portalToken: string | null }> {
  const { data, error } = await supabase.rpc('submit_marketer_application', {
    p_competition_id: input.competitionId,
    p_kind: input.kind,
    p_name: input.name,
    p_email: input.email,
    p_whatsapp: input.whatsapp,
    p_social_links: input.socialLinks,
    p_platforms: input.platforms,
    p_experience: input.experience,
    p_honeypot: input.honeypot,
  });
  if (error) throw new Error('Something went wrong. Please try again.');
  const res = data as RpcResult;
  if (!res?.ok) throw new Error(friendly(res?.error));
  return { portalToken: res.portal_token ?? null };
}

export async function submitBusinessApplication(input: BusinessInput): Promise<void> {
  const { data, error } = await supabase.rpc('submit_business_application', {
    p_business_name: input.businessName,
    p_contact_name: input.contactName,
    p_email: input.email,
    p_whatsapp: input.whatsapp,
    p_website: input.website,
    p_industry: input.industry,
    p_description: input.description,
    p_promote_what: input.promoteWhat,
    p_honeypot: input.honeypot,
  });
  if (error) throw new Error('Something went wrong. Please try again.');
  const res = data as RpcResult;
  if (!res?.ok) throw new Error(friendly(res?.error));
}
