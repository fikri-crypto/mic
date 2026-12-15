import {useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowLeft,ArrowRight,Save,RotateCcw,Pencil} from 'lucide-react'
import {QUESTIONS,evaluate,labelOf} from '../lib/triage'
import {saveExam} from '../lib/storage'
import type {Info} from '../lib/storage'
import Result from '../components/Result'
import {toast} from '../lib/toast'
const blank:Info={farm:'',type:'Broiler',population:'',age:'',city:''}
export default function Check(){
 // step: 0 intro, 1 info peternakan, 2 kondisi, 3 ringkasan, 4 hasil
 const [step,setStep]=useState(0),[info,setInfo]=useState<Info>(blank),[ans,setAns]=useState<Record<string,number>>({}),[err,setErr]=useState(''),[saved,setSaved]=useState(false)
 const set=(k:keyof Info,v:string)=>setInfo({...info,[k]:v})
 const go1=()=>{const p=Number(info.population),a=Number(info.age)
  if(!Number.isInteger(p)||p<=0)return setErr('Jumlah populasi harus berupa angka bulat lebih dari 0.')
  if(!(a>0&&a<=120))return setErr('Usia ayam harus antara 1 dan 120 minggu.')
  setErr('');setStep(2)}
 const go2=()=>{if(QUESTIONS.some(q=>ans[q.id]===undefined))return setErr('Mohon jawab semua pertanyaan.');setErr('');setStep(3)}
 const retry=()=>{setInfo(blank);setAns({});setSaved(false);setStep(1)}
 const save=()=>{saveExam(info,ans,evaluate(ans).level);setSaved(true);toast('Hasil disimpan ke riwayat')}
 const inp='mt-1 w-full rounded-xl border border-line bg-white px-4 py-3'
 return <div className="mx-auto max-w-3xl">
  {step===0&&<div className="rounded-3xl bg-white p-8 shadow-sm"><h1 className="text-3xl font-black text-brand-dark">Bagaimana Kondisi Ternak Anda?</h1>
   <p className="mt-3 text-mute">Jawab beberapa pertanyaan untuk membantu memahami kondisi ternak dan menentukan tingkat urgensi tindak lanjut.</p>
   <p className="mt-4 text-sm font-semibold">Estimasi waktu: sekitar 2 menit.</p>
   <p className="mt-2 rounded-xl bg-yellow-50 p-3 text-sm">Fitur ini bukan alat diagnosis.</p>
   <button className="btn-primary mt-6" onClick={()=>setStep(1)}>Mulai Pemeriksaan <ArrowRight size={18}/></button></div>}
  {step>=1&&step<=3&&<div className="mb-5 h-2 rounded-full bg-line"><div className="h-2 rounded-full bg-brand transition-all" style={{width:`${step*33.3}%`}}/></div>}
  {step===1&&<div className="space-y-4 rounded-3xl bg-white p-8"><h2 className="text-2xl font-black">Informasi Peternakan</h2>
   <label className="block font-semibold">Nama peternakan (opsional)<input className={inp} value={info.farm} onChange={e=>set('farm',e.target.value)}/></label>
   <div><p className="font-semibold">Jenis ayam</p><div className="mt-1 grid grid-cols-2 gap-3">{(['Broiler','Petelur'] as const).map(t=>
    <button key={t} onClick={()=>set('type',t)} className={`rounded-xl border-2 p-3 font-bold ${info.type===t?'border-brand bg-brand-light text-brand-dark':'border-line'}`}>{t}</button>)}</div></div>
   <div className="grid gap-4 sm:grid-cols-2">
    <label className="block font-semibold">Jumlah populasi (ekor)<input type="number" min="1" className={inp} value={info.population} onChange={e=>set('population',e.target.value)}/></label>
    <label className="block font-semibold">Usia ayam (minggu)<input type="number" min="1" className={inp} value={info.age} onChange={e=>set('age',e.target.value)}/></label></div>
   <label className="block font-semibold">Kabupaten/kota (opsional)<input className={inp} value={info.city} onChange={e=>set('city',e.target.value)}/></label>
   {err&&<p className="font-semibold text-red-700">{err}</p>}
   <div className="flex justify-between"><button className="btn" onClick={()=>{setErr('');setStep(0)}}><ArrowLeft size={18}/>Kembali</button><button className="btn-primary" onClick={go1}>Lanjut <ArrowRight size={18}/></button></div></div>}
  {step===2&&<div className="space-y-6 rounded-3xl bg-white p-8"><h2 className="text-2xl font-black">Kondisi Ayam</h2>
   {QUESTIONS.map(q=><div key={q.id}><p className="font-semibold">{q.text}</p>
    <div className="mt-2 grid gap-2 sm:grid-cols-3">{q.opts.map(o=><button key={o.label} onClick={()=>setAns({...ans,[q.id]:o.v})}
     className={`rounded-xl border-2 p-3 text-left font-semibold ${ans[q.id]===o.v?'border-brand bg-brand-light text-brand-dark':'border-line hover:border-brand/50'}`}>{o.label}</button>)}</div></div>)}
   {err&&<p className="font-semibold text-red-700">{err}</p>}
   <div className="flex justify-between"><button className="btn" onClick={()=>{setErr('');setStep(1)}}><ArrowLeft size={18}/>Kembali</button><button className="btn-primary" onClick={go2}>Lihat Ringkasan <ArrowRight size={18}/></button></div></div>}
  {step===3&&<div className="space-y-4 rounded-3xl bg-white p-8"><h2 className="text-2xl font-black">Ringkasan Jawaban</h2>
   <p className="text-sm text-mute">{info.farm||'Peternakan tanpa nama'} · {info.type} · {info.population} ekor · {info.age} minggu{info.city&&` · ${info.city}`}</p>
   <dl className="divide-y divide-line">{QUESTIONS.map(q=><div key={q.id} className="flex justify-between gap-4 py-2"><dt>{q.text}</dt><dd className="shrink-0 font-bold">{labelOf(q.id,ans[q.id])}</dd></div>)}</dl>
   <div className="flex flex-wrap justify-between gap-3"><button className="btn" onClick={()=>setStep(2)}><ArrowLeft size={18}/>Kembali</button>
    <button className="btn" onClick={()=>setStep(1)}><Pencil size={16}/>Ubah Jawaban</button><button className="btn-primary" onClick={()=>setStep(4)}>Lihat Hasil <ArrowRight size={18}/></button></div></div>}
  {step===4&&<Result info={info} ans={ans}>
   <button className="btn-primary" disabled={saved} onClick={save}><Save size={18}/>{saved?'Tersimpan':'Simpan ke Riwayat'}</button>
   <button className="btn" onClick={retry}><RotateCcw size={18}/>Periksa Ulang</button>
   <Link to="/riwayat" className="btn">Buka Riwayat</Link></Result>}</div>}
