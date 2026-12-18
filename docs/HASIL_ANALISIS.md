# Temuan analisis

Dokumen ini merangkum hasil ekspor `20261216_135314`. Angka dan tabel dibaca dari berkas hasil penelitian. Pembahasan akademik, identitas anggota kelompok, dan referensi ilmiah tetap perlu dilengkapi oleh kelompok.

## Tujuan dan definisi

Proyek menganalisis jaringan ko-kemunculan artis pada rilisan kompilasi Discogs, membandingkan komunitas, mengidentifikasi artis penghubung, melacak perubahan komposisi genre, dan menguji rekomendasi untuk melengkapi kumpulan artis.

Node merepresentasikan artis. Edge menghubungkan dua artis yang muncul pada kompilasi yang sama. Genre disimpan sebagai atribut. Bobot count dan PPMI dipakai sesuai rancangan graf; PPMI dalam implementasi ini dihitung dari bobot pasangan dan strength node.

## Data setelah pembersihan

Jumlah artis, rilisan, dan relasi memiliki satuan berbeda. Satu artis dapat muncul pada banyak rilisan, sehingga jumlah relasi tidak dapat dibaca sebagai jumlah artis unik.

Sumber: [stage3_summary.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/archive/tahap3/stage3_summary.csv).

| keluaran                              | jumlah   |
|:--------------------------------------|:---------|
| Artis bersih                          | 165201   |
| Rilisan bersih                        | 20661    |
| Relasi bersih                         | 517353   |
| Rilisan kandidat graf                 | 19993    |
| Artis kandidat graf                   | 152060   |
| Artis dengan profil genre             | 165201   |
| Artis dengan genre seri               | 63049    |
| Artis tanpa bukti genre dalam cakupan | 0        |

## Cakupan pembentukan graf

Ringkasan dashboard mencatat 44.778 node dan 828.905 edge pada graf global, dengan 40.753 artis pada LCC analisis. LCC adalah komponen terhubung terbesar. Tabel cakupan menunjukkan bagian data yang tetap terwakili setelah penyaringan.

Sumber: [graph_coverage.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/archive/tahap4/graph_coverage.csv).

| graf          | node   | edge   | kepadatan   | rata2_derajat   | komponen   | LCC_node   | LCC_persen_node   | artis_kandidat   | persen_artis_kandidat_masuk_graf   |
|:--------------|:-------|:-------|:------------|:----------------|:-----------|:-----------|:------------------|:-----------------|:-----------------------------------|
| global        | 44778  | 828905 | 0.00083     | 37.02287        | 981        | 40753      | 0.91011           | 152060           | 0.29448                            |
| snapshot 2000 | 6266   | 52021  | 0.00265     | 16.60421        | 201        | 5264       | 0.84009           | 25854            | 0.24236                            |
| snapshot 2003 | 6025   | 50482  | 0.00278     | 16.75751        | 231        | 5035       | 0.83568           | 27143            | 0.22197                            |
| snapshot 2006 | 6812   | 59113  | 0.00255     | 17.35555        | 245        | 5580       | 0.81914           | 30042            | 0.22675                            |
| snapshot 2009 | 6895   | 77504  | 0.00326     | 22.48122        | 230        | 5666       | 0.82175           | 30779            | 0.22402                            |
| snapshot 2012 | 6696   | 74300  | 0.00331     | 22.19235        | 248        | 5461       | 0.81556           | 31556            | 0.21219                            |
| snapshot 2015 | 5747   | 80368  | 0.00487     | 27.96868        | 221        | 4818       | 0.83835           | 28314            | 0.20297                            |
| snapshot 2018 | 5386   | 63449  | 0.00438     | 23.56071        | 231        | 4115       | 0.76402           | 27989            | 0.19243                            |
| snapshot 2021 | 5423   | 72839  | 0.00495     | 26.86299        | 223        | 4001       | 0.73778           | 27603            | 0.19646                            |
| snapshot 2024 | 4506   | 66776  | 0.00658     | 29.6387         | 207        | 2985       | 0.66245           | 27718            | 0.16257                            |

## Struktur jaringan

Degree menghitung banyaknya tetangga artis, sedangkan strength menjumlahkan bobot hubungan. PageRank mengukur kedudukan struktural dalam jaringan. Nilai centrality yang tinggi tidak langsung menunjukkan pengaruh artistik atau popularitas di luar data penelitian.

Sumber: [structure_stats.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/archive/tahap5/structure_stats.csv).

| graf          | node   | edge   | kepadatan   | derajat_rata2   | derajat_median   | derajat_maks   | node_terisolasi   | komponen   | LCC_node   | LCC_persen_node   | LCC_edge   | klaster_rata2   | transitivitas   | assortativity_derajat   | jarak_rata2_LCC_perkiraan   | diameter_LCC_batas_bawah   |
|:--------------|:-------|:-------|:------------|:----------------|:-----------------|:---------------|:------------------|:-----------|:-----------|:------------------|:-----------|:----------------|:----------------|:------------------------|:----------------------------|:---------------------------|
| global        | 44778  | 828905 | 0.00083     | 37.02287        | 13.0             | 1868           | 0                 | 981        | 40753      | 0.91011           | 817088     | 0.6692          | 0.26468         | 0.15548                 | 4.54696                     | 16                         |
| snapshot 2000 | 6266   | 52021  | 0.00265     | 16.60421        | 8.0              | 263            | 0                 | 201        | 5264       | 0.84009           | 48864      | 0.65728         | 0.44514         | 0.24769                 | 4.88117                     | 17                         |
| snapshot 2003 | 6025   | 50482  | 0.00278     | 16.75751        | 8.0              | 225            | 0                 | 231        | 5035       | 0.83568           | 47727      | 0.64521         | 0.41138         | 0.1767                  | 4.6604                      | 13                         |
| snapshot 2006 | 6812   | 59113  | 0.00255     | 17.35555        | 9.0              | 352            | 0                 | 245        | 5580       | 0.81914           | 53294      | 0.674           | 0.43906         | 0.18233                 | 4.96709                     | 13                         |
| snapshot 2009 | 6895   | 77504  | 0.00326     | 22.48122        | 11.0             | 544            | 0                 | 230        | 5666       | 0.82175           | 72434      | 0.68032         | 0.35055         | 0.10088                 | 4.62774                     | 16                         |
| snapshot 2012 | 6696   | 74300  | 0.00331     | 22.19235        | 11.0             | 530            | 0                 | 248        | 5461       | 0.81556           | 69695      | 0.68342         | 0.37235         | 0.18092                 | 4.57738                     | 17                         |
| snapshot 2015 | 5747   | 80368  | 0.00487     | 27.96868        | 12.0             | 471            | 0                 | 221        | 4818       | 0.83835           | 77786      | 0.69256         | 0.39356         | 0.18457                 | 4.25976                     | 15                         |
| snapshot 2018 | 5386   | 63449  | 0.00438     | 23.56071        | 12.0             | 503            | 0                 | 231        | 4115       | 0.76402           | 57582      | 0.71566         | 0.41572         | 0.25073                 | 4.67674                     | 14                         |
| snapshot 2021 | 5423   | 72839  | 0.00495     | 26.86299        | 13.0             | 647            | 0                 | 223        | 4001       | 0.73778           | 63722      | 0.72733         | 0.41838         | 0.17862                 | 4.06234                     | 12                         |
| snapshot 2024 | 4506   | 66776  | 0.00658     | 29.6387         | 14.0             | 520            | 0                 | 207        | 2985       | 0.66245           | 56922      | 0.74608         | 0.46198         | 0.16681                 | 3.7868                      | 12                         |

## Perbandingan metode komunitas

Leiden memiliki modularitas rata-rata tertinggi pada tabel eksperimen ini, sebesar 0.7942. Kesimpulan tersebut berlaku untuk graf, parameter, dan run yang diuji. Modularitas saja belum cukup untuk menyatakan satu metode paling baik pada semua tujuan. Perbandingan juga perlu mempertimbangkan kestabilan antar-seed, jumlah komunitas, dan keselarasan dengan atribut genre. Louvain dan Leiden memakai struktur graf. Infomap memakai aliran random walk. DMoN mempelajari pembagian komunitas dari graf dan fitur yang digunakan dalam eksperimen.

Sumber: [community_summary_final.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/community_summary_final.csv).

| metode   | jumlah_run   | modularitas_mean   | modularitas_std   | NMI_genre_mean   | ARI_genre_mean   |
|:---------|:-------------|:-------------------|:------------------|:-----------------|:-----------------|
| DMoN     | 3            | 0.63245            | 0.0113            | 0.27024          | 0.11505          |
| Infomap  | 5            | 0.71951            | 0.0035            | 0.45136          | 0.09325          |
| Leiden   | 5            | 0.79417            | 0.00102           | 0.47119          | 0.21413          |
| Louvain  | 5            | 0.78896            | 0.0019            | 0.46393          | 0.20861          |

## Kestabilan antar-seed

Kemiripan partisi antar-run menunjukkan seberapa konsisten hasil ketika seed berubah. Kestabilan yang tinggi tidak otomatis berarti komunitas sesuai dengan kebenaran musikal. Jumlah run setiap metode juga perlu diperhatikan.

Sumber: [seed_stability.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/archive/tahap8/seed_stability.csv).

| metode   | jumlah_run   | NMI_antar_seed_mean   | NMI_antar_seed_min   |
|:---------|:-------------|:----------------------|:---------------------|
| Louvain  | 5            | 0.84868               | 0.81868              |
| Leiden   | 5            | 0.89957               | 0.87004              |
| Infomap  | 5            | 0.94392               | 0.93539              |
| DMoN     | 3            | 0.54059               | 0.5114               |

## Perubahan komunitas dan komposisi genre

Terdapat 6 garis keturunan komunitas yang teramati selama sedikitnya tiga snapshot. Sebanyak 5 garis keturunan memiliki lebih dari satu genre dominan sepanjang pengamatan. Pergantian genre dominan menunjukkan perubahan komposisi komunitas yang terlacak. Hasil ini belum membuktikan bahwa setiap artis berganti genre atau bahwa satu artis menyebabkan perubahan genre artis lain.

Sumber: [ringkasan_lineage.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/archive/tahap9/ringkasan_lineage.csv).

| lineage   | mulai   | akhir   | jumlah_snapshot   | ukuran_rata2   | genre_berurutan                                                                   | jumlah_genre_dominan_berbeda   | artis_sentral_awal                                                 | genre_bergeser   |
|:----------|:--------|:--------|:------------------|:---------------|:----------------------------------------------------------------------------------|:-------------------------------|:-------------------------------------------------------------------|:-----------------|
| 2         | 2000    | 2024    | 9                 | 349.66667      | Reggae → Reggae → Reggae → Reggae → Reggae → Reggae → Reggae → Reggae → Reggae    | 1                              | Ken Boothe; The Maytals; Derrick Morgan                            | False            |
| 5         | 2000    | 2018    | 7                 | 137.57143      | Classical → Classical → Classical → Classical → Classical → Classical → Classical | 1                              | Moby; Clannad; Groove Armada                                       | False            |
| 76        | 2009    | 2024    | 6                 | 449.5          | Pop → Pop → Pop → Pop → Rock → Pop                                                | 2                              | The Human League; David Bowie; Simple Minds                        | True             |
| 98        | 2012    | 2024    | 5                 | 717.4          | Pop → Pop → Pop → Electronic → Pop                                                | 2                              | Pitbull; Avicii; Calvin Harris                                     | True             |
| 8         | 2000    | 2006    | 3                 | 252.33333      | Hip Hop → Hip Hop → Hip Hop                                                       | 1                              | Snoop Dogg; A Tribe Called Quest; The 2 Live Crew                  | False            |
| 107       | 2012    | 2018    | 3                 | 54.0           | Pop → Pop → Pop                                                                   | 1                              | Serge Gainsbourg; Art Blakey & The Jazz Messengers; Juliette Gréco | False            |
| 45        | 2006    | 2009    | 2                 | 808.5          | Pop → Pop                                                                         | 1                              | Bob Sinclar; Rihanna; Timbaland                                    | False            |
| 72        | 2009    | 2012    | 2                 | 654.5          | Pop → Pop                                                                         | 1                              | Elvis Presley; Johnny Cash; Chuck Berry                            | False            |
| 28        | 2003    | 2006    | 2                 | 592.5          | Pop → Pop                                                                         | 1                              | Kylie Minogue; Oasis; Queen                                        | False            |
| 29        | 2003    | 2006    | 2                 | 489.5          | Blues → Funk / Soul                                                               | 2                              | Muddy Waters; Big Joe Turner; Leadbelly                            | True             |
| 174       | 2021    | 2024    | 2                 | 357.0          | Funk / Soul → Rock                                                                | 2                              | Elvis Presley; Nina Simone; Aretha Franklin                        | True             |
| 30        | 2003    | 2006    | 2                 | 348.5          | Folk, World, & Country → Folk, World, & Country                                   | 1                              | Nat King Cole; Dean Martin; Bing Crosby                            | False            |
| 1         | 2000    | 2003    | 2                 | 335.5          | Funk / Soul → Funk / Soul                                                         | 1                              | Marvin Gaye; Luther Vandross; Kool & The Gang                      | False            |
| 31        | 2003    | 2006    | 2                 | 325.0          | Latin → Electronic                                                                | 2                              | Zuco 103; Jorge Ben; Astrud Gilberto                               | True             |
| 4         | 2000    | 2003    | 2                 | 295.0          | Jazz → Jazz                                                                       | 1                              | Ella Fitzgerald; Miles Davis; Sarah Vaughan                        | False            |
| 102       | 2012    | 2015    | 2                 | 218.5          | Hip Hop → Hip Hop                                                                 | 1                              | Run-DMC; Jay-Z; Soul II Soul                                       | False            |
| 47        | 2006    | 2009    | 2                 | 212.0          | Jazz → Jazz                                                                       | 1                              | Nina Simone; Cannonball Adderley; Stan Getz                        | False            |
| 152       | 2018    | 2021    | 2                 | 206.0          | Hip Hop → Hip Hop                                                                 | 1                              | ASO; Philanthrope; g mills                                         | False            |
| 15        | 2000    | 2003    | 2                 | 130.5          | Pop → Pop                                                                         | 1                              | Boudewijn de Groot; Liesbeth List; Ramses Shaffy                   | False            |
| 14        | 2000    | 2003    | 2                 | 119.5          | Pop → Pop                                                                         | 1                              | Cliff Richard; ABBA; Lenny Kuhr                                    | False            |
| 16        | 2000    | 2003    | 2                 | 101.0          | Reggae → Reggae                                                                   | 1                              | Capleton; Elephant Man; Beenie Man                                 | False            |
| 94        | 2009    | 2012    | 2                 | 37.0           | Folk, World, & Country → Folk, World, & Country                                   | 1                              | Keith Urban; George Strait; Kenny Chesney                          | False            |
| 125       | 2015    | 2015    | 1                 | 686.0          | Pop                                                                               | 1                              | Johnny Cash; The Beach Boys; Elvis Presley                         | False            |
| 0         | 2000    | 2000    | 1                 | 639.0          | Pop                                                                               | 1                              | Robbie Williams; Britney Spears; Destiny's Child                   | False            |
| 73        | 2009    | 2009    | 1                 | 478.0          | Funk / Soul                                                                       | 1                              | Aretha Franklin; Earth, Wind & Fire; The O'Jays                    | False            |

Menampilkan 25 dari 206 baris. Buka berkas sumber untuk melihat seluruh hasil.

## Uji sensitivitas

Uji ini membandingkan hasil ketika pilihan parameter atau konstruksi graf berubah. Kemiripan yang tinggi mendukung ketahanan pada skenario yang diuji. Kesimpulan tersebut tidak mencakup semua kemungkinan parameter atau dataset.

Sumber: [ringkasan_kestabilan.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/archive/tahap10/ringkasan_kestabilan.csv).

| temuan                    | uji                     | ukuran               | nilai   | kesimpulan                              |
|:--------------------------|:------------------------|:---------------------|:--------|:----------------------------------------|
| Partisi komunitas         | bobot=cosine            | NMI vs utama         | 0.86933 | stabil                                  |
| Partisi komunitas         | bobot=count             | NMI vs utama         | 0.86414 | stabil                                  |
| Partisi komunitas         | resolusi=0.5            | NMI vs utama         | 0.80971 | stabil                                  |
| Partisi komunitas         | resolusi=1.5            | NMI vs utama         | 0.87165 | stabil                                  |
| Partisi komunitas         | resolusi=2.0            | NMI vs utama         | 0.85964 | stabil                                  |
| Partisi komunitas         | count>=3                | NMI vs utama         | 0.8277  | stabil                                  |
| Partisi komunitas         | dedup edisi             | NMI vs utama         | 0.8789  | stabil                                  |
| Partisi komunitas         | max_artists=50          | NMI vs utama         | 0.81783 | stabil                                  |
| Partisi komunitas         | max_artists=120         | NMI vs utama         | 0.8635  | stabil                                  |
| Peringkat penghubung      | bobot=cosine            | Spearman P           | 0.90924 | stabil                                  |
| Peringkat penghubung      | bobot=count             | Spearman P           | 0.88212 | stabil                                  |
| Peringkat penghubung      | resolusi=0.5            | Spearman P           | 0.81733 | stabil                                  |
| Peringkat penghubung      | resolusi=1.5            | Spearman P           | 0.88155 | stabil                                  |
| Peringkat penghubung      | resolusi=2.0            | Spearman P           | 0.8742  | stabil                                  |
| Artis sentral             | PageRank ppmi vs count  | Spearman             | 0.97904 | stabil                                  |
| Artis sentral             | PageRank ppmi vs degree | Spearman             | 0.73948 | sedang                                  |
| Tren asortativitas genre  | count>=2 vs count>=3    | kesesuaian arah tren | 1.0     | arah konsisten                          |
| Porsi komunitas berlanjut | theta [0.1, 0.2, 0.3]   | rentang porsi lanjut | 0.26697 | bergantung ambang (laporkan rentangnya) |

## Pemilihan metode rekomendasi

Pemilihan metode menggunakan NDCG@10 pada 200 kueri validation. Metode terpilih adalah ItemCF, dengan NDCG@10 validation sebesar 0.0863. Pada 500 kueri test, metode ini menghasilkan Recall@10 13.40%, NDCG@10 0.0698, dan Recall@20 18.80%. Metode tetap dipilih berdasarkan validation; hasil test digunakan untuk melaporkan kinerja, bukan memilih ulang metode.

Sumber: [validation_summary_final.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/validation_summary_final.csv).

| method               | recall@5   | ndcg@5   | recall@10   | ndcg@10   | recall@20   | ndcg@20   |
|:---------------------|:-----------|:---------|:------------|:----------|:------------|:----------|
| ItemCF               | 0.1        | 0.06698  | 0.16        | 0.08626   | 0.205       | 0.0976    |
| PersonalizedPageRank | 0.09       | 0.06267  | 0.13        | 0.07551   | 0.185       | 0.08931   |
| Embedding            | 0.02       | 0.01031  | 0.04        | 0.01609   | 0.075       | 0.02501   |
| Popularity           | 0.0        | 0.0      | 0.01        | 0.00308   | 0.015       | 0.00426   |

## Evaluasi test pada seluruh kueri

Setiap kueri menyembunyikan satu artis. Recall@K adalah proporsi kueri yang targetnya ditemukan dalam K rekomendasi. NDCG@K juga memperhitungkan posisi target: target yang muncul lebih awal memberi nilai lebih tinggi. Evaluasi ini mengukur pemulihan artis yang disembunyikan, bukan kepuasan pendengar.

Sumber: [test_summary_final.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/test_summary_final.csv).

| method               | recall@5   | ndcg@5   | recall@10   | ndcg@10   | recall@20   | ndcg@20   |
|:---------------------|:-----------|:---------|:------------|:----------|:------------|:----------|
| PersonalizedPageRank | 0.088      | 0.06173  | 0.116       | 0.07065   | 0.154       | 0.08021   |
| ItemCF               | 0.082      | 0.05291  | 0.134       | 0.06982   | 0.188       | 0.08344   |
| Embedding            | 0.038      | 0.02346  | 0.064       | 0.03201   | 0.096       | 0.04009   |
| Popularity           | 0.0        | 0.0      | 0.004       | 0.00138   | 0.008       | 0.00231   |

## Evaluasi pada warm-query

Warm-query memiliki target dalam katalog pelatihan dan sedikitnya satu artis masukan yang dikenal model. Hasilnya menjelaskan kinerja pada kondisi tersebut dan tidak menggantikan evaluasi seluruh kueri.

Sumber: [warm_summary_final.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/warm_summary_final.csv).

| method               | recall@5   | ndcg@5   | recall@10   | ndcg@10   | recall@20   | ndcg@20   |
|:---------------------|:-----------|:---------|:------------|:----------|:------------|:----------|
| Embedding            | 0.05367    | 0.03314  | 0.0904      | 0.04521   | 0.13559     | 0.05663   |
| ItemCF               | 0.11582    | 0.07474  | 0.18927     | 0.09861   | 0.26554     | 0.11785   |
| PersonalizedPageRank | 0.12429    | 0.08719  | 0.16384     | 0.09979   | 0.21751     | 0.11329   |
| Popularity           | 0.0        | 0.0      | 0.00565     | 0.00195   | 0.0113      | 0.00327   |

## Cakupan katalog dan fallback

Sebanyak 71.20% target test tersedia dalam katalog pelatihan. Proporsi warm-query adalah 70.80%, sedangkan proporsi fallback untuk ItemCF adalah 3.60%. Target di luar katalog tidak dapat ditemukan oleh sistem yang kandidat rekomendasinya hanya berasal dari katalog tersebut. Karena itu, hasil seluruh kueri dan hasil warm-query perlu dibaca bersama. Target di luar katalog tetap masuk evaluasi utama.

Sumber: [coverage_final.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/coverage_final.csv).

| method               | n_queries   | target_catalog_coverage   | warm_query_fraction   | fallback_fraction   |
|:---------------------|:------------|:--------------------------|:----------------------|:--------------------|
| Embedding            | 500         | 0.712                     | 0.708                 | 0.036               |
| ItemCF               | 500         | 0.712                     | 0.708                 | 0.036               |
| PersonalizedPageRank | 500         | 0.712                     | 0.708                 | 0.036               |
| Popularity           | 500         | 0.712                     | 0.708                 | 0.0                 |

## Interval ketidakpastian per metode

Interval membantu membaca ketidakpastian metrik pada sampel evaluasi. Membandingkan dua metode pada kueri yang sama lebih tepat dilengkapi dengan selisih berpasangan.

Sumber: [confidence_intervals_final.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/confidence_intervals_final.csv).

| method               | metric    | estimate   | ci95_lower   | ci95_upper   |
|:---------------------|:----------|:-----------|:-------------|:-------------|
| Embedding            | recall@10 | 0.064      | 0.04374      | 0.08765      |
| Embedding            | ndcg@10   | 0.03201    | 0.02063      | 0.04465      |
| ItemCF               | recall@10 | 0.134      | 0.10579      | 0.16466      |
| ItemCF               | ndcg@10   | 0.06982    | 0.05307      | 0.08742      |
| PersonalizedPageRank | recall@10 | 0.116      | 0.08835      | 0.14488      |
| PersonalizedPageRank | ndcg@10   | 0.07065    | 0.05242      | 0.09024      |
| Popularity           | recall@10 | 0.004      | 0.0          | 0.01004      |
| Popularity           | ndcg@10   | 0.00138    | 0.0          | 0.00352      |

## Perbandingan berpasangan

Pada recall@10, perbandingan ItemCF minus PersonalizedPageRank menghasilkan selisih rata-rata 0.0180, dengan interval bootstrap 95% [-0.0100, 0.0461]. Interval mencakup nol sehingga hasil ini belum mendukung kesimpulan adanya keunggulan yang jelas pada metrik tersebut.

Pada ndcg@10, perbandingan ItemCF minus PersonalizedPageRank menghasilkan selisih rata-rata -0.0008, dengan interval bootstrap 95% [-0.0178, 0.0158]. Interval mencakup nol sehingga hasil ini belum mendukung kesimpulan adanya keunggulan yang jelas pada metrik tersebut.

Sumber: [paired_comparison_final.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/paired_comparison_final.csv).

| comparison                        | metric    | mean_difference   | ci95_lower   | ci95_upper   | interval_contains_zero   | n_queries   |
|:----------------------------------|:----------|:------------------|:-------------|:-------------|:-------------------------|:------------|
| ItemCF minus PersonalizedPageRank | recall@10 | 0.018             | -0.01        | 0.04609      | True                     | 500         |
| ItemCF minus PersonalizedPageRank | ndcg@10   | -0.00083          | -0.01783     | 0.01581      | True                     | 500         |

## Pemeriksaan ekspor tahap 12

Tabel berikut mencatat hasil pemeriksaan yang disimpan saat tahap 12 dijalankan. Sel publikasi hanya membacanya.

Sumber: [stage12_validation.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/stage12_validation.csv).

| pemeriksaan                                               | lulus   |
|:----------------------------------------------------------|:--------|
| validation: ID kueri unik                                 | True    |
| validation: seluruh pasangan kueri-metode tersedia        | True    |
| validation: metrik finite dan dalam [0,1]                 | True    |
| validation: ranking tanpa duplikasi artis                 | True    |
| validation: rekomendasi berasal dari katalog train        | True    |
| validation: kelompok ranking lengkap                      | True    |
| validation: ranking, metrik, dan status katalog konsisten | True    |
| test: ID kueri unik                                       | True    |
| test: seluruh pasangan kueri-metode tersedia              | True    |
| test: metrik finite dan dalam [0,1]                       | True    |
| test: ranking tanpa duplikasi artis                       | True    |
| test: rekomendasi berasal dari katalog train              | True    |
| test: kelompok ranking lengkap                            | True    |
| test: ranking, metrik, dan status katalog konsisten       | True    |
| Metode final sesuai pemenang validation                   | True    |
| Kelompok train, validation, dan test terpisah             | True    |

## Pemeriksaan API dashboard

Pemeriksaan ini mencakup endpoint dan konsistensi ranking aplikasi sesuai cakupan pengujian yang tersimpan. Hasilnya tidak berarti seluruh kemungkinan masukan telah diuji.

Sumber: [dashboard_api_validation.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/tables/dashboard_api_validation.csv).

| pemeriksaan                                            | lulus   |
|:-------------------------------------------------------|:--------|
| /                                                      | True    |
| /api/overview                                          | True    |
| /api/table/0                                           | True    |
| /static/style.css                                      | True    |
| /static/app.js                                         | True    |
| /static/plotly.min.js                                  | True    |
| /download/report/laporan.html                          | True    |
| Ranking aplikasi sesuai tahap 11: Popularity           | True    |
| Ranking aplikasi sesuai tahap 11: ItemCF               | True    |
| Ranking aplikasi sesuai tahap 11: PersonalizedPageRank | True    |
| Ranking aplikasi sesuai tahap 11: Embedding            | True    |

## Artis sentral dan artis penghubung

Artis sentral dan artis penghubung menjawab pertanyaan berbeda. PageRank menilai kedudukan dalam jaringan, sedangkan penanda penghubung mengikuti ukuran lintas komunitas dan definisi tahap 7. Betweenness dalam proyek ini merupakan aproksimasi pada jalur tidak berbobot di LCC.

Sumber: [artists_final.csv](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/data/artists_final.csv).

### Artis dengan PageRank tertinggi

| artist_id   | name             | genre_primary          | degree   | pagerank_ppmi   |
|:------------|:-----------------|:-----------------------|:---------|:----------------|
| 9070        | Armin van Buuren | Electronic             | 1042.0   | 0.00034         |
| 36527       | David Guetta     | Pop                    | 1868.0   | 0.00032         |
| 224         | Bob Sinclar      | Electronic             | 904.0    | 0.0003          |
| 6197        | DJ Tiësto        | Electronic             | 1233.0   | 0.00029         |
| 31615       | Ella Fitzgerald  | Jazz                   | 1042.0   | 0.00025         |
| 29735       | Coldplay         | Pop                    | 1619.0   | 0.00025         |
| 232956      | Pitbull          | Pop                    | 1055.0   | 0.00024         |
| 222578      | Calvin Harris    | Electronic             | 1431.0   | 0.00023         |
| 27518       | Elvis Presley    | Pop                    | 1687.0   | 0.00022         |
| 1103159     | Lady Gaga        | Pop                    | 1299.0   | 0.00022         |
| 135946      | Johnny Cash      | Folk, World, & Country | 1216.0   | 0.00022         |
| 36988       | P!NK             | Pop                    | 1500.0   | 0.00022         |
| 971243      | Katy Perry       | Pop                    | 1284.0   | 0.00021         |
| 1235958     | Avicii           | Electronic             | 1149.0   | 0.00021         |
| 321128      | Rihanna          | Pop                    | 966.0    | 0.00021         |

### Artis berstatus penghubung kuat

Terdapat 461 artis dengan penanda penghubung kuat pada tabel final. Berikut maksimal 15 artis, diurutkan berdasarkan betweenness jika kolom tersebut tersedia.

| artist_id   | name            | genre_primary          | bridge_participation   | betweenness_approx   |
|:------------|:----------------|:-----------------------|:-----------------------|:---------------------|
| 9858        | Quantic         | Electronic             | 0.60246                | 0.02191              |
| 10584       | Nina Simone     | Jazz                   | 0.72622                | 0.0219               |
| 31615       | Ella Fitzgerald | Jazz                   | 0.68656                | 0.01914              |
| 12596       | James Brown     | Funk / Soul            | 0.63428                | 0.01873              |
| 59792       | Bob Dylan       | Rock                   | 0.78616                | 0.01635              |
| 27518       | Elvis Presley   | Pop                    | 0.72239                | 0.01508              |
| 135946      | Johnny Cash     | Folk, World, & Country | 0.66606                | 0.01437              |
| 38863       | Aretha Franklin | Pop                    | 0.70475                | 0.01297              |
| 18984       | Marvin Gaye     | Funk / Soul            | 0.6207                 | 0.01183              |
| 147031      | Norah Jones     | Jazz                   | 0.8382                 | 0.01006              |
| 38201       | Louis Armstrong | Jazz                   | 0.64154                | 0.00912              |
| 17590       | Youssou N'Dour  | Folk, World, & Country | 0.7113                 | 0.00899              |
| 190821      | José González   | Pop                    | 0.80016                | 0.00779              |
| 57103       | Elton John      | Pop                    | 0.63921                | 0.0077               |
| 13608       | Kylie Minogue   | Pop                    | 0.69775                | 0.0077               |

## Makna skor rekomendasi

Skor rekomendasi dipakai untuk mengurutkan kandidat. Skor tersebut bukan probabilitas pengguna menyukai artis.

Pada ItemCF, skor merangkum kemiripan cosine berbasis ko-kemunculan antara kandidat dan artis masukan yang dikenal model. Nilai seperti 0,20 tidak berarti peluang kesukaan 20%. Skala skor antarmetode juga tidak harus sebanding.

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


## Status berkas penelitian

Notebook yang diunggah masih menyimpan 3 output error. Berkas notebook dipertahankan sebagaimana diunggah. Dokumentasi ini menggunakan tabel hasil ekspor tahap 12 dan tidak menyatakan bahwa seluruh notebook telah berhasil dijalankan ulang secara berurutan.

Rincian tersedia pada [status notebook](STATUS_NOTEBOOK.md). Tabel lain tersedia melalui [indeks tabel](INDEKS_TABEL.md), sedangkan grafik tersedia pada [galeri grafik](GALERI_GRAFIK.md).
