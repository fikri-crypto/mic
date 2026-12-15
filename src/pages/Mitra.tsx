import {useState} from 'react'
import {Search,Phone,MapPin} from 'lucide-react'
import Modal from '../components/Modal'
interface M{id:string;name:string;cat:string;area:string;svc:string;desc:string;tel:string}
const KATS=['Dokter hewan','Petugas kesehatan hewan','Klinik hewan','Layanan konsultasi']
// PROFIL SIMULASI: bukan tenaga kesehatan atau kontak sebenarnya
export const DATA:M[]=[
{id:'m1',name:'Dokter Hewan Contoh 1',cat:KATS[0],area:'Malang',svc:'Pemeriksaan kesehatan unggas',desc:'Profil contoh untuk demonstrasi fitur direktori.',tel:'0800-0000-0001'},
{id:'m2',name:'Petugas Kesehatan Hewan Contoh 2',cat:KATS[1],area:'Blitar',svc:'Pendampingan peternak',desc:'Profil contoh yang menampilkan layanan pendampingan.',tel:'0800-0000-0002'},
{id:'m3',name:'Klinik Hewan Contoh 3',cat:KATS[2],area:'Surabaya',svc:'Klinik unggas dan ternak',desc:'Profil klinik fiktif untuk keperluan prototype.',tel:'0800-0000-0003'},
{id:'m4',name:'Layanan Konsultasi Contoh 4',cat:KATS[3],area:'Semarang',svc:'Konsultasi manajemen kandang',desc:'Profil layanan konsultasi fiktif untuk demonstrasi.',tel:'0800-0000-0004'},
{id:'m5',name:'Dokter Hewan Contoh 5',cat:KATS[0],area:'Bandung',svc:'Konsultasi kesehatan ternak',desc:'Profil contoh dengan wilayah layanan Jawa Barat.',tel:'0800-0000-0005'},
{id:'m6',name:'Klinik Hewan Contoh 6',cat:KATS[2],area:'Malang',svc:'Layanan kunjungan kandang',desc:'Profil klinik fiktif dengan layanan kunjungan.',tel:'0800-0000-0006'}]
export default function Mitra(){
 const [q,setQ]=useState(''),[area,setArea]=useState('Semua'),[cat,setCat]=useState('Semua'),[sel,setSel]=useState<M|null>(null),[call,setCall]=useState<M|null>(null)
 const list=DATA.filter(m=>(area==='Semua'||m.area===area)&&(cat==='Semua'||m.cat===cat)&&(m.name+m.svc).toLowerCase().includes(q.toLowerCase()))
 const sel2='rounded-xl border border-line bg-white px-3 py-3'
 return <div className="mx-auto max-w-5xl space-y-5"><h1 className="text-3xl font-black text-brand-dark">Mitra Kesehatan Hewan</h1>
  <p className="rounded-xl bg-yellow-50 p-3 text-sm font-semibold">DATA SIMULASI: seluruh profil dan kontak di bawah adalah contoh untuk demo, bukan tenaga kesehatan hewan yang benar-benar tersedia.</p>
  <div className="flex flex-wrap gap-3"><div className="relative min-w-60 flex-1"><Search size={18} className="absolute left-3 top-3.5 text-mute"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari mitra atau layanan..." className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-3"/></div>
   <select className={sel2} value={area} onChange={e=>setArea(e.target.value)}>{['Semua',...new Set(DATA.map(d=>d.area))].map(a=><option key={a}>{a}</option>)}</select>
   <select className={sel2} value={cat} onChange={e=>setCat(e.target.value)}>{['Semua',...KATS].map(a=><option key={a}>{a}</option>)}</select></div>
  {list.length===0&&<p className="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-mute">Tidak ada mitra yang cocok dengan filter.</p>}
  <div className="grid gap-4 md:grid-cols-2">{list.map(m=><div key={m.id} className="rounded-2xl border border-line bg-white p-5">
   <span className="rounded-full bg-sun/30 px-2.5 py-1 text-xs font-bold">Contoh · {m.cat}</span><h2 className="mt-2 text-lg font-black">{m.name}</h2>
   <p className="mt-1 flex items-center gap-1 text-sm text-mute"><MapPin size={14}/>{m.area} · {m.svc}</p>
   <div className="mt-4 flex gap-2"><button className="btn" onClick={()=>setSel(m)}>Lihat detail</button><button className="btn-primary" onClick={()=>setCall(m)}><Phone size={16}/>Hubungi</button></div></div>)}</div>
  {sel&&<Modal title={sel.name} onClose={()=>setSel(null)}><p className="text-sm font-bold text-brand">{sel.cat} · {sel.area}</p><p className="mt-2">{sel.desc}</p><p className="mt-2 text-sm">Layanan: {sel.svc}</p><p className="mt-3 rounded-xl bg-yellow-50 p-3 text-sm">Profil ini data simulasi.</p></Modal>}
  {call&&<Modal title={`Hubungi ${call.name}`} onClose={()=>setCall(null)}><p className="text-2xl font-black">{call.tel}</p><p className="mt-3 rounded-xl bg-yellow-50 p-3 text-sm">Nomor contoh, tidak terhubung ke siapa pun. Pada produk nyata, tombol ini akan membuka kontak mitra terverifikasi.</p></Modal>}</div>}
