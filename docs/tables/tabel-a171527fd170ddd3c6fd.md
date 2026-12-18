# cleaning\_plan (1).csv

Lokasi sumber: `analysis_revisi/outputs/tahap12/20261214_221105/tables/archive/tahap2/cleaning_plan (1).csv`.

Ukuran file: 1.07 KiB.

[Buka CSV lengkap](../../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261214_221105/tables/archive/tahap2/cleaning_plan%20%281%29.csv) · [Kembali ke indeks](../INDEKS_TABEL.md)

## Pratinjau

Menampilkan 11 baris awal dan 2 dari 2 kolom. Jumlah baris ini bukan jumlah seluruh baris dataset. Teks dalam satu sel dibatasi 300 karakter hanya untuk tampilan.

| aspek | keputusan\_tindak\_lanjut |
| --- | --- |
| Identitas artis | Keluarkan ID generik 194 yang telah ditinjau; hitung ulang relasi dan ukuran rilisan. |
| Tahun | Gunakan year setelah verifikasi JSONL; maknanya tahun edisi rilisan. |
| Snapshot | Hitung ulang: anchor + ((year - anchor) // width) \* width; sinkronkan relasi. |
| Genre | Bentuk profil genre global dan per snapshot; simpan flag seri dan jumlah bukti. |
| Metadata kosong | Pertahankan country kosong dan styles kosong; jangan membuat genre Unknown sebagai genre musik. |
| Versi rilisan | Tinjau kandidat edisi berulang; master 0 berarti tidak tersedia, bukan satu kelompok. |
| Ukuran rilisan | Uji batas ukuran; laporkan rilisan, artis, dan kontribusi pasangan yang tersisih. |
| Cakupan sumber | Laporkan keanggotaan indeks yang tersedia; riwayat gabungan lama/v2 belum dipastikan. |
| Arsip tanpa artis | Catat rilisan yang tidak memiliki artis hasil ekstraksi dan tidak masuk CSV. |
| Sampling dan waktu | Laporkan pemilihan berdasarkan bucket/popularitas dan tanggal pengambilan yang diketahui. |
| Edge lama | Bangun ulang edge global dan snapshot pada tahap 4 dari tabel hasil pembersihan. |

## Seluruh kolom

- aspek
- keputusan\_tindak\_lanjut
