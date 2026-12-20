# arisan-qurban-sidomulyo-gaprang
Arisan Qurban Linkungan Jl. Sidomulyo Gaprang Kanigoro Blitar 66171

## Struktur
- `index.html` : menu utama (4 tombol)
- `arisan.html` : aplikasi Arisan Qurban (sebelumnya `index.html`)
- `ular-listrik.js` : animasi ular listrik di menu utama. Ular berenang di sela tombol; tombol yang disentuh menyala berkedip lalu bergetar (efek diadaptasi dari aplikasi silsilah). Ukuran/kecepatan ular ada di bagian "Pengaturan" paling atas file ini. Mati otomatis bila perangkat memilih "kurangi gerakan".
- `img/` : logo untuk tombol menu (Arisan, Iuran, Musholla & Kas Arwah, Kas Yasinan, Ta'jil Tadarus, Imam Tarawih)

Menambah tujuan baru: di `index.html`, ganti `href="#"` pada tombolnya dengan nama file halaman, hapus atribut `data-segera`, lalu taruh logo di dalam `<span class="bulat">` seperti tombol Arisan Qurban.

