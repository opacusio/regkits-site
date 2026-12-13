/**
 * Legal documents for regkits.com — Bahasa Indonesia.
 * Translated from the English source (src/components/legal/{terms,privacy,refund}.ts).
 * Verbatim items preserved: ИП Копылов Андрей Петрович, INN 870700356425,
 * hello@regkits.com, Telegram @regkits, regkits.com, PDF/Word/Excel, FIRST10,
 * СБП, BIDV, VietQR, Paddle, formsubmit.co and all legal / pay URLs.
 * Market route for Indonesia: e-mail invoice with USD checkout (≈ Rp 1,6 jt),
 * Paddle card checkout being connected — see /pay/id/. No QRIS claims.
 */

import type { LegalDoc, LegalDocsBundle } from "../types";

const TERMS_ID: LegalDoc = {
  title: "Syarat penjualan (penawaran publik)",
  updated: "Draf v1.0 · Desember 2026",
  intro:
    "Syarat ini mengatur penjualan kit kepatuhan digital (set dokumen dalam PDF/Word/Excel) oleh penjual yang disebut di bawah ini melalui regkits.com. Dengan membayar sebuah pesanan, Anda menerima syarat ini. Dokumen ini merupakan templat berbahasa sederhana untuk pemilik situs — mintalah pengacara memeriksanya sebelum mengandalkannya.",
  sections: [
    {
      h: "1. Penjual",
      p: [
        "Penjual: ИП Копылов Андрей Петрович (pengusaha perorangan, Rusia), INN 870700356425. Rincian bank ditampilkan pada halaman pembayaran yang Anda gunakan untuk membayar (Sberbank untuk pembayaran RUB melalui СБП; BIDV untuk transfer VND; penagihan melalui e-mail untuk pesanan USD/global).",
        "Kontak: hello@regkits.com · Telegram @regkits.",
      ],
    },
    {
      h: "2. Produk dan pengiriman",
      p: [
        "Produk berupa kit dokumen digital: daftar periksa, register, kebijakan, templat pemberitahuan dan materi pelatihan. Tidak ada pengiriman fisik.",
        "Setelah pembayaran dikonfirmasi, berkas beserta catatan lisensi dikirim ke e-mail yang Anda cantumkan dalam satu hari kerja. Jika tidak ada yang tiba, kirimkan e-mail kepada kami — kegagalan pengiriman diperbaiki tanpa biaya.",
      ],
    },
    {
      h: "3. Pesanan dan harga",
      p: [
        "Anda memesan melalui e-mail atau Telegram (nama produk + e-mail Anda), kemudian membayar melalui salah satu jalur pada halaman pembayaran: untuk pembeli dari Indonesia — invoice melalui e-mail dengan checkout USD (≈ Rp 1,6 jt untuk satu kit; checkout kartu Paddle sedang dihubungkan), lihat halaman pasar /pay/id/; untuk RUB — СБП atau transfer bank ke rekening penjual (halaman /pay/ru/); untuk VND — VietQR BIDV (halaman /pay/vn/).",
        "Harga ditampilkan pada halaman pembayaran dan ditetapkan per produk. Kode promo FIRST10 memberikan diskon 20% kepada sepuluh pembeli pertama untuk kit apa pun (pengumuman di kanal Telegram kami).",
      ],
    },
    {
      h: "4. Lisensi",
      p: [
        "Satu pembelian = lisensi untuk satu perusahaan (badan hukum pembeli) untuk menggunakan dokumen secara internal, termasuk menyesuaikannya dengan kontrak dan situsnya sendiri.",
        "Menjual kembali, menerbitkan, atau menyerahkan kit kepada pihak ketiga memerlukan Agency License. Materi bersifat informasional dan bukan merupakan nasihat hukum.",
      ],
    },
    {
      h: "5. Hukum yang berlaku dan sengketa",
      p: [
        "Untuk pembelian yang ditagih berdasarkan penawaran Rusia, hukum Rusia berlaku, dan aturan perlindungan konsumen yang bersifat wajib di yurisdiksi pembeli berlaku sejauh dapat diterapkan. Untuk pesanan internasional, hak konsumen yang bersifat wajib di negara pembeli tetap tidak terpengaruh. Ketentuan yang bersifat wajib dalam hukum Indonesia (termasuk Undang-Undang Pelindungan Data Pribadi sepanjang berlaku) tetap tidak terpengaruh.",
        "Silakan hubungi kami lebih dulu melalui e-mail — masalah praktis (pengiriman, format berkas, produk yang salah) diselesaikan lebih cepat lewat surat-menyurat daripada melalui klaim formal.",
      ],
    },
  ],
  note: "English: /legal/terms/ · Русская: /legal/ru/terms/ · Tiếng Việt: /legal/vi/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · Dokumen yang mengatur: syarat ini + halaman-halaman pembayaran regkits.com.",
};

const PRIVACY_ID: LegalDoc = {
  title: "Kebijakan privasi",
  updated: "Draf v1.0 · Desember 2026",
  intro:
    "Kebijakan ini menjelaskan data pribadi apa yang diproses oleh regkits.com dan untuk tujuan apa. Situs ini sengaja dibuat seminimal mungkin: checker kepatuhan itu sendiri tidak mengumpulkan apa pun. Mintalah pengacara memeriksa templat ini sebelum mengandalkannya.",
  sections: [
    {
      h: "1. Pengendali data",
      p: [
        "Pengendali data: ИП Копылов Андрей Петрович (pengusaha perorangan, Rusia), INN 870700356425 — kontak hello@regkits.com. Sebagai pengendali data pribadi perorangan, penjual tunduk pada hukum data pribadi Rusia (152-FZ); bagi pengunjung dari negara lain, aturan setempat yang bersifat wajib juga berlaku sejauh dapat diterapkan. Ketentuan yang bersifat wajib dalam hukum Indonesia (termasuk Undang-Undang Pelindungan Data Pribadi sepanjang berlaku) tetap tidak terpengaruh.",
      ],
    },
    {
      h: "2. Data yang kami kumpulkan dan alasannya",
      list: [
        "Alamat e-mail — hanya jika Anda memasukkannya sendiri: untuk memesan kit, meminta invoice, atau berlangganan e-mail laporan dan kalender tenggat waktu. Tujuan: pengiriman, dukungan dan, jika Anda berlangganan, pengiriman materi yang Anda minta.",
        "Korespondensi pesanan — e-mail Anda berisi nama produk dan tangkapan layar bukti pembayaran (jika Anda melampirkannya). Tujuan: mengonfirmasi pembayaran dan mengirimkan berkas.",
        "Jawaban checker — tidak pernah dikumpulkan. Kuesioner berjalan sepenuhnya di browser Anda; hasilnya tidak keluar dari sana kecuali Anda sendiri yang mencetak atau mengirimkannya.",
      ],
      p: [
        "Formulir e-mail ditangani oleh layanan formulir pihak ketiga (formsubmit.co) yang meneruskan kiriman ke kotak surat penjual. Situs saat ini tidak memuat analitik, cookie, maupun skrip pelacakan.",
      ],
    },
    {
      h: "3. Penyimpanan dan keamanan",
      p: [
        "E-mail pesanan disimpan di kotak surat penjual hanya selama diperlukan untuk mengirimkan produk dan menangani dukungan, kemudian dihapus atas permintaan atau setelah 12 bulan tanpa aktivitas. Tidak ada basis data, tidak ada ekspor CRM, tidak ada profil iklan.",
        "Anda dapat meminta penghapusan e-mail Anda dari korespondensi kami kapan saja: tulislah ke hello@regkits.com — kami konfirmasi dan hapus.",
      ],
    },
    {
      h: "4. Hak Anda",
      list: [
        "Meminta salinan data pribadi yang kami simpan tentang Anda (e-mail Anda).",
        "Meminta koreksi atau penghapusan.",
        "Menarik persetujuan atas kiriman selanjutnya kapan saja.",
        "Untuk permintaan yang terkait dengan hukum Rusia, Anda juga dapat menghubungi Roskomnadzor; rinciannya diberikan atas permintaan.",
      ],
      p: [
        "Kami menjawab permintaan subjek data dalam 10 hari kerja. Tidak ada dalam kebijakan ini yang membatasi hak-hak yang diberikan kepada Anda oleh hukum setempat yang bersifat wajib.",
      ],
    },
    {
      h: "5. Perubahan",
      p: [
        "Jika situs nantinya menambahkan analitik atau layanan buletin, kebijakan ini akan diperbarui sebelum skrip diaktifkan, dan data yang dikumpulkan akan dicantumkan secara eksplisit di sini.",
      ],
    },
  ],
  note: "English: /legal/privacy/ · Русская: /legal/ru/privacy/ · Tiếng Việt: /legal/vi/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · Kontak: hello@regkits.com.",
};

const REFUND_ID: LegalDoc = {
  title: "Kebijakan pengembalian dana",
  updated: "Draf v1.0 · Desember 2026",
  intro:
    "Produk RegKit adalah berkas digital yang dikirimkan melalui e-mail. Halaman ini menetapkan kapan uang dikembalikan. Kebijakan ini merupakan pilihan penjual, disusun agar tetap kompatibel dengan aturan wajib tentang penjualan jarak jauh dan perlindungan konsumen; mintalah pengacara memeriksanya sebelum mengandalkannya.",
  sections: [
    {
      h: "1. Jangka waktu pengembalian dana",
      p: [
        "7 hari sejak pengiriman: jika Anda belum mengunduh berkasnya, kirim e-mail ke hello@regkits.com dan kami akan mengembalikan seluruh jumlahnya melalui jalur yang sama dengan saat Anda membayar (СБП / VietQR / invoice bank).",
        "Setelah berkas diunduh, penjualan bersifat final — produk tidak dapat \"dikembalikan\" — tetapi kasus-kasus di bawah ini selalu berlaku.",
      ],
    },
    {
      h: "2. Kasus yang selalu dikembalikan atau diperbaiki tanpa biaya",
      p: [],
      list: [
        "Berkas tidak tiba atau tiba dalam kondisi rusak — kami kirim ulang dalam satu hari kerja atau mengembalikan dana.",
        "Anda keliru memesan kit dan belum mengunduhnya — kami tukar dengan kit yang tepat atau mengembalikan selisihnya.",
        "Pembayaran ganda — kelebihan jumlahnya dikembalikan penuh.",
      ],
    },
    {
      h: "3. Cara mengajukan permintaan",
      p: [
        "Kirim e-mail ke hello@regkits.com dengan nama produk, tanggal pembayaran, dan referensi pembayaran (atau tangkapan layar). Kami menjawab dalam 2 hari kerja dan, untuk pengembalian dana yang disetujui, mengirimkan uang kembali dalam 7 hari kerja melalui jalur pembayaran semula.",
        "Berdasarkan hukum perlindungan konsumen yang bersifat wajib, Anda dapat juga memiliki hak pembatalan atau garansi menurut undang-undang; tidak ada dalam kebijakan ini yang membatasi hak-hak tersebut. Ketentuan yang bersifat wajib dalam hukum Indonesia (termasuk Undang-Undang Pelindungan Data Pribadi sepanjang berlaku) tetap tidak terpengaruh.",
      ],
    },
    {
      h: "4. Pembelian dengan kode promo",
      p: [
        "Pengembalian dana untuk pesanan FIRST10 dihitung dari jumlah yang benar-benar dibayarkan (harga setelah diskon).",
      ],
    },
  ],
  note: "English: /legal/refund/ · Русская: /legal/ru/refund/ · Tiếng Việt: /legal/vi/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · Kontak: hello@regkits.com · Telegram @regkits.",
};

/** Bundle of the three legal documents in Bahasa Indonesia. */
export const DOCS_ID: LegalDocsBundle = {
  terms: TERMS_ID,
  privacy: PRIVACY_ID,
  refund: REFUND_ID,
};
