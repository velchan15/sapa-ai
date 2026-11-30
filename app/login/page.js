'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {Lock} from 'lucide-react';
export default function Login(){
  const r=useRouter();const [pin,setPin]=useState('');const [err,setErr]=useState('');const [load,setLoad]=useState(false);
  const go=async e=>{e.preventDefault();setLoad(true);setErr('');
    const res=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pin})});
    const d=await res.json().catch(()=>({}));if(res.ok)window.location.assign('/dashboard');else{setErr(d.error==='config'?'ADMIN_PIN / SESSION_SECRET belum terbaca. Cek .env.local lalu restart npm run dev.':'PIN salah');setLoad(false)}};
  return(<main className="grid min-h-screen place-items-center p-5"><form onSubmit={go} className="card w-full max-w-sm space-y-4 text-center">
    <div className="mx-auto w-fit rounded-2xl bg-violet-100 p-3 text-violet-600"><Lock/></div><h1 className="text-xl font-bold">Masuk ke Sapa AI</h1>
    <input type="password" autoFocus className="inp text-center tracking-widest" placeholder="PIN" value={pin} onChange={e=>setPin(e.target.value)}/>
    {err&&<p className="text-xs text-red-500">{err}</p>}<button className="btn w-full" disabled={!pin||load}>{load?'Memeriksa...':'Masuk'}</button></form></main>);
}
