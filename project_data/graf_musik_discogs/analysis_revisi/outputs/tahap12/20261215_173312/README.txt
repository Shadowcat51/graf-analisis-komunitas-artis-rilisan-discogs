Atlas Musik
Versi: 20261215_173312

Isi:
data/     Dataset akhir, embedding, dan model rekomendasi.
tables/   Evaluasi final dan arsip tabel tahap sebelumnya.
figures/  Arsip gambar penelitian.
report/   Laporan HTML.
web/      Aplikasi Flask, HTML, CSS, JavaScript, dan Plotly lokal.

Menjalankan secara lokal setelah mengekstrak seluruh paket:
1. Pasang dependensi dari web/requirements.txt.
2. Jalankan: python web/app.py
3. Buka: http://127.0.0.1:8050

Metode rekomendasi pilihan validation: ItemCF.
Evaluasi utama: 200 validation,
500 test.

Graf 3D merupakan subset untuk visualisasi.
Koordinat graf tidak menyatakan jarak musikal.
Mode genre dan campuran belum memiliki evaluasi tersendiri.
Aplikasi menggunakan model train yang dievaluasi, tanpa retraining.
Laporan HTML masih memerlukan pembahasan dan referensi kelompok.
