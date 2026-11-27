import { NextResponse } from 'next/server';

/**
 * Payment-provider integration boundary. No payment provider is currently wired up.
 * Implement provider-side amount validation, session creation, signature checks,
 * and webhook handling before accepting payments.
 */
export async function POST() {
  return NextResponse.json(
    { error: 'Online payments are not enabled. Contact the store to arrange payment.' },
    { status: 501 }
  );
}
