import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  if (!await requireAdmin(request)) return NextResponse.json({ error: 'Admin access required.' }, { status: 401 });
  try {
    const { data, error } = await getSupabaseAdmin().from('products').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return NextResponse.json({ products: data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to load products.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!await requireAdmin(request)) return NextResponse.json({ error: 'Admin access required.' }, { status: 401 });
  try {
    const body = await request.json();
    const record = { name: String(body.name ?? '').trim(), slug: String(body.slug ?? '').trim(), category: String(body.category ?? '').trim(), description: String(body.description ?? ''), image_url: String(body.image_url ?? ''), price: Number(body.price), cost_price: Math.max(0, Number(body.cost_price) || 0), active: body.active !== false, stock: Math.max(0, Number(body.stock) || 0), personalization: Boolean(body.personalization) };
    if (!record.name || !record.slug || !record.category || !Number.isFinite(record.price) || record.price < 0) return NextResponse.json({ error: 'Name, slug, category and valid price are required.' }, { status: 400 });
    const { data, error } = await getSupabaseAdmin().from('products').insert(record).select('*').single();
    if (error) throw error;
    return NextResponse.json({ product: data }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to save product. Check for duplicate slug.' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!await requireAdmin(request)) return NextResponse.json({ error: 'Admin access required.' }, { status: 401 });
  try {
    const { id, ...body } = await request.json();
    if (!id) return NextResponse.json({ error: 'Product id is required.' }, { status: 400 });
    const allowed = ['name','slug','category','description','image_url','price','cost_price','active','stock','personalization'];
    const patch = Object.fromEntries(Object.entries(body).filter(([key]) => allowed.includes(key)));
    const { data, error } = await getSupabaseAdmin().from('products').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id).select('*').single();
    if (error) throw error;
    return NextResponse.json({ product: data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to update product.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!await requireAdmin(request)) return NextResponse.json({ error: 'Admin access required.' }, { status: 401 });
  try {
    const { id } = await request.json();
    if (!id) return NextResponse.json({ error: 'Product id is required.' }, { status: 400 });
    const { error } = await getSupabaseAdmin().from('products').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to delete product.' }, { status: 500 });
  }
}
