import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customerName, phone, address, pincode, city, state, note, items } = body ?? {};
    if (!customerName || !/^\\d{10}$/.test(String(phone ?? '')) || !address || !/^\\d{6}$/.test(String(pincode ?? '')) || !Array.isArray(items) || !items.length) {
      return NextResponse.json({ error: 'Please provide valid customer, delivery and item details.' }, { status: 400 });
    }
    const supabase = getSupabaseAdmin();
    const ids = [...new Set(items.map((item: { productId?: string }) => item.productId).filter(Boolean))];
    const { data: products, error: productError } = await supabase.from('products').select('id,name,price,active').in('id', ids);
    if (productError) throw productError;
    if (!products || products.length !== ids.length || products.some((p: any) => !p.active)) {
      return NextResponse.json({ error: 'One or more products are unavailable.' }, { status: 400 });
    }
    const normalized = items.map((item: any) => {
      const p = products.find((x: any) => x.id === item.productId);
      if (!p) throw new Error('Product not found while normalizing order items.');
      const quantity = Math.max(1, Math.min(20, Math.floor(Number(item.quantity) || 1)));
      return { product_id: p.id, name: p.name, unit_price: Number(p.price), quantity, personalization: String(item.personalization ?? '').slice(0, 1800) };
    });
    const total = normalized.reduce((sum: number, item: any) => sum + item.unit_price * item.quantity, 0);
    const { data, error } = await supabase.from('orders').insert({
      customer_name: String(customerName).slice(0,120), phone: String(phone), address: String(address).slice(0,500),
      pincode: String(pincode), city: String(city ?? '').slice(0,100), state: String(state ?? '').slice(0,100),
      customer_note: String(note ?? '').slice(0,1000), items: normalized, total_amount: total, payment_status: 'pending', order_status: 'payment_pending'
    }).select('id,total_amount').single();
    if (error) throw error;
    return NextResponse.json({ orderId: data.id, amount: data.total_amount, currency: 'INR' }, { status: 201 });
  } catch (error) {
    console.error('Create order failed', error);
    return NextResponse.json({ error: 'Unable to create order. Check server configuration and try again.' }, { status: 500 });
  }
}
