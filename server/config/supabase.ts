import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const rawUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const rawKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

const DEFAULT_URL = 'https://placeholder.supabase.co';
const DEFAULT_KEY = 'placeholder-service-key';

const sanitizeUrl = (urlStr?: string): string => {
  if (!urlStr) return DEFAULT_URL;
  let url = urlStr.trim();
  if (!url) return DEFAULT_URL;
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString().replace(/\/$/, '');
    }
  } catch (_e) {
    // Fallback if parsing fails
  }
  return DEFAULT_URL;
};

export const supabaseUrl = sanitizeUrl(rawUrl);
export const serviceRoleKey = rawKey?.trim() || DEFAULT_KEY;

export const isServerSupabaseConfigured = Boolean(
  rawUrl &&
  rawKey &&
  supabaseUrl !== DEFAULT_URL &&
  !supabaseUrl.includes('placeholder') &&
  !supabaseUrl.includes('your-supabase')
);

export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

