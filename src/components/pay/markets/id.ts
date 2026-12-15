/**
 * Indonesian payment-page copy for the Indonesia market (see marketContent.ts).
 */
import type { PayMarketCopy } from "../marketContent";

export const PAY_ID: PayMarketCopy = {
  title: "Pembayaran dan pengiriman — RegKit (Indonesia: checkout USD)",
  description:
    "Bayar kit RegKit dari Indonesia: checkout Paddle dalam USD (kartu, PayPal), setara rupiah ditampilkan. File tiba via e-mail dalam satu hari kerja. Kode promo FIRST10 — potongan 20% untuk sepuluh pembeli pertama.",
  badge: "Pembayaran — Indonesia",
  heading: "Pembayaran dan pengiriman — RegKit",
  introBefore:
    "Anda membayar satu invoice — tanpa perantara, tanpa langganan, tanpa pemotongan otomatis. File tiba via e-mail dalam satu hari kerja. Kode promo ",
  introAfter:
    " memberi potongan 20% untuk sepuluh pembeli pertama: cukup sebutkan di e-mail pesanan Anda.",
  contactLabel: "Pertanyaan pembayaran:",
  marketHeading: "Indonesia — checkout Paddle (USD)",
  marketChip: "ID · $",
  methodsHeading: "Metode pembayaran",
  methods: [
    {
      name: "Paddle checkout (sedang dihubungkan)",
      note: "Tautan pembayaran langsung akan muncul di sini begitu akun Paddle disetujui; sementara itu pesan via e-mail dan bayar dengan kartu dari tautan invoice.",
    },
    {
      name: "Kartu internasional + PayPal (USD)",
      note: "Paddle belum mendukung IDR: harga ditampilkan dalam USD dan bank Anda mengonversinya ke rupiah (kit ≈ Rp 1,6 jt).",
    },
    {
      name: "QRIS / dompet lokal (tahap 2)",
      note: "GoPay/OVO/Dana/QRIS via Midtrans atau Xendit memerlukan badan hukum Indonesia (PT) — direncanakan untuk nanti; sementara itu transfer bank tersedia atas permintaan.",
    },
    {
      name: "Invoice / transfer bank",
      note: "Untuk perusahaan yang memerlukan invoice formal: balas e-mail pesanan Anda dan kami akan menerbitkannya.",
    },
  ],
  stepsHeading: "Cara mendapatkan kit Anda",
  steps: [
    "Kirim e-mail ke hello@regkits.com (atau Telegram @regkits): kit mana yang Anda inginkan dan e-mail Anda untuk pengiriman. Sebutkan FIRST10 untuk diskon peluncuran 20%.",
    "Kami membalas dengan invoice dan tautan pembayaran kartu (atau rincian transfer bank untuk pesanan korporat).",
    "Bayar — bukti pembayaran menjadi bukti pembelian Anda.",
    "Kit (PDF/Word/Excel + catatan lisensi) tiba dalam satu hari kerja.",
  ],
  pricesHeading: "Harga (USD)",
  prices: [
    [
      "Indonesia PDP Kit",
      "$99",
      "Register kepatuhan PDP, templat pemberitahuan privasi, proses penolakan Art. 10, paket notifikasi pelanggaran 72 jam, lembar kerja DPIA dan DPO, checklist PSE — PDF/Word/Excel",
      "https://regkit.gumroad.com/l/indonesia-pdp-kit",
      "→ beli cepat di Gumroad (99 USD, file langsung)",
    ],
    [
      "Laporan kepatuhan personal",
      "$19",
      "berdasarkan hasil checker Anda plus formulir isian singkat: peta kewajiban + kalender tenggat",
    ],
    ["EU AI Act Kit Core (EN)", "$149", "transparansi Art. 50 + pelatihan Art. 4"],

    [
      "US State AI Kit (EN)",
      "$79",
      "ADMT Colorado + transparansi California + Texas TRAIGA + Illinois BIPA/AIVIA + NYC LL 144: peta hukum, pemberitahuan, templat penilaian dampak, register",
    ],
    [
      "Agency License",
      "$399/yr",
      "teruskan kit ke klien Anda + bagi hasil afiliasi 20%",
    ],
  ],
  note: "Checkout Paddle dipasang di sini begitu akun disetujui — tombol otomatis beralih ke pembayaran instan. Sementara itu Indonesia PDP Kit sudah bisa dibeli langsung di Gumroad (kartu internasional, USD) — file tiba segera setelah pembayaran.",
};
