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
        "Jawablah kuesioner singkat dan dapatkan peta indikatif kewajiban Anda berdasarkan EU AI Act, AI Law dan PDPL Vietnam, atau 243-FZ Rusia — dilengkapi penilaian risiko, tenggat waktu, dan langkah lanjutan yang direkomendasikan.",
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
          "PDF yang dipersonalisasi berdasarkan jawaban Anda: peta kewajiban lengkap, kalender tenggat waktu yang terkait dengan tanggal peluncuran Anda, dan rencana aksi siap pakai untuk tim Anda. Laporan ini menyertakan kupon untuk kit lengkap — praktis membayar biayanya sendiri.",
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
          desc: "Aturan penandaan untuk konten AI mulai berlaku pada 01.03.2027 — hingga tanggal tersebut penandaan adalah hak pengguna, bukan kewajiban. Rancangan amandemen sudah dalam pembahasan — siapkan mekanisme penandaan Anda lebih awal.",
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
        text: "Pelanggaran terhadap persyaratan 152-FZ menimbulkan tanggung jawab administratif: denda karena ketiadaan persetujuan, cacat kebijakan, dan kegagalan memberi tahu Roskomnadzor. Mulai 01.03.2027 penandaan konten AI menjadi wajib — membangun mekanisme penandaan lebih awal mengurangi risiko penegakan.",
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
  },
};
