# audit\_summary (1).csv

Lokasi sumber: `analysis_revisi/outputs/tahap12/20261215_173312/tables/archive/tahap2/audit_summary (1).csv`.

Ukuran file: 4.74 KiB.

[Buka CSV lengkap](../../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261215_173312/tables/archive/tahap2/audit_summary%20%281%29.csv) · [Kembali ke indeks](../INDEKS_TABEL.md)

## Pratinjau

Menampilkan 20 baris awal dan 4 dari 4 kolom. Jumlah baris ini bukan jumlah seluruh baris dataset. Teks dalam satu sel dibatasi 300 karakter hanya untuk tampilan.

| pemeriksaan | jumlah | status | tindakan\_tahap3 |
| --- | --- | --- | --- |
| nodes.artist\_id: ID kosong/invalid | 0 | tidak ditemukan | Periksa sumber; perbaiki ID atau karantina baris. |
| nodes: baris dengan key berulang | 0 | tidak ditemukan | Bedakan duplikat identik dan konflik sebelum deduplikasi. |
| releases.release\_id: ID kosong/invalid | 0 | tidak ditemukan | Periksa sumber; perbaiki ID atau karantina baris. |
| releases: baris dengan key berulang | 0 | tidak ditemukan | Bedakan duplikat identik dan konflik sebelum deduplikasi. |
| relations.release\_id: ID kosong/invalid | 0 | tidak ditemukan | Periksa sumber; perbaiki ID atau karantina baris. |
| relations.artist\_id: ID kosong/invalid | 0 | tidak ditemukan | Periksa sumber; perbaiki ID atau karantina baris. |
| relations: baris dengan key berulang | 0 | tidak ditemukan | Bedakan duplikat identik dan konflik sebelum deduplikasi. |
| Artis generik | 1 | perbaiki | Keluarkan node generik beserta relasinya setelah verifikasi. |
| nodes.n\_releases: hitungan invalid | 0 | tidak ditemukan | Periksa nilai kosong, negatif, pecahan, atau nonnumerik. |
| releases.n\_tracks: hitungan invalid | 0 | tidak ditemukan | Periksa nilai kosong, negatif, pecahan, atau nonnumerik. |
| releases.n\_artists: hitungan invalid | 0 | tidak ditemukan | Periksa nilai kosong, negatif, pecahan, atau nonnumerik. |
| relations.n\_artists: hitungan invalid | 0 | tidak ditemukan | Periksa nilai kosong, negatif, pecahan, atau nonnumerik. |
| Relasi menuju artis tidak dikenal | 0 | tidak ditemukan | Pulihkan node dari sumber atau karantina relasi. |
| Relasi menuju rilisan tidak dikenal | 0 | tidak ditemukan | Pulihkan metadata rilisan atau karantina relasi. |
| Jumlah artis rilisan tidak sesuai relasi | 0 | tidak ditemukan | Hitung ulang setelah relasi bersih. |
| n\_artists pada tabel relasi tidak sesuai | 0 | tidak ditemukan | Hitung ulang n\_artists per release\_id. |
| n\_releases artis tidak sesuai relasi | 0 | tidak ditemukan | Hitung ulang dari relasi yang sudah bersih. |
| Rilisan tanpa artis valid | 0 | tidak ditemukan | Periksa relasi; rilisan ini tidak dapat membentuk edge. |
| Rilisan di atas batas ukuran rencana | 645 | tinjau | Uji dampak batas ukuran; jangan menyebutnya otomatis data salah. |
| year kosong/tidak valid/di luar rentang | 0 | tidak ditemukan | Periksa year sumber; jangan menggantinya otomatis dengan bucket\_year. |

## Seluruh kolom

- pemeriksaan
- jumlah
- status
- tindakan\_tahap3
