'use client';
import {useEffect,useState} from 'react';
import {RefreshCw,LogOut,QrCode,Wifi,MessageSquare,Bot,Users,CheckCircle2,Circle,ArrowRight} from 'lucide-react';
import {getStatus,getLogs,getGroups,getAiConfig,reconnectWa,logoutWa} from '@/lib/api';
const B={connected:['Connected','bg-emerald-100 text-emerald-700'],qr:['Scan QR','bg-amber-100 text-amber-700'],disconnected:['Disconnected','bg-slate-100 text-slate-600']};
export default function Overview({notify,go}){
  const [st,setSt]=useState(null);const [mocked,setMocked]=useState(false);const [busy,setBusy]=useState(false);
  const [logs,setLogs]=useState([]);const [groups,setGroups]=useState([]);const [cfg,setCfg]=useState({});
  const load=async()=>{const r=await getStatus();setSt(r.data);setMocked(r.mocked)};
  useEffect(()=>{load();getLogs().then(r=>setLogs(r.data));getGroups().then(r=>setGroups(r.data));getAiConfig().then(r=>setCfg(r.data));const i=setInterval(load,5000);return()=>clearInterval(i)},[]);
  const act=async(fn,m)=>{setBusy(true);const r=await fn();notify(m+(r.mocked?' (mode demo)':''));await load();setBusy(false)};
  if(!st)return<p className="text-sm text-slate-500">Memuat status...</p>;
  const key=st.connected?'connected':st.qr&&st.status!=='connected'?'qr':(B[st.status]?st.status:'disconnected');const [lbl,cls]=B[key];
  const ok=logs.filter(l=>['success','Berhasil'].includes(l.status)).length;
  const stats=[[Wifi,'Status WA',lbl],[MessageSquare,'Total Pesan',logs.length],[Bot,'Balasan AI Berhasil',ok],[Users,'Grup Tersedia',groups.length]];
  const steps=[['Hubungkan WhatsApp (scan QR)',key==='connected'],['Aktifkan AI Auto-Reply',!!cfg.enabled],['Terima pesan pertama',logs.length>0]];
  const done=steps.filter(s=>s[1]).length;
  return(<div className="space-y-5">
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-violet-500 to-fuchsia-500 p-6 text-white shadow-lg">
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10"/><div className="absolute -bottom-12 right-24 h-32 w-32 rounded-full bg-white/10"/>
      <div className="relative"><p className="text-sm opacity-80">Halo, Admin 👋</p><h2 className="mt-1 text-2xl font-bold">Selamat datang di Sapa AI</h2>
        <p className="mt-1 max-w-md text-sm opacity-90">Kelola koneksi WhatsApp, atur kepribadian bot, dan pantau semua percakapan dari satu tempat.</p>
        <div className="mt-4 flex flex-wrap items-center gap-2"><span className={`badge ${cls}`}>{lbl}</span>{mocked&&<span className="badge bg-white/90 text-amber-700">Backend offline — data demo</span>}
          <button disabled={busy} onClick={()=>act(reconnectWa,'Reconnect diminta')} className="rounded-xl bg-white/20 px-3 py-1.5 text-xs font-medium hover:bg-white/30"><RefreshCw size={12} className="mr-1 inline"/>Reconnect</button></div></div></div>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([I,l,v])=>(<div key={l} className="card flex items-center gap-3"><div className="rounded-xl bg-violet-100 p-2.5 text-violet-600"><I size={20}/></div><div><p className="text-xs text-slate-500">{l}</p><p className="text-lg font-bold">{v}</p></div></div>))}</div>
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="card text-center"><h3 className="mb-3 text-left font-semibold">Koneksi WhatsApp</h3>
        {key==='connected'?<div className="py-8"><p className="text-4xl">✅</p><p className="mt-2 font-medium">WhatsApp terhubung</p></div>
        :st.qr?(String(st.qr).startsWith('data:')?<img src={st.qr} alt="QR" className="mx-auto h-48 w-48"/>:<p className="break-all text-xs">{st.qr}</p>)
        :<div className="mx-auto grid h-48 w-48 place-items-center rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/50 text-violet-300"><div><QrCode className="mx-auto" size={56}/><p className="mt-2 text-xs text-slate-500">QR muncul di sini</p></div></div>}
        <p className="mt-3 text-sm font-medium">{st.number||'Belum ada nomor terhubung'}</p>
        <button disabled={busy} className="btn2 mt-3 !text-red-600" onClick={()=>act(logoutWa,'Berhasil logout WA')}><LogOut size={14}/>Logout</button></div>
      <div className="card"><div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">Langkah Memulai</h3><span className="text-xs text-violet-600">{done}/3</span></div>
        <div className="mb-4 h-2 rounded-full bg-violet-100"><div className="h-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 transition-all" style={{width:`${done/3*100}%`}}/></div>
        <ul className="space-y-3">{steps.map(([t,d])=>(<li key={t} className="flex items-center gap-2 text-sm">{d?<CheckCircle2 size={18} className="text-violet-600"/>:<Circle size={18} className="text-slate-300"/>}<span className={d?'text-slate-400 line-through':''}>{t}</span></li>))}</ul>
        <button onClick={()=>go('ai')} className="btn mt-5 w-full">Atur AI Bot <ArrowRight size={14}/></button></div>
      <div className="card"><div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">Aktivitas Terbaru</h3><button onClick={()=>go('logs')} className="text-xs text-violet-600">Lihat semua</button></div>
        <ul className="space-y-3">{logs.slice(0,4).map(l=>(<li key={l.id||l.time} className="rounded-xl bg-violet-50/60 p-3 text-sm"><p className="font-medium">{l.incoming||l.message}</p><p className="mt-0.5 truncate text-xs text-slate-500">↳ {l.reply}</p></li>))}
          {logs.length===0&&<li className="py-6 text-center text-sm text-slate-400">Belum ada aktivitas</li>}</ul></div></div></div>);
}
