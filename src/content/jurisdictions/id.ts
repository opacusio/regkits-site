/**
 * ID content for all three jurisdiction detail pages. Facts mirror the source
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "eu-ai-act": {
    data: {
      badge: "Diperbarui: Desember 2026 · mencerminkan AI Omnibus (Regulasi 2026/1744)",
      title: "EU AI Act untuk tim SaaS kecil: apa yang berlaku dan sejak kapan",
      subtitle:
        "Peta kewajiban EU AI Act (Regulasi (UE) 2024/1689) dalam bahasa sederhana pasca AI Omnibus — tenggat yang penting untuk chatbot, konten AI, dan kasus penggunaan berisiko tinggi, serta templat yang bisa Anda terapkan dalam satu malam tanpa biaya firma hukum.",
      ogImage: "/og/og-eu.png",
      sections: [
        {
          h2: "Tenggat yang penting (2025–2028)",
          bullets: [
            "Sejak 02.02.2025 — literasi AI (Art. 4) dan larangan praktik terlarang (Art. 5): skoring sosial, pengenalan emosi di tempat kerja dan pendidikan, pengumpulan gambar wajah tanpa target, dan lainnya.",
            "Sejak 02.08.2025 — kewajiban model tujuan umum (GPAI): dokumentasi teknis, kebijakan hak cipta, ringkasan data pelatihan.",
            "Sejak 02.08.2026 — transparansi Pasal 50: chatbot wajib memberi tahu bahwa pengguna berbicara dengan AI; sistem pengenalan emosi dan kategorisasi biometrik wajib memberi tahu orang yang terpapar; deepfake wajib diungkapkan.",
            "Mulai 02.12.2026 — penandaan konten AI yang dapat dibaca mesin (Art. 50(2)) berlaku untuk sistem yang sudah dipasarkan; ditambah praktik terlarang baru (pembuatan gambar intim non-konsensual dan CSAM oleh AI).",
            "02.12.2027 — kewajiban risiko tinggi (Annex III) berlaku: manajemen risiko, tata kelola data, logging, pengawasan manusia, penilaian kesesuaian. Ditunda dari 02.08.2026 oleh AI Omnibus.",
            "02.08.2028 — AI berisiko tinggi yang tertanam dalam produk teregulasi (Annex I).",
          ],
        },
        {
          h2: "Yang harus dilakukan tim SaaS kecil sekarang",
          bullets: [
            "Buat inventaris setiap fitur AI yang Anda rilis atau gunakan, dengan penyedia setiap model.",
            "Periksa setiap kasus penggunaan terhadap daftar praktik terlarang Art. 5 dan simpan hasil peninjauan.",
            "Jika Anda menjalankan chatbot, tambahkan pengungkapan interaksi AI; jika menerbitkan gambar, audio, atau video buatan AI, tambahkan penandaan mesin dan label yang terlihat (Art. 50).",
            "Jalankan pelatihan literasi AI untuk staf yang mengoperasikan atau mengawasi AI, dan simpan catatan penyelesaian (Art. 4).",
            "Jika sistem Anda masuk Annex III (ketenagakerjaan, kredit, pendidikan, layanan esensial), mulai gap assessment sekarang — jangka waktu hingga 02.12.2027 lebih pendek dari kelihatannya.",
          ],
        },
        {
          h2: "Denda",
          paragraphs: [
            "Hingga €35 juta atau 7% omzet global untuk praktik terlarang; hingga €15 juta atau 3% untuk sebagian besar kewajiban lain. Batas bawah berlaku untuk UMK dan penyedia kecil — tetapi paparan skala €15 juta adalah eksistensial bagi tim kecil, itulah mengapa disiplin dokumentasi lebih penting daripada rumusan hukum.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "EU AI Act Kit Core ($149) adalah paket dokumen layanan mandiri: paket pengungkapan dan pelabelan Pasal 50 (pemberitahuan chatbot siap tempel, label konten AI), daftar sistem AI, checklist skrining Art. 5, pelatihan literasi AI dengan kuis dan sertifikat, templat permintaan dokumentasi GPAI vendor. Word/PDF + Excel, penyelesaian 2–4 jam, lisensi satu perusahaan.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah EU AI Act berlaku untuk SaaS saya jika perusahaan di luar UE?",
          a: "Ya. Regulasi ini berlaku untuk penyedia yang memasarkan sistem AI di UE dan deployer yang keluaran sistemnya digunakan di UE. Jika pelanggan UE memakai produk Anda, Anda termasuk dalam lingkupnya di mana pun Anda terdaftar.",
        },
        {
          q: "Apakah pengungkapan chatbot benar-benar wajib sejak Agustus 2026?",
          a: "Ya — Art. 50(1) berlaku sejak 02.08.2026: pengguna harus diberi tahu saat berinteraksi dengan sistem AI, kecuali hal itu jelas bagi pengamat yang cermat. AI Omnibus tidak menunda kewajiban ini; hanya tenggat penandaan mesin untuk sistem yang sudah dipasarkan yang digeser ke 02.12.2026.",
        },
        {
          q: "Apa saja yang persisnya diubah AI Omnibus?",
          a: "Diterbitkan di Jurnal Resmi 24.07.2026 (Regulasi 2026/1744): kewajiban risiko tinggi (Annex III) ditunda ke 02.12.2027 dan sistem tertanam Annex I ke 02.08.2028; praktik terlarang baru (generator NCII/CSAM) berlaku sejak 02.12.2026; literasi AI dilonggarkan menjadi kewajiban mendukung literasi staf alih-alih menjamin suatu tingkat.",
        },
        {
          q: "Apakah saya perlu penilaian kesesuaian sekarang?",
          a: "Hanya jika sistem Anda berisiko tinggi (Annex III atau Annex I). Sebagian besar SaaS — chatbot, pembuatan konten, rekomendasi — berisiko terbatas dan membutuhkan langkah transparansi, bukan penilaian kesesuaian. Jalankan pemeriksa gratis untuk melihat kelas kasus penggunaan Anda.",
        },
        {
          q: "Berapa sanksinya?",
          a: "Denda administratif hingga €35 juta atau 7% omzet dunia untuk praktik terlarang, hingga €15 juta atau 3% untuk sebagian besar pelanggaran lain, dengan batas lebih rendah untuk UMK dan penyedia kecil. Otoritas negara anggota menegakkan sejak 02.08.2026.",
        },
      ],
      cta: {
        title: "Terapkan Pasal 50 dalam satu malam",
        text: "Templat, generator pengungkapan chatbot, dan pemeriksa gratis — mulai dari penilaian mandiri gratis, beli kit saat Anda siap mengisi dokumen.",
        primaryLabel: "EU AI Act Kit Core — $149",
        primaryHref: "/landing/en/#pricing-en",
        checkerLabel: "Jalankan pemeriksa gratis dulu",
        telegramNote: "Kami melacak perubahan hukum AI setiap hari —",
        telegramLabel: "Sorotan Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("eu-ai-act", "id"),
        { href: "/tools/chatbot-disclosure", label: "Generator pengungkapan chatbot" },
        { href: "/tools/deadline-calculator", label: "Kalkulator tenggat" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Tanggal mencerminkan AI Omnibus (Regulasi (UE) 2026/1744) per Desember 2026 — verifikasi teks terkini sebelum mengandalkan tenggat tertentu.",
    },
    meta: {
      title: "EU AI Act bahasa Indonesia: tenggat, kewajiban, templat (2026–2028)",
      description:
        "EU AI Act pasca AI Omnibus: yang berlaku untuk chatbot dan konten AI sejak 02.08.2026, tenggat risiko tinggi (02.12.2027 / 02.08.2028), denda, templat untuk menerapkan Pasal 50 dalam satu malam.",
    },
  },

  "243-fz": {
    data: {
      badge: "Diperbarui: Desember 2026 · 243-FZ, lapisan 152-FZ",
      title: "Undang-Undang Federal Rusia 243-FZ dan penandaan konten AI: yang harus dilakukan situs dan SaaS",
      subtitle:
        "Peta kewajiban berbahasa sederhana berdasarkan UU Federal Rusia No. 243-FZ tentang kecerdasan artifisial dan lapisan data pribadi 152-FZ terkait — dengan tanggal, tanpa panik, dan templat siap pakai yang bisa diisi dalam satu malam.",
      ogImage: "/og/og-ru.png",
      sections: [
        {
          h2: "Tanggal kunci",
          bullets: [
            "01.09.2026 — ketentuan kerangka 243-FZ berlaku: pendekatan terhadap sistem AI, daftar inventaris, persyaratan dasar.",
            "01.03.2027 — penandaan konten AI wajib (Art. 9 243-FZ). Sebelum tanggal itu penandaan adalah hak pengguna; setelahnya menjadi kewajiban pemilik layanan dan situs.",
            "Berlaku sekarang, tanpa tenggat — lapisan 152-FZ: kebijakan pemrosesan data pribadi, formulir persetujuan, notifikasi Roskomnadzor untuk operator, lokalisasi basis data warga Rusia.",
            "Peraturan pelaksana (templat klasifikasi, formulir notifikasi) diterbitkan bertahap — ikuti pembaruan agar tidak perlu mengulang pekerjaan.",
          ],
        },
        {
          h2: "Yang harus dilakukan sekarang",
          bullets: [
            "Susun daftar sistem AI: di mana Anda menggunakan AI — milik sendiri atau pihak ketiga, untuk apa, siapa penyedia modelnya.",
            "Siapkan mekanisme penandaan sebelum 01.03.2027: di mana konten AI muncul di situs dan produk, seperti apa bentuk labelnya, bagaimana penerapannya otomatis.",
            "Perbarui kebijakan pemrosesan data pribadi dan formulir persetujuan; periksa apakah notifikasi Roskomnadzor sudah diajukan.",
            "Jika peluncurannya baru, bangun penandaan langsung ke dalam produk — menata ulang setelah 01.03.2027 lebih mahal.",
          ],
        },
        {
          h2: "Tanggung jawab hukum",
          paragraphs: [
            "Pelanggaran ketentuan penandaan konten AI dan kecacatan pemrosesan data pribadi memicu tanggung jawab administratif menurut KUHP Administrasi Rusia (KoAP): denda, perintah kepatuhan, dan untuk pelanggaran 152-FZ tertentu — denda berbasis omzet. Pasal dan jumlah pastinya bergantung pada pelanggaran; periksa rumusan KoAP terkini sebelum mengambil keputusan.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "Kit «243-FZ Start» (9.900 RUB) berisi daftar sistem AI, kebijakan penggunaan AI, checklist penandaan, dan templat notifikasi: Word/PDF + Excel, penyelesaian 2–4 jam. Kit «152-FZ Site» (4.900 RUB) menambahkan kebijakan privasi situs, formulir persetujuan, notifikasi Roskomnadzor, dan checklist halaman. Keduanya memungkinkan Anda membuat dokumen sendiri mengikuti instruksi langkah demi langkah — tanpa biaya pengacara 4.000–20.000 RUB.",
          ],
        },
      ],
      faq: [
        {
          q: "Siapa yang tercakup 243-FZ?",
          a: "Semua orang yang membuat atau menggunakan sistem AI di Rusia: situs dengan konten AI, layanan chatbot, SaaS dengan pembuatan konten. Untuk usaha kecil, undang-undang menetapkan persyaratan dasar tanpa pengetatan sektoral.",
        },
        {
          q: "Apakah saya harus menandai konten AI sekarang?",
          a: "Sampai 01.03.2027, penandaan adalah hak pengguna, bukan kewajiban pemilik. Tetapi bangun mekanismenya lebih awal: setelah 01.03.2027, ketiadaan label menjadi pelanggaran, dan perubahan produk di menit terakhir lebih mahal.",
        },
        {
          q: "Bagaimana dengan 152-FZ untuk situs biasa?",
          a: "Lapisan 152-FZ telah berlaku bertahun-tahun: perlu kebijakan pemrosesan data pribadi yang mutakhir, persetujuan untuk pengumpulan (cookies, formulir, analitik), dan notifikasi Roskomnadzor untuk operator. Ini sumber keluhan paling umum terhadap situs — dan yang termurah untuk diperbaiki.",
        },
        {
          q: "Berapa denda untuk ketiadaan penandaan?",
          a: "Pelanggaran aturan AI dan data pribadi dikenai denda administratif menurut KoAP Rusia. Jumlah pastinya bergantung pada jenis pelanggaran dan rumusan KoAP terkini — kit menyertakan tabel sanksi terkini, dan paket Pemantauan terus memperbaruinya.",
        },
        {
          q: "Apakah saya butuh pengacara?",
          a: "Untuk situs tipikal atau SaaS kecil — tidak: kit menyediakan dokumen siap pakai dan instruksi. Pengacara diperlukan untuk kasus non-standar: skoring pelanggan, data medis, algoritma HR — di sanalah rezim risiko tinggi dimulai.",
        },
      ],
      cta: {
        title: "Siapkan penandaan dalam satu malam",
        text: "Jalankan pemeriksa gratis lebih dulu — lihat kewajiban Anda sesuai tanggal. Lalu ambil kitnya: isi templat mengikuti instruksi.",
        primaryLabel: "Kit «243-FZ Start» — 9.900 RUB",
        primaryHref: "/pay/ru/",
        checkerLabel: "Pemeriksaan gratis",
        telegramNote: "Kami melacak perubahan hukum AI setiap hari —",
        telegramLabel: "Sorotan Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("243-fz", "id"),
        { href: "/tools/ai-label", label: "Generator label konten AI" },
        { href: "/tools/deadline-calculator", label: "Kalkulator tenggat" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Tanggal dan persyaratan berlaku per Desember 2026; verifikasi rumusan terkini undang-undang dan peraturan pelaksana sebelum mengambil keputusan.",
    },
    meta: {
      title: "UU Rusia 243-FZ: penandaan konten AI mulai 01.03.2027 — yang harus dilakukan situs",
      description:
        "243-FZ tentang AI dan lapisan 152-FZ: tanggal kunci (01.09.2026, 01.03.2027), daftar sistem AI, penandaan konten AI, kebijakan dan persetujuan, notifikasi Roskomnadzor. Templat dan checklist dalam kit «243-FZ Start», 9.900 RUB.",
    },
  },

  "luat-ai-vn": {
    data: {
      badge: "Diperbarui: Desember 2026 · UU AI 134/2025/QH15 + PDPL 91/2025/QH15",
      title: "UU AI Vietnam 134/2025 dan PDPL 91/2025: checklist untuk produk Anda",
      subtitle:
        "Peta kewajiban AI Vietnam dalam bahasa Indonesia: klasifikasi risiko, transparansi chatbot, pelabelan konten AI, data pribadi — dengan tenggat konkret dan templat siap pakai, tanpa pengacara yang dibayar per jam.",
      ogImage: "/og/og-vn.png",
      sections: [
        {
          h2: "Tenggat yang penting",
          bullets: [
            "01.01.2026 — PDPL 91/2025/QH15 berlaku: persetujuan sebagai dasar hukum utama, penilaian dampak, 11 hak subjek data. UU Industri Teknologi Digital 71/2025/QH15 mulai menerapkan ketentuan AI-nya.",
            "01.03.2026 — UU AI 134/2025/QH15 berlaku: klasifikasi sistem menurut risiko sebelum peluncuran, transparansi chatbot, pelabelan konten AI dan deepfake.",
            "01.05.2026 — Keputusan 142/2026/NĐ-CP (panduan implementasi rinci) berlaku.",
            "01.03.2027 — tenggat transisi: sistem yang sudah beroperasi sebelum 01.03.2026 harus menuntaskan klasifikasi risiko dan memberi tahu regulator.",
          ],
        },
        {
          h2: "Yang harus dilakukan sekarang",
          bullets: [
            "Klasifikasikan setiap sistem AI menurut tingkat risiko (tinggi/sedang/rendah) dan simpan catatan klasifikasinya.",
            "Buka chatbot secara jelas: pengguna harus tahu mereka berbicara dengan AI; beri label pada konten buatan AI dan deepfake.",
            "Tinjau alur persetujuan menurut PDPL: dasar \"kepentingan sah\" yang luas sudah tidak ada — perlu persetujuan eksplisit untuk setiap tujuan.",
            "Data sensitif (kesehatan, biometrik, lokasi, keuangan, perilaku daring, gambar dokumen identitas): persetujuan eksplisit wajib menurut Keputusan 356/2025/NĐ-CP.",
            "Siapkan proses hak subjek data: konfirmasi dalam 2 hari kerja, jawab dalam 7–10 hari kerja.",
            "Organisasi asing yang memproses data dalam jumlah besar milik orang di Vietnam: tunjuk titik kontak di Vietnam.",
          ],
        },
        {
          h2: "Penegakan",
          paragraphs: [
            "Penegak utama adalah Kementerian Keamanan Publik (unit A05) bersama regulator sektor. Pelanggaran UU AI dan PDPL dapat berujung pada denda administratif, penghentian sistem atau layanan, dan sanksi lainnya. Bagi tim kecil, risiko terbesar adalah keluhan pengguna soal data pribadi — bangun catatan persetujuan dan proses penanganan hak sejak dini.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "Kit bahasa Vietnam untuk UU AI 134/2025 + PDPL sedang difinalisasi (ditinjau pengacara Vietnam) — tinggalkan email untuk mendapat pemberitahuan peluncuran dan harga awal. Sementara itu: jalankan pemeriksa gratis untuk melihat kewajiban Anda menurut tenggat, dan gunakan EU AI Act Kit Core ($149) jika Anda melayani pelanggan UE.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah UU AI 134/2025 berlaku untuk produk kecil?",
          a: "Ya. UU ini berlaku untuk penyedia dan deployer sistem AI di Vietnam, termasuk tim kecil. Sebagian besar kewajiban saat ini adalah transparansi (chatbot, konten AI) dan klasifikasi risiko — bukan penilaian kesesuaian yang mahal seperti pada sistem risiko tinggi.",
        },
        {
          q: "Apakah chatbot saya wajib mengumumkan bahwa itu AI?",
          a: "Ya. Sejak 01.03.2026, chatbot wajib memberi tahu pengguna bahwa mereka berbicara dengan sistem AI, dan konten buatan AI serta deepfake wajib dilabeli. Ini kewajiban yang paling langsung dan termudah — lakukan sekarang.",
        },
        {
          q: "Apa yang berubah dengan PDPL dibanding sebelumnya?",
          a: "PDPL 91/2025 (berlaku 01.01.2026) menjadikan persetujuan sebagai dasar hukum utama — dasar \"kepentingan sah\" yang luas hilang; mewajibkan penilaian dampak pemrosesan data; menetapkan 11 hak subjek data dengan tenggat jawaban spesifik; data sensitif memerlukan persetujuan eksplisit.",
        },
        {
          q: "Sistem kami sudah berjalan sebelum 01.03.2026 — bagaimana?",
          a: "Ada masa transisi hingga 01.03.2027: tuntaskan klasifikasi risiko dan beri tahu regulator. Sistem yang diluncurkan setelah 01.03.2026 harus diklasifikasikan sebelum peluncuran.",
        },
        {
          q: "Apa saja yang termasuk data sensitif?",
          a: "Kesehatan, biometrik, lokasi, keuangan, data perilaku daring, gambar dokumen identitas, dan kredensial masuk — menurut Keputusan 356/2025/NĐ-CP. Pemrosesan jenis ini memerlukan persetujuan eksplisit; tidak bisa disembunyikan dalam ketentuan umum.",
        },
      ],
      cta: {
        title: "Jalankan pemeriksaan gratis 5 menit",
        text: "Jalankan pemeriksaan untuk melihat kewajiban Anda sesuai tenggat. Kit bahasa Vietnam segera hadir — tinggalkan email untuk mendapat pemberitahuan.",
        primaryLabel: "Jalankan pemeriksaan gratis",
        primaryHref: "/id",
        checkerLabel: "Lihat kit UE (EN)",
        telegramNote: "Kami melacak perubahan hukum AI setiap hari —",
        telegramLabel: "Sorotan Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("luat-ai-vn", "id"),
        { href: "/tools/deadline-calculator", label: "Kalkulator tenggat" },
        { href: "/tools/chatbot-disclosure", label: "Generator pengungkapan chatbot" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Tenggat dan persyaratan mencerminkan situasi Desember 2026 — periksa teks yang berlaku sebelum mengambil keputusan.",
    },
    meta: {
      title: "UU AI Vietnam 134/2025 & PDPL 91/2025: tenggat dan checklist",
      description:
        "Vietnam: UU AI 134/2025/QH15 (berlaku 01.03.2026), PDPL 91/2025/QH15 (01.01.2026), Keputusan 142/2026/NĐ-CP (01.05.2026). Klasifikasi risiko, transparansi chatbot, pelabelan konten AI, persetujuan PDPL — checklist bahasa Indonesia.",
    },
  },
};

export default pages;
