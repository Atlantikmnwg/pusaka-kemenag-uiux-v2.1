# Redesign UI/UX Pusaka Kemenag (v2.1)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3_Design_Tokens-0C6F62?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=0F172A)
![WCAG 2.1](https://img.shields.io/badge/WCAG_2.1-AA%2FAAA-0C6F62?style=flat-square)
![Cloudflare Pages](https://img.shields.io/badge/Live_Demo-Cloudflare_Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)

Prototipe redesign antarmuka dan **Design System** untuk portal layanan publik **Pusaka Kementerian Agama RI** yang bersih, tenang, responsif penuh (Desktop hingga Mobile), ramah lansia, dan inklusif bagi masyarakat lintas 6 agama serta pegawai ASN Kemenag.

> **Live Demo:** [https://pusaka-v2.pages.dev/](https://pusaka-v2.pages.dev/)

---

## Pratinjau Rute Utama

| Halaman | Rute Live | Deskripsi |
|---|---|---|
| **Portal Utama Pusaka** | [`/`](https://pusaka-v2.pages.dev/) | Halaman utama portal lengkap (Hero + Skyline 6 Rumah Ibadah, Jadwal Sholat & Kiblat, 6 Agama, Pendidikan, Layanan Publik/ASN, Kalender Multi-Tahun, Kabar, & Live Agent Chat). |
| **Style Guide & UI Kit (Figma Ready)** | [`/style-guide/`](https://pusaka-v2.pages.dev/style-guide/) | Katalog palet warna + Hex, tipografi, spasi/radius/grid, seluruh komponen utama, dan tombol ekspor token JSON (siap impor ke Figma via `html.to.design`). |
| **Design System Interaktif** | [`/design-system`](https://pusaka-v2.pages.dev/design-system) | Dokumentasi interaktif Design System v2.0 Pusaka Teal, tabel rasio kontras WCAG 2.1, komponen, dan siluet 6 rumah ibadah. |
| **Halaman Cover Presentasi** | [`/cover`](https://pusaka-v2.pages.dev/cover) | Kanvas cover `1920x1080` berbasis token desain untuk kebutuhan presentasi dan thumbnail Figma. |

---

## Fitur Utama

### 1. Jadwal Waktu Sholat, Pengingat Adzan & Kompas Kiblat
- **Kalkulator Astronomis 2 Metode:** Mendukung standar **Kemenag RI** (Subuh 20 derajat, Isya 18 derajat) dan **Muhammadiyah / KHGT** (Subuh 18 derajat) untuk 12 kota utama Indonesia maupun deteksi GPS perangkat.
- **Pengingat Waktu Adzan Aktif:** Dilengkapi toggle notifikasi web, nada penanda lembut 3-nada berbasis Web Audio API, bilah status aktif, serta panel **Uji & Simulasikan Pengingat Adzan**.
- **Kompas Kiblat Lintas Platform:** Mendukung sensor magnetik absolut Android (`deviceorientationabsolute`), izin kompas Safari iOS, smoothing sudut jarum, dan penggeser simulasi untuk perangkat desktop.

### 2. Portal Keagamaan 6 Agama & Pendidikan
- **6 Agama Resmi:** Ruang kerja lengkap untuk **Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu** (akses kitab online, kumpulan doa, direktori tempat ibadah + Google Maps, khotbah, ormas, dan tokoh).
- **14 Video Edukasi Lintas Agama:** Filter berdasarkan agama dengan tampilan ringkas (3 item awal + tombol *Lihat Lebih Banyak*).
- **3 Pilar Pendidikan Kemenag:** Direktori 12 lembaga pendidikan (lengkap dengan crest SVG & Google Maps), panduan & cek layanan **EMIS 4.0**, serta **Perpustakaan Digital & PINTAR**.

### 3. Layanan Publik & Portal ASN Kemenag
- **Simulator Layanan Publik (In-App):** Cek estimasi porsi Haji, cek & simulasi pendaftaran Halal BPJPH (SIHALAL / SEHATI UMKM), pendaftaran & verifikasi nikah online (SIMKAH), Beasiswa Indonesia Bangkit (BIB), hingga layanan pengaduan.
- **Portal ASN Kemenag:** Simulasi login SSO dan presensi harian ASN (WFO/WFA) tersimpan lokal di `localStorage`.
- **Live Agent Chat In-App:** Tombol mengambang di kanan bawah dengan indikator online, chip topik cepat, tombol aksi langsung ke layanan terkait, dan riwayat percakapan lokal tanpa pengalihan ke WhatsApp.

### 4. Kalender Konvensional Multi-Tahun (2025 - 2028)
- Memuat **Libur Nasional & Cuti Bersama SKB 3 Menteri** (2025 - 2027) serta hari besar tetap 2028 lengkap dengan keterangan tanggal merah.
- Filter jenis agenda (*Keduanya*, *Keagamaan Saja*, *Hari Besar Umum*) serta filter ketat per 6 agama.
- **4 Warna Highlight Tanggal Terpilih (Light & Dark Mode, Teruji WCAG AA/AAA):**
  - **Merah:** Tanggal Merah (Libur Nasional, Cuti Bersama, & Hari Minggu).
  - **Teal Pusaka:** Hari Besar Keagamaan (non-tanggal merah).
  - **Amber Hangat:** Hari Besar Umum / Nasional (non-tanggal merah).
  - **Netral Slate:** Tanggal biasa tanpa agenda.
  - Aksen panel detail di samping kanan dan daftar agenda aktif ikut menyesuaikan jenis tanggal yang dipilih.

### 5. Aksesibilitas WCAG 2.1 AA/AAA & Ramah Lansia
- **Mode Ramah Lansia:** Pengaturan skala huruf besar (`18px`), target sentuh minimal `44x44 px`, indikator fokus keyboard `3px`, dan dukungan pengurangan gerak (`prefers-reduced-motion` + toggle internal).
- **Light & Dark Mode:** Berbasis identitas warna **Pusaka Teal** (`#0C6F62` Light / `#42D7BE` Dark) dengan rasio kontras teks teruji `AA` hingga `AAA`.
- **Navigasi Adaptif:** Top navbar dengan Scroll-Spy yang otomatis beralih ke menu burger + drawer sebelum menyentuh tombol aksi kanan, serta Bottom Navigation Bar khusus mobile (`< 768px`). Tombol tutup merah (`.btn-close-red`) selalu pinned di kanan atas modal, drawer, dan panel chat.

---

## Arsitektur Token & Design System

Proyek ini dibangun menggunakan **Static Web App tanpa bundler** (`HTML5`, CSS Token 3 Lapis, dan Vanilla ES Modules) sehingga ringan, cepat dibuka, dan tidak memerlukan instalasi `node_modules`.

- **Three-Layer Design Tokens:**
  1. **Primitive (`--p-*`):** Palet mentah warna, tipografi (`Lexend` & `Source Sans 3`), spasi (`4px`/`8px`), radius, dan durasi gerak.
  2. **Semantic:** Pemetaan peran warna untuk `:root` (Light Mode) dan `[data-theme="dark"]` (Dark Mode).
  3. **Component:** Token ukuran dan gaya komponen.
- **Zero-Hex Stylesheet:** [assets/css/styles.css](assets/css/styles.css) sepenuhnya memakai variabel `var(--...)` dari [tokens/design-tokens.css](tokens/design-tokens.css) (`0` nilai hex/rgba hardcoded).
- **Integrasi Figma:** [tokens/tokens-studio.json](tokens/tokens-studio.json) kompatibel langsung dengan plugin **Tokens Studio for Figma** (multi-set `primitive`, `semantic/light`, `semantic/dark`, `component`).

---

## Struktur Direktori

```text
.
├── index.html                      # Portal utama Pusaka Kemenag
├── design-system.html              # Halaman dokumentasi Design System v2.0
├── cover.html                      # Halaman cover presentasi 1920x1080
├── icon_pusaka.png                 # Aset logo resmi tetes air Pusaka
├── style-guide/
│   └── index.html                  # Rute /style-guide (UI Kit Figma Ready)
├── tokens/
│   ├── design-tokens.css           # Variabel CSS 3 lapis (Light & Dark Mode)
│   ├── design-tokens.json          # Definisi token terstruktur (W3C style)
│   └── tokens-studio.json          # Ekspor token untuk Tokens Studio for Figma
├── assets/
│   └── css/
│       └── styles.css              # Stylesheet responsif berbasis token (0 hex)
├── src/
│   └── js/
│       ├── app.js                  # Pengontrol utama UI, kalender, chat, & adzan
│       ├── data.js                 # Data kota, 6 agama, layanan, berita, & kalender
│       ├── prayer-times.js         # Kalkulator waktu sholat Kemenag RI & KHGT
│       ├── qibla-compass.js        # Pengontrol kompas kiblat Android/iOS/Desktop
│       └── workspaces.js           # Ruang kerja modal (SSO, 6 agama, layanan, dll.)
├── docs/
│   ├── 01-research-dan-define.md   # UX Case Study: Research, Persona, & Journey Map
│   ├── 02-arsitektur-dan-flow.md   # Information Architecture & 4 User Flow (Mermaid)
│   └── 03-usability-testing.md     # Test Plan, 5 Task Scenarios, & Kuesioner SUS
└── DESIGN_SYSTEM.md                # Dokumentasi panduan sistem desain & kontras WCAG
```

---

## Cara Menjalankan di Lokal

Karena proyek ini menggunakan Vanilla ES Modules (`type="module"`), jalankan melalui server HTTP lokal (bukan `file://` langsung):

### Menggunakan Python 3
```bash
git clone https://github.com/Atlantikmnwg/pusaka-kemenag-uiux-v3.1.git
cd pusaka-kemenag-uiux-v3.1
python3 -m http.server 8080
```
Lalu buka di browser:
- Portal Utama: `http://localhost:8080/index.html`
- Style Guide: `http://localhost:8080/style-guide/`
- Design System: `http://localhost:8080/design-system.html`

### Menggunakan VS Code Live Server
Buka folder proyek di VS Code, klik kanan pada `index.html`, lalu pilih **Open with Live Server**.

### Parameter URL Opsional (Uji Tampilan & Capture)
Seluruh halaman mendukung query parameter untuk pratinjau cepat:
- `?theme=light` atau `?theme=dark`
- `?font=standard` atau `?font=large` (Mode Ramah Lansia)
- `?capture=1` (menonaktifkan animasi transisi untuk tangkapan layar / impor `html.to.design`)

---

## Akun Simulasi Uji Coba

Seluruh interaksi akun, presensi ASN, pengajuan layanan, riwayat chat, dan preferensi tampilan berjalan di sisi klien menggunakan `localStorage` tanpa backend/database. Tersedia dua profil simulasi langsung di modal **Masuk**:
- **Pegawai ASN (SSO):** `Lintas Atlantik Mannawang, S.Kom.` (`NIP 198904122015031004`, Kanwil Kemenag DKI Jakarta)
- **Masyarakat Umum:** `Ardina Rasti Widiani, S.Pd.` (`ardina.rasti@contoh.id`, Akun Publik Warga)

---

## Dokumentasi UX Case Study

Tahapan riset, arsitektur informasi, dan pengujian kegunaan terdokumentasi di folder `docs/`:
1. [01 - Research & Define](docs/01-research-dan-define.md) (Latar belakang, Before vs After, Problem Statement, 3 User Persona, User Journey Map)
2. [02 - Arsitektur Informasi & User Flow](docs/02-arsitektur-dan-flow.md) (Sitemap & 4 diagram Mermaid siap ekspor ke FigJam)
3. [03 - Usability Testing & SUS](docs/03-usability-testing.md) (Test Plan, 5 Task Scenarios, Lembar Observasi, & Kuesioner System Usability Scale)

---

## Catatan & Pengakuan

- Proyek ini merupakan **prototipe redesign UI/UX dan studi kasus independen** untuk pembelajaran serta portofolio, bukan aplikasi produksi resmi Kementerian Agama RI.
- Pengembangan antarmuka, token sistem desain, dan dokumentasi proyek ini dibantu oleh **Google Gemini / Antigravity**.

---

**Penulis:** [Lintas Atlantik Mannawang](https://github.com/Atlantikmnwg)
