import {useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {Bookmark,Search,Clock,ArrowLeft} from 'lucide-react'
import {ARTICLES,CATS} from '../data/articles'
import {ls,lsSet} from '../lib/storage'
// Bookmark disimpan di LocalStorage
function useMarks(){const [m,s]=useState<string[]>(()=>ls<string[]>('bookmarks',[]))
 return [m,(id:string)=>{const n=m.includes(id)?m.filter(x=>x!==id):[...m,id];lsSet('bookmarks',n);s(n)}] as const}
export default function Edukasi(){
 const [q,setQ]=useState(''),[cat,setCat]=useState('Semua'),[latest,setLatest]=useState(true),[marks,toggle]=useMarks()
 const list=ARTICLES.filter(a=>(cat==='Semua'||(cat==='Tersimpan'?marks.includes(a.id):a.cat===cat))&&(a.title+a.sum).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>latest?b.d.localeCompare(a.d):0)
 return <div className="mx-auto max-w-5xl space-y-5"><h1 className="text-3xl font-black text-brand-dark">Pusat Edukasi</h1>
  <div className="flex flex-wrap gap-3"><div className="relative min-w-60 flex-1"><Search size={18} className="absolute left-3 top-3.5 text-mute"/>
   <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari artikel..." className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-3"/></div>
   <button className="btn" onClick={()=>setLatest(!latest)}>{latest?'Terbaru dulu':'Urutan awal'}</button></div>
  <div className="flex flex-wrap gap-2">{['Semua','Tersimpan',...CATS].map(c=><button key={c} onClick={()=>setCat(c)} className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${cat===c?'border-brand bg-brand text-white':'border-line bg-white'}`}>{c}</button>)}</div>
  {list.length===0&&<p className="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-mute">Tidak ada artikel yang cocok.</p>}
  <div className="grid gap-4 md:grid-cols-2">{list.map(a=><article key={a.id} className="rounded-2xl border border-line bg-white p-5">
   <div className="flex justify-between"><span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-bold text-brand-dark">{a.cat}</span>
    <button onClick={()=>toggle(a.id)} aria-label="Bookmark"><Bookmark size={20} className={marks.includes(a.id)?'fill-sun text-sun':'text-mute'}/></button></div>
   <Link to={`/edukasi/${a.id}`} className="mt-3 block text-lg font-black hover:text-brand">{a.title}</Link>
   <p className="mt-1 text-sm text-mute">{a.sum}</p><p className="mt-3 flex items-center gap-1 text-xs text-mute"><Clock size={14}/>{a.min} menit baca</p></article>)}</div></div>}
export function ArticleDetail(){
 const {id}=useParams(),a=ARTICLES.find(x=>x.id===id),[marks,toggle]=useMarks()
 if(!a)return <p>Artikel tidak ditemukan. <Link to="/edukasi" className="font-bold text-brand">Kembali</Link></p>
 return <div className="mx-auto max-w-3xl space-y-5"><Link to="/edukasi" className="btn"><ArrowLeft size={16}/>Edukasi</Link>
  <p className="text-sm font-bold text-brand">{a.cat} · {a.min} menit baca</p><h1 className="text-3xl font-black text-brand-dark">{a.title}</h1>
  <button className="btn" onClick={()=>toggle(a.id)}><Bookmark size={16} className={marks.includes(a.id)?'fill-sun text-sun':''}/>{marks.includes(a.id)?'Tersimpan':'Simpan artikel'}</button>
  {a.body.map(p=><p key={p} className="text-lg leading-relaxed">{p}</p>)}
  <div className="rounded-2xl bg-brand-light p-5"><h2 className="font-black">Poin penting</h2><ul className="mt-2 list-disc pl-5">{a.pts.map(p=><li key={p}>{p}</li>)}</ul></div>
  <h2 className="pt-4 text-xl font-black">Artikel terkait</h2>
  <ul className="space-y-2">{ARTICLES.filter(x=>x.id!==a.id&&x.cat===a.cat||(x.id!==a.id&&x.d>a.d&&false)).concat(ARTICLES.filter(x=>x.id!==a.id&&x.cat!==a.cat)).slice(0,3).map(x=><li key={x.id}><Link to={`/edukasi/${x.id}`} className="font-bold text-brand hover:underline">{x.title}</Link></li>)}</ul></div>}
