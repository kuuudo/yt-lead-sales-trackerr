// Admin data access. Every call here is protected by RLS + is_competition_admin() in the database;
// a non-admin gets empty results or an error no matter what the frontend does.
import { supabase } from '../../../lib/supabase';
import type {
  AdminBusiness,
  AdminCompetition,
  AdminMarketer,
  AdminSettings,
  BusinessStatus,
  MarketerStatus,
} from './competitionConfig';

function fail(error: { message: string } | null): never {
  throw new Error(error?.message || 'Request failed');
}

export async function isCompetitionAdmin(): Promise<boolean> {
  const { data, error } = await supabase.rpc('is_competition_admin');
  if (error) return false;
  return data === true;
}

export type AdminBundle = {
  settings: AdminSettings;
  competitions: AdminCompetition[];
  businesses: AdminBusiness[];
  marketers: AdminMarketer[];
};

export async function loadAdminBundle(): Promise<AdminBundle> {
  const [s, c, b, m] = await Promise.all([
    supabase.from('competition_settings').select('business_registration_open, general_interest_open').eq('id', true).single(),
    supabase.from('competitions').select('*').order('sort_order').order('created_at', { ascending: false }),
    supabase.from('business_applications').select('*').order('created_at', { ascending: false }),
    supabase.from('competition_applications').select('*').order('created_at', { ascending: false }),
  ]);
  if (s.error) fail(s.error);
  if (c.error) fail(c.error);
  if (b.error) fail(b.error);
  if (m.error) fail(m.error);
  return {
    settings: s.data as AdminSettings,
    competitions: (c.data ?? []) as AdminCompetition[],
    businesses: (b.data ?? []) as AdminBusiness[],
    marketers: (m.data ?? []) as AdminMarketer[],
  };
}

export async function updateSettings(patch: Partial<AdminSettings>): Promise<void> {
  const { error } = await supabase.from('competition_settings').update(patch).eq('id', true);
  if (error) fail(error);
}

export type CompetitionInput = Omit<AdminCompetition, 'id' | 'created_at'>;

export async function createCompetition(input: Partial<CompetitionInput> & { slug: string; title: string }): Promise<AdminCompetition> {
  const { data, error } = await supabase.from('competitions').insert(input).select().single();
  if (error) fail(error);
  return data as AdminCompetition;
}

export async function updateCompetition(id: string, patch: Partial<CompetitionInput>): Promise<void> {
  const { error } = await supabase.from('competitions').update(patch).eq('id', id);
  if (error) fail(error);
}

export async function setMarketerStatus(id: string, status: MarketerStatus): Promise<void> {
  const { error } = await supabase.from('competition_applications').update({ status }).eq('id', id);
  if (error) fail(error);
}

export async function setMarketerCompetition(id: string, competitionId: string | null): Promise<void> {
  const { error } = await supabase.from('competition_applications').update({ competition_id: competitionId }).eq('id', id);
  if (error) fail(error);
}

/** Revokes the old link and returns the NEW raw token (shown once; only its hash is stored). */
export async function regeneratePortalLink(applicationId: string): Promise<string> {
  const { data, error } = await supabase.rpc('admin_regenerate_portal_link', { p_application_id: applicationId });
  if (error) fail(error);
  return data as string;
}

export async function revokePortalLink(applicationId: string): Promise<void> {
  const { error } = await supabase.from('competition_applications').update({ portal_token_hash: null }).eq('id', applicationId);
  if (error) fail(error);
}

export async function setBusinessStatus(id: string, status: BusinessStatus): Promise<void> {
  const { error } = await supabase.from('business_applications').update({ status }).eq('id', id);
  if (error) fail(error);
}

export async function setBusinessNotes(id: string, notes: string): Promise<void> {
  const { error } = await supabase.from('business_applications').update({ admin_notes: notes }).eq('id', id);
  if (error) fail(error);
}
