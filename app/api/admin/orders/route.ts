import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  if (!await requireAdmin(request)) return NextResponse.json({ error: 'Admin access required.' }, { status: 401 });
  try {
    const { data, error } = await getSupabaseAdmin().from('orders').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) throw error;
    return NextResponse.json({ orders: data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to load orders.' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!await requireAdmin(request)) return NextResponse.json({ error: 'Admin access required.' }, { status: 401 });
  try {
    const { id, order_status, tracking_courier, tracking_number, tracking_url } = await request.json();
    const statuses = ['payment_pending','confirmed','preparing','ready_to_ship','shipped','delivered','cancelled'];
    if (!id || !statuses.includes(order_status)) return NextResponse.json({ error: 'Valid order id and status are required.' }, { status: 400 });
    const patch = { order_status, tracking_courier: String(tracking_courier ?? ''), tracking_number: String(tracking_number ?? ''), tracking_url: String(tracking_url ?? ''), updated_at: new Date().toISOString() };
    const { data, error } = await getSupabaseAdmin().from('orders').update(patch).eq('id', id).select('*').single();
    if (error) throw error;
    return NextResponse.json({ order: data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to update order.' }, { status: 500 });
  }
}
