'use client';
import {useEffect,useState} from 'react';
import {RefreshCw} from 'lucide-react';
import {getLogs} from '@/lib/api';
export default function Logs({notify}){
  const [rows,setRows]=useState([]);const [q,setQ]=useState('');const [load,setLoad]=useState(true);
  const fetchLogs=async()=>{setLoad(true);const r=await getLogs();setRows(r.data);setLoad(false);return r};
  useEffect(()=>{fetchLogs()},[]);
  const list=rows.filter(l=>JSON.stringify(l).toLowerCase().includes(q.toLowerCase()));
  return(<div className="space-y-4"><h2 className="text-xl font-bold">Live Logs</h2><div className="grid grid-cols-3 gap-3">{[["Total",rows.length],["Berhasil",rows.filter(l=>["success","Berhasil"].includes(l.status)).length],["Gagal",rows.filter(l=>!["success","Berhasil"].includes(l.status)).length]].map(([k,v])=>(<div key={k} className="card !p-3 text-center"><p className="text-xs text-slate-500">{k}</p><p className="text-xl font-bold text-violet-700">{v}</p></div>))}</div>
    <div className="card"><div className="mb-3 flex gap-2"><input className="inp" placeholder="Cari log..." value={q} onChange={e=>setQ(e.target.value)}/>
      <button className="btn" onClick={async()=>{const r=await fetchLogs();notify('Log diperbarui'+(r.mocked?' (mode demo)':''))}}><RefreshCw size={14} className={load?'animate-spin':''}/></button></div>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-xs text-slate-500"><tr>{['Waktu','Pengirim','Pesan Masuk','Balasan AI','Status'].map(h=><th key={h} className="p-2">{h}</th>)}</tr></thead>
        <tbody>{list.map(l=>(<tr key={l.id||l.time} className="border-t border-slate-100"><td className="whitespace-nowrap p-2">{l.time?new Date(l.time).toLocaleString('id-ID'):'-'}</td><td className="p-2">{l.from||l.sender}</td><td className="p-2">{l.incoming||l.message}</td><td className="max-w-xs truncate p-2">{l.reply}</td>
          <td className="p-2"><span className={`badge ${['success','Berhasil'].includes(l.status)?'bg-emerald-100 text-emerald-700':'bg-red-100 text-red-600'}`}>{['success','Berhasil'].includes(l.status)?'Berhasil':'Gagal'}</span></td></tr>))}
        {list.length===0&&<tr><td colSpan={5} className="p-4 text-center text-slate-400">Belum ada log</td></tr>}</tbody></table></div></div></div>);
}
