import { createClient } from '@supabase/supabase-js';
import { NextRequest } from 'next/server';

/**
 * Verify the Supabase access token and then enforce the configured admin
 * email allow-list. ADMIN_EMAILS is the preferred server-only setting.
 * NEXT_PUBLIC_ADMIN_EMAILS is supported as a compatibility fallback because
 * the same allow-list is also used by the Studio sign-in screen.
 */
export async function requireAdmin(request: NextRequest) {
  const authorization = request.headers.get('authorization') ?? '';
  const token = authorization.match(/^Bearer\\s+(.+)$/i)?.[1]?.trim();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const allowed = (process.env.ADMIN_EMAILS ?? process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? '')
    .split(',')
    .map(value => value.trim().toLowerCase())
    .filter(Boolean);

  if (!token || !url || !anon || allowed.length === 0) return null;

  try {
    const client = createClient(url, anon, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await client.auth.getUser(token);
    const email = data.user?.email?.trim().toLowerCase();
    if (error || !email || !allowed.includes(email)) return null;
    return data.user;
  } catch {
    return null;
  }
}
