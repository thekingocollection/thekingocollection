import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get('x-razorpay-signature') ?? '';
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret || !signature) return NextResponse.json({ error: 'Webhook is not configured.' }, { status: 503 });
  const expected = createHmac('sha256', secret).update(rawBody).digest('hex');
  const a = Buffer.from(expected); const b = Buffer.from(signature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  try {
    const event = JSON.parse(rawBody);
    const payment = event.payload?.payment?.entity;
    const razorpayOrderId = payment?.order_id;
    if (!razorpayOrderId) return NextResponse.json({ received: true });
    const supabase = getSupabaseAdmin();
    if (event.event === 'payment.captured') {
      const {data:order}=await supabase.from('orders').update({ payment_status: 'paid', order_status: 'confirmed', razorpay_payment_id: payment.id }).eq('razorpay_order_id', razorpayOrderId).eq('payment_status', 'pending').select('id,affiliate_id,total_amount,affiliate_commission_rate,affiliate_commission_amount').maybeSingle();
      if(order?.affiliate_id && Number(order.affiliate_commission_amount)>0){const {error:ledgerError}=await supabase.from('affiliate_commissions').upsert({affiliate_id:order.affiliate_id,order_id:order.id,order_amount:order.total_amount,commission_rate:order.affiliate_commission_rate,commission_amount:order.affiliate_commission_amount,status:'pending'},{onConflict:'order_id',ignoreDuplicates:true});if(ledgerError)console.error('Affiliate commission ledger error',ledgerError);}
    } else if (event.event === 'payment.failed') {
      await supabase.from('orders').update({ payment_status: 'failed' }).eq('razorpay_order_id', razorpayOrderId).eq('payment_status', 'pending');
    }
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Razorpay webhook error', error);
    return NextResponse.json({ error: 'Webhook processing failed.' }, { status: 500 });
  }
}
