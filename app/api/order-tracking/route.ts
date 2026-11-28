import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const { orderId, phone } = await request.json();
    const cleanId = String(orderId ?? '').trim();
    const cleanPhone = String(phone ?? '').replace(/\D/g, '');
    if (!cleanId || !/^\d{10}$/.test(cleanPhone)) return NextResponse.json({ error: 'Enter your order ID and 10-digit mobile number.' }, { status: 400 });
    const { data, error } = await getSupabaseAdmin().from('orders')
      .select('id,customer_name,phone,items,total_amount,payment_status,order_status,tracking_courier,tracking_number,tracking_url,created_at,updated_at')
      .eq('id', cleanId).eq('phone', cleanPhone).maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ error: 'No order found. Check your order ID and mobile number.' }, { status: 404 });
    return NextResponse.json({ order: data });
  } catch (error) {
    console.error('Order tracking lookup failed', error);
    return NextResponse.json({ error: 'Unable to check this order right now.' }, { status: 500 });
  }
}
