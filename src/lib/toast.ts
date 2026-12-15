export function toast(msg:string){const d=document.createElement('div');d.textContent=msg
 d.className='no-print fixed bottom-5 right-5 z-50 rounded-xl bg-brand-dark px-4 py-3 text-white shadow-lg'
 document.body.appendChild(d);setTimeout(()=>d.remove(),2500)}
