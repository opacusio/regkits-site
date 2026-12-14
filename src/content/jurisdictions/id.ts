/**
 * ID content for all eight jurisdiction detail pages. Facts mirror the source
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "us-ai-laws": {
    data: {
      badge:
        "Diperbarui: Desember 2026 · Colorado SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA/AIVIA · NYC LL 144 · UT SB 149",
      title:
        "Hukum AI negara bagian AS untuk tim kecil: Colorado, California, Texas, Illinois, NYC — apa yang berlaku, dan kapan",
      subtitle:
        "Belum ada undang-undang AI federal di AS, tetapi negara bagian tidak menunggu: kewajiban \"keputusan konsekuensial\" di Colorado mulai 01.01.2027, aturan provenance di California, larangan di Texas sejak 01.01.2026, gugatan kelompok biometrik di Illinois dan audit bias di NYC. Satu peta kewajiban yang menyentuh SaaS atau bisnis online kecil — dengan templat siap pakai.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Tenggat yang penting",
          bullets: [
            "Sejak 01.01.2026 — Texas TRAIGA (HB 149) berlaku: larangan berbasis intent (pemanasan luka diri/kekerasan, diskriminasi, deepfake/CSAM anak di bawah umur, pelanggaran hak konstitusional), kewajiban AI pemerintah; penegakan hanya oleh jaksa agung, jendela perbaikan 60 hari, penalti $10.000–12.000 (dapat diperbaiki) / $80.000–200.000 (tidak) / $2.000–40.000 per hari untuk pelanggaran berkelanjutan.",
            "Sejak 01.01.2026 — California AB 2013: dokumentasi data pelatihan publik untuk model generatif yang dirilis 01.01.2022 atau setelahnya; kewajiban penilaian risiko CPPA juga berlaku; California SB 53 menambahkan kerangka model frontier (≥ 10^26 FLOP).",
            "Sejak 02.08.2026 — California AI Transparency Act (SB 942, dipindahkan oleh AB 853): data provenance, label laten/manifest, dan kewajiban deteksi untuk penyedia tercakup — diperluas oleh SB 1000 (ditandatangani 30.09.2026): ambang 1 juta pengguna dihapus, kewajiban licensee/platform untuk 2027–2028 ditambahkan. $5.000 per pelanggaran.",
            "Sejak 2024–2025 — Utah SB 149: pengungkapan AI atas permintaan dalam transaksi konsumen, pengungkapan proaktif untuk profesi berlisensi, penalti hingga $2.500; Utah HB 452 menambah kewajiban chatbot kesehatan mental; Illinois HB 3773 (sejak 01.01.2026) melarang AI diskriminatif dalam ketenagakerjaan dan mewajibkan pemberitahuan.",
            "Berlaku sejak 05.07.2023 — NYC Local Law 144: audit bias independen tahunan untuk alat keputusan ketenagakerjaan otomatis, publikasi ringkasan hasil, dan pemberitahuan kandidat minimal 10 hari kerja sebelum digunakan; penalti DCWP $500 pertama / $500–1.500 berikutnya, setiap hari pelanggaran terpisah. Illinois BIPA (gugatan kelompok privat, $1.000–$5.000 per pelanggaran) berlaku sejak 2008.",
            "Mulai 01.01.2027 — Colorado SB 26-189 (ADMT Act, ditandatangani 14.05.2026, menggantikan SB 24-205): dokumentasi pengembang, pemberitahuan di titik interaksi, penjelasan bahasa sederhana dalam 30 hari setelah hasil merugikan, hak koreksi data dan peninjauan manusia, retensi catatan 3 tahun; aturan AG sebelum 01.01.2027. Hari yang sama: Colorado HB 26-1263 (Chatbot Safety Act) dan kewajiban chatbot California SB 243; kewajiban pemberitahuan/opt-out ADMT CPPA juga dimulai 01.01.2027.",
          ],
        },
        {
          h2: "Yang perlu dilakukan sekarang",
          bullets: [
            "Petakan jejak Anda di AS: di mana pengguna, pelamar, dan karyawan Anda, serta domain terregulasi apa yang disentuh — ketenagakerjaan, perumahan, kredit, asuransi, pendidikan, kesehatan, layanan pemerintah esensial.",
            "Saring alur biometrik lebih dulu: persetujuan tertulis (Illinois BIPA), jadwal retensi-penghapusan, larangan menjual biometrik — ini paparan gugatan kelompok terbesar di AS.",
            "Jika merekrut dengan AI: jadwalkan audit bias NYC LL 144, tambahkan pemberitahuan kandidat 10 hari kerja dan proses alternatif, periksa alur persetujuan Illinois AIVIA (dan penghapusan 30 hari) serta kewajiban pemberitahuan HB 3773.",
            "Siapkan paket Colorado ADMT sebelum 01.01.2027: pemberitahuan di titik interaksi, templat penjelasan hasil merugikan, permintaan dokumentasi pengembang, retensi catatan 3 tahun. Paket yang sama juga menutup kewajiban CPPA yang dimulai hari yang sama.",
            "Menjalankan chatbot — ungkapkan AI (Utah — atas permintaan sekarang; perlindungan remaja Colorado — mulai 01.01.2027). Meluncurkan AI generatif — publikasikan dokumentasi data pelatihan (AB 2013) dan periksa kewajiban provenance (SB 942/SB 1000).",
          ],
        },
        {
          h2: "Tanggung jawab hukum",
          paragraphs: [
            "Penegakan di AS sengaja dibuat campuran. Illinois BIPA ditegakkan melalui gugatan kelompok privat ($1.000 kelalaian / $5.000 disengaja per pelanggaran, satu pemulihan per metode pengumpulan setelah amandemen 2024). Texas dan Colorado ditegakkan hanya oleh jaksa agung — dengan jendela perbaikan 60 hari (Colorado berlaku hingga 01.01.2030) — dan DCWP New York menghitung setiap hari ketidakpatuhan sebagai pelanggaran terpisah.",
            "Dua peristiwa tingkat federal layak dipantau tetapi tidak menghentikan kewajiban: Executive Order 14365 (ditandatangani 11.12.2025) menekan regulasi negara bagian melalui pendanaan, dan litigasi xAI v. Weiser (D. Colo.) menangguhkan penegakan SB 24-205 lama — yang digantikan ADMT Act mulai 01.01.2027.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "US State AI Kit ($79) mengubah peta ini menjadi dokumen: matriks hukum negara bagian dengan status Desember 2026 untuk setiap kewajiban, templat penilaian dampak ADMT, paket pemberitahuan dan pengungkapan (pemberitahuan kandidat NYC, persetujuan Illinois AIVIA, pengungkapan chatbot Utah, pemberitahuan titik interaksi Colorado), register inventaris AI, kuesioner uji tuntas vendor, dan panduan audit NYC. Word/PDF + Excel, selesai dalam 2–4 jam — setiap fakta diverifikasi terhadap sumber primer yang tercantum di file SOURCES kit.",
          ],
        },
      ],
      faq: [
        {
          q: "Belum ada undang-undang AI federal — apakah hukum negara bagian benar-benar berlaku untuk perusahaan saya?",
          a: "Ya, dan mereka tidak menunggu Washington. Pada 2025 saja ada 1.208 RUU AI diajukan di negara-negara bagian (145 disahkan), dan 1.561 lagi hingga Maret 2026. Hukum negara bagian menjangkau perusahaan di luar AS kapan pun output sistemnya memengaruhi pengguna di sana. EO 14365 menekan lewat pendanaan, tetapi yang benar-benar ditangguhkan hanya Colorado SB 24-205 yang digugat — dan digantikan SB 26-189.",
        },
        {
          q: "Undang-undang mana yang paling berbahaya untuk tim kecil?",
          a: "Illinois BIPA — gugatan kelompok privat $1.000–$5.000 per orang per pelanggaran, dan fitur biometrik (login wajah, verifikasi ID) mudah ditambahkan tanpa menyadari kewajibannya. Kedua adalah NYC LL 144: $500–$1.500 per pelanggaran dihitung per hari, plus dokumen pemberitahuan. Mulai 01.01.2027 Colorado bergabung.",
        },
        {
          q: "Apa persisnya yang diminta Colorado SB 26-189?",
          a: "Ia menggantikan SB 24-205 dengan kerangka \"pemberitahuan dan pengungkapan\" untuk ADMT yang memengaruhi secara material keputusan konsekuensial: dokumentasi pengembang (kegunaan yang dimaksud, kategori data pelatihan, keterbatasan, instruksi peninjauan manusia), pemberitahuan di titik interaksi, penjelasan bahasa sederhana dalam 30 hari setelah hasil merugikan, hak koreksi data dan peninjauan manusia, retensi catatan 3 tahun. Mandat penilaian dampak tahunan sudah tidak ada — tetapi aturan final AG diharapkan sebelum 01.01.2027.",
        },
        {
          q: "Apakah aturan transparansi California berlaku jika perusahaan saya tidak di California?",
          a: "Jika layanan generatif Anda menjangkau pengguna di California — ya: kewajiban SB 942/SB 1000 (data provenance, pengungkapan, antarmuka deteksi) berlaku untuk penyedia tercakup yang melayani penduduk California, dan SB 1000 menghapus ambang 1 juta pengguna bulanan sebelumnya. Kewajiban dokumentasi AB 2013 berlaku untuk model yang dirilis 01.01.2022 atau setelahnya.",
        },
        {
          q: "Apakah Colorado SB 24-205 sudah mati?",
          a: "Secara efektif, ya: penegakan ditangguhkan pengadilan dalam xAI v. Weiser (April 2026), dan pada Mei 2026 legislatif mencabut lalu mengundangkannya kembali sebagai SB 26-189 yang berlaku 01.01.2027. Bangun untuk kerangka ADMT — pemberitahuan, pengungkapan, catatan — bukan rezim lama manajemen risiko dan penilaian tahunan.",
        },
      ],
      cta: {
        title: "Siap menghadapi gelombang 01.01.2027 dalam satu malam",
        text: "Jalankan pemeriksaan gratis dulu — lihat hukum negara bagian mana yang memicu produk Anda. Lalu ambil kit dan isi templatnya: pemberitahuan, persetujuan, panduan audit, dan register.",
        primaryLabel: "US State AI Kit — $79",
        primaryHref: "/pay/en/",
        checkerLabel: "Pemeriksaan gratis dulu",
        telegramNote: "Kami memantau perubahan hukum AI setiap hari —",
        telegramLabel: "Digest Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("us-ai-laws", "id"),
        { href: "/tools/chatbot-disclosure", label: "Gratis: generator pengungkapan chatbot" },
        { href: "/tools/deadline-calculator", label: "Gratis: kalkulator tenggat" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Fakta diverifikasi terhadap sumber primer (leg.colorado.gov, leginfo.ca.gov, capitol.texas.gov, le.utah.gov, ilga.gov, nyc.gov) per 13 Desember 2026; pembuatan aturan masih berlangsung — verifikasi sebelum mengambil keputusan.",
    },
    meta: {
      title: "Hukum AI negara bagian AS 2026–2027: Colorado ADMT, transparansi California, Texas TRAIGA — panduan",
      description:
        "Peta hukum AI negara bagian untuk tim kecil: kewajiban Colorado SB 26-189 mulai 01.01.2027, aturan provenance California SB 942/SB 1000, larangan Texas TRAIGA sejak 01.01.2026, Illinois BIPA/AIVIA, audit bias NYC LL 144, Utah SB 149. Pemberitahuan, templat persetujuan, dan kit $79.",
    },
  },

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
            "01.03.2027 — aturan penandaan Pasal 9 dari 243-FZ mulai berlaku: platform dengan lebih dari 500.000 pengguna harian dari Rusia wajib menyediakan kemampuan penandaan konten AI, sementara penandaan tetap menjadi hak pengguna. Penandaan wajib bagi pengembang model fondasional besar hanya berlaku jika rancangan undang-undang No. 131978-8 disetujui.",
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
          a: "Penandaan adalah hak pengguna, bukan kewajiban pemilik, dan tetap menjadi hak setelah 01.03.2027. Mulai tanggal itu, kewajiban baru hanya berlaku bagi platform dengan lebih dari 500.000 pengguna harian dari Rusia: menyediakan kemampuan penandaan; penandaan wajib bagi pengembang model fondasional hanya jika rancangan undang-undang No. 131978-8 disetujui. Tetap bangun mekanismenya lebih awal: perubahan produk di menit terakhir lebih mahal.",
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

  "korea-ai-act": {
    data: {
      badge: "Diperbarui: Desember 2026 · AI Basic Act (Law No. 20676) + PIPA",
      title: "AI Basic Act Korea: yang harus dilakukan penyedia dan pengguna sejak 22.01.2026",
      subtitle:
        "Peta Framework Act on the Development of AI and the Establishment of a Trust Base Korea dalam bahasa Indonesia — transparansi untuk AI generatif, kewajiban berdampak tinggi, aturan agen domestik, dan denda hingga KRW 30 juta — dengan templat siap pakai yang bisa Anda isi dalam satu malam.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Tanggal kunci",
          bullets: [
            "21.01.2025 — AI Basic Act (Law No. 20676) diundangkan.",
            "22.01.2026 — undang-undang berlaku, bersama Peraturan Pelaksanaannya: kewajiban transparansi untuk AI generatif dan berdampak tinggi, penilaian mandiri berdampak tinggi, ambang batas agen domestik.",
            "31.12.2025 — Peraturan Pelaksana diadopsi, melengkapi daftar berdampak tinggi dan ambang batasnya.",
            "Januari 2027 — masa tenggang satu tahun berakhir: denda administratif (hingga KRW 30 juta) mulai diberlakukan.",
          ],
        },
        {
          h2: "Yang harus dilakukan sekarang",
          bullets: [
            "Daftarkan sistem dan layanan AI yang Anda sediakan untuk atau berdampak pada pengguna di Korea — undang-undang ini berlaku ekstrateritorial untuk AI yang digunakan dari luar Korea.",
            "Periksa setiap kasus penggunaan terhadap area berdampak tinggi (layanan kesehatan, energi, transportasi, rekrutmen, analisis biometrik, dan lainnya yang disebutkan dalam peraturan pelaksana) dan simpan catatan penilaian mandirinya.",
            "Tambahkan pemberitahuan penggunaan AI di muka dan label konten buatan AI pada fitur generatif Anda (Art. 31).",
            "Jika Anda tidak memiliki kantor di Korea, periksa ambang batas agen domestik: pendapatan di atas KRW 1 triliun, pendapatan layanan AI di atas KRW 10 miliar, atau lebih dari 1 juta pengguna harian rata-rata di Korea.",
            "Jika Anda melatih model dengan 10^26 FLOPs atau lebih, siapkan rencana manajemen risiko yang mungkin diminta MSIT.",
          ],
        },
        {
          h2: "Tanggung jawab hukum",
          paragraphs: [
            "Denda administratif mencapai KRW 30 juta karena gagal memberi tahu pengguna tentang penggunaan AI, tidak menunjuk agen domestik, mengabaikan perintah koreksi, atau menolak pemeriksaan. Denda diberlakukan setelah masa tenggang satu tahun — mulai Januari 2027. Tidak ada denda berbasis omzet sebesar skala UE, tetapi penegakan publik terhadap layanan asing justru merupakan skenario reputasi yang harus dihindari.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "Korea AI Kit Core (₩199,000) adalah paket dokumen layanan mandiri: lembar kerja penilaian mandiri berdampak tinggi, paket pemberitahuan penggunaan AI di muka, panduan pelabelan konten AI, checklist dan register agen domestik, plus pemetaan PIPA untuk fitur AI. Word/PDF + Excel, penyelesaian 2–4 jam, lisensi satu perusahaan.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah AI Basic Act berlaku untuk perusahaan di luar Korea?",
          a: "Ya. Undang-undang ini mencakup operator bisnis AI yang sistemnya memengaruhi pengguna atau pasar di Korea, bahkan ketika dioperasikan dari luar negeri. Bisnis asing yang melampaui ambang batas pendapatan/pengguna wajib menunjuk agen domestik Korea.",
        },
        {
          q: "Apa saja yang termasuk AI berdampak tinggi?",
          a: "AI yang secara signifikan memengaruhi kehidupan, keselamatan, atau hak fundamental manusia — peraturan pelaksana menyebutkan area seperti layanan kesehatan, energi, transportasi, rekrutmen, dan analisis biometrik. Anda melakukan penilaian mandiri sebelum penerapan dan dapat meminta MSIT untuk menilai.",
        },
        {
          q: "Apakah saya wajib melabeli konten buatan AI?",
          a: "Operator AI generatif wajib mengidentifikasi konten buatan AI, dan pemberitahuan yang jelas diperlukan ketika suara, gambar, atau video buatan AI sulit dibedakan dari buatan manusia. Ini sejajar dengan kewajiban transparansi EU AI Act Art. 50.",
        },
        {
          q: "Berapa dendanya?",
          a: "Hingga KRW 30 juta per pelanggaran untuk ketiadaan pemberitahuan pengguna, ketiadaan agen domestik, perintah koreksi yang diabaikan, atau pemeriksaan yang ditolak — diberlakukan setelah masa tenggang satu tahun (mulai Januari 2027).",
        },
        {
          q: "Apakah saya butuh pengacara?",
          a: "Untuk fitur generatif tipikal — tidak: kewajibannya adalah pemberitahuan, pelabelan, dan penilaian mandiri, semuanya dapat dikerjakan dengan templat. Pengacara masuk akal untuk penerapan berdampak tinggi (rekrutmen, layanan kesehatan, keuangan) dan untuk meninjau penunjukan agen domestik.",
        },
      ],
      cta: {
        title: "Siap untuk Korea dalam satu malam",
        text: "Jalankan pemeriksa gratis lebih dulu — lihat kewajiban Anda berdasarkan AI Basic Act dipetakan ke tanggal. Lalu ambil kitnya: isi templat mengikuti instruksi.",
        primaryLabel: "Korea AI Kit Core — ₩199,000",
        primaryHref: "/pay/ko/",
        checkerLabel: "Pemeriksaan gratis",
        telegramNote: "Kami melacak perubahan hukum AI setiap hari —",
        telegramLabel: "Sorotan Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("korea-ai-act", "id"),
        { href: "/tools/ai-label", label: "Generator label konten AI" },
        { href: "/tools/chatbot-disclosure", label: "Generator pengungkapan chatbot" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Tanggal dan persyaratan berlaku per Desember 2026; verifikasi rumusan terkini undang-undang, Peraturan Pelaksana, dan pedoman MSIT sebelum mengambil keputusan.",
    },
    meta: {
      title: "AI Basic Act Korea: kewajiban sejak 22.01.2026 — checklist untuk penyedia",
      description:
        "AI Basic Act Korea (Law No. 20676) berlaku sejak 22.01.2026: transparansi untuk AI generatif, penilaian mandiri berdampak tinggi, ambang batas agen domestik, denda hingga KRW 30 juta. Templat dan checklist bahasa Indonesia.",
    },
  },

  "japan-ai-act": {
    data: {
      badge: "Diperbarui: Desember 2026 · AI Promotion Act (Act No. 74 of 2025) + APPI",
      title: "AI Promotion Act dan APPI Jepang: peta ringan untuk produk Anda",
      subtitle:
        "Jepang mengatur AI dengan ringan: AI Promotion Act (Act No. 74 of 2025, berlaku efektif 04.06.2025) tidak mengatur denda dan meminta bisnis bekerja sama dengan langkah pemerintah — sementara APPI mengatur data pribadi dalam AI. Berikut yang perlu didokumentasikan dan dipantau.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Tanggal kunci",
          bullets: [
            "28.05.2025 — AI Promotion Act (Act No. 74 of 2025) disahkan Diet (parlemen Jepang).",
            "04.06.2025 — sebagian besar ketentuan berlaku: AI Strategy Headquarters di Kabinet, kewajiban bisnis bekerja sama dengan langkah pemerintah.",
            "2025–2026 — AI Guidelines for Business menjadi acuan tata kelola lintas sektor pemerintah; Basic AI Plan sedang difinalisasi.",
            "Selalu — APPI berlaku sepenuhnya untuk pemrosesan data pribadi oleh AI: batasan tujuan, pelaporan pelanggaran kepada PPC, hak pengungkapan.",
          ],
        },
        {
          h2: "Yang harus dilakukan sekarang",
          bullets: [
            "Simpan inventaris AI beserta penanggung jawabnya — lapisan dasar untuk setiap kerangka kerja Jepang.",
            "Perbarui kebijakan privasi dan pemberitahuan Anda untuk mencakup pemrosesan data pribadi oleh AI (APPI): tujuan, transfer ke pihak ketiga, hak pengungkapan/koreksi.",
            "Terapkan penilaian mandiri AI Guidelines for Business dan simpan catatannya — inilah acuan yang dilihat regulator dan pengadilan.",
            "Tambahkan pengungkapan AI yang lunak dan label konten untuk fitur generatif.",
            "Pantau Basic AI Plan dan panduan PPC; segarkan kebijakan Anda saat keduanya berubah.",
          ],
        },
        {
          h2: "Tanggung jawab hukum",
          paragraphs: [
            "AI Promotion Act tidak membebankan sanksi; penegakannya bersifat kooperatif — tetapi penamaan publik dimungkinkan untuk pelanggaran hak yang signifikan, dan di Jepang publisitas sendiri merupakan risiko bisnis. APPI memiliki gigi yang nyata: perintah PPC, penegakan yang dipublikasikan, dan tanggung jawab pidana untuk pencurian atau penyalahgunaan basis data. Lapisan kepatuhan praktis untuk AI di Jepang adalah perlindungan data ditambah tata kelola soft law yang terdokumentasi.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "Japan AI Kit Core (¥23,000) adalah paket dokumen layanan mandiri: kebijakan penggunaan AI yang selaras dengan AI Guidelines for Business, templat pemberitahuan dan pengungkapan APPI untuk fitur AI, checklist keputusan otomatis, dan pelacak pemantauan untuk Basic AI Plan. Word/PDF + Excel, penyelesaian 2–4 jam, lisensi satu perusahaan.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah AI Promotion Act membebankan kewajiban pada bisnis saya?",
          a: "Tidak ada kewajiban yang keras: bisnis diminta melakukan upaya wajar untuk bekerja sama dengan langkah-langkah pemerintah. Tidak ada sanksi — tetapi pemerintah dapat menyelidiki pelanggaran hak yang signifikan dan meresponsnya, termasuk dengan memublikasikan kasus.",
        },
        {
          q: "Jadi, apakah Jepang aman untuk produk AI?",
          a: "Jepang berorientasi inovasi, tetapi APPI berlaku sepenuhnya untuk AI: tujuan yang sah, pemberitahuan, pelaporan pelanggaran kepada PPC, hak pengungkapan dan koreksi, serta penanganan keputusan otomatis dengan cermat. Sebagian besar risiko penegakan di Jepang adalah risiko perlindungan data.",
        },
        {
          q: "Apa itu AI Guidelines for Business?",
          a: "Panduan soft law lintas sektor pemerintah untuk mengembangkan dan menggunakan AI: tata kelola, penilaian risiko, dan praktik transparansi. Bersifat sukarela — tetapi inilah acuan yang dilihat semua orang di Jepang, dan mengadopsinya adalah dokumentasi yang murah.",
        },
        {
          q: "Apakah saya perlu melabeli konten buatan AI di Jepang?",
          a: "Belum berdasarkan undang-undang saat ini. AI Guidelines for Business merekomendasikan transparansi tentang penggunaan AI dan pelabelan bila memungkinkan — kami merekomendasikan mengikuti keduanya untuk pengguna di Jepang; keduanya menjadi dasar penegakan lunak di masa depan.",
        },
        {
          q: "Apa saja yang harus saya pantau?",
          a: "Basic AI Plan, pembaruan AI Guidelines for Business, dan panduan PPC tentang layanan LLM dan AI. RegKit Monitor memantau ketiganya untuk Anda.",
        },
      ],
      cta: {
        title: "Bangun lapisan tata kelola Jepang Anda malam ini",
        text: "Jalankan pemeriksa gratis lebih dulu — lihat di mana APPI dan kerangka lunak menyentuh produk Anda. Lalu ambil kitnya: isi templat mengikuti instruksi.",
        primaryLabel: "Japan AI Kit Core — ¥23,000",
        primaryHref: "/pay/ja/",
        checkerLabel: "Pemeriksaan gratis",
        telegramNote: "Kami melacak perubahan hukum AI setiap hari —",
        telegramLabel: "Sorotan Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("japan-ai-act", "id"),
        { href: "/tools/chatbot-disclosure", label: "Generator pengungkapan chatbot" },
        { href: "/tools/deadline-calculator", label: "Kalkulator tenggat" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Tanggal dan persyaratan berlaku per Desember 2026; verifikasi teks terkini Act No. 74 of 2025, APPI, dan pedoman sebelum mengambil keputusan.",
    },
    meta: {
      title: "AI Promotion Act Jepang (Act No. 74 of 2025) + APPI: apa yang harus didokumentasikan",
      description:
        "AI Promotion Act Jepang (berlaku efektif 04.06.2025) tidak mengatur sanksi — kerja sama lebih dulu. APPI berlaku untuk data pribadi dalam AI. AI Guidelines for Business, Basic AI Plan, panduan PPC: checklist dan templat bahasa Indonesia.",
    },
  },

  "uu-pdp": {
    data: {
      badge: "Diperbarui: Desember 2026 · PDP Law 27/2022 + GR 33/2026",
      title: "UU PDP Indonesia dan GR 33/2026: yang harus dilakukan penyedia sekarang",
      subtitle:
        "Peta kewajiban perlindungan data pribadi Indonesia dalam bahasa Indonesia — berlaku sejak 17.10.2024, dirinci oleh GR 33/2026 mulai 16.01.2027 — ditambah registrasi PSE dan aturan etika AI yang bersifat sukarela. Tanggal, denda, dan templat siap pakai.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Tanggal kunci",
          bullets: [
            "17.10.2024 — UU PDP (Law 27/2022) berlaku sepenuhnya setelah transisi dua tahun: dasar hukum, pemberitahuan, hak, keamanan, notifikasi pelanggaran.",
            "16.07.2026 — Peraturan Pemerintah No. 33 Tahun 2026 (peraturan pelaksana) diundangkan.",
            "16.01.2027 — GR 33/2026 berlaku efektif: aturan rinci tentang dasar hukum, DPIA, DPO, transfer, dan sanksi (denda hingga 2% dari pendapatan tahunan, dihitung dari gross receipts).",
            "Selalu — kewajiban notifikasi pelanggaran 72 jam berjalan sejak pelanggaran dipastikan terjadi, bahkan untuk satu orang terdampak.",
          ],
        },
        {
          h2: "Yang harus dilakukan sekarang",
          bullets: [
            "Petakan data pribadi yang Anda proses tentang orang-orang di Indonesia dan dasar hukum Anda — UU PDP berlaku ekstrateritorial untuk pemrosesan dengan akibat hukum di Indonesia.",
            "Verifikasi registrasi PSE untuk setiap sistem elektronik yang melayani Indonesia (situs web, aplikasi, API) — ketidakpatuhan ditegakkan dengan pemblokiran.",
            "Tambahkan jalur penolakan keputusan otomatis: subjek data dapat menolak keputusan yang dibuat sepenuhnya secara otomatis, termasuk profiling (Art. 10).",
            "Siapkan templat notifikasi pelanggaran 72 jam dan daftar kontak sebelum Anda membutuhkannya.",
            "Susun draf DPIA dan tunjuk atau tinjau DPO — GR 33/2026 secara eksplisit menyebut AI dan machine learning sebagai \"teknologi baru\" untuk penilaian dampak.",
          ],
        },
        {
          h2: "Tanggung jawab hukum",
          paragraphs: [
            "Denda administratif mencapai 2% dari pendapatan tahunan, ditambah teguran, penghentian sementara, dan perintah penghapusan; tanggung jawab pidana ada untuk pengungkapan melawan hukum dan pencurian data. Indonesia belum memiliki undang-undang AI yang mengikat — Surat Edaran Komdigi SE 9/2023 menetapkan prinsip etika AI yang bersifat sukarela. Tetapi penegakan PDP beralih ke otoritas pengawas yang baru, dan risiko terbesar bagi produk kecil adalah permintaan hak yang ditangani buruk atau notifikasi pelanggaran yang terlambat.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "Indonesia PDP Kit ($99) adalah paket dokumen layanan mandiri: register kepatuhan PDP, templat pemberitahuan privasi dan dasar hukum, proses penolakan keputusan otomatis Art. 10, paket notifikasi pelanggaran 72 jam, lembar kerja DPIA dan DPO, serta checklist registrasi PSE. Word/PDF + Excel, penyelesaian 2–4 jam, lisensi satu perusahaan.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah UU PDP berlaku untuk perusahaan di luar Indonesia?",
          a: "Ya — berlaku ekstrateritorial: mencakup pemrosesan di luar Indonesia yang menimbulkan akibat hukum di Indonesia. GR 33/2026 mengonfirmasi lingkup yang sama.",
        },
        {
          q: "Apa itu registrasi PSE dan mengapa penting?",
          a: "Penyedia sistem elektronik yang melayani Indonesia wajib mendaftar sebagai PSE berdasarkan kerangka GR 71/2019. Indonesia menegakkannya dengan memblokir layanan yang tidak terdaftar — periksa status Anda sebelum hal lain.",
        },
        {
          q: "Apa yang berubah dengan GR 33/2026?",
          a: "Peraturan pelaksana (diundangkan 16.07.2026, berlaku efektif 16.01.2027) merinci dasar hukum, kewajiban DPIA dan DPO, mekanisme transfer, aturan pelanggaran 72 jam, dan perhitungan denda — pendapatan berarti gross receipts, dan batasnya tetap 2% per tahun.",
        },
        {
          q: "Apakah saya boleh menggunakan AI pada data pribadi di Indonesia?",
          a: "Ya, dengan aturan UU PDP: dasar hukum yang sah, transparansi, dan hak subjek data untuk menolak keputusan yang sepenuhnya otomatis dengan dampak signifikan (Art. 10). GR 33/2026 memperlakukan AI sebagai \"teknologi baru\" yang relevan untuk penilaian dampak. Surat edaran etika SE 9/2023 bersifat sukarela.",
        },
        {
          q: "Berapa dendanya?",
          a: "Denda administratif hingga 2% dari pendapatan tahunan, ditambah teguran, penghentian sementara, dan perintah penghapusan; tanggung jawab pidana untuk pengungkapan melawan hukum dan pencurian data. Penegakan beralih ke otoritas pengawas yang baru.",
        },
      ],
      cta: {
        title: "Siapkan kepatuhan PDP sebelum GR 33/2026",
        text: "Jalankan pemeriksa gratis lebih dulu — lihat kewajiban PDP Anda dipetakan ke tanggal. Lalu ambil kitnya: isi templat mengikuti instruksi.",
        primaryLabel: "Indonesia PDP Kit — $99",
        primaryHref: "/pay/id/",
        checkerLabel: "Pemeriksaan gratis",
        telegramNote: "Kami melacak perubahan hukum AI setiap hari —",
        telegramLabel: "Sorotan Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("uu-pdp", "id"),
        { href: "/tools/ai-label", label: "Generator label konten AI" },
        { href: "/tools/deadline-calculator", label: "Kalkulator tenggat" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Tanggal dan persyaratan berlaku per Desember 2026; verifikasi rumusan terkini Law 27/2022 dan GR 33/2026 sebelum mengambil keputusan.",
    },
    meta: {
      title: "UU PDP Indonesia 27/2022 & GR 33/2026: kewajiban, registrasi PSE, denda",
      description:
        "UU PDP berlaku sejak 17.10.2024; GR 33/2026 berlaku efektif 16.01.2027 (DPIA, DPO, transfer, denda 2%); registrasi PSE; penolakan keputusan otomatis Art. 10; notifikasi pelanggaran 72 jam. Checklist bahasa Indonesia.",
    },
  },

  "lgpd-brasil": {
    data: {
      badge: "Diperbarui: Desember 2026 · LGPD (Lei 13.709/2018) + PL 2338/2023",
      title: "Brasil untuk produk AI: kewajiban LGPD hari ini, PL 2338/2023 esok",
      subtitle:
        "Peta Brasil dalam bahasa Indonesia: LGPD ditegakkan oleh ANPD dengan denda hingga 2% dari pendapatan (batas BRL 50 juta) — termasuk pelatihan AI dengan data pribadi — dan RUU AI PL 2338/2023 menambahkan lapisan berbasis risiko. Bangun sekali, tutup keduanya.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Tanggal kunci",
          bullets: [
            "01.08.2021 — sanksi ANPD berdasarkan LGPD sudah berlaku: denda hingga 2% dari pendapatan dengan batas BRL 50 juta per pelanggaran.",
            "10.12.2024 — Senat menyetujui RUU AI PL 2338/2023 (berbasis risiko, SIA dikoordinasikan ANPD).",
            "2026 — PL 2338/2023 berada di Chamber of Deputies: per November 2026 menunggu laporan pembahas di komite khusus. Belum menjadi undang-undang.",
            "2024 — ANPD sudah membatasi pelatihan AI Meta dengan data pribadi warga Brasil: aturan data berlaku untuk AI hari ini.",
          ],
        },
        {
          h2: "Yang harus dilakukan sekarang",
          bullets: [
            "Petakan dasar hukum LGPD untuk setiap penggunaan AI, termasuk data pelatihan — dokumentasi adalah pertahanan utama Anda.",
            "Terapkan jalur Art. 20: orang dapat meminta peninjauan atas keputusan yang diambil sepenuhnya berdasarkan pemrosesan otomatis (kredit, skoring, akses). Sediakan kriteria dan peninjau manusia.",
            "Segarkan pemberitahuan privasi untuk mencakup fitur AI dan profiling.",
            "Daftarkan atau konfirmasi encarregado (DPO) dan kanal kontak ANPD.",
            "Jalankan klasifikasi risiko versi teks Senat untuk penggunaan AI Anda sebagai persiapan menghadapi PL 2338/2023 — logikanya mencerminkan EU AI Act, sehingga satu program dapat menutup keduanya.",
          ],
        },
        {
          h2: "Tanggung jawab hukum",
          paragraphs: [
            "Sanksi LGPD sudah berlaku: denda hingga 2% dari pendapatan (batas BRL 50 juta) per pelanggaran, teguran publik, pemblokiran, dan larangan parsial. RUU AI yang masih dibahas meniru skala tersebut untuk pelanggaran AI. Penegakan punya contoh nyata: perintah preventif ANPD tahun 2024 terhadap pelatihan AI Meta menunjukkan bahwa pelatihan AI diperlakukan sebagai pemrosesan data pribadi.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "Brazil LGPD+AI Kit (R$549) adalah paket dokumen layanan mandiri: peta dasar hukum LGPD untuk AI, proses peninjauan keputusan otomatis Art. 20, templat pemberitahuan privasi dan encarregado, lembar kerja dasar hukum data pelatihan, dan checklist kesiapan PL 2338/2023 yang dipetakan ke teks Senat. Word/PDF + Excel, penyelesaian 2–4 jam, lisensi satu perusahaan.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah Brasil memiliki undang-undang AI?",
          a: "Belum. PL 2338/2023 disetujui Senat pada 10.12.2024 dan masih berada di Chamber of Deputies — per November 2026 menunggu laporan pembahas. Sampai diundangkan, LGPD adalah lapisan yang mengikat untuk AI yang memproses data pribadi.",
        },
        {
          q: "Apa yang disyaratkan LGPD untuk AI saat ini?",
          a: "Dasar hukum untuk setiap pemrosesan (termasuk data pelatihan), transparansi, hak subjek data, dan hak Art. 20 untuk meminta peninjauan atas keputusan yang sepenuhnya otomatis. ANPD menegakkan dengan denda hingga 2% dari pendapatan (batas BRL 50 juta).",
        },
        {
          q: "Apakah saya bisa melatih model dengan data pribadi warga Brasil?",
          a: "Hanya dengan dasar hukum yang sah dan kepatuhan yang terdokumentasi. Pada 2024, ANPD membatasi penggunaan data warga Brasil oleh Meta untuk pelatihan AI dengan alasan persis ini. Petakan data Anda, pilih dasarnya, simpan catatan.",
        },
        {
          q: "Apa yang akan diubah PL 2338/2023?",
          a: "Teks Senat melarang penggunaan berisiko berlebihan, menambahkan kewajiban untuk AI berisiko tinggi (penilaian dampak, tata kelola, pengawasan manusia), menciptakan sistem nasional (SIA) yang dikoordinasikan ANPD, dan menetapkan sanksi hingga BRL 50 juta / 2% dari omzet. Logika risikonya sangat dekat dengan EU AI Act.",
        },
        {
          q: "Apakah saya butuh pengacara?",
          a: "Untuk SaaS tipikal — tidak: kewajiban LGPD adalah proses dan dokumen, dapat dikerjakan dengan templat. Pengacara masuk akal untuk skoring kredit/ketenagakerjaan, data sensitif, dan saat PL 2338/2023 diundangkan.",
        },
      ],
      cta: {
        title: "Tutup kepatuhan Brasil dalam satu malam",
        text: "Jalankan pemeriksa gratis lebih dulu — lihat kewajiban LGPD Anda dan paparan PL 2338/2023. Lalu ambil kitnya: isi templat mengikuti instruksi.",
        primaryLabel: "Brazil LGPD+AI Kit — R$549",
        primaryHref: "/pay/pt/",
        checkerLabel: "Pemeriksaan gratis",
        telegramNote: "Kami melacak perubahan hukum AI setiap hari —",
        telegramLabel: "Sorotan Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("lgpd-brasil", "id"),
        { href: "/tools/deadline-calculator", label: "Kalkulator tenggat" },
        { href: "/tools/chatbot-disclosure", label: "Generator pengungkapan chatbot" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Tanggal dan persyaratan berlaku per Desember 2026; verifikasi rumusan LGPD terkini dan status PL 2338/2023 sebelum mengambil keputusan.",
    },
    meta: {
      title: "LGPD Brasil untuk AI + status PL 2338/2023: checklist untuk penyedia",
      description:
        "Brasil: LGPD ditegakkan ANPD (denda hingga 2%, batas BRL 50 juta), peninjauan keputusan otomatis Art. 20, dasar hukum pelatihan AI; PL 2338/2023 di Chamber. Checklist dan templat bahasa Indonesia.",
    },
  },

  "mexico-datos": {
    data: {
      badge: "Diperbarui: Desember 2026 · LFPDPPP baru (DOF 20.03.2025)",
      title: "Rezim perlindungan data baru Meksiko: yang harus dilakukan produk AI",
      subtitle:
        "Peta LFPDPPP baru Meksiko dalam bahasa Indonesia — berlaku sejak 21.03.2025, dengan pengawasan yang berpindah dari INAI yang dibubarkan ke Secretaría Anticorrupción y Buen Gobierno dan denda hingga 320.000 UMA — ditambah artinya bagi pelatihan AI dan keputusan otomatis.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Tanggal kunci",
          bullets: [
            "20.03.2025 — Ley Federal de Protección de Datos Personales en Posesión de Sujetos Privados (LFPDPPP) baru diterbitkan di DOF.",
            "21.03.2025 — rezim baru berlaku, menggantikan undang-undang 2010; INAI dibubarkan dan pengawasan berpindah ke Secretaría Anticorrupción y Buen Gobierno.",
            "Selalu — hak ARCO (akses, rectifikasi, pembatalan, penolakan) dan hak untuk menolak pemrosesan otomatis dengan efek hukum atau dampak signifikan (Art. 26).",
            "Belum ada undang-undang AI — Meksiko tidak memiliki undang-undang spesifik AI; LFPDPPP tidak mendefinisikan AI. Aturan data adalah lapisan kepatuhan AI yang praktis.",
          ],
        },
        {
          h2: "Yang harus dilakukan sekarang",
          bullets: [
            "Segarkan aviso de privacidad Anda dengan rumusan undang-undang baru dan cakupkan penggunaan data pribadi oleh AI.",
            "Tambahkan jalur penolakan Art. 26: orang dapat menolak pemrosesan otomatis yang menimbulkan efek hukum atau berdampak signifikan bagi mereka — tawarkan alternatif manual.",
            "Pertahankan pelatihan AI dalam tujuan yang tercantum di pemberitahuan privasi; tujuan yang berbeda memerlukan persetujuan baru.",
            "Tunjuk orang atau departemen yang menangani permintaan ARCO dan periksa tenggat jawaban menurut undang-undang.",
            "Petakan langkah keamanan dan catatan akuntabilitas — rezim baru mempertahankan prinsip-prinsip (keabsahan, pembatasan tujuan, loyalitas, kualitas, proporsionalitas) dan menambah ketegasan penegakan.",
          ],
        },
        {
          h2: "Tanggung jawab hukum",
          paragraphs: [
            "Denda administratif mencapai 320.000 UMA (sekitar MX$36 juta) dan hingga dua kali lipat untuk pelanggaran yang melibatkan data sensitif, ditambah teguran publik. Meksiko tidak memiliki undang-undang spesifik AI — tetapi penolakan keputusan otomatis dan batasan tujuan menjadikan perlindungan data sebagai jalur penegakan untuk produk AI.",
          ],
        },
        {
          h2: "Cara RegKit membantu",
          paragraphs: [
            "Mexico Data+AI Kit (MX$2,490) adalah paket dokumen layanan mandiri: templat pemberitahuan privasi yang selaras dengan LFPDPPP baru, proses penolakan pemrosesan otomatis Art. 26, addendum persetujuan tujuan AI, templat permintaan ARCO, dan checklist langkah keamanan. Word/PDF + Excel, penyelesaian 2–4 jam, lisensi satu perusahaan.",
          ],
        },
      ],
      faq: [
        {
          q: "Apa yang berubah di Meksiko pada 2025?",
          a: "LFPDPPP baru (DOF 20.03.2025, berlaku sejak 21.03.2025) menggantikan undang-undang 2010, INAI dibubarkan (reformasi konstitusi Desember 2024), dan pengawasan berpindah ke Secretaría Anticorrupción y Buen Gobierno. Sanksi dihitung dalam UMA alih-alih upah minimum.",
        },
        {
          q: "Apakah Meksiko mengatur AI?",
          a: "Tidak melalui undang-undang khusus — tidak ada undang-undang AI dan LFPDPPP tidak mendefinisikan AI. Tetapi Art. 26 undang-undang baru (penolakan terhadap pemrosesan otomatis dengan efek hukum atau dampak signifikan) dan batasan tujuan mencakup produk AI dalam praktik.",
        },
        {
          q: "Apakah saya bisa melatih AI dengan data pribadi di Meksiko?",
          a: "Ya, jika penggunaannya sesuai tujuan yang tercantum di pemberitahuan privasi; tujuan yang berbeda memerlukan persetujuan baru kecuali ada pengecualian menurut undang-undang. Dokumentasikan dasarnya dan jaga pemberitahuan tetap mutakhir.",
        },
        {
          q: "Berapa dendanya?",
          a: "Hingga 320.000 UMA (sekitar MX$36 juta), hingga dua kali lipat untuk pelanggaran data sensitif, ditambah teguran publik — ditegakkan oleh Secretaría Anticorrupción y Buen Gobierno.",
        },
        {
          q: "Apakah saya butuh pengacara?",
          a: "Untuk produk tipikal — tidak: kewajibannya adalah pemberitahuan, proses, dan catatan, dapat dikerjakan dengan templat. Pengacara masuk akal untuk data sensitif dalam skala besar dan aturan sektoral (keuangan, kesehatan).",
        },
      ],
      cta: {
        title: "Siap untuk Meksiko dalam satu malam",
        text: "Jalankan pemeriksa gratis lebih dulu — lihat kewajiban LFPDPPP Anda dipetakan ke jawaban Anda. Lalu ambil kitnya: isi templat mengikuti instruksi.",
        primaryLabel: "Mexico Data+AI Kit — MX$2,490",
        primaryHref: "/pay/es/",
        checkerLabel: "Pemeriksaan gratis",
        telegramNote: "Kami melacak perubahan hukum AI setiap hari —",
        telegramLabel: "Sorotan Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("mexico-datos", "id"),
        { href: "/tools/chatbot-disclosure", label: "Generator pengungkapan chatbot" },
        { href: "/tools/deadline-calculator", label: "Kalkulator tenggat" },
      ],
      disclaimer:
        "Halaman ini memberikan informasi umum, bukan nasihat hukum. Tanggal dan persyaratan berlaku per Desember 2026; verifikasi rumusan terkini LFPDPPP baru sebelum mengambil keputusan.",
    },
    meta: {
      title: "LFPDPPP Meksiko 2025: rezim data baru — kewajiban AI, ARCO, denda",
      description:
        "LFPDPPP baru Meksiko berlaku sejak 21.03.2025: INAI dibubarkan, Secretaría Anticorrupción menegakkan, denda hingga 320.000 UMA, penolakan pemrosesan otomatis Art. 26, pelatihan AI dalam batas tujuan pemberitahuan. Checklist bahasa Indonesia.",
    },
  },
};

export default pages;
