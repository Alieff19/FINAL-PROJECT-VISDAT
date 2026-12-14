# Analisis Efisiensi Skuad & Performa BRI Super League 2025/2026

> Dashboard visualisasi data interaktif berbasis web statis (*static frontend*) untuk proyek akhir mata kuliah **CAK4XBB3 Visualisasi Data** yang menganalisis hubungan antara nilai pasar skuad (Transfermarkt), produktivitas gol, distribusi wilayah, dan klasemen akhir 18 klub **BRI Super League 2025/2026** (I-League).

🌐 Demo: `https://nama-kelompok.vercel.app` *(ganti dengan URL Vercel setelah deploy)*

---

## 📊 Isi Dashboard (4 Visualisasi Chart.js)

1. **Efisiensi Nilai Pasar vs. Total Poin (*Scatter Plot*)**  
   Memetakan nilai pasar skuad dalam Miliar Rupiah (sumbu X) terhadap total poin akhir (sumbu Y) dengan penanda logo masing-masing klub serta *tooltip* interaktif (`#rank`, nama klub, wilayah, nilai pasar, poin).
2. **Perbandingan Gol Dicetak vs. Kebobolan (*Grouped Bar Chart*)**  
   Membandingkan produktivitas gol (`GM` berwarna hijau) dan jumlah kebobolan (`GK` berwarna merah) per klub beserta informasi selisih gol (`SG`) pada *tooltip*.
3. **Peringkat Poin Klasemen Akhir (*Horizontal Bar Chart*)**  
   Menampilkan urutan poin seluruh klub dengan pewarnaan zona klasemen resmi: **Emas** untuk peringkat 1 (Juara & AFC Champions League Two), **Biru Cerah** untuk peringkat 2 (Kualifikasi AFC Champions League Two), **Abu-abu Netral** untuk peringkat 3–15, dan **Merah** untuk peringkat 16–18 (Degradasi).
4. **Proporsi Total Poin per Wilayah (*Doughnut Chart*)**  
   Menunjukkan distribusi akumulasi poin liga berdasarkan pulau asal klub (`Jawa`, `Sumatera`, `Kalimantan`, `Maluku-Papua`, `Bali-Nusra`, `Sulawesi`).

---

## ✨ Fitur Interaktif & Animasi

* **Filter Wilayah Real-Time:** Dropdown filter berdasarkan pulau (`ALL`, `Jawa`, `Sumatera`, `Maluku-Papua`, `Kalimantan`, `Bali-Nusra`, `Sulawesi`) yang memperbarui 4 kartu KPI, seluruh grafik, serta tabel klasemen secara langsung.
* **KPI Scoreboard dengan Animasi Count-Up:** 4 metrik utama (*Total Klub*, *Rata-rata Nilai Pasar Skuad*, *Total Gol Tercipta*, *Rata-rata Usia Skuad*) beranimasi naik dari `0` ke nilai target saat halaman dimuat maupun saat filter diubah.
* **Tabel Klasemen Responsif:** Menampilkan rincian `Pos`, `Klub`, `Wilayah`, `M-S-K`, `GM/GK`, `SG`, `Poin`, `Usia Rata-rata`, `Pemain Asing`, dan `Nilai Pasar` lengkap dengan indikator strip warna zona klasemen di sisi kiri baris.
* **Animasi Masuk & Responsivitas:** Efek transisi `@keyframes fadeInUp` saat elemen dimuat serta tata letak responsif untuk perangkat desktop, tablet, dan ponsel.

---

## 🔗 Sumber Data

Seluruh data pada dashboard ini merupakan gabungan data nyata musim 2025/2026 dari dua sumber resmi berikut:

* **Klasemen BRI Super League 2025/2026 (I-League):**  
  https://ileague.id/table/index/BRI_SUPER_LEAGUE_2025-26
* **Transfermarkt Indonesia (Super League 25/26):**  
  https://www.transfermarkt.co.id/super-league/tabelle/wettbewerb/IN1L/saison_id/2025

---

## 🛠️ Teknologi yang Digunakan

* **HTML5** — Struktur semantik dashboard & elemen aksesibilitas.
* **CSS3** — *Football Night-Match Stadium Theme*, CSS Grid/Flexbox, pola *pitch/turf*, dan animasi `@keyframes`.
* **Vanilla JavaScript (ES6+)** — Pengolahan dataset, filter dinamis, animasi *count-up*, dan manipulasi DOM.
* **Chart.js v4.4.3 (CDN)** — Pembuatan 4 visualisasi interaktif (*Scatter*, *Grouped Bar*, *Horizontal Bar*, *Doughnut*).
* **Google Fonts** — *Barlow Condensed* (tipografi papan skor) & *Plus Jakarta Sans* (teks antarmuka).

---

## 🚀 Cara Menjalankan Secara Lokal & Deploy ke Vercel

### Menjalankan Secara Lokal
Karena aplikasi ini murni *static frontend* tanpa proses *build*, Anda dapat menjalankannya dengan salah satu cara berikut:

1. **Buka langsung:** Klik dua kali file `index.html` untuk membukanya di browser.
2. **Menggunakan Live Server / HTTP Server lokal:**
   ```bash
   # Menggunakan Python
   python -m http.server 8080

   # Atau menggunakan Node.js (npx serve)
   npx serve .
   ```
   Lalu buka `http://localhost:8080` (atau port yang ditampilkan) di browser.

### Deploy ke Vercel
1. Unggah seluruh file (`index.html`, `style.css`, `app.js`, `README.md`) ke repositori GitHub.
2. Buka [Vercel](https://vercel.com/), pilih **Add New Project**, dan impor repositori tersebut.
3. Biarkan **Framework Preset** pada `Other` dan **Build Command** kosong, lalu klik **Deploy**.

---

## 👥 Anggota Kelompok

| No | Nama Lengkap | NIM |
| :-: | :--- | :--- |
| 1 | M Alief Alfaridzi | 1203230045 |
| 2 | Azteca Chelsy Pramestia | 1203230062 |
