import { NextRequest, NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const { orderId } = await request.json();
    if (!orderId) return NextResponse.json({ error: 'orderId is required.' }, { status: 400 });
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) return NextResponse.json({ error: 'Online payment is not configured yet.' }, { status: 503 });
    const supabase = getSupabaseAdmin();
    const { data: order, error } = await supabase.from('orders').select('id,total_amount,payment_status').eq('id', orderId).single();
    if (error || !order || order.payment_status !== 'pending') return NextResponse.json({ error: 'Order not found or already paid.' }, { status: 404 });
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const paymentOrder = await razorpay.orders.create({ amount: Math.round(Number(order.total_amount) * 100), currency: 'INR', receipt: String(order.id).slice(0,40), notes: { store_order_id: order.id } });
    await supabase.from('orders').update({ razorpay_order_id: paymentOrder.id }).eq('id', order.id);
    return NextResponse.json({ keyId, razorpayOrderId: paymentOrder.id, amount: paymentOrder.amount, currency: paymentOrder.currency, storeOrderId: order.id });
  } catch (error) {
    console.error('Create payment failed', error);
    return NextResponse.json({ error: 'Unable to start payment.' }, { status: 500 });
  }
}
