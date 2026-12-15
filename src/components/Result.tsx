import type {ReactNode} from 'react'
import {Printer,Download} from 'lucide-react'
import {evaluate,LEVELS} from '../lib/triage'
import type {Info} from '../lib/storage'
export default function Result({info,ans,children}:{info:Info;ans:Record<string,number>;children?:ReactNode}){
 const {level,reasons}=evaluate(ans),L=LEVELS[level]
 const exportJson=()=>{ // unduh hasil sebagai file JSON
  const b=new Blob([JSON.stringify({info,ans,level,reasons,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'})
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`pemeriksaan-ternakyuk-${Date.now()}.json`;a.click()}
 return <div className="space-y-5">
  <div className={`rounded-3xl border-2 p-6 ${L.cls}`}>
   <p className="text-sm font-semibold">Hasil penyaringan awal · {info.type} · {info.population} ekor · {info.age} minggu</p>
   <h2 className="mt-1 text-3xl font-black">{L.label}</h2>
   {reasons.length>0&&<ul className="mt-3 list-disc pl-5 text-sm">{reasons.map(r=><li key={r}>{r}</li>)}</ul>}
  </div>
  <div className="rounded-3xl border border-line bg-white p-6"><h3 className="font-bold">Arahan awal</h3>
   <ul className="mt-2 list-disc space-y-1 pl-5">{L.tips.map(t=><li key={t}>{t}</li>)}</ul></div>
  <p className="rounded-2xl bg-white p-4 text-sm text-mute border border-line">Hasil ini merupakan penyaringan awal berdasarkan jawaban pengguna, bukan diagnosis medis. Konsultasikan kondisi ternak kepada tenaga kesehatan hewan.</p>
  <div className="no-print flex flex-wrap gap-3">
   <button onClick={()=>window.print()} className="btn"><Printer size={18}/>Cetak</button>
   <button onClick={exportJson} className="btn"><Download size={18}/>Export JSON</button>{children}</div>
 </div>}
