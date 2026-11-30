'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {LayoutDashboard,Send,Bot,ScrollText,LogOut,MessageCircle} from 'lucide-react';
import Overview from '@/components/Overview';
import SendTab from '@/components/SendTab';
import AiSettings from '@/components/AiSettings';
import Logs from '@/components/Logs';
const TABS=[['overview','Overview',LayoutDashboard,Overview],['send','Kirim Pesan',Send,SendTab],['ai','Pengaturan AI',Bot,AiSettings],['logs','Live Logs',ScrollText,Logs]];
export default function Dashboard(){
  const r=useRouter();const [tab,setTab]=useState('overview');const [toast,setToast]=useState(null);
  const notify=(msg,type='ok')=>{setToast({msg,type});setTimeout(()=>setToast(null),3000)};
  const Cur=TABS.find(t=>t[0]===tab)[3];
  const out=async()=>{await fetch('/api/login',{method:'DELETE'});r.push('/login')};
  return(<div className="flex min-h-screen">
    <aside className="hidden w-60 shrink-0 flex-col border-r border-violet-100 bg-white p-4 md:flex">
      <div className="mb-6 flex items-center gap-2 font-bold text-violet-700"><span className="rounded-xl bg-violet-600 p-1.5 text-white"><MessageCircle size={16}/></span>Sapa AI</div>
      <nav className="flex-1 space-y-1">{TABS.map(([id,l,I])=>(<button key={id} onClick={()=>setTab(id)} className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm ${tab===id?'bg-violet-100 font-medium text-violet-700':'text-slate-600 hover:bg-violet-50'}`}><I size={16}/>{l}</button>))}</nav>
      <button onClick={out} className="btn2"><LogOut size={14}/>Keluar</button></aside>
    <main className="flex-1 p-4 pb-24 md:p-8"><div className="mx-auto max-w-6xl"><Cur notify={notify} go={setTab}/></div></main>
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-violet-100 bg-white p-2 md:hidden">
      {TABS.map(([id,l,I])=>(<button key={id} onClick={()=>setTab(id)} className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[11px] ${tab===id?'text-violet-700':'text-slate-500'}`}><I size={18}/>{l.split(' ')[0]}</button>))}
      <button onClick={out} className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] text-slate-500"><LogOut size={18}/>Keluar</button></nav>
    {toast&&<div className={`fixed right-4 top-4 z-50 rounded-xl px-4 py-2 text-sm text-white shadow-lg ${toast.type==='ok'?'bg-violet-600':'bg-red-500'}`}>{toast.msg}</div>}
  </div>);
}
