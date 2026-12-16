import { supabase } from '../../../lib/supabase';
import type { PortalData } from './competitionConfig';

/** Looks up ONE application by its private token (hashed inside the database). */
export async function fetchPortal(token: string): Promise<PortalData> {
  const { data, error } = await supabase.rpc('get_participant_portal', { p_token: token });
  if (error) throw new Error(error.message);
  return data as PortalData;
}
