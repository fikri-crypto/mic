import type {Level} from './triage'
export interface Info{farm:string;type:'Broiler'|'Petelur';population:string;age:string;city:string}
export interface Exam{id:string;date:string;info:Info;ans:Record<string,number>;level:Level}
const KEY='ternakyuk:history'
export const loadHistory=():Exam[]=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
const put=(l:Exam[])=>localStorage.setItem(KEY,JSON.stringify(l))
export const saveExam=(info:Info,ans:Record<string,number>,level:Level)=>
 put([{id:crypto.randomUUID(),date:new Date().toISOString(),info,ans,level},...loadHistory()])
export const deleteExam=(id:string)=>put(loadHistory().filter(e=>e.id!==id))
// Hanya menghapus data aplikasi, bukan file proyek
export const resetDemo=()=>Object.keys(localStorage).filter(k=>k.startsWith('ternakyuk:')).forEach(k=>localStorage.removeItem(k))
// Baca data dari LocalStorage; jika belum ada, isi dengan data awal (seed)
export function ls<T>(key:string,seed:T):T{const k='ternakyuk:'+key;try{const v=localStorage.getItem(k);if(v)return JSON.parse(v)}catch{/* abaikan */}localStorage.setItem(k,JSON.stringify(seed));return seed}
export const lsSet=(key:string,v:unknown)=>localStorage.setItem('ternakyuk:'+key,JSON.stringify(v))
export function peek<T>(key:string,fallback:T):T{try{const v=localStorage.getItem('ternakyuk:'+key);return v?JSON.parse(v):fallback}catch{return fallback}}
