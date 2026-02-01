# ☕ Kopi Estetik - Situs Web Kedai Kopi & Kafe

![Lisensi](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

Situs web profil perusahaan kedai kopi yang indah, modern, dan responsif dengan skema warna cokelat dan krem ​​yang natural. Dibangun dengan HTML, CSS, dan JavaScript murni mengikuti prinsip desain mobile-first.

## ✨ Fitur

### 🎨 Desain & Estetika

- **Palet Warna Alami**: Warna cokelat hangat (#6B4423, #8B6F47) dan krem ​​(#F5E6D3, #FFF8E7)
- **Tipografi Modern**: Google Fonts (Playfair Display & Poppins)
- **Animasi Halus**: Interaksi mikro dan efek pengungkapan gulir
- **Efek Glassmorphism**: UI modern dengan efek blur latar belakang
- **Gambar Responsif**: Lazy loading untuk performa optimal

### 📱 Desain Mobile-First

- Tata letak responsif penuh yang dioptimalkan untuk perangkat seluler
- Elemen interaktif yang ramah sentuhan
- Menu hamburger untuk navigasi seluler
- Breakpoint yang dioptimalkan untuk tablet dan desktop

### 🍕 Bagian Menu Interaktif

- Kategori menu yang dapat difilter (Semua, Kopi, Non-Kopi, Makanan, Makanan Penutup)
- Transisi kategori yang halus
- Tata letak berbasis kartu dengan efek hover
- Lencana menu (Terlaris, Populer, Baru)
- Interaksi tombol pemesanan

### 🗺️ Integrasi Google Maps

- Peta responsif yang disematkan
- Kartu informasi lokasi
- Detail kontak dan jam operasional
- Bagian alamat yang mudah ditemukan

### 🔍 Dioptimalkan untuk SEO

- Struktur HTML5 semantik
- Hierarki judul yang tepat (H1-H4)
- Deskripsi meta dan tag Open Graph
- Integrasi Twitter Card
- Teks alt untuk semua gambar
- Waktu pemuatan halaman yang cepat

### 🎯 Fitur Tambahan

- Navigasi gulir yang halus
- Penyorotan tautan navigasi aktif
- Formulir kontak dengan validasi
- Integrasi media sosial
- Animasi pengungkapan gulir
- JavaScript yang dioptimalkan untuk kinerja

## 🚀 Memulai

### Prasyarat

- Peramban web modern (Chrome, Firefox, Safari, Edge)
- Server web lokal (opsional, untuk pengembangan)

## 🎨 Kustomisasi

### Warna

Edit variabel CSS di `css/style.css`:

```css
:root {
  --color-primary: #6b4423; /* Cokelat utama */

  --color-secondary: #f5e6d3; /* Krem */

  --color-accent: #c17a3b; /* Aksen cokelat */

  /* ... warna lainnya */
}
```

### Konten

- **Teks**: Edit langsung di `index.html`
- **Gambar**: Ganti URL gambar di `index.html`
- **Item Menu**: Tambah/hapus kartu menu di bagian menu

### Google Maps

Ganti `src` iframe di bagian Lokasi dengan URL embed Google Maps Anda sendiri:

```html
<iframe src="URL_EMBED_GOOGLE_MAPS_ANDA" ...></iframe>
```

## 📱 Breakpoint Responsif

- **Seluler**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

## 🌐 Dukungan Browser

- ✅ Chrome (terbaru)
- ✅ Firefox (terbaru)
- ✅ Safari (terbaru)
- ✅ Edge (terbaru)
- ✅ Opera (terbaru)

## 📄 Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT - lihat file [LICENSE](LICENSE) untuk detailnya.

**Hak Cipta © 2026 AG Web**

## 👨‍💻 Penulis

**Agus Purwanto**

- Situs web: [https://agus123123.github.io](https://agus123123.github.io)
- Email: aguspurwanto0525@gmail.com

## 🙏 Ucapan Terima Kasih

- Google Fonts untuk tipografi
- Unsplash untuk gambar placeholder
- Inspirasi dari desain kedai kopi modern

## 📞 Dukungan

Untuk dukungan, pengembangan khusus, atau pertanyaan:

- Email: aguspurwanto0525@gmail.com
- Situs web: https://agus123123.github.io

## 🔄 Pembaruan & Catatan Perubahan

### Versi 1.0.0 (2026)

- Rilis awal
- Desain responsif yang mengutamakan perangkat seluler
- Menu interaktif Penyaringan
- Integrasi Google Maps
- Optimasi SEO
- Formulir Kontak
- Tautan Media Sosial

## 🎯 Peningkatan di Masa Depan

- [ ] Sistem Pemesanan Online
- [ ] Pemesanan Reservasi
- [ ] Dukungan Multibahasa
- [ ] Tombol Mode Gelap
- [ ] Bagian Blog
- [ ] Testimoni Pelanggan
- [ ] Lightbox Galeri
- [ ] Langganan Newsletter

## 💡 Tips Penggunaan

1. **Gambar**: Ganti semua URL Unsplash dengan gambar berkualitas tinggi Anda sendiri
2. **Konten**: Perbarui semua teks placeholder dengan informasi bisnis Anda yang sebenarnya
3. **SEO**: Perbarui meta tag dengan kata kunci dan deskripsi spesifik Anda
4. **Peta**: Tambahkan lokasi bisnis Anda yang sebenarnya di Google Maps
5. **Media Sosial**: Tautkan profil media sosial Anda yang sebenarnya
6. **Formulir Kontak**: Integrasikan dengan layanan backend atau API email

## 🔧 Detail Teknis

- **HTML5**: Markup Semantik
- **CSS3**: Properti kustom, Grid, Flexbox
- **JavaScript**: ES6+, Vanilla JS (tanpa framework)
- **Performa**: Lazy loading, event scroll yang ditunda
- **Aksesibilitas**: Label ARIA, HTML semantik

---

**Dibuat dengan ☕ oleh AG Web**

_Secangkir kopi, sejuta cerita_
