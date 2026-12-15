// Logika penyaringan urgensi (rule-based). Semua aturan ada di file ini agar mudah diuji.
export type Level='LOW'|'MEDIUM'|'HIGH'
export interface Q{id:string;text:string;opts:{label:string;v:number}[]}
// v = tingkat keparahan jawaban (0 ringan, 2 berat)
const YN=[{label:'Tidak',v:0},{label:'Ya',v:2},{label:'Tidak yakin',v:1}]
export const QUESTIONS:Q[]=[
{id:'behavior',text:'Apakah ayam mengalami perubahan perilaku?',opts:[{label:'Tidak',v:0},{label:'Sedikit',v:1},{label:'Ya, cukup jelas',v:2}]},
{id:'appetite',text:'Apakah nafsu makan ayam menurun?',opts:[{label:'Tidak',v:0},{label:'Sedikit',v:1},{label:'Signifikan',v:2}]},
{id:'activity',text:'Apakah ada perubahan aktivitas atau pergerakan?',opts:[{label:'Normal',v:0},{label:'Kurang aktif',v:1},{label:'Sangat tidak aktif',v:2}]},
{id:'physical',text:'Apakah ada perubahan kondisi fisik?',opts:YN},
{id:'mortality',text:'Apakah ada peningkatan kematian ternak?',opts:[{label:'Tidak',v:0},{label:'Ada beberapa',v:1},{label:'Meningkat dari biasanya',v:2}]},
{id:'breathing',text:'Apakah ada gangguan pernapasan?',opts:YN},
{id:'duration',text:'Sejak kapan kondisi ini terjadi?',opts:[{label:'Kurang dari 24 jam',v:0},{label:'1–3 hari',v:1},{label:'Lebih dari 3 hari',v:2}]},
{id:'worsening',text:'Apakah kondisi semakin memburuk?',opts:YN}]
export const labelOf=(id:string,v:number)=>QUESTIONS.find(q=>q.id===id)?.opts.find(o=>o.v===v)?.label??'-'

export function evaluate(a:Record<string,number>){
 const high:string[]=[],med:string[]=[]
 const score=['behavior','appetite','activity','physical','breathing','mortality','worsening'].reduce((s,k)=>s+(a[k]??0),0)
 const sym=['behavior','appetite','activity'].some(k=>a[k]===2)
 // Indikator serius SELALU menentukan HIGH, skor rata-rata tidak bisa menurunkannya
 if(a.mortality===2)high.push('Kematian ternak meningkat dibanding biasanya')
 if(a.worsening===2)high.push('Kondisi ternak semakin memburuk')
 if(a.breathing===2&&sym)high.push('Gangguan pernapasan disertai perubahan jelas pada perilaku, nafsu makan, atau aktivitas')
 if(score>=10)high.push('Banyak indikator muncul bersamaan')
 if(a.mortality===1)med.push('Ada beberapa kematian ternak')
 if(a.breathing===2)med.push('Ada gangguan pernapasan')
 if(a.physical===2)med.push('Ada perubahan kondisi fisik')
 if(sym)med.push('Perubahan jelas pada perilaku, nafsu makan, atau aktivitas')
 if(a.duration===2&&score>=2)med.push('Kondisi berlangsung lebih dari 3 hari')
 if(score>=4)med.push('Beberapa indikator muncul bersamaan')
 const level:Level=high.length?'HIGH':med.length?'MEDIUM':'LOW'
 return {level,score,reasons:high.length?high:med}
}
export const LEVELS:Record<Level,{label:string;cls:string;tips:string[]}>={
LOW:{label:'URGENSI RENDAH',cls:'bg-brand-light border-brand text-brand-dark',tips:['Lanjutkan pemantauan harian.','Jaga kebersihan kandang.','Perhatikan asupan pakan dan air minum.','Baca artikel edukasi yang relevan.']},
MEDIUM:{label:'URGENSI SEDANG',cls:'bg-yellow-50 border-sun text-yellow-900',tips:['Lakukan pemantauan lebih dekat.','Catat perubahan kondisi ternak.','Evaluasi kondisi kandang dan manajemen pemeliharaan.','Pertimbangkan konsultasi dengan tenaga kesehatan hewan.']},
HIGH:{label:'URGENSI TINGGI',cls:'bg-red-50 border-red-500 text-red-800',tips:['Segera hubungi dokter hewan atau petugas kesehatan hewan.','Hindari memindahkan ternak tanpa arahan yang sesuai.','Batasi perpindahan orang dan peralatan antar-kandang.','Terapkan langkah biosekuriti sesuai arahan petugas.']}}
