# Graf Analisis Komunitas Artis Rilisan Discogs

Analisis jaringan ko-kemunculan artis pada rilisan kompilasi Discogs
untuk menemukan komunitas, mengidentifikasi artis penghubung, melacak
perubahan komposisi genre, dan menguji rekomendasi artis.

Versi hasil yang dirangkum: `20261216_135314`.

## Hasil utama

- Graf global memuat **44.778 artis** dan **828.905 edge**.
- LCC analisis memuat **40.753 artis**.
- Metode rekomendasi pilihan validation adalah **ItemCF**.
- Pada **500 kueri test**, metode terpilih memperoleh
  **Recall@10 13.40%**, **NDCG@10 0.0698**, dan
  **Recall@20 18.80%**.
- Sebanyak **71.20%** target test tersedia dalam katalog train.

Leiden memiliki modularitas rata-rata tertinggi pada tabel eksperimen ini, sebesar 0.7942. Kesimpulan tersebut berlaku untuk graf, parameter, dan run yang diuji. Modularitas saja belum cukup untuk menyatakan satu metode paling baik pada semua tujuan. Perbandingan juga perlu mempertimbangkan kestabilan antar-seed, jumlah komunitas, dan keselarasan dengan atribut genre.

Terdapat 6 garis keturunan komunitas yang teramati selama sedikitnya tiga snapshot. Sebanyak 5 garis keturunan memiliki lebih dari satu genre dominan sepanjang pengamatan. Pergantian genre dominan menunjukkan perubahan komposisi komunitas yang terlacak. Hasil ini belum membuktikan bahwa setiap artis berganti genre atau bahwa satu artis menyebabkan perubahan genre artis lain.

## Definisi graf

Node merepresentasikan artis. Edge merepresentasikan ko-kemunculan
dua artis pada rilisan kompilasi yang sama. Genre merupakan atribut
turunan metadata rilisan dan dapat bersifat multigenre.

Bobot count menggambarkan frekuensi ko-kemunculan. PPMI mengikuti
implementasi berbasis bobot pasangan dan strength node dalam notebook.
Hubungan ini belum membuktikan kolaborasi atau pengaruh kausal antarartis.

## Tahapan penelitian

| Tahap | Proses |
| --- | --- |
| 0 | Penetapan ruang lingkup dan rancangan eksperimen |
| 1 | Setup dan pembacaan data |
| 2 | Audit data |
| 3 | Pembersihan dan pembentukan profil genre |
| 4 | Pembentukan edge, graf global, dan snapshot |
| 5 | Statistik struktur dan centrality |
| 6 | Deteksi komunitas Louvain, Leiden, dan Infomap |
| 7 | Identifikasi artis penghubung |
| 8 | Embedding SVD dan DMoN |
| 9 | Pelacakan komunitas dan komposisi genre antar-snapshot |
| 10 | Uji sensitivitas |
| 11 | Evaluasi rekomendasi artis |
| 12 | Ekspor, dashboard, dan laporan |

Infomap menyediakan pembanding berbasis random walk. Embedding
analisis memakai SVD adjacency ternormalisasi; visualisasi t-SNE
mencakup subset artis. Perbandingan metode perlu dibaca sesuai
cakupan graf dan jumlah run pada tabel eksperimen.

## Perbandingan komunitas

| metode   | jumlah_run   | modularitas_mean   | modularitas_std   | NMI_genre_mean   | ARI_genre_mean   |
|:---------|:-------------|:-------------------|:------------------|:-----------------|:-----------------|
| DMoN     | 3            | 0.63245            | 0.0113            | 0.27024          | 0.11505          |
| Infomap  | 5            | 0.71951            | 0.0035            | 0.45136          | 0.09325          |
| Leiden   | 5            | 0.79417            | 0.00102           | 0.47119          | 0.21413          |
| Louvain  | 5            | 0.78896            | 0.0019            | 0.46393          | 0.20861          |

Modularitas mengukur kualitas pembagian menurut struktur graf.
NMI dan ARI genre membandingkan hasil dengan atribut genre turunan
rilisan. Genre tersebut bukan ground truth komunitas yang mutlak.

## Evaluasi rekomendasi

Pemilihan metode menggunakan NDCG@10 pada 200 kueri validation. Metode terpilih adalah ItemCF, dengan NDCG@10 validation sebesar 0.0863. Pada 500 kueri test, metode ini menghasilkan Recall@10 13.40%, NDCG@10 0.0698, dan Recall@20 18.80%. Metode tetap dipilih berdasarkan validation; hasil test digunakan untuk melaporkan kinerja, bukan memilih ulang metode.

| method               | recall@5   | ndcg@5   | recall@10   | ndcg@10   | recall@20   | ndcg@20   |
|:---------------------|:-----------|:---------|:------------|:----------|:------------|:----------|
| PersonalizedPageRank | 0.088      | 0.06173  | 0.116       | 0.07065   | 0.154       | 0.08021   |
| ItemCF               | 0.082      | 0.05291  | 0.134       | 0.06982   | 0.188       | 0.08344   |
| Embedding            | 0.038      | 0.02346  | 0.064       | 0.03201   | 0.096       | 0.04009   |
| Popularity           | 0.0        | 0.0      | 0.004       | 0.00138   | 0.008       | 0.00231   |

Setiap kueri menyembunyikan satu artis. Recall@K menyatakan proporsi
kueri yang berhasil menemukan target dalam K rekomendasi. NDCG@K
juga memperhitungkan posisi target.

Sebanyak 71.20% target test tersedia dalam katalog pelatihan. Proporsi warm-query adalah 70.80%, sedangkan proporsi fallback untuk ItemCF adalah 3.60%. Target di luar katalog tidak dapat ditemukan oleh sistem yang kandidat rekomendasinya hanya berasal dari katalog tersebut. Karena itu, hasil seluruh kueri dan hasil warm-query perlu dibaca bersama. Target di luar katalog tetap masuk evaluasi utama.

### Perbandingan berpasangan

| comparison                        | metric    | mean_difference   | ci95_lower   | ci95_upper   | interval_contains_zero   | n_queries   |
|:----------------------------------|:----------|:------------------|:-------------|:-------------|:-------------------------|:------------|
| ItemCF minus PersonalizedPageRank | recall@10 | 0.018             | -0.01        | 0.04609      | True                     | 500         |
| ItemCF minus PersonalizedPageRank | ndcg@10   | -0.00083          | -0.01783     | 0.01581      | True                     | 500         |

Pada recall@10, perbandingan ItemCF minus PersonalizedPageRank menghasilkan selisih rata-rata 0.0180, dengan interval bootstrap 95% [-0.0100, 0.0461]. Interval mencakup nol sehingga hasil ini belum mendukung kesimpulan adanya keunggulan yang jelas pada metrik tersebut.

Pada ndcg@10, perbandingan ItemCF minus PersonalizedPageRank menghasilkan selisih rata-rata -0.0008, dengan interval bootstrap 95% [-0.0178, 0.0158]. Interval mencakup nol sehingga hasil ini belum mendukung kesimpulan adanya keunggulan yang jelas pada metrik tersebut.

Skor rekomendasi merupakan nilai pemeringkatan, bukan probabilitas
kesukaan pengguna. Mode genre dan campuran pada dashboard merupakan
fitur eksplorasi yang belum dievaluasi secara terpisah.

## Dashboard

![Tampilan jaringan artis pada dashboard](assets/dashboard-jaringan.png)

![Tampilan dashboard pada layar ponsel](assets/dashboard-mobile.png)

Sampel tampilan: maksimal 400 artis dengan PageRank tertinggi dan 1500 edge PPMI tertinggi di antaranya. Bukan sampel representatif.

Posisi tiga dimensi merupakan tata letak visual graf, bukan ukuran
jarak musikal. Pratinjau di README berupa gambar. Dashboard interaktif
dijalankan melalui aplikasi Flask.

### Menjalankan dashboard secara lokal

Pasang Git LFS terlebih dahulu, kemudian unduh repository beserta
objek LFS:

```bash
git lfs install
git clone https://github.com/Shadowcat51/graf-analisis-komunitas-artis-rilisan-discogs.git
cd graf-analisis-komunitas-artis-rilisan-discogs
git lfs pull
```

Pada Windows PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dashboard.txt
.\.venv\Scripts\python.exe run_dashboard.py
```

Pada Linux atau macOS:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dashboard.txt
.venv/bin/python run_dashboard.py
```

Buka `http://127.0.0.1:8050` pada browser setelah server aktif.
Biarkan proses server berjalan selama dashboard digunakan.

## Grafik analisis

![Grafik analisis hasil-01](assets/hasil-01.png)

![Grafik analisis hasil-02](assets/hasil-02.png)

![Grafik analisis hasil-03](assets/hasil-03.png)

![Grafik analisis hasil-04](assets/hasil-04.png)

![Grafik analisis hasil-05](assets/hasil-05.png)

Grafik tambahan tersedia pada [galeri grafik](docs/GALERI_GRAFIK.md).

## Dokumentasi dan hasil lengkap

- [Pembahasan temuan](docs/HASIL_ANALISIS.md)
- [Indeks tabel penelitian](docs/INDEKS_TABEL.md)
- [Galeri grafik](docs/GALERI_GRAFIK.md)
- [Status notebook](docs/STATUS_NOTEBOOK.md)
- [Notebook penelitian](notebooks/Graf_project_fix.ipynb)
- [Inventaris file dari Google Drive](docs/file_inventory.csv)
- [Pengecualian file teknis](docs/technical_exclusions.csv)
- [Kamus data](project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/data/data_dictionary.csv)
- [Konfigurasi penelitian](project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/research_configuration.json)
- [Laporan HTML untuk diunduh dan dibuka](project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/report/laporan.html)
- [Manifest ekspor](project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/manifest.json)

## Struktur repository

```text
.
├── README.md
├── notebooks/
│   └── Graf_project_fix.ipynb
├── docs/
│   ├── HASIL_ANALISIS.md
│   ├── INDEKS_TABEL.md
│   ├── GALERI_GRAFIK.md
│   ├── STATUS_NOTEBOOK.md
│   └── file_inventory.csv
├── assets/
├── project_data/
│   └── graf_musik_discogs/
├── project_config.json
├── requirements-dashboard.txt
└── run_dashboard.py
```

Folder `project_data` mempertahankan susunan folder sumber Google Drive.
File besar dan artefak model dikelola melalui Git LFS sesuai konfigurasi
publikasi. Inventaris mencatat file yang disalin beserta checksum-nya.

## Status reproduksibilitas

Notebook yang diunggah masih menyimpan 3 output error. Berkas notebook dipertahankan sebagaimana diunggah. Dokumentasi ini menggunakan tabel hasil ekspor tahap 12 dan tidak menyatakan bahwa seluruh notebook telah berhasil dijalankan ulang secara berurutan.

Hasil penelitian dibaca dari ekspor tahap 12 yang disebutkan di atas.
Kode publikasi tidak menjalankan ulang seluruh analisis. Notebook
penelitian menggunakan jalur Google Drive yang perlu disesuaikan
jika analisis dijalankan pada lingkungan lain.

## Keterbatasan interpretasi

- Sampel rilisan Discogs dalam proyek ini tidak mewakili seluruh musik.
- Ko-kemunculan artis pada kompilasi belum membuktikan kolaborasi,
  pengaruh langsung, atau hubungan sebab-akibat.
- Genre merupakan atribut turunan metadata rilisan dan dapat bersifat
  multigenre. Genre dominan komunitas bukan label resmi seluruh anggotanya.
- Penyaringan edge mengurangi cakupan artis. Hasil pada komponen
  terbesar tidak otomatis berlaku untuk seluruh graf.
- Tahun edisi rilisan tidak selalu sama dengan tahun penciptaan musik.
- Lahir dan hilang berarti tidak ditemukan pasangan komunitas yang
  memenuhi ambang pencocokan. Hilang setelah snapshot terakhir belum
  dapat diamati.
- Evaluasi rekomendasi memakai satu pembagian kelompok rilisan.
  Evaluasi yang diperluas mempertahankan kueri awal sehingga bukan
  replikasi independen.
- Interval bootstrap menggambarkan variasi pada evaluasi yang tersedia;
  interval tersebut tidak mencakup variasi pelatihan pada pembagian baru.
- Mode rekomendasi genre dan campuran belum memiliki evaluasi tersendiri.
- Graf 3D hanya menampilkan subset. Koordinatnya bukan ukuran jarak musikal.


## Sumber data dan atribusi

Data penelitian berasal dari metadata rilisan Discogs yang dikumpulkan
melalui proses pengambilan data kelompok. Identitas sumber dan parameter
pengambilan mengikuti informasi provenance pada konfigurasi penelitian.

Lisensi kode dan ketentuan penggunaan data perlu dinyatakan secara
terpisah oleh pemilik repository. Publikasi repository tidak dengan
sendirinya mengubah ketentuan penggunaan data sumber.
