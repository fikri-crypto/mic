const misi=['Mempermudah akses edukasi peternakan.','Membantu peternak memahami tingkat urgensi permasalahan.','Membangun komunitas berbagi pengalaman.','Memperluas akses informasi tenaga kesehatan hewan.']
const nilai=['Accessible','Educational','Collaborative','Preventive']
export default function Tentang(){
 return <div className="mx-auto max-w-3xl space-y-8"><h1 className="text-3xl font-black text-brand-dark">Tentang TernakYuk!</h1>
  <section><h2 className="text-xl font-black">Our Story</h2><p className="mt-2 text-lg">TernakYuk! dikembangkan sebagai solusi digital untuk membantu peternak ayam memperoleh informasi dan arahan awal dalam menghadapi permasalahan kesehatan ternak.</p></section>
  <section><h2 className="text-xl font-black">Vision</h2><p className="mt-2 text-lg">Membangun ekosistem peternakan ayam yang lebih teredukasi, terhubung, dan responsif terhadap permasalahan kesehatan ternak.</p></section>
  <section><h2 className="text-xl font-black">Mission</h2><ul className="mt-2 list-disc pl-5 text-lg">{misi.map(m=><li key={m}>{m}</li>)}</ul></section>
  <section><h2 className="text-xl font-black">Our Value</h2><div className="mt-3 flex flex-wrap gap-3">{nilai.map(n=><span key={n} className="rounded-full bg-brand px-4 py-2 font-bold text-white">{n}</span>)}</div></section>
  <p className="rounded-xl bg-yellow-50 p-4 text-sm">TernakYuk! adalah prototype. Hasil penyaringan bukan diagnosis, dan seluruh data komunitas serta mitra adalah simulasi.</p></div>}
