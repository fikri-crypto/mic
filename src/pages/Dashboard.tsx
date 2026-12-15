import {Link} from 'react-router-dom'
import {Stethoscope,BookOpen,Users,HeartHandshake,Play} from 'lucide-react'
import {loadHistory,peek} from '../lib/storage'
import {LEVELS} from '../lib/triage'
import {ARTICLES} from '../data/articles'
import {SEED} from './Komunitas'
import {DATA} from './Mitra'
const acts=[[Stethoscope,'/cek','Cek Kondisi Ternak','Jawab 8 pertanyaan, dapatkan arahan awal.'],[BookOpen,'/edukasi','Baca Edukasi','Artikel kesehatan dan manajemen ternak.'],
 [Users,'/komunitas','Jelajahi Komunitas','Diskusi dan berbagi pengalaman.'],[HeartHandshake,'/mitra','Temukan Mitra','Direktori mitra (data simulasi).']] as const
export default function Dashboard(){
 const h=loadHistory()
 const stats=[['Artikel edukasi tersedia',ARTICLES.length],['Diskusi komunitas',peek('posts',SEED).length],['Simulasi pemeriksaan',h.length],['Info mitra (simulasi)',DATA.length]]
 return <div className="mx-auto max-w-5xl space-y-8">
  <div className="flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-3xl font-black text-brand-dark">Selamat Datang di TernakYuk!</h1>
   <p className="mt-2 text-mute">Kelola informasi, pelajari kesehatan ternak, dan temukan solusi untuk peternakan yang lebih baik.</p></div>
   <Link to="/" className="btn-primary"><Play size={18}/>Mulai Demo</Link></div>
  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([t,v])=><div key={t} className="rounded-2xl border border-line bg-white p-5"><p className="text-4xl font-black text-brand">{v}</p><p className="mt-1 text-sm font-semibold">{t}</p></div>)}</div>
  <p className="-mt-5 text-xs text-mute">Angka dihitung dari data lokal aplikasi (data demo), bukan jumlah peternak atau pengguna sebenarnya.</p>
  <div className="grid gap-4 md:grid-cols-2">{acts.map(([I,to,t,d],i)=><Link key={to} to={to} className={`rounded-3xl p-6 ${i===0?'bg-brand text-white hover:bg-brand-dark':'border border-line bg-white hover:bg-brand-light'}`}><I size={28} className={i===0?'':'text-brand'}/><p className="mt-3 text-xl font-black">{t}</p><p className={i===0?'text-white/80':'text-mute'}>{d}</p></Link>)}</div>
  <section><h2 className="mb-3 text-xl font-black">Aktivitas terbaru</h2>
   {h.length===0?<p className="rounded-2xl border border-dashed border-line bg-white p-6 text-mute">Belum ada simulasi pemeriksaan. Coba Cek Kondisi Ternak.</p>:
   <ul className="divide-y divide-line rounded-2xl border border-line bg-white">{h.slice(0,5).map(e=><li key={e.id} className="flex justify-between p-4"><span>{e.info.type} · {e.info.population} ekor</span><span className="font-bold">{LEVELS[e.level].label}</span></li>)}</ul>}</section></div>}
