import { supabase as libSupabase, getStoredSupabaseConfig, updateSupabaseClient } from '../lib/supabase';

export const isSupabaseConfigured = false;
export const supabaseUrl = '';
export const supabaseAnonKey = '';
export const supabase = libSupabase;

export { getStoredSupabaseConfig, updateSupabaseClient };
