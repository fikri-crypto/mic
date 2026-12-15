import {useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {Heart,MessageCircle,Plus,ArrowLeft} from 'lucide-react'
import {ls,lsSet} from '../lib/storage'
import Modal from '../components/Modal'
import {toast} from '../lib/toast'
interface Post{id:string;user:string;farm:string;date:string;title:string;body:string;cat:string;likes:number;liked:boolean}
interface Cm{id:string;postId:string;user:string;date:string;text:string}
export const PCATS=['Kesehatan ayam','Pakan dan nutrisi','Manajemen kandang','Pengalaman peternak']
const P=(id:string,user:string,farm:string,date:string,cat:string,title:string,body:string,likes:number):Post=>({id,user,farm,date,cat,title,body,likes,liked:false})
// Semua data komunitas adalah SIMULASI, bukan percakapan nyata
export const SEED:Post[]=[
P('p1','Pak Demo A','Broiler','2026-12-10','Manajemen kandang','Bagaimana menjaga kualitas kandang saat musim hujan?','Alas kandang cepat lembap saat hujan. Adakah tips menjaganya tetap kering?',12),
P('p2','Bu Demo B','Petelur','2026-12-09','Kesehatan ayam','Apa yang perlu diperhatikan ketika ayam kehilangan nafsu makan?','Beberapa ayam saya makan lebih sedikit sejak kemarin. Apa saja yang sebaiknya saya cek lebih dulu?',9),
P('p3','Pak Demo C','Broiler','2026-12-08','Pakan dan nutrisi','Bagaimana cara mengatur manajemen pakan?','Saya sering bingung mengatur jadwal dan jumlah pakan. Bagaimana cara teman-teman?',7),
P('p4','Mas Demo D','Petelur','2026-12-07','Manajemen kandang','Tips menjaga kebersihan tempat minum ayam','Saya cuci tempat minum tiap pagi. Ada cara yang lebih praktis?',15),
P('p5','Bu Demo E','Broiler','2026-12-05','Pengalaman peternak','Pengalaman panen pertama, ini yang saya pelajari','Pencatatan harian ternyata sangat membantu saya memahami kondisi kandang.',20),
P('p6','Pak Demo F','Petelur','2026-12-03','Pakan dan nutrisi','Penyimpanan pakan agar tidak berjamur','Pakan saya sempat lembap. Bagaimana cara menyimpan yang benar?',6),
P('p7','Mas Demo G','Broiler','2026-12-01','Kesehatan ayam','Kapan sebaiknya menghubungi petugas kesehatan hewan?','Saya ragu kapan harus menghubungi petugas. Bagaimana pengalaman kalian?',11),
P('p8','Bu Demo H','Petelur','2026-11-28','Pengalaman peternak','Mencatat produksi telur harian','Saya pakai buku sederhana. Ada yang punya format catatan lain?',8)]
const CM:Cm[]=[{id:'c1',postId:'p1',user:'Mas Demo D',date:'2026-12-10',text:'Ventilasi yang baik dan alas yang rutin dibalik membantu di tempat saya.'},{id:'c2',postId:'p2',user:'Pak Demo A',date:'2026-12-09',text:'Cek dulu air minum dan pakannya, lalu pantau perkembangannya.'}]
const useStore=()=>{const [posts,sp]=useState(()=>ls<Post[]>('posts',SEED)),[cms,sc]=useState(()=>ls<Cm[]>('comments',CM))
 return {posts,cms,setPosts:(v:Post[])=>{lsSet('posts',v);sp(v)},setCms:(v:Cm[])=>{lsSet('comments',v);sc(v)}}}
const like=(st:ReturnType<typeof useStore>,id:string)=>st.setPosts(st.posts.map(p=>p.id===id?{...p,liked:!p.liked,likes:p.likes+(p.liked?-1:1)}:p))
export default function Komunitas(){
 const st=useStore(),[cat,setCat]=useState('Semua'),[open,setOpen]=useState(false),[f,setF]=useState({user:'',title:'',cat:PCATS[0],body:''}),[err,setErr]=useState('')
 const submit=()=>{if(!f.user.trim()||!f.title.trim()||f.body.trim().length<10)return setErr('Isi nama, judul, dan isi diskusi (minimal 10 karakter).')
  st.setPosts([{id:crypto.randomUUID(),user:f.user,farm:'Peternak',date:new Date().toISOString().slice(0,10),cat:f.cat,title:f.title,body:f.body,likes:0,liked:false},...st.posts])
  setOpen(false);setErr('');setF({user:'',title:'',cat:PCATS[0],body:''});toast('Diskusi berhasil dibuat')}
 const inp='mt-1 w-full rounded-xl border border-line px-3 py-2.5'
 return <div className="mx-auto max-w-3xl space-y-5"><div className="flex items-center justify-between"><h1 className="text-3xl font-black text-brand-dark">Komunitas Peternak</h1>
  <button className="btn-primary" onClick={()=>setOpen(true)}><Plus size={18}/>Buat Diskusi</button></div>
  <p className="text-xs text-mute">Seluruh diskusi awal adalah data simulasi, bukan percakapan nyata.</p>
  <div className="flex flex-wrap gap-2">{['Semua',...PCATS].map(c=><button key={c} onClick={()=>setCat(c)} className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${cat===c?'border-brand bg-brand text-white':'border-line bg-white'}`}>{c==='Semua'?'Semua diskusi':c}</button>)}</div>
  {st.posts.filter(p=>cat==='Semua'||p.cat===cat).map(p=><div key={p.id} className="rounded-2xl border border-line bg-white p-5">
   <p className="text-xs text-mute">{p.user} · {p.farm} · {p.date} · {p.cat}</p>
   <Link to={`/komunitas/${p.id}`} className="mt-1 block text-lg font-black hover:text-brand">{p.title}</Link><p className="mt-1 text-mute">{p.body}</p>
   <div className="mt-3 flex items-center gap-4 text-sm font-semibold"><button onClick={()=>like(st,p.id)} className="flex items-center gap-1"><Heart size={18} className={p.liked?'fill-red-500 text-red-500':''}/>{p.likes}</button>
    <span className="flex items-center gap-1"><MessageCircle size={18}/>{st.cms.filter(c=>c.postId===p.id).length}</span><Link to={`/komunitas/${p.id}`} className="ml-auto text-brand">Baca diskusi</Link></div></div>)}
  {open&&<Modal title="Buat Diskusi" onClose={()=>setOpen(false)}><div className="space-y-3">
   <label className="block font-semibold">Nama peternak<input className={inp} value={f.user} onChange={e=>setF({...f,user:e.target.value})}/></label>
   <label className="block font-semibold">Judul diskusi<input className={inp} value={f.title} onChange={e=>setF({...f,title:e.target.value})}/></label>
   <label className="block font-semibold">Kategori<select className={inp} value={f.cat} onChange={e=>setF({...f,cat:e.target.value})}>{PCATS.map(c=><option key={c}>{c}</option>)}</select></label>
   <label className="block font-semibold">Isi diskusi<textarea rows={4} className={inp} value={f.body} onChange={e=>setF({...f,body:e.target.value})}/></label>
   {err&&<p className="font-semibold text-red-700">{err}</p>}<button className="btn-primary" onClick={submit}>Kirim Diskusi</button></div></Modal>}</div>}
export function Diskusi(){
 const {id}=useParams(),st=useStore(),p=st.posts.find(x=>x.id===id),[u,setU]=useState(''),[t,setT]=useState('')
 if(!p)return <p>Diskusi tidak ditemukan. <Link to="/komunitas" className="font-bold text-brand">Kembali</Link></p>
 const add=()=>{if(!u.trim()||!t.trim())return toast('Isi nama dan komentar dulu');st.setCms([...st.cms,{id:crypto.randomUUID(),postId:p.id,user:u,date:new Date().toISOString().slice(0,10),text:t}]);setT('');toast('Komentar ditambahkan')}
 const cs=st.cms.filter(c=>c.postId===p.id)
 return <div className="mx-auto max-w-3xl space-y-5"><Link to="/komunitas" className="btn"><ArrowLeft size={16}/>Komunitas</Link>
  <div className="rounded-2xl border border-line bg-white p-6"><p className="text-xs text-mute">{p.user} · {p.farm} · {p.date} · {p.cat}</p><h1 className="mt-1 text-2xl font-black">{p.title}</h1><p className="mt-3 text-lg">{p.body}</p>
   <button className="btn mt-4" onClick={()=>like(st,p.id)}><Heart size={18} className={p.liked?'fill-red-500 text-red-500':''}/>{p.likes} suka</button></div>
  <h2 className="text-xl font-black">{cs.length} komentar</h2>
  {cs.length===0&&<p className="text-mute">Belum ada komentar. Jadilah yang pertama.</p>}
  {cs.map(c=><div key={c.id} className="rounded-2xl bg-white p-4 border border-line"><p className="text-xs text-mute">{c.user} · {c.date}</p><p>{c.text}</p></div>)}
  <div className="space-y-2 rounded-2xl bg-brand-light p-4"><input value={u} onChange={e=>setU(e.target.value)} placeholder="Nama Anda" className="w-full rounded-xl border border-line px-3 py-2.5"/>
   <textarea value={t} onChange={e=>setT(e.target.value)} placeholder="Tulis komentar..." rows={3} className="w-full rounded-xl border border-line px-3 py-2.5"/><button className="btn-primary" onClick={add}>Kirim Komentar</button></div></div>}
