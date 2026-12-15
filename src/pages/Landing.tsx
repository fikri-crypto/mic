import {Link} from 'react-router-dom'
import {ArrowRight,BookOpen,ClipboardCheck,Users,Stethoscope} from 'lucide-react'
import Logo from '../components/Logo'
import {ARTICLES} from '../data/articles'
const problems=['Keterbatasan informasi kesehatan ternak.','Sulitnya memperoleh arahan awal ketika ayam mengalami masalah.','Terbatasnya akses informasi dan konsultasi tenaga kesehatan hewan.']
const solutions=[[BookOpen,'Edukasi kesehatan ternak'],[ClipboardCheck,'Kuesioner penyaringan urgensi'],[Users,'Komunitas peternak'],[Stethoscope,'Informasi mitra kesehatan hewan']] as const
const flow=['Peternak mengalami masalah','Mengakses TernakYuk!','Mengisi kuesioner','Mendapatkan arahan awal','Menghubungi tenaga kesehatan hewan jika diperlukan']
export default function Landing(){
 return <div>
  <header className="mx-auto flex max-w-6xl items-center justify-between p-5"><Logo/>
   <span className="hidden rounded-full bg-sun/30 px-3 py-1 text-xs font-bold sm:block">DEMO MODE – TernakYuk! Prototype</span><Link to="/dashboard" className="btn-primary">Masuk Aplikasi</Link></header>
  <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.2fr_1fr]">
   <div><h1 className="text-4xl font-black leading-tight text-brand-dark lg:text-6xl">Peternakan Lebih Sehat, Bersama TernakYuk!</h1>
    <p className="mt-5 max-w-xl text-lg text-mute">Temukan informasi kesehatan ternak, pelajari langkah pencegahan penyakit, dan terhubung dengan komunitas peternak dalam satu platform.</p>
    <div className="mt-8 flex flex-wrap gap-3"><Link to="/cek" className="btn-primary">Mulai Sekarang <ArrowRight size={18}/></Link><Link to="/edukasi" className="btn">Jelajahi Edukasi</Link></div></div>
   <div className="rounded-[2.5rem] bg-brand p-6 shadow-xl lg:rotate-2"><div className="rounded-3xl bg-white p-5">
    <p className="text-sm font-semibold text-mute">Contoh hasil pemeriksaan</p><p className="mt-1 text-2xl font-black text-red-700">URGENSI TINGGI</p>
    <p className="mt-2 text-sm">Kematian ternak meningkat dibanding biasanya.</p><p className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">Segera hubungi dokter hewan atau petugas kesehatan hewan.</p></div></div>
  </section>
  <section className="bg-white py-14"><div className="mx-auto max-w-6xl px-5"><h2 className="text-2xl font-black">Masalah yang sering dihadapi peternak</h2>
   <div className="mt-6 grid gap-4 md:grid-cols-3">{problems.map(p=><p key={p} className="rounded-2xl bg-paper p-5 font-semibold">{p}</p>)}</div></div></section>
  <section className="mx-auto max-w-6xl px-5 py-14"><h2 className="text-2xl font-black">Solusi TernakYuk!</h2>
   <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{solutions.map(([I,t])=><div key={t} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-5 font-bold"><I className="text-brand"/>{t}</div>)}</div></section>
  <section className="bg-brand-light py-14"><div className="mx-auto max-w-6xl px-5"><h2 className="text-2xl font-black">Cara kerjanya</h2>
   <ol className="mt-6 grid gap-3 md:grid-cols-5">{flow.map((f,i)=><li key={f} className="rounded-2xl bg-white p-4 text-sm font-semibold"><span className="mb-2 block text-2xl font-black text-brand">{i+1}</span>{f}</li>)}</ol></div></section>
  <section className="mx-auto max-w-6xl px-5 py-14"><h2 className="text-2xl font-black">Artikel edukasi terbaru</h2>
   <div className="mt-6 grid gap-4 md:grid-cols-3">{[...ARTICLES].sort((a,b)=>b.d.localeCompare(a.d)).slice(0,3).map(a=><Link key={a.id} to={`/edukasi/${a.id}`} className="rounded-2xl border border-line bg-white p-5 hover:border-brand"><p className="text-xs font-bold text-brand">{a.cat}</p><p className="mt-2 font-black">{a.title}</p><p className="mt-1 text-sm text-mute">{a.sum}</p></Link>)}</div></section>
  <section className="mx-auto max-w-6xl px-5 py-16 text-center"><h2 className="text-3xl font-black text-brand-dark">Mulai Langkah Kecil untuk Peternakan yang Lebih Sehat.</h2>
   <Link to="/cek" className="btn-primary mt-6">Cek Kondisi Ternak <ArrowRight size={18}/></Link></section></div>}
