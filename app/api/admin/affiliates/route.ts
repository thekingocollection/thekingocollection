import { NextRequest,NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/supabase/admin';
export const runtime='nodejs';
export async function GET(request:NextRequest){if(!await requireAdmin(request))return NextResponse.json({error:'Admin access required.'},{status:401});const {data,error}=await getSupabaseAdmin().from('affiliates').select('*,affiliate_commissions(id,order_id,order_amount,commission_rate,commission_amount,status,payout_reference,created_at)').order('created_at',{ascending:false});if(error)return NextResponse.json({error:'Unable to load affiliates.'},{status:500});return NextResponse.json({affiliates:data||[]});}
export async function PATCH(request:NextRequest){
 if(!await requireAdmin(request))return NextResponse.json({error:'Admin access required.'},{status:401});
 try{const b=await request.json();const db=getSupabaseAdmin();if(!b.id)return NextResponse.json({error:'Affiliate ID required.'},{status:400});
 if(b.action==='update'){const rate=Number(b.commission_rate);if(!Number.isFinite(rate)||rate<0||rate>50||!['pending','active','rejected','suspended'].includes(b.status))return NextResponse.json({error:'Valid status and commission rate (0–50%) required.'},{status:400});const {data,error}=await db.from('affiliates').update({status:b.status,commission_rate:rate,upi_id:String(b.upi_id||'').slice(0,100),updated_at:new Date().toISOString()}).eq('id',b.id).select('*').single();if(error)throw error;return NextResponse.json({affiliate:data});}
 if(b.action==='payout'){if(!b.commission_id)return NextResponse.json({error:'Commission ID required.'},{status:400});const {data,error}=await db.from('affiliate_commissions').update({status:'paid',payout_reference:String(b.payout_reference||'').slice(0,100),updated_at:new Date().toISOString()}).eq('id',b.commission_id).eq('affiliate_id',b.id).in('status',['pending','approved']).select('*').single();if(error)throw error;return NextResponse.json({commission:data});}
 return NextResponse.json({error:'Unsupported action.'},{status:400});
 }catch(e){console.error(e);return NextResponse.json({error:'Unable to update affiliate.'},{status:500});}
}
