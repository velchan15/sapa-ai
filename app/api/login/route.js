import {cookies} from 'next/headers';
export async function POST(req){
  const {pin}=await req.json().catch(()=>({}));
  const {ADMIN_PIN,SESSION_SECRET}=process.env;
  if(!ADMIN_PIN||!SESSION_SECRET)return Response.json({ok:false,error:'config'},{status:500});
  if(String(pin).trim()!==String(ADMIN_PIN).trim())return Response.json({ok:false,error:'pin'},{status:401});
  cookies().set('sapa_auth',SESSION_SECRET,{httpOnly:true,sameSite:'lax',path:'/',maxAge:60*60*24*7});
  return Response.json({ok:true});
}
export async function DELETE(){cookies().delete('sapa_auth');return Response.json({ok:true});}
