/** Indonesian dictionary — translated from the EN source. */
import type { Dictionary } from "@/types";

const ID_OPTS = {
  yes: "Ya",
  no: "Tidak",
  unsure: "Tidak yakin",
  unknown: "Tidak tahu",
  plan: "Sedang direncanakan",
};

export const id: Dictionary = {
  ui: {
    langLabel: "Bahasa",
    free: "Gratis",
    hero: {
      badge: "Penilaian mandiri gratis",
      title: "Periksa kepatuhan AI Anda dalam 5 menit",
      subtitle:
        "Jawablah kuesioner singkat dan dapatkan peta indikatif kewajiban Anda berdasarkan EU AI Act, AI Basic Act Korea, AI Promotion Act Jepang, AI Law dan PDPL Vietnam, PDP Law Indonesia, LGPD Brasil, LFPDPPP Meksiko, atau 243-FZ Rusia — dilengkapi penilaian risiko, tenggat waktu, dan langkah lanjutan yang direkomendasikan.",
      trust: "Tanpa perlu pendaftaran. Jawaban Anda tidak pernah meninggalkan peramban Anda.",
    },
    steps: {
      jurisdiction: "Yurisdiksi",
      quiz: "Kuesioner",
      result: "Hasil",
    },
    jurisdictionCards: {
      eu: {
        name: "EU AI Act",
        laws: "Regulation (EU) 2024/1689",
        desc: "Untuk organisasi yang membangun atau menggunakan AI di Uni Eropa: kelas risiko, kewajiban transparansi, dan denda hingga 7% dari omzet global.",
        start: "Mulai",
        more: "Selengkapnya",
      },
      us: {
        name: "Hukum AI Negara Bagian AS",
        laws: "CO SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA · NYC LL 144 · UT SB 149",
        desc: "Untuk produk dengan pengguna di AS: kewajiban ADMT Colorado mulai 01.01.2027, aturan transparansi California, larangan Texas, hukum biometrik & rekrutmen Illinois, audit bias NYC.",
        start: "Mulai",
        more: "Selengkapnya",
      },
      vn: {
        name: "Vietnam AI Law + PDPL",
        laws: "Law 134/2025/QH15 · PDPL 91/2025/QH15",
        desc: "Untuk penyedia dan pengguna/deployer sistem AI di Vietnam: klasifikasi risiko sebelum peluncuran dan aturan data pribadi yang mengutamakan persetujuan.",
        start: "Mulai",
        more: "Selengkapnya",
      },
      ru: {
        name: "Rusia 243-FZ",
        laws: "243-FZ · 152-FZ",
        desc: "Untuk perusahaan yang bekerja dengan AI di Rusia: penandaan konten AI mulai 01.03.2027, rezim hukum eksperimental, dan kewajiban data berdasarkan 152-FZ.",
        start: "Mulai",
        more: "Selengkapnya",
      },
      kr: {
        name: "Korea AI Basic Act",
        laws: "Framework Act on AI (Law No. 20676) · PIPA",
        desc: "Untuk penyedia dan pengguna AI yang berdampak pada pengguna di Korea: kewajiban AI berdampak tinggi, transparansi dan pelabelan, aturan agen domestik — berlaku sejak 22.01.2026.",
        start: "Mulai",
        more: "Selengkapnya",
      },
      jp: {
        name: "Jepang AI + APPI",
        laws: "AI Promotion Act (Act No. 74 of 2025) · APPI",
        desc: "Untuk tim yang membangun atau menggunakan AI untuk Jepang: AI Promotion Act yang berorientasi inovasi, pedoman bisnis, dan kewajiban APPI untuk data AI.",
        start: "Mulai",
        more: "Selengkapnya",
      },
      id: {
        name: "UU PDP Indonesia",
        laws: "Law 27/2022 · GR 33/2026",
        desc: "Untuk penyedia yang memproses data pribadi di Indonesia: kewajiban PDP berlaku sejak 17.10.2024, GR 33/2026 mulai 16.01.2027, registrasi PSE, dan aturan etika AI.",
        start: "Mulai",
        more: "Selengkapnya",
      },
      br: {
        name: "Brasil LGPD + RUU AI",
        laws: "LGPD (Lei 13.709/2018) · PL 2338/2023",
        desc: "Untuk perusahaan yang melayani Brasil: kewajiban LGPD yang ditegakkan ANPD, peninjauan keputusan otomatis, dan kesiapan menghadapi RUU AI PL 2338/2023.",
        start: "Mulai",
        more: "Selengkapnya",
      },
      mx: {
        name: "Meksiko Data + AI",
        laws: "LFPDPPP 2025 (DOF 20.03.2025)",
        desc: "Untuk bisnis yang memproses data pribadi di Meksiko: rezim LFPDPPP baru yang berlaku sejak 21.03.2025, hak ARCO, dan penolakan keputusan otomatis.",
        start: "Mulai",
        more: "Selengkapnya",
      },
    },
    quiz: {
      progressOf: "Pertanyaan {n} dari {total}",
      back: "Kembali",
      next: "Lanjut",
      seeResults: "Lihat hasil",
      selectHint: "Pilih satu opsi untuk melanjutkan.",
    },
    result: {
      title: "Ringkasan kepatuhan Anda",
      riskLevelLabel: "Penilaian risiko",
      meter: { minimal: "Minimal", limited: "Terbatas", high: "Tinggi" },
      obligationsTitle: "Kewajiban yang berlaku",
      stepsTitle: "Langkah lanjutan yang direkomendasikan",
      chipNow: "Berlaku saat ini",
      chipFrom: "Mulai",
      priorityBadge: "Prioritas",
      ctaTitle: "Siap untuk mendalami?",
      ctaPrimary: "Dapatkan kit kepatuhan — {price}",
      ctaSecondary: "Hubungi kami",
      restart: "Mulai ulang",
      print: "Cetak / Simpan sebagai PDF",
      tripwire: {
        badge: "Tambahan berbayar",
        title: "Laporan personal lengkap (PDF)",
        text:
          "PDF yang dipersonalisasi berdasarkan hasil pemeriksaan Anda plus formulir isian singkat (dikirim tepat setelah pemesanan): peta kewajiban lengkap, kalender tenggat waktu yang terkait dengan tanggal peluncuran Anda, dan rencana aksi siap pakai untuk tim Anda. Laporan ini menyertakan kupon untuk kit lengkap — praktis membayar biayanya sendiri.",
        btn: "Pesan laporan — {price}",
      },
      email: {
        title: "Ingin hasil ini dalam bentuk PDF dengan kalender tenggat waktu?",
        placeholder: "you@company.com",
        button: "Kirimkan laporan + kalender ke email saya",
        note:
          "Bersifat sukarela (opt-in): jawaban Anda tidak pernah meninggalkan peramban — kami hanya menerima alamat email dan tingkat hasil Anda.",
        success: "Selesai — laporan akan tiba di kotak masuk Anda dalam waktu sekitar 1 hari kerja.",
        fallback: "Lebih suka email langsung? Tulis kepada kami",
      },
      telegram: "Kami memantau perubahan hukum AI setiap hari — ringkasan singkat, tanpa spam:",
    },
    telegramLabel: "Ringkasan Telegram",
    footer:
      "Alat ini menyediakan informasi umum, bukan nasihat hukum. © 2026 AI Compliance Checker.",
  },

  quiz: {
    eu: {
      questions: {
        role: {
          text: "Apakah organisasi Anda membangun/mengembangkan sistem AI, atau terutama membeli dan menggunakan/menerapkannya?",
          options: {
            build: "Kami membangun / menyediakan sistem AI",
            deploy: "Kami membeli dan menggunakan / menerapkannya",
            both: "Keduanya",
            unsure: ID_OPTS.unsure,
          },
        },
        ml: {
          text: "Apakah sistem AI Anda menggunakan pembelajaran mesin atau generasi berbasis LLM (misalnya chatbot, generator konten, generator gambar, model analitik/ML)?",
          options: ID_OPTS,
        },
        euUsers: {
          text: "Apakah pengguna atau pelanggan yang berlokasi di Uni Eropa berinteraksi dengan sistem AI Anda?",
          options: ID_OPTS,
        },
        highRiskArea: {
          text: "Apakah ada penggunaan AI dalam area-area berikut: ketenagakerjaan (penyaringan CV, keputusan promosi), pendidikan (penilaian, penerimaan), penilaian kredit atau penetapan harga asuransi, infrastruktur kritis, identifikasi biometrik, dukungan penegakan hukum, migrasi/suaka?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        chatbots: {
          text: "Apakah Anda mengoperasikan chatbot di situs web, aplikasi, atau layanan perpesanan Anda?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        content: {
          text: "Apakah Anda menerbitkan gambar, video, audio, atau teks yang dihasilkan AI untuk publik (pemasaran, media sosial)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        staffUse: {
          text: "Apakah karyawan Anda menggunakan alat AI (ChatGPT, Copilot, dll.) dalam pekerjaan mereka?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        gpai: {
          text: "Apakah Anda mengintegrasikan model AI tujuan umum (GPAI) dari pihak ketiga (OpenAI, Google, Anthropic, dll.)?",
          options: ID_OPTS,
        },
      },
    },
    us: {
      questions: {
        usUsers: {
          text: "Apakah Anda menawarkan produk atau layanan kepada pengguna, pelanggan, atau karyawan yang berada di Amerika Serikat?",
          options: ID_OPTS,
        },
        biometrics: {
          text: "Apakah Anda mengumpulkan pengidentifikasi biometrik (pengenalan wajah, sidik jari, cetakan suara) dari pelamar, karyawan, atau pelanggan — login wajah, verifikasi dokumen, mesin absensi biometrik?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        hiring: {
          text: "Apakah Anda menggunakan AI atau alat otomatis untuk menyaring, menilai, atau memfilter kandidat (peringkat CV, analisis wawancara video, tes gamifikasi)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        consequential: {
          text: "Apakah Anda menggunakan AI untuk membuat atau memengaruhi secara material keputusan tentang orang di bidang ketenagakerjaan, perumahan, pinjaman/kredit, asuransi, pendidikan, kesehatan, atau layanan pemerintah esensial?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        chatbots: {
          text: "Apakah Anda menjalankan chatbot atau AI pendamping yang berinteraksi dengan konsumen (dukungan pelanggan, bot afektif atau dukungan kesehatan mental)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        genContent: {
          text: "Apakah Anda membuat atau mendistribusikan konten buatan AI (gambar, video, audio, teks) untuk pengguna di California, atau melatih/meluncurkan model generatif?",
          options: ID_OPTS,
        },
      },
    },
    vn: {
      questions: {
        role: {
          text: "Apakah Anda menyediakan sistem AI ke pasar atau menerapkan sistem AI di Vietnam (milik sendiri atau pihak ketiga)?",
          options: {
            provide: "Kami menyediakan sistem AI ke pasar",
            deploy: "Kami menerapkan sistem AI (milik sendiri atau pihak ketiga)",
            both: "Keduanya",
            no: "Tidak / belum",
          },
        },
        timing: {
          text: "Apakah sistem AI Anda sudah beroperasi sebelum 01.03.2026, atau diluncurkan setelahnya?",
          options: {
            before: "Sudah beroperasi sebelum 01.03.2026",
            after: "Diluncurkan / akan diluncurkan setelah 01.03.2026",
          },
        },
        content: {
          text: "Apakah sistem Anda mencakup chatbot, konten yang dihasilkan AI, deepfake, atau mesin rekomendasi?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        sensitiveArea: {
          text: "Apakah sistem dapat digunakan dalam area seperti kredit, ketenagakerjaan, pendidikan, kesehatan, atau layanan publik?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        pdata: {
          text: "Apakah Anda mengumpulkan data pribadi orang-orang di Vietnam (pelanggan, pengunjung situs web, pengguna aplikasi)?",
          options: ID_OPTS,
        },
        sensitive: {
          text: "Apakah Anda memproses data sensitif (kesehatan, biometrik, lokasi, keuangan, data perilaku daring)?",
          options: ID_OPTS,
        },
      },
    },
    ru: {
      questions: {
        use: {
          text: "Apakah perusahaan Anda menggunakan sistem AI (chatbot, pembangkitan konten, analitik ML)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no, plan: ID_OPTS.plan },
        },
        aicontent: {
          text: "Apakah Anda membuat konten yang dihasilkan AI untuk publikasi, periklanan, atau dokumen?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        pdata: {
          text: "Apakah Anda memproses data pribadi klien atau karyawan (termasuk situs web dengan formulir)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        deploy: {
          text: "Apakah Anda berencana menerapkan AI dalam produk atau layanan untuk klien?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        epr: {
          text: "Apakah Anda mengetahui sistem mana yang mungkin termasuk dalam rezim hukum eksperimental (EPR)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no, unknown: ID_OPTS.unknown },
        },
      },
    },
    kr: {
      questions: {
        role: {
          text: "Apakah organisasi Anda membangun/mengembangkan sistem AI, atau terutama membeli dan menggunakan/menerapkannya?",
          options: {
            build: "Kami membangun / menyediakan sistem AI",
            deploy: "Kami membeli dan menggunakan / menerapkannya",
            both: "Keduanya",
            unsure: ID_OPTS.unsure,
          },
        },
        krUsers: {
          text: "Apakah pengguna atau pelanggan di Korea Selatan berinteraksi dengan produk atau layanan AI Anda?",
          options: ID_OPTS,
        },
        highImpactArea: {
          text: "Apakah AI Anda digunakan dalam area yang oleh AI Basic Act dianggap berdampak tinggi: layanan kesehatan, energi, transportasi, rekrutmen/ketenagakerjaan, analisis biometrik, atau area lain yang disebutkan dalam peraturan pelaksana?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        genContent: {
          text: "Apakah Anda menghasilkan atau menerbitkan gambar, video, audio, atau teks buatan AI (termasuk konten yang sulit dibedakan dari buatan manusia)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        chatbots: {
          text: "Apakah Anda mengoperasikan AI generatif atau chatbot untuk pengguna di Korea?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        noKrOffice: {
          text: "Apakah perusahaan Anda beroperasi di luar Korea Selatan tanpa kantor di Korea?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        bigModel: {
          text: "Apakah Anda melatih model AI dengan komputasi 10^26 FLOPs atau lebih, atau mengoperasikan layanan AI skala besar?",
          options: ID_OPTS,
        },
      },
    },
    jp: {
      questions: {
        role: {
          text: "Apakah organisasi Anda membangun/mengembangkan sistem AI, atau terutama membeli dan menggunakan/menerapkannya?",
          options: {
            build: "Kami membangun / menyediakan sistem AI",
            deploy: "Kami membeli dan menggunakan / menerapkannya",
            both: "Keduanya",
            unsure: ID_OPTS.unsure,
          },
        },
        jpUsers: {
          text: "Apakah pengguna atau pelanggan di Jepang berinteraksi dengan produk atau layanan AI Anda?",
          options: ID_OPTS,
        },
        pdata: {
          text: "Apakah Anda memproses data pribadi orang-orang di Jepang (pelanggan, pengunjung situs web, pengguna aplikasi) — termasuk melalui AI?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        genContent: {
          text: "Apakah Anda menghasilkan atau menerbitkan gambar, video, audio, atau teks buatan AI?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        chatbots: {
          text: "Apakah Anda mengoperasikan chatbot atau layanan AI generatif?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        autoDecisions: {
          text: "Apakah sistem Anda membuat keputusan otomatis dengan dampak signifikan bagi orang (skoring, penetapan harga, rekrutmen, pemblokiran, rekomendasi penentu akses)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
      },
    },
    id: {
      questions: {
        role: {
          text: "Apakah organisasi Anda membangun/mengembangkan sistem AI, atau terutama membeli dan menggunakan/menerapkannya?",
          options: {
            build: "Kami membangun / menyediakan sistem AI",
            deploy: "Kami membeli dan menggunakan / menerapkannya",
            both: "Keduanya",
            unsure: ID_OPTS.unsure,
          },
        },
        idUsers: {
          text: "Apakah pengguna atau pelanggan di Indonesia berinteraksi dengan produk atau layanan AI Anda?",
          options: ID_OPTS,
        },
        pdata: {
          text: "Apakah Anda memproses data pribadi orang-orang di Indonesia (pelanggan, pengunjung situs web, pengguna aplikasi)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        pse: {
          text: "Apakah Anda mengoperasikan sistem elektronik untuk pasar Indonesia (situs web, aplikasi, API)? Jika ya — apakah sudah terdaftar sebagai PSE?",
          options: {
            yes: "Ya, terdaftar sebagai PSE",
            plan: "Beroperasi, belum terdaftar",
            no: "Tidak ada sistem elektronik",
            unknown: "Tidak yakin",
          },
        },
        autoDecisions: {
          text: "Apakah sistem Anda membuat keputusan otomatis atau profiling dengan dampak signifikan (skoring, penetapan harga, akses, moderasi)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        aicontent: {
          text: "Apakah Anda menghasilkan atau menerbitkan konten buatan AI untuk publik?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
      },
    },
    br: {
      questions: {
        role: {
          text: "Apakah organisasi Anda membangun/mengembangkan sistem AI, atau terutama membeli dan menggunakan/menerapkannya?",
          options: {
            build: "Kami membangun / menyediakan sistem AI",
            deploy: "Kami membeli dan menggunakan / menerapkannya",
            both: "Keduanya",
            unsure: ID_OPTS.unsure,
          },
        },
        brUsers: {
          text: "Apakah pengguna atau pelanggan di Brasil berinteraksi dengan produk atau layanan AI Anda?",
          options: ID_OPTS,
        },
        pdata: {
          text: "Apakah Anda memproses data pribadi orang-orang di Brasil (pelanggan, pengunjung situs web, pengguna aplikasi)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        autoDecisions: {
          text: "Apakah sistem Anda mengambil keputusan otomatis yang memengaruhi orang (kredit, skoring, penetapan harga, rekrutmen, akses, moderasi)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        aitrain: {
          text: "Apakah Anda melatih atau melakukan fine-tune model AI dengan data pribadi (milik Anda atau pelanggan Anda)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        aiRiskyArea: {
          text: "Apakah AI digunakan dalam area yang oleh RUU AI dianggap berisiko tinggi: ketenagakerjaan, kredit, pendidikan, kesehatan, layanan esensial, keselamatan?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
      },
    },
    mx: {
      questions: {
        role: {
          text: "Apakah organisasi Anda membangun/mengembangkan sistem AI, atau terutama membeli dan menggunakan/menerapkannya?",
          options: {
            build: "Kami membangun / menyediakan sistem AI",
            deploy: "Kami membeli dan menggunakan / menerapkannya",
            both: "Keduanya",
            unsure: ID_OPTS.unsure,
          },
        },
        mxUsers: {
          text: "Apakah pengguna atau pelanggan di Meksiko berinteraksi dengan produk atau layanan AI Anda?",
          options: ID_OPTS,
        },
        pdata: {
          text: "Apakah Anda memproses data pribadi orang-orang di Meksiko (pelanggan, pengunjung situs web, pengguna aplikasi)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        autoDecisions: {
          text: "Apakah sistem Anda menjalankan pemrosesan otomatis yang menimbulkan efek hukum atau berdampak signifikan bagi orang (skoring, penetapan harga, akses, pemblokiran)?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        aitrain: {
          text: "Apakah Anda menggunakan data pribadi untuk melatih atau menjalankan model AI?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
        notice: {
          text: "Apakah Anda memiliki pemberitahuan privasi (aviso de privacidad) yang sudah diperbarui untuk penggunaan AI?",
          options: { yes: ID_OPTS.yes, no: ID_OPTS.no },
        },
      },
    },
  },

  results: {
    eu: {
      intro:
        "Berdasarkan jawaban Anda, berikut adalah posisi indikatif Anda berdasarkan Regulation (EU) 2024/1689 (EU AI Act).",
      verdicts: {
        high: {
          label: "Kemungkinan Berisiko Tinggi (Lampiran III)",
          detail:
            "Penggunaan AI Anda termasuk dalam area berisiko tinggi Lampiran III (ketenagakerjaan, pendidikan, kredit/asuransi, infrastruktur kritis, biometrik, penegakan hukum, migrasi). Berdasarkan AI Omnibus (Reg. 2026/1744), kewajiban berisiko tinggi berlaku mulai 02.12.2027 (sistem tertanam Lampiran I — mulai 02.08.2028): manajemen risiko, tata kelola data, pencatatan log, pengawasan manusia, dan penilaian kesesuaian diperlukan.",
        },
        limited: {
          label: "Risiko Terbatas (Transparansi Diperlukan)",
          detail:
            "Anda berinteraksi dengan pengguna melalui chatbot atau menerbitkan konten yang dihasilkan AI. Kewajiban transparansi berdasarkan Pasal 50 berlaku: pengguna harus diberi tahu ketika mereka berbicara dengan AI, dan konten yang dihasilkan AI harus diberi label.",
        },
        minimal: {
          label: "Risiko Minimal",
          detail:
            "Tidak ditemukan pemicu berisiko tinggi atau transparansi dalam jawaban Anda. Kewajiban dasar tetap berlaku bagi semua orang: literasi AI (Pasal 4) dan larangan praktik terlarang (Pasal 5).",
        },
      },
      obligations: {
        literacy: {
          title: "Pasal 4 — Literasi AI: pelatihan staf",
          desc: "Pelatihan staf tentang AI bersifat wajib dan berlaku sejak 02.02.2025 — pastikan setiap orang yang mengoperasikan atau mengawasi AI atas nama Anda memiliki keterampilan dan pemahaman yang diperlukan.",
        },
        prohibited: {
          title: "Pasal 5 — Pemeriksaan praktik terlarang",
          desc: "Sejak 02.02.2025 hal-hal berikut dilarang: penilaian sosial (social scoring), pengenalan emosi di tempat kerja atau pendidikan, kepolisian prediktif, pengambilan gambar wajah tanpa target tertentu, dan AI yang manipulatif atau eksploitatif. Tinjau setiap kasus penggunaan terhadap daftar ini.",
        },
        transparency: {
          title: "Pasal 50 — Transparansi untuk chatbot dan konten AI",
          desc: "Sejak 02.08.2026: chatbot harus memberi tahu pengguna bahwa mereka berbicara dengan AI; gambar, video, audio, dan teks yang dihasilkan AI harus diberi label; deepfake harus ditandai.",
        },
        gpai: {
          title: "Kewajiban penyedia GPAI",
          desc: "Sejak 02.08.2025, penyedia model AI tujuan umum harus memelihara dokumentasi teknis, kebijakan terkait hak cipta, dan ringkasan data pelatihan, serta bekerja sama dengan pengguna/deployer di hilir.",
        },
      },
      fines: {
        title: "Denda berdasarkan EU AI Act",
        text: "Hingga €35 juta atau 7% dari omzet global untuk praktik terlarang; hingga €15 juta atau 3% untuk sebagian besar pelanggaran lainnya. Batas yang lebih rendah berlaku untuk UKM dan penyedia kecil.",
      },
      note: {
        title: "Tetap mengikuti perkembangan",
        text: "AI Omnibus (Reg. 2026/1744) memindahkan tenggat waktu berisiko tinggi ke 02.12.2027 (Lampiran III) dan 02.08.2028 (Lampiran I) serta menambahkan praktik terlarang baru mulai 02.12.2026. Berlangganan pembaruan untuk memantau perubahan lebih lanjut sebelum Anda memfinalisasi rencana kepatuhan Anda.",
      },
      steps: [
        "Inventarisasi semua sistem AI yang Anda bangun atau gunakan, dan tetapkan penanggung jawab internal untuk masing-masing.",
        "Periksa setiap kasus penggunaan terhadap daftar praktik terlarang Pasal 5 dan dokumentasikan hasil tinjauannya.",
        "Jika Anda menjalankan chatbot atau menerbitkan konten yang dihasilkan AI, tambahkan pengungkapan AI dan label konten (Pasal 50).",
        "Jika Lampiran III berlaku, lakukan penilaian kesenjangan terhadap persyaratan berisiko tinggi (manajemen risiko, tata kelola data, pencatatan log, pengawasan manusia, penilaian kesesuaian) sebelum 02.12.2027 — tenggat waktu yang ditunda oleh AI Omnibus.",
        "Selenggarakan pelatihan literasi AI (Pasal 4) dan simpan catatan penyelesaiannya.",
      ],
    },
    us: {
      intro:
        "Berdasarkan jawaban Anda, berikut posisi indikatif Anda di bawah undang-undang AI negara bagian AS terkemuka: Colorado SB 26-189 (ADMT Act), paket transparansi California, Texas TRAIGA, Illinois BIPA/AIVIA/HB 3773, NYC LL 144, dan Utah SB 149.",
      verdicts: {
        high: {
          label: "Kemungkinan Besar Ada Kewajiban Multi-Negara Bagian (High)",
          detail:
            "Pengidentifikasi biometrik, rekrutmen berbantuan AI, atau keputusan konsekuensial menempatkan Anda dalam cakupan Illinois BIPA, NYC LL 144, Illinois AIVIA/HB 3773, dan Colorado ADMT Act — aturan dengan risiko uang nyata: gugatan kelompok dan penalti jaksa agung negara bagian.",
        },
        limited: {
          label: "Risiko Terbatas (Kewajiban Transparansi)",
          detail:
            "Chatbot atau konten buatan AI memicu kewajiban pengungkapan: Utah SB 149 (pengungkapan atas permintaan — sudah berlaku), aturan provenance California (SB 942/SB 1000 — sejak 02.08.2026), dan mulai 01.01.2027 Colorado Chatbot Safety Act serta kewajiban chatbot California SB 243.",
        },
        minimal: {
          label: "Risiko Minimal (Praktik Baik)",
          detail:
            "Tidak ditemukan pemicu undang-undang negara bagian AS dalam jawaban Anda. Pertahankan inventaris sistem AI dan jalankan ulang pemeriksaan ini setiap menambah fitur AI — hukum AI negara bagian berubah setiap kuartal (saja pada 2025 ada 1.208 RUU AI diajukan di negara-negara bagian).",
        },
      },
      obligations: {
        txScreen: {
          title: "Texas TRAIGA — penyaringan praktik terlarang",
          desc: "Sejak 01.01.2026, AI tidak boleh dikembangkan atau diterapkan untuk mendorong melukai diri/kekerasan, memicu tindak kriminal, diskriminasi melawan hukum, membuat deepfake/CSAM anak di bawah umur, atau melanggar hak konstitusional. Jaksa Agung Texas adalah penegak tunggal; ada jendela perbaikan 60 hari sebelum penalti ($10.000–12.000 dapat diperbaiki, $80.000–200.000 tidak dapat, $2.000–40.000/hari untuk pelanggaran berkelanjutan).",
        },
        bipa: {
          title: "Illinois BIPA — persetujuan biometrik dan jadwal retensi",
          desc: "Persetujuan tertulis sebelum mengumpulkan data wajah/suara/sidik jari, jadwal retensi-penghapusan publik, dilarang menjual pengidentifikasi biometrik. Penegakan melalui gugatan kelompok: $1.000 (kelalaian) / $5.000 (disengaja) per pelanggaran; amandemen 2024 membatasi satu pemulihan per metode pengumpulan.",
        },
        aedt: {
          title: "NYC LL 144 — audit bias dan pemberitahuan untuk AEDT rekrutmen",
          desc: "Audit bias independen setidaknya setahun sekali, publikasi ringkasan hasil dengan tanggal audit, pemberitahuan kandidat minimal 10 hari kerja sebelum alat digunakan (30 hari kerja untuk karyawan dalam penggunaan promosi), dan proses alternatif atas permintaan. Penalti DCWP: $500 untuk pelanggaran pertama, $500–1.500 untuk pelanggaran berikutnya — setiap hari dihitung pelanggaran terpisah.",
        },
        aivia: {
          title: "Illinois AI Video Interview Act — pemberitahuan, penjelasan, persetujuan",
          desc: "Sebelum merekam: jelaskan bagaimana AI mengevaluasi video dan karakteristik apa yang dinilai, dapatkan persetujuan, bagikan rekaman hanya dengan peninjau terlatih, dan hapus dalam 30 hari atas permintaan pelamar. Ketika AI menyaring pelamar, Illinois mengumpulkan statistik demografis; penalti sipil hingga $1.000 per pelanggaran.",
        },
        il3773: {
          title: "Illinois HB 3773 — larangan AI diskriminatif dalam ketenagakerjaan",
          desc: "Sejak 01.01.2026, pemberi kerja dilarang menggunakan AI (termasuk metrik proksi) yang mendiskriminasi dalam keputusan ketenagakerjaan dan wajib memberi tahu karyawan/pelamar saat AI digunakan. Simpan catatan 4 tahun; aturan IDHR tentang isi pemberitahuan sedang difinalkan.",
        },
        coAdmt: {
          title: "Colorado SB 26-189 (ADMT Act) — pemberitahuan, pengungkapan, catatan",
          desc: "Mulai 01.01.2027, jika ADMT Anda memengaruhi secara material keputusan konsekuensial (ketenagakerjaan, perumahan, pinjaman, asuransi, pendidikan, kesehatan, layanan pemerintah esensial): dokumentasi pengembang, pemberitahuan di titik interaksi, penjelasan bahasa sederhana dalam 30 hari setelah hasil merugikan, hak konsumen memperbaiki data dan mendapat peninjauan manusia, retensi catatan 3 tahun. Penegakan oleh jaksa agung dengan jendela perbaikan 60 hari; aturan final diharapkan sebelum 01.01.2027.",
        },
        caAdmt: {
          title: "Aturan CPPA California — pemberitahuan dan opt-out ADMT",
          desc: "Mulai 01.01.2027, regulasi ADMT CPPA menambahkan pemberitahuan pra-penggunaan, opt-out, dan hak akses untuk keputusan otomatis signifikan (denda setelah penyesuaian inflasi hingga $7.988 per pelanggaran disengaja). Kewajiban penilaian risiko sudah berlaku sejak 01.01.2026.",
        },
        utDisclosure: {
          title: "Utah SB 149 — ungkapkan bahwa pengguna berbicara dengan AI",
          desc: "Sejak 2024/2025: atas permintaan, beri tahu konsumen bahwa mereka berinteraksi dengan AI; pengungkapan proaktif untuk profesi lisensi dalam interaksi berisiko tinggi. Chatbot kesehatan mental (HB 452) wajib mengungkap sebelum digunakan, setelah jeda 7 hari, dan atas permintaan; dilarang menjual data kesehatan yang teridentifikasi dan menayangkan iklan bertarget berdasarkan masukan pengguna. Penalti hingga $2.500 per pelanggaran.",
        },
        chatbotSafety: {
          title: "Colorado Chatbot Safety Act + California SB 243 — perlindungan anak di bawah umur",
          desc: "Mulai 01.01.2027: operator chatbot wajib memperkirakan usia pengguna, mengungkap interaksi AI, melindungi remaja dari konten eksplisit dan ketergantungan emosional simulasi, membangun protokol respons luka diri, dan tidak boleh berpura-pura menjadi layanan berlisensi; California SB 243 menambah pengungkapan companion bot dan rujukan krisis.",
        },
        caTransparency: {
          title: "California SB 942/SB 1000 — data provenance dan alat deteksi",
          desc: "Sejak 02.08.2026 (SB 942 + AB 853; diperluas oleh SB 1000 pada 30.09.2026 — ambang 1 juta pengguna dihapus): penyedia tercakup wajib menyediakan data provenance untuk konten yang dihasilkan, label laten/manifest, dan antarmuka deteksi/verifikasi. $5.000 per pelanggaran.",
        },
        ab2013: {
          title: "California AB 2013 — publikasi dokumentasi data pelatihan",
          desc: "Sejak 01.01.2026, pengembang AI generatif yang dirilis 01.01.2022 atau setelahnya wajib mempublikasikan dokumentasi dataset pelatihan (sumber, keberadaan data pribadi atau materi berhak cipta, periode pengumpulan).",
        },
      },
      fines: {
        title: "Paparan penegakan hukum di AS",
        text: "Gugatan kelompok Illinois BIPA: $1.000–$5.000 per orang per pelanggaran. Texas TRAIGA: $10.000–$200.000 per pelanggaran (hanya jaksa agung, jendela 60 hari). California SB 942/SB 1000: $5.000 per pelanggaran. NYC LL 144: $500–$1.500 per pelanggaran, setiap hari terpisah. Colorado: penegakan sebagai praktik dagang menipu dengan jendela perbaikan 60 hari.",
      },
      note: {
        title: "Pembuatan aturan sedang berlangsung",
        text: "Aturan final ADMT dari Jaksa Agung Colorado diharapkan sebelum 01.01.2027, aturan pemberitahuan IDHR Illinois (Subpart J) sedang diajukan ulang, sementara perintah eksekutif federal (EO 14365) dan litigasi xAI v. Weiser membentuk lanskap. Periksa ulang potret ini setiap bulan.",
      },
      steps: [
        "Petakan jejak Anda di AS: di mana pengguna, pelamar, dan karyawan Anda, serta domain terregulasi apa yang Anda sentuh (rekrutmen, kredit, perumahan, asuransi, pendidikan, kesehatan).",
        "Saring alur biometrik lebih dulu — gugatan kelompok BIPA adalah risiko litigasi terbesar: persetujuan tertulis, jadwal retensi, dan larangan penjualan data biometrik.",
        "Jika Anda merekrut dengan AI: jadwalkan audit bias NYC LL 144, tambahkan pemberitahuan 10 hari kerja dan proses alternatif, serta periksa alur persetujuan Illinois AIVIA dan kewajiban pemberitahuan HB 3773.",
        "Siapkan paket Colorado ADMT sebelum 01.01.2027: pemberitahuan di titik interaksi, templat penjelasan hasil merugikan, permintaan dokumentasi pengembang, retensi catatan 3 tahun.",
        "Tambahkan pengungkapan AI untuk chatbot (Utah — atas permintaan sekarang; perlindungan remaja Colorado — mulai 01.01.2027) dan dokumentasi provenance/data pelatihan California jika Anda meluncurkan AI generatif — lalu jalankan ulang pemeriksaan ini setiap kuartal.",
      ],
    },
    vn: {
      intro:
        "Berdasarkan jawaban Anda, berikut adalah posisi indikatif Anda berdasarkan AI Law 134/2025/QH15 Vietnam (berlaku efektif 01.03.2026 — hukum AI komprehensif pertama di Asia Tenggara), PDPL 91/2025/QH15, dan DTI Law 71/2025/QH15.",
      verdicts: {
        high: {
          label: "Kemungkinan Berisiko Tinggi",
          detail:
            "Sistem Anda mungkin digunakan dalam kredit, ketenagakerjaan, pendidikan, kesehatan, atau layanan publik. Berdasarkan AI Law, penyedia dan pengguna/deployer harus mengklasifikasikan sistem berdasarkan tingkat risiko, memberi tahu regulator untuk sistem berisiko menengah dan tinggi, serta memenuhi persyaratan kesesuaian DTI Law untuk AI berisiko tinggi.",
        },
        limited: {
          label: "Risiko Terbatas (Transparansi Diperlukan)",
          detail:
            "Sistem Anda mencakup chatbot, konten yang dihasilkan AI, deepfake, atau mesin rekomendasi. Pengungkapan chatbot dan pelabelan deepfake/konten diperlukan berdasarkan AI Law.",
        },
        minimal: {
          label: "Risiko Minimal",
          detail:
            "Tidak ditemukan pemicu risiko tingkat tinggi dalam jawaban Anda. Kewajiban dasar AI Law tetap berlaku: klasifikasi risiko sebelum peluncuran dan transparansi jika Anda menambahkan chatbot atau konten yang dihasilkan AI di kemudian hari.",
        },
      },
      obligations: {
        classifyNew: {
          title: "AI Law — klasifikasikan sistem berdasarkan risiko sebelum peluncuran",
          desc: "Berdasarkan AI Law 134/2025/QH15 (berlaku efektif 01.03.2026), penyedia dan pengguna/deployer harus mengklasifikasikan sistem AI berdasarkan tingkat risiko sebelum peluncuran. Sistem berisiko menengah dan tinggi harus dilaporkan kepada regulator.",
        },
        classifyExisting: {
          title: "AI Law — klasifikasikan sistem yang sudah ada paling lambat 01.03.2027",
          desc: "Sistem yang sudah beroperasi sebelum 01.03.2026 mendapatkan masa tenggang: selesaikan klasifikasi risiko dan pemberitahuan kepada regulator paling lambat 01.03.2027.",
        },
        transparency: {
          title: "AI Law — pengungkapan chatbot dan pelabelan konten",
          desc: "Chatbot harus mengungkapkan bahwa pengguna berbicara dengan AI; deepfake dan konten yang dihasilkan AI harus diberi label. Berlaku saat ini.",
        },
        dti: {
          title: "DTI Law 71/2025/QH15 — kesesuaian untuk AI berisiko tinggi",
          desc: "Mulai 01.01.2026, sistem AI berisiko tinggi harus memenuhi persyaratan kesesuaian berdasarkan Digital Technology Industry Law.",
        },
        pdpl: {
          title: "PDPL 91/2025/QH15 — persetujuan, penilaian dampak, dan hak subjek data",
          desc: "Berlaku efektif 01.01.2026: persetujuan adalah dasar hukum utama (tidak ada kepentingan sah yang luas). Penilaian dampak diperlukan. Subjek data memiliki 11 hak — konfirmasi penerimaan permintaan dalam 2 hari kerja dan tanggapi secara substansif dalam 7-10 hari kerja. Penegakan: Kementerian Keamanan Publik (A05). Organisasi asing yang memproses data orang-orang di Vietnam secara skala besar harus menunjuk titik kontak lokal.",
        },
        sensitive: {
          title: "PDPL — persetujuan eksplisit untuk data sensitif",
          desc: "Data sensitif (kesehatan, biometrik, lokasi, keuangan, data perilaku daring) memerlukan persetujuan eksplisit. Decree 356/2025/ND-CP menambahkan data perilaku daring, gambar dokumen identitas, dan kredensial akun ke dalam kategori sensitif.",
        },
      },
      fines: {
        title: "Paparan penegakan hukum",
        text: "Sanksi administratif berlaku untuk pelanggaran terhadap AI Law dan PDPL, termasuk denda, penghentian sementara sistem atau layanan, dan langkah penegakan lainnya. Penegakan dipimpin oleh Kementerian Keamanan Publik (A05) bersama regulator sektoral.",
      },
      note: {
        title: "Panduan pelaksanaan",
        text: "Decree pelaksana 142/2026/ND-CP diterbitkan pada 30.04.2026 (berlaku efektif 01.05.2026). Pantau panduan lebih lanjut seiring penerbitannya — templat klasifikasi dan formulir pemberitahuan dapat diperbarui. Berlangganan pembaruan.",
      },
      steps: [
        "Klasifikasikan setiap sistem AI berdasarkan tingkat risiko — sebelum peluncuran untuk sistem baru, paling lambat 01.03.2027 untuk sistem yang sudah beroperasi.",
        "Laporkan sistem berisiko menengah dan tinggi kepada regulator dan simpan catatan klasifikasinya.",
        "Perbarui pemberitahuan privasi dan alur persetujuan agar persetujuan menjadi dasar hukum utama berdasarkan PDPL.",
        "Siapkan penilaian dampak dan proses untuk hak subjek data: konfirmasi penerimaan dalam 2 hari kerja, tanggapi dalam 7-10 hari kerja.",
        "Jika Anda memproses data sensitif, terapkan persetujuan eksplisit — termasuk untuk data perilaku daring, gambar dokumen identitas, dan kredensial akun.",
      ],
    },
    ru: {
      intro:
        "Berdasarkan jawaban Anda, berikut adalah posisi indikatif Anda berdasarkan Undang-Undang Federal No. 243-FZ tentang Kecerdasan Buatan (diadopsi 26.07.2026) dan Undang-Undang Federal No. 152-FZ tentang data pribadi.",
      verdicts: {
        high: {
          label: "Kemungkinan Berisiko Tinggi",
          detail:
            "Menerapkan AI pada produk atau layanan yang menghadap klien, dikombinasikan dengan pemrosesan data pribadi, berarti: seluruh lingkup 152-FZ berlaku, perlu memeriksa keterterapan rezim hukum eksperimental (EPR), dan menyiapkan penandaan konten AI sebelum 01.03.2027.",
        },
        limited: {
          label: "Risiko Terbatas (Transparansi Diperlukan)",
          detail:
            "Anda membuat konten AI atau merencanakan produk AI yang menghadap klien. Aturan penandaan untuk konten AI (Pasal 9 dari 243-FZ) mulai berlaku pada 01.03.2027 — hingga tanggal tersebut, penandaan adalah hak pengguna, bukan kewajiban.",
        },
        minimal: {
          label: "Risiko Minimal",
          detail:
            "Tidak ditemukan pemicu persyaratan tingkat tinggi dalam jawaban Anda. Kewajiban utama berkaitan dengan 152-FZ jika data pribadi diproses; pelatihan AI untuk staf merupakan praktik yang direkomendasikan.",
        },
      },
      obligations: {
        fz152: {
          title: "152-FZ — data pribadi",
          desc: "Undang-undang berlaku sepenuhnya: persetujuan subjek data, pemberitahuan kepada Roskomnadzor (registri operator), lokalisasi basis data warga RF, dan kebijakan pemrosesan data pribadi yang mutakhir.",
        },
        marking: {
          title: "243-FZ Pasal 9 — penandaan konten AI",
          desc: "Aturan penandaan untuk konten AI mulai berlaku pada 01.03.2027 — hingga tanggal tersebut penandaan adalah hak pengguna, bukan kewajiban. Rancangan undang-undang amandemen No. 131978-8 sudah diajukan ke Duma — siapkan mekanisme penandaan Anda lebih awal.",
        },
        epr: {
          title: "EPR — rezim hukum eksperimental",
          desc: "EPR untuk AI ditetapkan melalui akta hukum Pemerintah. Periksa apakah produk Anda termasuk dalam EPR yang sudah ada dan pantau rezim baru.",
        },
        training: {
          title: "Pelatihan AI untuk staf",
          desc: "Melatih staf untuk bekerja dengan AI merupakan praktik yang direkomendasikan: mengurangi risiko kesalahan dan kebocoran serta mempersiapkan tim untuk penandaan konten AI.",
        },
      },
      fines: {
        title: "Paparan penegakan hukum",
        text: "Pelanggaran terhadap persyaratan 152-FZ menimbulkan tanggung jawab administratif: denda karena ketiadaan persetujuan, cacat kebijakan, dan kegagalan memberi tahu Roskomnadzor. Mulai 01.03.2027, platform dengan lebih dari 500.000 pengguna harian dari Rusia wajib menyediakan kemampuan penandaan konten AI, sementara penandaan tetap menjadi hak pengguna; menjadi wajib bagi pengembang model fondasional besar hanya jika rancangan undang-undang No. 131978-8 disetujui — membangun mekanisme penandaan lebih awal mengurangi risiko penegakan.",
      },
      note: {
        title: "Keuntungan tambahan",
        text: "Persiapan penandaan yang matang memberikan keunggulan reputasi: transparansi tentang penggunaan AI meningkatkan kepercayaan di antara klien dan mitra.",
      },
      steps: [
        "Susun daftar sistem AI dan proses pemrosesan data pribadi.",
        "Periksa EPR yang sudah ada dan nilai apakah EPR tersebut berlaku bagi produk Anda.",
        "Siapkan mekanisme penandaan konten AI sebelum 01.03.2027 (Pasal 9 dari 243-FZ).",
        "Perbarui kebijakan pemrosesan data pribadi, formulir persetujuan, dan pemberitahuan kepada Roskomnadzor.",
        "Luncurkan pelatihan AI untuk staf dan catat penyelesaiannya.",
      ],
    },
    kr: {
      intro:
        "Berdasarkan jawaban Anda, berikut adalah posisi indikatif Anda berdasarkan AI Basic Act Korea (Framework Act on the Development of AI and Establishment of a Trust Base, Law No. 20676 — berlaku sejak 22.01.2026).",
      verdicts: {
        high: {
          label: "Kemungkinan AI Berdampak Tinggi",
          detail:
            "AI Anda digunakan dalam area yang oleh undang-undang dianggap berdampak tinggi (layanan kesehatan, energi, transportasi, rekrutmen, biometrik, dan lainnya yang disebutkan dalam peraturan pelaksana). Sejak penerapan, Anda wajib menjalankan langkah keamanan dan keandalan: penjelasan hasil yang bermakna, rencana perlindungan pengguna, pengawasan manusia, dokumentasi, dan penilaian dampak hak fundamental.",
        },
        limited: {
          label: "Risiko Terbatas (Transparansi & Pelabelan)",
          detail:
            "Anda berinteraksi dengan pengguna melalui AI generatif atau menerbitkan konten buatan AI. Undang-undang mewajibkan pemberitahuan di muka bahwa AI digunakan, serta identifikasi yang jelas atas konten buatan AI — termasuk konten yang sulit dibedakan dari buatan manusia.",
        },
        minimal: {
          label: "Risiko Minimal",
          detail:
            "Tidak ada pemicu berdampak tinggi atau transparansi dalam jawaban Anda. Kewajiban dasar tetap berlaku: inventaris AI yang mutakhir, kerja sama dengan langkah-langkah pemerintah, dan pemantauan peraturan pelaksana serta pedoman MSIT.",
        },
      },
      obligations: {
        notice: {
          title: "Pemberitahuan di muka tentang penggunaan AI (Art. 31)",
          desc: "Penyedia AI generatif dan berdampak tinggi harus memberi tahu pengguna di muka bahwa produk atau layanan menggunakan AI. Pemberitahuan harus jelas dan ditempatkan di tempat yang benar-benar dilihat pengguna.",
        },
        labeling: {
          title: "Pelabelan konten buatan AI",
          desc: "Ketika suara, gambar, atau video buatan AI sulit dibedakan dari konten buatan manusia, Anda wajib memberi tahu pengguna dengan jelas — dan, bila diwajibkan, menerapkan penandaan yang dapat dibaca mesin pada keluaran AI generatif.",
        },
        highImpact: {
          title: "Penilaian AI berdampak tinggi & langkah keselamatan",
          desc: "Sebelum menerapkan AI di area berdampak tinggi, lakukan penilaian mandiri atas dampaknya (Anda dapat meminta MSIT untuk menilai). Kemudian pertahankan: penjelasan hasil dan kriteria yang bermakna, ringkasan data pelatihan, rencana perlindungan pengguna, pengawasan manusia, dan dokumentasi.",
        },
        agent: {
          title: "Agen domestik (국내대리인)",
          desc: "Bisnis asing tanpa kantor di Korea wajib menunjuk perwakilan domestik jika melampaui ambang batas: total pendapatan di atas KRW 1 triliun, pendapatan layanan AI di atas KRW 10 miliar, atau lebih dari 1 juta pengguna harian rata-rata di Korea.",
        },
        safety: {
          title: "Manajemen risiko AI berkinerja tinggi",
          desc: "Sistem yang dilatih dengan komputasi 10^26 FLOPs atau lebih mungkin memerlukan rencana manajemen risiko dan langkah perlindungan pengguna, dengan hasil yang dilaporkan kepada MSIT.",
        },
      },
      fines: {
        title: "Denda berdasarkan AI Basic Act",
        text: "Denda administratif hingga KRW 30 juta karena gagal memberi tahu pengguna, tidak menunjuk agen domestik, atau mengabaikan perintah koreksi. Denda diberlakukan setelah masa tenggang satu tahun (mulai Januari 2027) — perbaiki dasar-dasarnya sekarang.",
      },
      note: {
        title: "Mengapa harus bertindak sekarang",
        text: "Undang-undang ini berlaku sejak 22.01.2026 dan peraturan pelaksana melengkapi daftar berdampak tinggi serta ambang batasnya. Memiliki dokumentasi dan penilaian mandiri adalah perlindungan termurah selagi MSIT dan PIPC menerbitkan pedoman rinci.",
      },
      steps: [
        "Daftarkan setiap sistem dan layanan AI yang Anda sediakan untuk atau berdampak pada pengguna di Korea, beserta penanggung jawab internal.",
        "Periksa setiap kasus penggunaan terhadap area berdampak tinggi (layanan kesehatan, energi, transportasi, rekrutmen, biometrik) dan catat hasil penilaiannya.",
        "Tambahkan pemberitahuan penggunaan AI di muka dan label konten AI pada fitur generatif (Art. 31).",
        "Jika Anda tidak memiliki kantor di Korea dan melayani Korea secara luas, periksa ambang batas agen domestik dan tunjuk satu bila diperlukan.",
        "Bangun rutinitas pemantauan ringan untuk pedoman MSIT dan pembaruan peraturan pelaksana.",
      ],
    },
    jp: {
      intro:
        "Berdasarkan jawaban Anda, berikut adalah posisi indikatif Anda berdasarkan AI Promotion Act Jepang (Act No. 74 of 2025, berlaku efektif 04.06.2025) dan APPI.",
      verdicts: {
        high: {
          label: "Tingkat tinggi — fokus APPI",
          detail:
            "Anda memproses data pribadi di Jepang dan sistem Anda membuat keputusan otomatis yang signifikan. AI Promotion Act sendiri tidak mengatur sanksi, tetapi APPI berlaku sepenuhnya: batasan tujuan, pengungkapan data yang disimpan, dan penanganan keputusan otomatis dengan cermat. Dokumentasikan kedua lapisan tersebut.",
        },
        limited: {
          label: "Risiko Terbatas (Transparansi Lunak)",
          detail:
            "Anda menggunakan AI generatif dengan pengguna di Jepang. AI Promotion Act meminta bisnis bekerja sama dengan langkah-langkah pemerintah; AI Guidelines for Business menetapkan praktik transparansi lunak — beri tahu pengguna tentang penggunaan AI dan beri label konten AI bila memungkinkan.",
        },
        minimal: {
          label: "Risiko Minimal",
          detail:
            "Tidak ada pemicu APPI atau transparansi dalam jawaban Anda. Pertahankan kebersihan dasar: inventaris AI, panduan staf, dan pemantauan Basic AI Plan yang akan datang.",
        },
      },
      obligations: {
        act74: {
          title: "Act No. 74 — kewajiban bekerja sama",
          desc: "Bisnis diharapkan melakukan upaya wajar untuk bekerja sama dengan langkah-langkah pemerintah terkait AI. Tidak ada sanksi, tetapi penamaan publik dimungkinkan untuk pelanggaran hak yang signifikan — kerja sama dan dokumentasi adalah perlindungan reputasi.",
        },
        guidelines: {
          title: "AI Guidelines for Business (soft law)",
          desc: "Pedoman lintas sektor pemerintah menetapkan praktik tata kelola: kebijakan AI, tinjauan kasus penggunaan, penilaian risiko, dan transparansi. Sifatnya sukarela — tetapi inilah acuan yang dilihat regulator dan pengadilan.",
        },
        appi: {
          title: "APPI — data pribadi dalam AI",
          desc: "Pemrosesan data pribadi melalui AI memerlukan tujuan yang sah, pemberitahuan, langkah keamanan, pelaporan pelanggaran kepada PPC, serta hak pengungkapan/koreksi. Untuk pelatihan, utamakan data yang dianonimkan atau diproses secara pseudonim dan dokumentasikan dasarnya.",
        },
        transparency: {
          title: "Transparansi lunak untuk konten AI",
          desc: "Beri tahu pengguna ketika mereka berinteraksi dengan AI dan beri label pada konten buatan AI bila praktis — sejalan dengan AI Guidelines for Business.",
        },
      },
      fines: {
        title: "Paparan penegakan hukum",
        text: "AI Promotion Act tidak mengatur denda. APPI mengaturnya: perintah PPC, penegakan yang dipublikasikan, dan tanggung jawab pidana untuk pencurian atau penyalahgunaan basis data. Publisitas pelanggaran sendiri merupakan risiko bisnis di Jepang.",
      },
      note: {
        title: "Apa yang berubah selanjutnya",
        text: "Pemerintah sedang memfinalisasi Basic AI Plan dan memperbarui AI Guidelines for Business. Jepang akan tetap berorientasi inovasi — bangun lapisan tata kelola yang terdokumentasi dan ringan, lalu tinjau kembali saat Plan tersebut terbit.",
      },
      steps: [
        "Simpan inventaris sistem dan penggunaan AI, beserta penanggung jawabnya.",
        "Perbarui kebijakan privasi dan pemberitahuan Anda untuk mencakup pemrosesan data pribadi oleh AI (APPI).",
        "Terapkan penilaian mandiri AI Guidelines for Business dan simpan catatannya.",
        "Tambahkan pengungkapan AI yang lunak dan label konten untuk fitur generatif.",
        "Pantau Basic AI Plan dan panduan PPC; segarkan kebijakan Anda saat keduanya berubah.",
      ],
    },
    id: {
      intro:
        "Berdasarkan jawaban Anda, berikut adalah posisi indikatif Anda berdasarkan UU PDP Indonesia (Law 27/2022, berlaku sejak 17.10.2024), peraturan pelaksananya GR 33/2026, dan aturan registrasi PSE.",
      verdicts: {
        high: {
          label: "Berisiko Tinggi (PDP)",
          detail:
            "Anda memproses data pribadi dan menjalankan keputusan otomatis atau profiling dengan dampak signifikan. Subjek data dapat menolak keputusan yang sepenuhnya otomatis (Art. 10), dan GR 33/2026 menambahkan rincian tentang DPIA, DPO, dan penilaian dampak untuk teknologi baru — AI disebutkan secara eksplisit.",
        },
        limited: {
          label: "Risiko Terbatas",
          detail:
            "Anda memproses data pribadi atau menerbitkan konten buatan AI. Kewajiban PDP berlaku sepenuhnya: dasar hukum, pemberitahuan, keamanan, notifikasi pelanggaran dalam 72 jam — serta registrasi PSE jika Anda mengoperasikan sistem elektronik.",
        },
        minimal: {
          label: "Risiko Minimal",
          detail:
            "Tidak ditemukan pemicu data pribadi atau transparansi. Tetap periksa registrasi PSE untuk situs atau aplikasi Anda, dan pantau GR 33/2026 (berlaku efektif 16.01.2027).",
        },
      },
      obligations: {
        pdp: {
          title: "Kewajiban inti UU PDP",
          desc: "Berlaku sejak 17.10.2024: dasar hukum pemrosesan, pemberitahuan privasi, hak subjek data (akses, koreksi, penghapusan, penolakan), langkah keamanan, dan akuntabilitas. Berlaku ekstrateritorial — mencakup pemrosesan di luar Indonesia dengan akibat hukum di Indonesia.",
        },
        pse: {
          title: "Registrasi PSE",
          desc: "Penyedia sistem elektronik yang melayani Indonesia wajib mendaftar sebagai PSE (kerangka GR 71/2019). Ketidakpatuhan ditegakkan dengan pemblokiran — periksa status registrasi Anda terlebih dahulu.",
        },
        dpiadpo: {
          title: "DPIA & DPO",
          desc: "Untuk pemrosesan skala besar atau berisiko tinggi (GR 33/2026 menyebut AI dan machine learning sebagai \"teknologi baru\"), jalankan penilaian dampak perlindungan data dan tunjuk DPO bila diwajibkan.",
        },
        adm: {
          title: "Hak menolak keputusan otomatis (Art. 10)",
          desc: "Subjek data dapat menolak keputusan yang dibuat sepenuhnya secara otomatis, termasuk profiling dengan efek hukum atau dampak signifikan. Sediakan jalur peninjauan manusia dan dokumentasikan.",
        },
        breach: {
          title: "Notifikasi pelanggaran 72 jam",
          desc: "Beri tahu orang yang terdampak dan otoritas dalam 72 jam sejak pelanggaran dipastikan terjadi — bahkan satu orang terdampak pun wajib diberi tahu. Siapkan templatnya sekarang.",
        },
        aiEthics: {
          title: "Etika AI (Surat Edaran SE 9/2023, sukarela)",
          desc: "Indonesia belum memiliki undang-undang AI yang mengikat; surat edaran Komdigi menetapkan prinsip etika yang bersifat sukarela. Mengikutinya adalah perlindungan reputasi yang murah selagi aturan mengikat belum ada.",
        },
      },
      fines: {
        title: "Paparan penegakan hukum",
        text: "Denda administratif hingga 2% dari pendapatan tahunan (gross receipts menurut GR 33/2026), ditambah teguran, penghentian sementara, dan perintah penghapusan; tanggung jawab pidana untuk pengungkapan melawan hukum dan pencurian data. Penegakan beralih ke otoritas pengawas yang baru.",
      },
      note: {
        title: "Lini masa GR 33/2026",
        text: "Peraturan pelaksana diundangkan pada 16.07.2026 dan berlaku efektif pada 16.01.2027 — bangun templat DPIA, DPO, dan notifikasi pelanggaran sebelum tanggal tersebut agar tidak perlu mengulang pekerjaan.",
      },
      steps: [
        "Petakan pemrosesan data pribadi warga Indonesia dan dasar hukum Anda.",
        "Verifikasi registrasi PSE untuk setiap sistem elektronik yang melayani Indonesia.",
        "Tambahkan jalur penolakan keputusan otomatis (Art. 10) ke dalam proses Anda.",
        "Siapkan templat notifikasi pelanggaran 72 jam dan daftar kontak.",
        "Susun draf DPIA dan tunjuk atau tinjau DPO sebelum GR 33/2026 berlaku.",
      ],
    },
    br: {
      intro:
        "Berdasarkan jawaban Anda, berikut adalah posisi indikatif Anda berdasarkan LGPD Brasil (Lei 13.709/2018) dan RUU AI PL 2338/2023 yang masih dibahas.",
      verdicts: {
        high: {
          label: "Berisiko Tinggi (LGPD)",
          detail:
            "Anda memproses data pribadi dan membuat keputusan otomatis yang memengaruhi orang. LGPD memberi hak untuk meminta peninjauan atas keputusan yang diambil sepenuhnya berdasarkan pemrosesan otomatis (Art. 20) — dan ANPD sudah membatasi pelatihan AI dengan data pribadi tanpa dasar hukum yang sah.",
        },
        limited: {
          label: "Risiko Terbatas",
          detail:
            "Anda memproses data pribadi, melatih model dengan data, atau menggunakan AI di area sensitif. Prinsip LGPD, dasar hukum, dan penegakan ANPD berlaku hari ini; PL 2338/2023 akan menambahkan lapisan AI berbasis risiko saat diundangkan.",
        },
        minimal: {
          label: "Risiko Minimal",
          detail:
            "Tidak ada pemicu data pribadi dalam jawaban Anda. Pertahankan inventaris AI yang rapi dan pantau kemajuan PL 2338/2023 di Chamber of Deputies.",
        },
      },
      obligations: {
        lgpd: {
          title: "Kewajiban inti LGPD",
          desc: "Dasar hukum untuk setiap pemrosesan, pemberitahuan privasi, hak subjek data, langkah keamanan dan insiden, DPO (encarregado) bila diwajibkan. ANPD menegakkan dengan sanksi sejak 01.08.2021.",
        },
        review: {
          title: "Art. 20 — peninjauan keputusan otomatis",
          desc: "Orang dapat meminta peninjauan atas keputusan yang diambil sepenuhnya berdasarkan pemrosesan otomatis data mereka (kredit, skoring, akses). Sediakan jalur, kriteria, dan peninjau manusia — serta dokumentasikan hasilnya.",
        },
        train: {
          title: "Dasar hukum untuk pelatihan AI",
          desc: "ANPD sudah membatasi pelatihan AI dengan data pribadi warga Brasil tanpa dasar hukum yang sah (kasus Meta, 2024). Petakan data pelatihan Anda, pilih dasarnya, dan simpan catatan.",
        },
        pl2338: {
          title: "Kesiapan PL 2338/2023",
          desc: "RUU AI (disetujui Senat 10.12.2024) sedang berada di Chamber of Deputies. Teks versi Senat mengikuti logika risiko EU: larangan, kewajiban risiko tinggi, penilaian dampak, dan sistem nasional yang dikoordinasikan ANPD. Bangun sekali — petakan pekerjaan EU AI Act Anda ke Brasil.",
        },
        anpd: {
          title: "Penegakan ANPD",
          desc: "Denda hingga 2% dari pendapatan dengan batas BRL 50 juta per pelanggaran, teguran publik, pemblokiran, dan larangan parsial. Panduan ANPD tentang AI adalah arah kebijakannya.",
        },
      },
      fines: {
        title: "Paparan penegakan hukum",
        text: "Sanksi LGPD sudah berlaku: hingga 2% dari pendapatan (batas BRL 50 juta) per pelanggaran. RUU AI yang masih dibahas meniru skala tersebut untuk pelanggaran AI. Dokumentasi adalah pertahanan utama Anda.",
      },
      note: {
        title: "Pantau pemungutan suara di Chamber of Deputies",
        text: "Per akhir 2026, PL 2338/2023 menunggu laporan pembahas (rapporteur) di komite khusus. Jika Anda menjual ke Brasil, selaraskan pekerjaan LGPD Anda dengan kelas risiko RUU tersebut sekarang — tumpang tindihnya dengan EU AI Act sangat besar.",
      },
      steps: [
        "Petakan dasar hukum LGPD untuk setiap penggunaan AI, termasuk data pelatihan.",
        "Terapkan jalur peninjauan keputusan otomatis Art. 20 dengan peninjau manusia yang ditunjuk.",
        "Segarkan pemberitahuan privasi untuk mencakup fitur AI dan profiling.",
        "Daftarkan atau konfirmasi encarregado (DPO) dan kanal kontak ANPD.",
        "Jalankan klasifikasi risiko versi teks Senat untuk penggunaan AI Anda sebagai persiapan menghadapi PL 2338/2023.",
      ],
    },
    mx: {
      intro:
        "Berdasarkan jawaban Anda, berikut adalah posisi indikatif Anda berdasarkan LFPDPPP baru Meksiko (diterbitkan di DOF pada 20.03.2025, berlaku sejak 21.03.2025).",
      verdicts: {
        high: {
          label: "Berisiko Tinggi (LFPDPPP)",
          detail:
            "Anda memproses data pribadi dan menjalankan pemrosesan otomatis dengan efek hukum atau dampak signifikan. Subjek data dapat menolak pemrosesan semacam itu (Art. 26) — sediakan alternatif manusia dan dokumentasikan. Pengawasnya adalah Secretaría Anticorrupción y Buen Gobierno (INAI dibubarkan).",
        },
        limited: {
          label: "Risiko Terbatas",
          detail:
            "Anda memproses data pribadi atau menggunakan data pribadi dalam AI. Rezim baru berlaku: prinsip, pemberitahuan privasi, hak ARCO, langkah keamanan — dan pelatihan AI harus tetap dalam tujuan pemberitahuan tersebut.",
        },
        minimal: {
          label: "Risiko Minimal",
          detail:
            "Tidak ada pemicu data dalam jawaban Anda. Pertahankan inventaris yang rapi dan periksa aturan sekunder LFPDPPP baru seiring penerbitannya.",
        },
      },
      obligations: {
        lfpdppp: {
          title: "Kewajiban LFPDPPP baru",
          desc: "Berlaku sejak 21.03.2025: keabsahan, pembatasan tujuan, persetujuan, kualitas data, langkah keamanan, dan akuntabilitas. Undang-undang 2010 dicabut — perbarui dokumen Anda dengan rumusan baru.",
        },
        adm: {
          title: "Penolakan terhadap pemrosesan otomatis (Art. 26)",
          desc: "Orang dapat menolak pemrosesan otomatis yang menimbulkan efek hukum atau berdampak signifikan pada kepentingan, hak, atau kebebasan mereka. Tawarkan alternatif manual dan catat penolakan tersebut.",
        },
        ainotice: {
          title: "Pelatihan AI dalam batas tujuan pemberitahuan",
          desc: "Menggunakan data pribadi untuk pelatihan atau penerapan AI harus sesuai tujuan yang tercantum dalam pemberitahuan privasi; tujuan yang berbeda memerlukan persetujuan baru. Perbarui pemberitahuan untuk fitur AI.",
        },
        arco: {
          title: "Hak ARCO + kontak yang ditunjuk",
          desc: "Permintaan akses, rectifikasi, pembatalan, dan penolakan harus dijawab dalam tenggat yang ditetapkan undang-undang; tunjuk orang atau departemen yang menanganinya.",
        },
        regime: {
          title: "Sanksi di bawah rezim baru",
          desc: "Secretaría Anticorrupción y Buen Gobierno menegakkan: denda administratif hingga 320.000 UMA (sekitar MX$36 juta), hingga dua kali lipat untuk data sensitif, ditambah teguran publik.",
        },
      },
      fines: {
        title: "Paparan penegakan hukum",
        text: "Denda dihitung dalam UMA (hingga 320.000 UMA; pelanggaran data sensitif hingga dua kali lipat), disertai teguran publik. Meksiko belum memiliki undang-undang AI spesifik — aturan data adalah jalur penegakannya.",
      },
      note: {
        title: "Belum ada undang-undang AI — untuk saat ini",
        text: "Meksiko belum memiliki undang-undang AI; LFPDPPP tidak mendefinisikan AI. Tetapi penolakan keputusan otomatis dan batasan tujuan menjadikan perlindungan data sebagai lapisan kepatuhan AI yang praktis. Pantau ketentuan sekunder undang-undang dan panduan Secretaría.",
      },
      steps: [
        "Segarkan aviso de privacidad untuk mencakup penggunaan AI dan rumusan undang-undang baru.",
        "Tambahkan jalur penolakan Art. 26 untuk pemrosesan otomatis dengan alternatif manual.",
        "Petakan data pelatihan AI ke tujuan pemberitahuan; minta persetujuan baru bila tujuannya berbeda.",
        "Tunjuk penanggung jawab permintaan ARCO dan periksa tenggat jawaban menurut undang-undang.",
        "Berlangganan pembaruan tentang panduan Secretaría dan ketentuan sekunder.",
      ],
    },
  },
};
