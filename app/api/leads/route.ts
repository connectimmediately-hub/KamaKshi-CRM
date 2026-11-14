import {NextRequest,NextResponse} from 'next/server';
import {createClient} from '@/utils/supabase/server';
export async function POST(request:NextRequest){
 try{
  const origin=request.headers.get('origin');
  if(origin && origin!==new URL(request.url).origin)return NextResponse.json({error:'Invalid origin'},{status:403});
  const raw=await request.text();if(raw.length>10000)return NextResponse.json({error:'Request too large'},{status:413});
  const body=JSON.parse(raw);
  if(body.website)return NextResponse.json({ok:true},{status:201});
  if(body.consent!==true)return NextResponse.json({error:'Adult consent is required'},{status:400});
  if(typeof body.name!=='string'||!body.name.trim()||body.name.length>150)return NextResponse.json({error:'Valid parent/guardian name required'},{status:400});
  const email=typeof body.email==='string'?body.email.trim():'';
  const whatsapp=typeof body.whatsapp==='string'?body.whatsapp.trim():'';
  if(!email&&!whatsapp)return NextResponse.json({error:'Provide your email or WhatsApp number'},{status:400});
  if(email&&(email.length>254||!/^\S+@\S+\.\S+$/.test(email)))return NextResponse.json({error:'Invalid email'},{status:400});
  if(whatsapp&&!/^\+?[0-9 ()-]{7,25}$/.test(whatsapp))return NextResponse.json({error:'Invalid WhatsApp number'},{status:400});
  const supabase=await createClient();
  const {error}=await supabase.from('lead_submissions').insert({name:body.name.trim(),email:email||null,whatsapp:whatsapp||null,consent_status:'Opted in',source:'Kids Games ₹1250'});
  if(error){console.error('Lead insert failed:',error.code);return NextResponse.json({error:'Unable to save inquiry'},{status:500})}
  return NextResponse.json({ok:true},{status:201});
 }catch{return NextResponse.json({error:'Invalid request'},{status:400})}
}
