export interface Article{id:string;title:string;cat:string;min:number;d:string;sum:string;body:string[];pts:string[]}
export const CATS=['Pencegahan penyakit','Nutrisi dan pakan','Kebersihan kandang','Manajemen pemeliharaan','Biosekuriti','Perawatan ayam']
// Konten bersifat edukasi umum, bukan diagnosis atau panduan obat
export const ARTICLES:Article[]=[
{id:'biosekuriti',title:'Mengenal Pentingnya Biosekuriti pada Peternakan Ayam',cat:'Biosekuriti',min:4,d:'2026-12-08',sum:'Langkah dasar menjaga agar penyakit tidak masuk dan menyebar di kandang.',
 body:['Biosekuriti adalah kebiasaan dan aturan untuk mencegah penyakit masuk, berpindah, dan keluar dari peternakan.','Penyebab penularan sering datang dari hal sehari-hari: sepatu, peralatan, kendaraan, dan orang yang keluar masuk kandang.'],
 pts:['Batasi orang yang masuk kandang.','Sediakan tempat cuci tangan dan alas kaki khusus.','Pisahkan peralatan antar-kandang.']},
{id:'kebersihan-kandang',title:'Cara Menjaga Kebersihan Kandang',cat:'Kebersihan kandang',min:4,d:'2026-12-06',sum:'Rutinitas kebersihan yang realistis untuk peternak skala kecil.',
 body:['Kandang yang bersih dan kering membantu ayam nyaman dan menekan risiko gangguan kesehatan.','Perhatikan alas kandang, sirkulasi udara, serta tempat pakan dan minum agar tidak lembap dan kotor.'],
 pts:['Ganti atau balik alas yang basah.','Bersihkan tempat pakan dan minum rutin.','Pastikan udara mengalir tanpa angin langsung ke ayam.']},
{id:'air-minum',title:'Pentingnya Kualitas Air Minum untuk Ayam',cat:'Nutrisi dan pakan',min:3,d:'2026-12-04',sum:'Air bersih dan tersedia terus adalah dasar kesehatan ternak.',
 body:['Ayam minum dalam jumlah besar dibanding pakannya, sehingga kualitas air sangat berpengaruh.','Tempat minum yang kotor atau berlumut bisa menjadi sumber masalah. Periksa ketersediaan dan kebersihannya setiap hari.'],
 pts:['Pastikan air selalu tersedia.','Cuci tempat minum secara berkala.','Perhatikan perubahan jumlah air yang diminum.']},
{id:'perilaku',title:'Mengenali Perubahan Perilaku pada Ayam',cat:'Perawatan ayam',min:3,d:'2026-12-02',sum:'Pengamatan harian membantu menangkap tanda awal masalah.',
 body:['Ayam yang sehat biasanya aktif, responsif, dan mau makan. Perubahan dari kebiasaan itu patut dicatat.','Contohnya ayam menyendiri, bulu kusam, atau nafsu makan turun. Ini bukan diagnosis, tetapi alasan untuk memantau lebih dekat.'],
 pts:['Amati ayam pada jam yang sama setiap hari.','Catat perubahan dan kapan mulai terjadi.','Konsultasikan ke tenaga kesehatan hewan bila memburuk.']},
{id:'pakan-broiler',title:'Manajemen Pakan untuk Ayam Broiler',cat:'Nutrisi dan pakan',min:5,d:'2026-11-29',sum:'Menyimpan dan memberi pakan dengan cara yang tepat.',
 body:['Pakan perlu disesuaikan dengan fase pertumbuhan dan disimpan di tempat kering agar tidak berjamur.','Catat konsumsi pakan harian. Penurunan yang tiba-tiba bisa menjadi tanda awal adanya masalah.'],
 pts:['Simpan pakan di tempat kering dan tertutup.','Gunakan pakan lama terlebih dahulu.','Catat konsumsi harian.']},
{id:'petelur',title:'Panduan Dasar Pemeliharaan Ayam Petelur',cat:'Manajemen pemeliharaan',min:5,d:'2026-11-25',sum:'Hal-hal pokok agar ayam petelur nyaman dan produktif.',
 body:['Ayam petelur dipelihara lebih lama, sehingga konsistensi pakan, air, dan kebersihan sangat penting.','Pantau produksi telur harian. Perubahan yang drastis dapat menjadi sinyal untuk memeriksa manajemen kandang.'],
 pts:['Jaga jadwal pakan dan air.','Catat produksi telur harian.','Sediakan tempat bertelur yang bersih.']},
{id:'persiapan-kandang',title:'Persiapan Kandang Sebelum Memasukkan Ayam Baru',cat:'Kebersihan kandang',min:4,d:'2026-11-20',sum:'Checklist sederhana sebelum DOC atau ayam baru datang.',
 body:['Kandang perlu dibersihkan menyeluruh dan dikeringkan sebelum ayam baru masuk.','Periksa peralatan, atap, ventilasi, serta tempat pakan dan minum agar siap dipakai.'],
 pts:['Bersihkan dan keringkan kandang.','Periksa atap dan ventilasi.','Siapkan pakan dan air bersih.']},
{id:'pemantauan',title:'Mengapa Pemantauan Kesehatan Ternak Penting?',cat:'Pencegahan penyakit',min:3,d:'2026-11-15',sum:'Mencegah lebih murah daripada mengobati.',
 body:['Pemantauan rutin membuat peternak tahu kondisi normal kandangnya, sehingga perubahan cepat terlihat.','Catatan kematian, konsumsi, dan perilaku membantu tenaga kesehatan hewan mengambil keputusan lebih tepat.'],
 pts:['Buat catatan harian sederhana.','Laporkan kematian yang meningkat segera.','Gunakan fitur Cek Kondisi Ternak sebagai penyaringan awal.']}]
