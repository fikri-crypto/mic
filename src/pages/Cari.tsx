import {Link,useSearchParams} from 'react-router-dom'
import {ARTICLES} from '../data/articles'
import {SEED} from './Komunitas'
import {DATA} from './Mitra'
import {peek} from '../lib/storage'
export default function Cari(){
 const [sp]=useSearchParams(),q=(sp.get('q')||'').trim().toLowerCase()
 const has=(...t:string[])=>t.join(' ').toLowerCase().includes(q)
 const arts=q?ARTICLES.filter(a=>has(a.title,a.sum,a.cat)):[]
 const posts=q?peek('posts',SEED).filter(p=>has(p.title,p.body,p.cat)):[]
 const mitra=q?DATA.filter(m=>has(m.name,m.svc,m.area,m.cat)):[]
 const Sec=({t,items}:{t:string;items:{to:string;label:string}[]})=>items.length===0?null:<section><h2 className="mb-2 text-lg font-black">{t}</h2>
  <ul className="divide-y divide-line rounded-2xl border border-line bg-white">{items.map(i=><li key={i.to+i.label}><Link to={i.to} className="block p-4 font-semibold hover:text-brand">{i.label}</Link></li>)}</ul></section>
 return <div className="mx-auto max-w-3xl space-y-6"><h1 className="text-3xl font-black text-brand-dark">Hasil Pencarian</h1>
  {!q&&<p className="text-mute">Ketik kata kunci pada kolom pencarian di atas.</p>}
  {q&&arts.length+posts.length+mitra.length===0&&<p className="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-mute">Tidak ada hasil untuk “{sp.get('q')}”.</p>}
  <Sec t="Artikel edukasi" items={arts.map(a=>({to:`/edukasi/${a.id}`,label:a.title}))}/>
  <Sec t="Diskusi komunitas" items={posts.map(p=>({to:`/komunitas/${p.id}`,label:p.title}))}/>
  <Sec t="Mitra kesehatan hewan (simulasi)" items={mitra.map(m=>({to:'/mitra',label:`${m.name} · ${m.area}`}))}/></div>}
