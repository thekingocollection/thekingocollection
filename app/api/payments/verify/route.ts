import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const { storeOrderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json();
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret || !storeOrderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) return NextResponse.json({ error: 'Missing payment verification details.' }, { status: 400 });
    const expected = createHmac('sha256', secret).update(razorpay_order_id + '|' + razorpay_payment_id).digest('hex');
    const a = Buffer.from(expected); const b = Buffer.from(String(razorpay_signature));
    if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: 'Payment signature is invalid.' }, { status: 400 });
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.from('orders').update({ payment_status: 'paid', order_status: 'confirmed', razorpay_payment_id }).eq('id', storeOrderId).eq('razorpay_order_id', razorpay_order_id).eq('payment_status', 'pending').select('id,affiliate_id,total_amount,affiliate_commission_rate,affiliate_commission_amount').single();
    if (error || !data) return NextResponse.json({ error: 'Order could not be confirmed. Contact support with your payment ID.' }, { status: 409 });
    if(data.affiliate_id && Number(data.affiliate_commission_amount)>0){const {error:commissionError}=await supabase.from('affiliate_commissions').upsert({affiliate_id:data.affiliate_id,order_id:data.id,order_amount:data.total_amount,commission_rate:data.affiliate_commission_rate,commission_amount:data.affiliate_commission_amount,status:'pending'},{onConflict:'order_id',ignoreDuplicates:true});if(commissionError)console.error('Affiliate commission ledger error',commissionError);}
    return NextResponse.json({ success: true, orderId: data.id });
  } catch (error) {
    console.error('Payment verification failed', error);
    return NextResponse.json({ error: 'Payment verification failed.' }, { status: 500 });
  }
}
