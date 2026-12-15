import type {ReactNode} from 'react'
import {X} from 'lucide-react'
export default function Modal({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}){
 return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
  <div className="w-full max-w-lg rounded-3xl bg-white p-6" onClick={e=>e.stopPropagation()}>
   <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-black">{title}</h2><button onClick={onClose} aria-label="Tutup"><X/></button></div>{children}</div></div>}
