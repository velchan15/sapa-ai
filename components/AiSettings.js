'use client';
import {useEffect,useState} from 'react';
import {getAiConfig,saveAiConfig,getGroups} from '@/lib/api';
const PR=[['Ramah','Kamu adalah asisten ramah yang menjawab dengan singkat, jelas, dan hangat. Gunakan emoji secukupnya.'],['Formal','Kamu adalah asisten profesional. Jawab dengan bahasa formal, sopan, dan akurat.'],['Santai','Kamu adalah teman ngobrol yang santai dan akrab. Jawab pakai bahasa gaul yang sopan dan singkat.']];
const MODE={all:'Semua Chat',private:'Hanya Private',group:'Grup Tertentu'};
export default function AiSettings({notify}){
  const [c,setC]=useState(null);const [groups,setGroups]=useState([]);const [busy,setBusy]=useState(false);
  useEffect(()=>{getAiConfig().then(r=>setC({groups:[],...r.data}));getGroups().then(r=>setGroups(r.data))},[]);
  if(!c)return<p className="text-sm text-slate-500">Memuat pengaturan...</p>;
  const save=async()=>{setBusy(true);const r=await saveAiConfig(c);notify('Pengaturan disimpan'+(r.mocked?' (mode demo)':''));setBusy(false)};
  const tog=id=>setC({...c,groups:c.groups.includes(id)?c.groups.filter(x=>x!==id):[...c.groups,id]});
  return(<div className="space-y-4"><h2 className="text-xl font-bold">Pengaturan AI Bot</h2>
    <div className="grid gap-4 lg:grid-cols-5"><div className="card space-y-4 lg:col-span-3">
      <label className="flex items-center justify-between text-sm font-medium">AI Auto-Reply
        <button onClick={()=>setC({...c,enabled:!c.enabled})} className={`h-6 w-11 rounded-full p-0.5 transition ${c.enabled?'bg-violet-600':'bg-slate-300'}`}><span className={`block h-5 w-5 rounded-full bg-white transition ${c.enabled?'translate-x-5':''}`}/></button></label>
      <div><label className="mb-1 block text-sm font-medium">System Prompt</label>
        <div className="mb-2 flex flex-wrap gap-2">{PR.map(([n,p])=>(<button key={n} onClick={()=>setC({...c,systemPrompt:p})} className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs text-violet-700 hover:bg-violet-100">Preset {n}</button>))}</div>
        <textarea rows={7} className="inp" value={c.systemPrompt||''} onChange={e=>setC({...c,systemPrompt:e.target.value})}/></div>
      <div><label className="mb-1 block text-sm font-medium">Mode Respons</label><select className="inp" value={c.mode} onChange={e=>setC({...c,mode:e.target.value})}><option value="all">Semua Chat</option><option value="private">Hanya Private</option><option value="group">Hanya Grup Tertentu</option></select></div>
      {c.mode==='group'&&<div className="max-h-40 space-y-1 overflow-y-auto rounded-xl border border-slate-200 p-3">{groups.map(g=>(<label key={g.id} className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-violet-600" checked={c.groups.includes(g.id)} onChange={()=>tog(g.id)}/>{g.name}</label>))}</div>}
      <button className="btn" disabled={busy} onClick={save}>{busy?'Menyimpan...':'Simpan Pengaturan'}</button></div>
    <div className="card space-y-3 lg:col-span-2"><h3 className="text-sm font-semibold">Ringkasan Bot</h3>
      {[['Status',c.enabled?'Aktif':'Nonaktif'],['Mode',MODE[c.mode]],['Panjang prompt',(c.systemPrompt||'').length+' karakter']].map(([k,v])=>(<div key={k} className="flex justify-between rounded-xl bg-violet-50/60 px-3 py-2 text-sm"><span className="text-slate-500">{k}</span><b className={k==='Status'&&c.enabled?'text-emerald-600':''}>{v}</b></div>))}
      <p className="text-xs text-slate-500">Tips: tulis peran, gaya bahasa, dan batasan jawaban bot dengan jelas supaya balasannya konsisten.</p></div></div></div>);
}
