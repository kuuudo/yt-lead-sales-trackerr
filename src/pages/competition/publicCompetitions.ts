import { supabase } from '../../../lib/supabase';
import type { PublicState } from './competitionConfig';

/** Public state for /m/competition. Calls a SECURITY DEFINER function; never returns applicant data. */
export async function fetchPublicState(): Promise<PublicState> {
  const { data, error } = await supabase.rpc('get_competition_public_state');
  if (error) throw new Error(error.message);
  return data as PublicState;
}
