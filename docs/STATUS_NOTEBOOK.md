# Status notebook dan sumber hasil

## Notebook yang diperiksa

Berkas: [Graf_project_fix.ipynb](../notebooks/Graf_project_fix.ipynb).

Notebook yang diunggah masih menyimpan 3 output error. Berkas notebook dipertahankan sebagaimana diunggah. Dokumentasi ini menggunakan tabel hasil ekspor tahap 12 dan tidak menyatakan bahwa seluruh notebook telah berhasil dijalankan ulang secara berurutan.

## Output error tersimpan

| cell_number   | section                        | error_name   | error_message                           |
|:--------------|:-------------------------------|:-------------|:----------------------------------------|
| 82            | ## H. Output Tahap 4           | NameError    | name 'save_csv' is not defined          |
| 100           | ## H. Validasi dan penyimpanan | NameError    | name 'centrality_global' is not defined |
| 103           | ## A. Persyaratan dan pustaka  | NameError    | name 'GRAPH_DIR' is not defined         |

Nomor sel menggunakan urutan semua sel di berkas notebook, dimulai
dari satu. Nomor tersebut bukan execution count.

## Versi hasil yang digunakan

- Versi ekspor tahap 12: `20261216_135314`.
- Folder ekspor: `project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314`.
- Manifest: [manifest.json](../project_data/graf_musik_discogs/analysis_revisi/outputs/tahap12/20261216_135314/manifest.json).
- Daftar error: [notebook_saved_errors.csv](notebook_saved_errors.csv).

Tabel arsip di dalam ekspor tahap 12 didahulukan. Jika tabel arsip
tidak tersedia, dokumentasi memakai tabel dari folder analisis.
Setiap bagian pembahasan menyertakan tautan ke sumber yang digunakan.

## Batas pemeriksaan

Sel publikasi membaca hasil yang sudah tersimpan. Sel ini tidak
melatih ulang model, menghitung ulang metrik, atau menjalankan ulang
notebook penelitian.

Hasil pemeriksaan tahap 12 dan API dashboard ditampilkan dalam
HASIL_ANALISIS.md sebagai catatan pemeriksaan sebelumnya. Pembacaan
tabel tersebut bukan pelaksanaan ulang pemeriksaan.

Untuk memastikan reproduksibilitas, jalankan notebook pada runtime
baru secara berurutan, lalu ekspor ulang jika ada hasil yang berubah.
