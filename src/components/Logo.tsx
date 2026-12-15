export default function Logo({size=36,light=false}:{size?:number;light?:boolean}){
 return <span className="inline-flex items-center gap-2">
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill={light?'#EAF6ED':'#248B45'}/>
   <ellipse cx="22" cy="30" rx="12" ry="9" fill={light?'#155D35':'#fff'}/><circle cx="31" cy="19" r="6.5" fill={light?'#155D35':'#fff'}/>
   <path d="M29 11c1-3 3-3 4 0 1-3 4-2 3 1z" fill="#F4C542"/><path d="M37 19l5 2-5 2z" fill="#F4C542"/><circle cx="32.5" cy="18" r="1.2" fill={light?'#EAF6ED':'#155D35'}/></svg>
  <span className={`text-xl font-black tracking-tight ${light?'text-white':'text-brand'}`}>TERNAK<span className={light?'text-sun':'text-[#D69E00]'}>YUK!</span></span></span>}
