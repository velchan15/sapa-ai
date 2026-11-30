import Link from 'next/link';
import {MessageCircle,QrCode,Sparkles,CalendarClock,Activity,ArrowRight} from 'lucide-react';
const F=[[QrCode,'Koneksi QR Real-time','Scan QR dan pantau status koneksi WhatsApp langsung dari dashboard.'],[Sparkles,'Smart AI Auto-Reply','Atur kepribadian bot lewat system prompt, balas chat otomatis 24/7.'],[CalendarClock,'Broadcast Grup Terjadwal','Kirim pesan ke grup atau nomor pribadi dengan konfirmasi anti salah target.'],[Activity,'Live Log','Pantau pesan masuk, balasan AI, dan status pengiriman secara langsung.']];
export default function Landing(){return(<div>
  <header className="mx-auto flex max-w-6xl items-center justify-between p-5"><div className="flex items-center gap-2 text-lg font-bold text-violet-700"><span className="rounded-xl bg-violet-600 p-1.5 text-white"><MessageCircle size={18}/></span>Sapa AI</div>
    <Link href="/login" className="btn2">Masuk</Link></header>
  <section className="mx-auto max-w-3xl px-5 py-20 text-center">
    <span className="badge bg-violet-100 text-violet-700">Asisten WhatsApp Otomatis berbasis AI</span>
    <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">Sapa pelanggan, <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">otomatis.</span></h1>
    <p className="mt-5 text-slate-600">Hubungkan nomor WhatsApp, atur kepribadian bot, dan biarkan AI menjawab chat kamu setiap saat.</p>
    <Link href="/dashboard" className="btn mt-8 !px-6 !py-3">Buka Dashboard <ArrowRight size={16}/></Link></section>
  <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-20 sm:grid-cols-2 lg:grid-cols-4">
    {F.map(([I,t,d])=>(<div key={t} className="card"><div className="mb-3 w-fit rounded-xl bg-violet-100 p-2 text-violet-600"><I size={20}/></div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div>))}</section>
  <footer className="pb-8 text-center text-xs text-slate-400">© 2026 Sapa AI</footer></div>);}
