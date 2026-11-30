const BASE=process.env.NEXT_PUBLIC_WA_BOT_URL||'https://wabot.sapaai.me';
const MOCK={
  status:{status:'disconnected',number:null,qr:null},
  groups:[{id:'1@g.us',name:'Keluarga Besar'},{id:'2@g.us',name:'Angkatan Telkom 2022'},{id:'3@g.us',name:'Tim Magang Diskominfo'}],
  logs:[{id:1,time:'2026-11-30T08:01:00',from:'6281234567890',incoming:'Halo, jam buka berapa?',reply:'Halo! Kami buka 08.00–20.00 WIB.',status:'success'},{id:2,time:'2026-11-30T08:05:00',from:'Tim Magang',incoming:'Ada info rapat?',reply:'-',status:'failed'}],
  config:{enabled:false,systemPrompt:'Kamu adalah asisten ramah yang membantu menjawab pertanyaan dengan singkat dan jelas.',mode:'private',groups:[]}
};
async function req(path,mock,opt={}){
  try{
    const c=new AbortController();const t=setTimeout(()=>c.abort(),6000);
    const r=await fetch(BASE+path,{...opt,headers:{'Content-Type':'application/json'},signal:c.signal});clearTimeout(t);
    if(!r.ok)throw new Error('HTTP '+r.status);
    return{data:await r.json(),mocked:false};
  }catch(e){return{data:mock,mocked:true};}
}
const post=b=>({method:'POST',body:JSON.stringify(b)});
export const getStatus=()=>req('/api/wa/status',MOCK.status);
export const getGroups=async()=>{const r=await req('/api/wa/groups',MOCK.groups);return{...r,data:Array.isArray(r.data)?r.data:(r.data?.groups||[])}};
export const sendMessage=p=>req('/api/wa/send',{ok:true},post(p));
export const getLogs=async()=>{const r=await req('/api/wa/logs',MOCK.logs);return{...r,data:Array.isArray(r.data)?r.data:(r.data?.logs||[])}};
export const getAiConfig=()=>req('/api/ai/config',MOCK.config);
export const saveAiConfig=c=>req('/api/ai/config',{ok:true},post(c));
export const reconnectWa=()=>req('/api/wa/reconnect',{ok:true},post({}));
export const logoutWa=()=>req('/api/wa/logout',{ok:true},post({}));
