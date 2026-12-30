/**
 * Unified Scan-First SVG Icon System for Pusaka Kemenag UI/UX Redesign (v2.2).
 *
 * Design principles:
 * - 24x24 geometric grid, consistent 1.8px stroke, rounded caps/joins.
 * - Distinct, concrete silhouettes so users can locate services visually BEFORE reading labels.
 * - Zero decorative AI glyphs (no generic sparkles/orbs/emojis); every icon maps directly to domain meaning.
 * - Strictly paired with visible text labels; every SVG uses aria-hidden="true".
 */

function svgWrap(inner, size = 22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

export const RELIGION_ICONS = {
  islam: svgWrap(
    '<path d="M12 3a8.5 8.5 0 1 0 8.5 11.4A6.8 6.8 0 1 1 12 3z"/><polygon points="17.5 5 18.4 7.1 20.6 7.3 18.9 8.8 19.4 11 17.5 9.8 15.6 11 16.1 8.8 14.4 7.3 16.6 7.1 17.5 5"/>',
    24
  ),
  kristen: svgWrap(
    '<path d="M12 3v18"/><path d="M7 9h10"/>',
    24
  ),
  katolik: svgWrap(
    '<path d="M12 3v18"/><path d="M7 9h10"/><circle cx="12" cy="9" r="5"/>',
    24
  ),
  hindu: svgWrap(
    '<path d="M4 20h16"/><path d="M7 20v-4h10v4"/><path d="M8 16l2-5h4l2 5"/><path d="M10 11l2-6 2 6"/>',
    24
  ),
  buddha: svgWrap(
    '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    24
  ),
  khonghucu: svgWrap(
    '<path d="M4 9c5 2 11 2 16 0"/><path d="M6 13h12"/><path d="M7 13v7M17 13v7M4 20h16"/><circle cx="12" cy="5.5" r="1.5"/>',
    24
  )
};

/**
 * Core domain icon primitives (shared across service cards, category tabs,
 * education pillars, hero quick tags, and global search results for visual memory).
 */
const ICON_PATHS = {
  // Haji & Umrah: Kubus Ka'bah dengan pita Kiswah & pintu Multazam
  kaaba:
    '<path d="M12 3L4.5 7v10L12 21l7.5-4V7L12 3z"/><path d="M4.5 7L12 11l7.5-4"/><path d="M12 11v10"/><path d="M4.5 10.2L12 14.2l7.5-4"/><path d="M14.5 16v3"/>',

  // Buku Manasik Ramah Lansia: Buku terbuka + simbol hati kepedulian lansia
  'manasik-book':
    '<path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H11v15H4.5A2.5 2.5 0 0 0 2 21.5z"/><path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H13v15h6.5a2.5 2.5 0 0 1 2.5 2.5z"/><path d="M16.5 9.2c.6-.8 1.9-.7 2.3.2.4.9-.2 1.9-2.3 3.3-2.1-1.4-2.7-2.4-2.3-3.3.4-.9 1.7-1 2.3-.2z"/>',

  // Verifikasi Travel PPIU/PIHK: Perisai perlindungan jemaah dengan tanda centang
  'shield-check':
    '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z"/><path d="M9 12.2l2.1 2.1 4.2-4.4"/>',

  // Pendaftaran Sertifikasi Halal (SEHATI/SIHALAL): Lencana segel sertifikat halal bercentang
  'halal-seal':
    '<circle cx="12" cy="10" r="6.5"/><path d="M9.3 10.1l1.9 1.9 3.6-3.8"/><path d="M8.5 15.6L7 21l5-2.2L17 21l-1.5-5.4"/>',

  // Cek Produk Halal BPJPH: Kaca pembesar + centang verifikasi produk
  'halal-search':
    '<circle cx="10.5" cy="10.5" r="6.8"/><path d="M15.6 15.6L20.5 20.5"/><path d="M8 10.6l1.7 1.7 3.5-3.6"/>',

  // Pendaftaran Nikah Online (SIMKAH): Dua cincin pernikahan bertaut
  'wedding-rings':
    '<circle cx="9.2" cy="13.2" r="5"/><circle cx="14.8" cy="13.2" r="5"/><path d="M9.2 8.2L7.7 5.8h3l-1.5 2.4z"/>',

  // Cek Keabsahan Buku & Kartu Nikah: Dokumen buku nikah resmi + centang verifikasi
  'doc-verify':
    '<path d="M6 3.5h8.5L19 8v12.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1z"/><path d="M14 3.5V8h4.5"/><path d="M9 14.2l2 2 4-4.2"/>',

  // Beasiswa Indonesia Bangkit (BIB): Topi wisuda / toga pendidikan tinggi
  'grad-cap':
    '<path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z"/><path d="M6 11.4v4.8c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.8"/><path d="M20 10.5v5.5"/>',

  // Pelatihan Jarak Jauh (MOOC PINTAR): Layar kelas daring dengan tombol putar materi
  'online-course':
    '<rect x="3" y="4" width="18" height="12.5" rx="2"/><path d="M8 20h8"/><path d="M12 16.5V20"/><polygon points="10.2 8 15 10.3 10.2 12.6 10.2 8"/>',

  // Bantuan Operasional & Rumah Ibadah: Tangan menopang bangunan / bantuan sarana
  'aid-grant':
    '<path d="M6 11l6-5 6 5"/><path d="M8 10.5V15h8v-4.5"/><path d="M3 17.5h4.5l2.5 1.8h6.5a1.5 1.5 0 0 1 0 3H9.5L5.5 20H3"/>',

  // Pengaduan Masyarakat (DUMAS): Balon laporan dengan tanda seru tegas
  'report-alert':
    '<path d="M21 12a8.2 8.2 0 0 1-8.2 8.2c-1.4 0-2.8-.3-4-.9L3.5 20.5l1.3-4.6A8.1 8.1 0 0 1 4.6 12 8.2 8.2 0 1 1 21 12z"/><path d="M12 8.2v4.3"/><circle cx="12" cy="15.7" r="0.7" fill="currentColor"/>',

  // PPID & Layanan Rawat Kerukunan: Buku informasi publik dengan simbol (i)
  'public-info':
    '<rect x="4" y="3.5" width="16" height="17" rx="2.2"/><circle cx="12" cy="9" r="0.8" fill="currentColor"/><path d="M12 12v4.5"/><path d="M8.5 16.5h7"/>',

  // Live Agent Pusaka: Headset petugas layanan aktif + mic
  'live-agent':
    '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="3.5" height="5.5" rx="1.5"/><rect x="17.5" y="13" width="3.5" height="5.5" rx="1.5"/><path d="M17.5 18.5A3.5 3.5 0 0 1 14 21h-2.5"/>',

  // Presensi ASN Kemenag: Pin lokasi + tanda centang kehadiran kerja
  'asn-presence':
    '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><path d="M9.3 10.2l1.8 1.8 3.6-3.7"/>',

  // SIM SDM & Kepegawaian ASN: Kartu ID Pegawai (Lencana kedinasan + profil & garis NIP)
  'asn-id-card':
    '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.8 15.8a3.2 3.2 0 0 1 5.4 0"/><path d="M14 9.5h4.2"/><path d="M14 13h4.2"/><path d="M14 16h2.8"/>',

  // Lembaga Pendidikan Kemenag: Gedung kampus/madrasah berpilar
  'campus-building':
    '<path d="M3 9.5L12 4l9 5.5"/><path d="M5 10v8.5M9.5 10v8.5M14.5 10v8.5M19 10v8.5"/><path d="M3 18.5h18"/><path d="M2 21h20"/>',

  // Layanan EMIS 4.0: Basis data (silinder) + grafik data pendidikan
  'emis-database':
    '<ellipse cx="10" cy="6" rx="6" ry="2.5"/><path d="M4 6v10c0 1.4 2.7 2.5 6 2.5 1 0 2-.1 2.8-.3"/><path d="M4 11c0 1.4 2.7 2.5 6 2.5"/><path d="M16 6v5"/><path d="M15.5 20v-4"/><path d="M18.5 20v-6.5"/><path d="M21.5 20v-2.5"/>',

  // Perpustakaan Digital: Buku terbuka rapi
  'digital-library':
    '<path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h6.5v16H5a2.5 2.5 0 0 0-2.5 2.5z"/><path d="M21.5 5.5A2.5 2.5 0 0 0 19 3h-6.5v16H19a2.5 2.5 0 0 1 2.5 2.5z"/><path d="M6 7.5h3"/><path d="M6 11h3"/><path d="M15 7.5h3"/><path d="M15 11h3"/>',

  // Kategori Populer: Pita penanda layanan prioritas
  bookmark:
    '<path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/>',

  // Video Pembelajaran
  video:
    '<rect x="3" y="5" width="18" height="14" rx="2.2"/><polygon points="10 9 15.5 12 10 15 10 9"/>',

  // Utilitas Jadwal Sholat & Kompas Kiblat
  'prayer-clock':
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  'qibla-compass':
    '<circle cx="12" cy="12" r="9"/><polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2"/>',

  // Tashih Al-Qur'an (LPMQ): Mushaf Al-Qur'an dengan tanda centang validasi
  'quran-tashih':
    '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H19"/><path d="M9.2 9.8l1.8 1.8 3.6-3.7"/>',

  // Alkitab Katolik Audio: Headphone + gelombang suara audio inklusif
  'audio-book':
    '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3.5" y="13" width="3" height="5" rx="1.2"/><rect x="17.5" y="13" width="3" height="5" rx="1.2"/><path d="M10 14v3M12 12.5v6M14 14v3"/>',

  // Paket Materi Manasik Haji & Umrah (19 Seri Video + Buku + Doa + Ziarah)
  'manasik-playlist':
    '<rect x="3" y="4" width="14" height="12" rx="2"/><polygon points="8.5 7.6 13 10 8.5 12.4 8.5 7.6"/><path d="M7 20h12a2 2 0 0 0 2-2V8"/>',

  // Pendaftaran Petugas Haji (PPIH): Profil petugas dengan lencana tugas
  'hajj-officer':
    '<circle cx="9.5" cy="8" r="3.5"/><path d="M3.5 19.5a6 6 0 0 1 12 0"/><path d="M17.5 11.5l3 1.2v2.6c0 2-1.3 3.7-3 4.2-1.7-.5-3-2.2-3-4.2v-2.6l3-1.2z"/>',

  // Layanan Pendidikan Tinggi Islam (SILADIKTIS): Pilar kampus + toga/kubah ilmu
  'ptki-academic':
    '<path d="M3 10l9-5 9 5"/><path d="M6 10.5V18M10 10.5V18M14 10.5V18M18 10.5V18"/><path d="M3 18h18"/><path d="M2 21h20"/><circle cx="12" cy="7.8" r="1"/>',

  // Penilaian Buku Pendidikan Agama (PBPA): Buku teks + tanda centang telaah
  'book-review':
    '<path d="M4 4.5A2 2 0 0 1 6 2.5h12a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 7.5h8"/><path d="M8 11h4"/><path d="M9.5 16l1.7 1.7 3.8-3.8"/>',

  // Layanan Terpadu Bimas Katolik (ERRIKA, SIPAKDO, SIP2KAT, SIBANDOKAT)
  'bimas-katolik':
    '<path d="M12 3v12"/><path d="M8.5 7h7"/><circle cx="12" cy="7" r="4"/><path d="M4 21v-3.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2V21"/><path d="M9 18.5h6"/>',

  // Rekap Bantuan & Beasiswa (Internal ASN): Grafik batang laporan rekapitulasi
  'rekap-chart':
    '<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M8 16v-4"/><path d="M12 16V9"/><path d="M16 16v-2.5"/>'
};

export function getDomainIcon(iconKey, size = 22) {
  const path = ICON_PATHS[iconKey] || ICON_PATHS['public-info'];
  return svgWrap(path, size);
}

export const CATEGORY_ICON_KEYS = {
  populer: 'bookmark',
  haji: 'kaaba',
  halal: 'halal-seal',
  nikah: 'wedding-rings',
  keagamaan: 'quran-tashih',
  beasiswa: 'grad-cap',
  pengaduan: 'report-alert',
  asn: 'asn-id-card'
};
