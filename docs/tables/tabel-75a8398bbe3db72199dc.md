# data\_dictionary.csv

Lokasi sumber: `analysis_revisi/outputs/tahap12/20261216_121610/data/data_dictionary.csv`.

Ukuran file: 902 B.

[Buka CSV lengkap](../../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_121610/data/data_dictionary.csv) · [Kembali ke indeks](../INDEKS_TABEL.md)

## Pratinjau

Menampilkan 12 baris awal dan 2 dari 2 kolom. Jumlah baris ini bukan jumlah seluruh baris dataset. Teks dalam satu sel dibatasi 300 karakter hanya untuk tampilan.

| kolom\_atau\_berkas | arti |
| --- | --- |
| artist\_id | ID artis Discogs; simpan sebagai teks. |
| genre\_primary | Genre turunan metadata rilisan; kosong jika tidak ada label tunggal. |
| in\_global\_graph | Artis masuk graf global setelah penyaringan edge. |
| in\_analysis\_LCC | Artis masuk komponen terbesar untuk eksperimen komunitas. |
| community\_\* | Label komunitas representatif; nomor antarmetode tidak dapat disamakan. |
| bridge\_\* | Ukuran dan kategori penghubung struktural dari tahap 7. |
| pagerank\_ppmi | PageRank graf global berbobot PPMI. |
| betweenness\_approx | Betweenness aproksimasi pada LCC, jalur tidak berbobot. |
| in\_recommendation\_catalog\_train | Artis tersedia dalam katalog model rekomendasi train. |
| embedding\_analysis.npz | Embedding SVD tahap 8 beserta urutan ID; bukan embedding rekomendasi train. |
| tsne\_coordinates.csv | Koordinat visualisasi subset tahap 8; bukan UMAP. |
| snapshot | Tahun awal interval snapshot, bukan tanggal penciptaan lagu. |

## Seluruh kolom

- kolom\_atau\_berkas
- arti
