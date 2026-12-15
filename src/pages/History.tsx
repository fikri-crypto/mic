import {useState} from 'react'
import {Link} from 'react-router-dom'
import {Eye,Trash2} from 'lucide-react'
import {loadHistory,deleteExam} from '../lib/storage'
import {LEVELS} from '../lib/triage'
import Result from '../components/Result'
import {toast} from '../lib/toast'
export default function HistoryPage(){
 const [list,setList]=useState(loadHistory),[open,setOpen]=useState<string|null>(null)
 const del=(id:string)=>{if(confirm('Hapus riwayat ini?')){deleteExam(id);setList(loadHistory());toast('Riwayat dihapus')}}
 return <div className="mx-auto max-w-4xl space-y-5"><h1 className="text-3xl font-black text-brand-dark">Riwayat Pemeriksaan</h1>
  {list.length===0&&<div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-mute">Belum ada riwayat. <Link to="/cek" className="font-bold text-brand underline">Mulai pemeriksaan</Link></div>}
  {list.map(e=><div key={e.id} className="rounded-2xl border border-line bg-white p-5">
   <div className="flex flex-wrap items-center justify-between gap-3">
    <div><p className="font-bold">{new Date(e.date).toLocaleString('id-ID')}</p><p className="text-sm text-mute">{e.info.type} · {e.info.population} ekor · {LEVELS[e.level].label}</p></div>
    <div className="flex gap-2"><button className="btn" onClick={()=>setOpen(open===e.id?null:e.id)}><Eye size={16}/>{open===e.id?'Tutup':'Lihat detail'}</button>
     <button className="btn text-red-700" onClick={()=>del(e.id)}><Trash2 size={16}/>Hapus</button></div></div>
   {open===e.id&&<div className="mt-5"><Result info={e.info} ans={e.ans}/></div>}</div>)}</div>}
