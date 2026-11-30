'use client';
import {useEffect,useState} from 'react';
import {Sparkles} from 'lucide-react';
import {getGroups,sendMessage} from '@/lib/api';
const TPL=['Halo! Ada yang bisa kami bantu? 😊','Pengingat: rapat besok pukul 09.00 WIB.','Terima kasih sudah menghubungi kami 🙏','Info terbaru sudah tersedia, silakan cek ya!'];
export default function SendTab({notify}){
  const [mode,setMode]=useState('private');const [number,setNumber]=useState('');const [groups,setGroups]=useState([]);
  const [q,setQ]=useState('');const [sel,setSel]=useState(null);const [text,setText]=useState('');const [ask,setAsk]=useState(false);const [busy,setBusy]=useState(false);
  useEffect(()=>{getGroups().then(r=>setGroups(r.data))},[]);
  const list=groups.filter(g=>(g.name||'').toLowerCase().includes(q.toLowerCase()));
  const to=mode==='private'?number:sel?.id;const label=mode==='private'?number:sel?.name;
  const go=async()=>{setAsk(false);setBusy(true);const r=await sendMessage({type:mode,to,message:text});
    notify('Pesan terkirim'+(r.mocked?' (mode demo)':''));setText('');setBusy(false)};
  return(<div className="space-y-4"><h2 className="text-xl font-bold">Kirim Pesan & Broadcast</h2>
    <div className="grid gap-4 lg:grid-cols-5"><div className="card space-y-3 lg:col-span-3">
      <div className="flex gap-2">{[['private','Nomor Pribadi'],['group','Grup WA']].map(([k,l])=>(<button key={k} onClick={()=>setMode(k)} className={mode===k?'btn':'btn2'}>{l}</button>))}</div>
      {mode==='private'?<input className="inp" placeholder="Nomor, contoh 6281234567890" value={number} onChange={e=>setNumber(e.target.value)}/>
      :<div><input className="inp" placeholder="Cari grup..." value={sel?sel.name:q} onChange={e=>{setSel(null);setQ(e.target.value)}}/>
        {!sel&&<div className="mt-1 max-h-40 overflow-y-auto rounded-xl border border-slate-200">{list.map(g=>(<button key={g.id} onClick={()=>setSel(g)} className="block w-full px-3 py-2 text-left text-sm hover:bg-violet-50">{g.name}</button>))}{list.length===0&&<p className="p-3 text-xs text-slate-400">Grup tidak ditemukan</p>}</div>}</div>}
      <textarea rows={5} className="inp" placeholder="Tulis pesan..." value={text} onChange={e=>setText(e.target.value)}/>
      <div className="flex flex-wrap gap-2">{TPL.map(t=>(<button key={t} onClick={()=>setText(t)} className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs text-violet-700 hover:bg-violet-100"><Sparkles size={10} className="mr-1 inline"/>{t.slice(0,26)}…</button>))}</div>
      <button className="btn" disabled={!to||!text||busy} onClick={()=>setAsk(true)}>Kirim Pesan</button></div>
    <div className="card lg:col-span-2"><h3 className="mb-3 text-sm font-semibold">Preview Pesan</h3>
      <div className="rounded-2xl bg-gradient-to-b from-violet-50 to-fuchsia-50 p-4"><p className="mb-2 text-xs text-slate-500">Ke: {label||'—'}</p>
        <div className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-violet-600 px-3 py-2 text-sm text-white">{text||'Pesanmu akan tampil di sini'}</div></div>
      <p className="mt-3 text-xs text-slate-500">Setiap pengiriman akan meminta konfirmasi dulu supaya tidak salah target.</p></div></div>
    {ask&&<div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4"><div className="card w-full max-w-sm space-y-3"><h3 className="font-semibold">Konfirmasi Pengiriman</h3>
      <p className="text-sm">Kirim ke <b>{label}</b>?</p><p className="rounded-xl bg-violet-50 p-3 text-sm">{text}</p>
      <div className="flex justify-end gap-2"><button className="btn2" onClick={()=>setAsk(false)}>Batal</button><button className="btn" onClick={go}>Ya, Kirim</button></div></div></div>}</div>);
}
