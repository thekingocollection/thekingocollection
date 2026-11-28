import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export const runtime = 'nodejs';
export async function GET(request: NextRequest) {
  const token=request.headers.get('authorization')?.replace(/^Bearer\\s+/i,'');
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!token||!url||!anon) return NextResponse.json({error:'Sign in required.'},{status:401});
  const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error}=await auth.auth.getUser(token); const phone=data.user?.phone;
  if(error||!phone) return NextResponse.json({error:'Valid mobile login required.'},{status:401});
  const {data:orders,error:dbError}=await getSupabaseAdmin().from('orders').select('id,created_at,total_amount,payment_status,order_status,tracking_courier,tracking_number,tracking_url').eq('phone',phone).order('created_at',{ascending:false}).limit(100);
  if(dbError) return NextResponse.json({error:'Unable to load orders.'},{status:500});
  return NextResponse.json({orders});
}
