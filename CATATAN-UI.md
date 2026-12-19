# Catatan perbaikan UI/UX & responsif (v2)

Berkas yang diubah: `index.html`, `karuta/index.html`, `manabi/assets/style.css`. Logika JS dan data soal tidak disentuh.

- Semua ukuran px diganti rem. `html{font-size}` otomatis naik di monitor besar (16px sampai 40px).
- Tinggi layar memakai `100dvh` (bar alamat HP) dan area aman notch/home-bar.
- Header seragam: tombol tema/menu 44px, info skor satu baris di HP sempit, ringkas di HP landscape.
- Warna, bentuk tombol 3D, dan font disamakan di beranda, Karuta, dan Manabi.
- Teks minimal 12px, kontras abu-abu diperkuat, kolom isian 16px (iOS tidak zoom).
- Teks Jepang putus baris di spasi, bukan di tengah frasa.
- Karuta: meta description yang salah nama (`パルタシナガ`) diperbaiki.
- Beranda: menu tidak terpotong, maskot tidak mendorong tombol Mulai keluar layar.
