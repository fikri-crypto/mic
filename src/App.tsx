import {useState} from 'react'
import {NavLink,Outlet,Route,Routes,useNavigate} from 'react-router-dom'
import {LayoutDashboard,Home,Stethoscope,History as Hist,Menu,X,RotateCcw,BookOpen,Users,HeartHandshake,Info} from 'lucide-react'
import Logo from './components/Logo'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Check from './pages/Check'
import Edukasi,{ArticleDetail} from './pages/Edukasi'
import Komunitas,{Diskusi} from './pages/Komunitas'
import Mitra from './pages/Mitra'
import Tentang from './pages/Tentang'
import Cari from './pages/Cari'
import HistoryPage from './pages/History'
import {resetDemo} from './lib/storage'

const NAV=[{to:'/dashboard',label:'Dashboard',Icon:LayoutDashboard},{to:'/',label:'Beranda',Icon:Home},
 {to:'/cek',label:'Cek Kondisi Ternak',Icon:Stethoscope},{to:'/riwayat',label:'Riwayat Pemeriksaan',Icon:Hist},{to:'/tentang',label:'Tentang Kami',Icon:Info}]

function Shell(){
 const [open,setOpen]=useState(false),nav=useNavigate()
 const reset=()=>{if(confirm('Reset data demo? Seluruh riwayat pemeriksaan akan dihapus.')){resetDemo();location.assign('/dashboard')}}
 return <div className="min-h-screen lg:flex">
  <button className="no-print fixed right-3 top-3 z-40 rounded-xl bg-white p-2 shadow lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X/>:<Menu/>}</button>
  <aside className={`no-print fixed inset-y-0 left-0 z-30 w-64 flex-col bg-brand-dark p-5 text-white lg:sticky lg:top-0 lg:h-screen lg:flex ${open?'flex':'hidden'}`}>
   <Logo light/>
   <nav className="mt-8 flex flex-col gap-1">{NAV.map(({to,label,Icon})=>
    <NavLink key={to} to={to} end onClick={()=>setOpen(false)} className={({isActive})=>`flex items-center gap-3 rounded-xl px-3 py-2.5 font-semibold ${isActive?'bg-white text-brand-dark':'text-white/80 hover:bg-white/10'}`}><Icon size={19}/>{label}</NavLink>)}</nav>
   <div className="mt-auto space-y-3">
    <p className="rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-sun">DEMO MODE – TernakYuk! Prototype</p>
    <button onClick={reset} className="flex w-full items-center gap-2 rounded-xl border border-white/30 px-3 py-2.5 text-sm font-semibold hover:bg-white/10"><RotateCcw size={16}/>Reset Demo</button></div>
  </aside>
  <main className="min-w-0 flex-1 p-5 pt-16 lg:p-10">
   <form className="no-print mx-auto mb-6 max-w-5xl" onSubmit={e=>{e.preventDefault();nav('/cari?q='+encodeURIComponent(String(new FormData(e.currentTarget).get('q')||'')))}}>
    <input name="q" placeholder="Cari artikel, diskusi, atau mitra..." className="w-full rounded-xl border border-line bg-white px-4 py-3"/></form><Outlet/></main></div>}

export default function App(){
 return <Routes>
  <Route path="/" element={<Landing/>}/>
  <Route element={<Shell/>}>
   <Route path="/dashboard" element={<Dashboard/>}/><Route path="/cek" element={<Check/>}/><Route path="/riwayat" element={<HistoryPage/>}/><Route path="/edukasi" element={<Edukasi/>}/><Route path="/edukasi/:id" element={<ArticleDetail/>}/><Route path="/komunitas" element={<Komunitas/>}/><Route path="/komunitas/:id" element={<Diskusi/>}/><Route path="/mitra" element={<Mitra/>}/><Route path="/tentang" element={<Tentang/>}/><Route path="/cari" element={<Cari/>}/></Route>
  <Route path="*" element={<Landing/>}/></Routes>}
