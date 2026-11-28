import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const { data, error } = await getSupabaseAdmin().from('products').select('id,name,slug,category,description,image_url,price,stock,personalization').eq('active', true).order('created_at', { ascending: false });
    if (error) throw error;
    return NextResponse.json({ products: data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Product catalog is not configured yet.' }, { status: 503 });
  }
}
