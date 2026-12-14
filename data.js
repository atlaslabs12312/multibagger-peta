// MULTIBAGGER COMMAND CENTER
// DATA CONTOH ONLY — seluruh saham, harga, skor, portofolio, dan simulasi di file ini fiktif.
// Tidak memakai harga pasar, feed berita, broker, atau API eksternal.

window.DASH = {
  dataLabel: "DATA CONTOH",

  // index.html membaca s.ticker, s.name, s.market, s.sector, s.price,
  // s.priceLabel, s.score, s.fundamental, s.momentum, s.risk,
  // s.setup, s.status, s.isNew, dan s.chart.
  stocks: [
    {
      ticker: "NUSA",
      name: "Nusantara Teknologi Fiktif",
      market: "IDX",
      sector: "Teknologi",
      price: 2450,
      priceLabel: "Rp 2.450",
      change: 2.4,
      changeLabel: "+2,4%",
      score: 86,
      fundamental: 88,
      momentum: 82,
      risk: 79,
      growth: 90,
      valuation: 76,
      setup: "Pertumbuhan hipotetis",
      status: "DATA CONTOH · belum divalidasi",
      isNew: true,
      chart: [2110,2140,2125,2180,2160,2200,2190,2240,2220,2260,2235,2290,2270,2310,2300,2340,2320,2370,2350,2390,2360,2420,2400,2450]
    },
    {
      ticker: "ARTH",
      name: "Artha Konsumen Fiktif",
      market: "IDX",
      sector: "Konsumer",
      price: 1875,
      priceLabel: "Rp 1.875",
      change: 1.1,
      changeLabel: "+1,1%",
      score: 82,
      fundamental: 84,
      momentum: 78,
      risk: 81,
      growth: 80,
      valuation: 83,
      setup: "Kualitas bisnis hipotetis",
      status: "DATA CONTOH · belum divalidasi",
      isNew: false,
      chart: [1710,1725,1715,1740,1730,1755,1745,1760,1750,1775,1765,1780,1770,1795,1780,1800,1790,1815,1800,1825,1810,1840,1830,1875]
    },
    {
      ticker: "MINR",
      name: "Mineral Raya Fiktif",
      market: "IDX",
      sector: "Material",
      price: 1320,
      priceLabel: "Rp 1.320",
      change: -0.8,
      changeLabel: "-0,8%",
      score: 74,
      fundamental: 77,
      momentum: 69,
      risk: 72,
      growth: 79,
      valuation: 71,
      setup: "Siklus komoditas hipotetis",
      status: "DATA CONTOH · perlu riset",
      isNew: true,
      chart: [1390,1375,1380,1360,1370,1350,1365,1340,1355,1335,1345,1325,1340,1315,1330,1320,1340,1325,1310,1330,1315,1325,1310,1320]
    },
    {
      ticker: "BANK",
      name: "Bank Sentra Fiktif",
      market: "IDX",
      sector: "Keuangan",
      price: 5120,
      priceLabel: "Rp 5.120",
      change: 0.6,
      changeLabel: "+0,6%",
      score: 79,
      fundamental: 86,
      momentum: 72,
      risk: 85,
      growth: 74,
      valuation: 78,
      setup: "Kualitas neraca hipotetis",
      status: "DATA CONTOH · perlu riset",
      isNew: false,
      chart: [4900,4920,4910,4950,4930,4960,4940,4980,4970,4990,4980,5010,4995,5030,5010,5040,5025,5060,5040,5070,5055,5090,5070,5120]
    },
    {
      ticker: "AERO",
      name: "Aero Systems Fictional Inc.",
      market: "US",
      sector: "Industrials",
      price: 48.6,
      priceLabel: "US$ 48.60",
      change: 3.2,
      changeLabel: "+3,2%",
      score: 88,
      fundamental: 83,
      momentum: 92,
      risk: 76,
      growth: 91,
      valuation: 74,
      setup: "Momentum hipotetis",
      status: "DATA CONTOH · belum divalidasi",
      isNew: true,
      chart: [39.2,39.8,39.5,40.4,40.1,41.0,40.7,41.8,41.4,42.2,42.0,43.1,42.8,43.7,43.3,44.2,44.0,45.1,44.7,45.8,45.5,46.7,46.3,48.6]
    },
    {
      ticker: "CIRR",
      name: "Cirrus Compute Fictional Inc.",
      market: "US",
      sector: "Semiconductors",
      price: 126.4,
      priceLabel: "US$ 126.40",
      change: -1.5,
      changeLabel: "-1,5%",
      score: 77,
      fundamental: 81,
      momentum: 70,
      risk: 73,
      growth: 89,
      valuation: 65,
      setup: "Pertumbuhan komputasi hipotetis",
      status: "DATA CONTOH · perlu riset",
      isNew: false,
      chart: [134,133,134.5,132.8,133.5,132,131.5,132.7,130.8,131.6,130.2,131.1,129.7,130.5,129.2,130.1,128.8,129.6,128.1,129.0,127.8,128.6,127.1,126.4]
    },
    {
      ticker: "VITA",
      name: "Vita Health Fictional Inc.",
      market: "US",
      sector: "Healthcare",
      price: 72.3,
      priceLabel: "US$ 72.30",
      change: 0.9,
      changeLabel: "+0,9%",
      score: 81,
      fundamental: 87,
      momentum: 76,
      risk: 84,
      growth: 82,
      valuation: 79,
      setup: "Kualitas defensif hipotetis",
      status: "DATA CONTOH · belum divalidasi",
      isNew: true,
      chart: [67.2,67.5,67.3,68.0,67.8,68.2,68.1,68.6,68.4,69.0,68.8,69.3,69.1,69.7,69.5,70.0,69.8,70.5,70.2,71.0,70.7,71.4,71.1,72.3]
    }
  ],

  newCount: 4,
  passedCount: 0,

  portfolio: {
    total: 250000000,
    cash: 150000000,
    positions: [
      { ticker: "NUSA", market: "IDX", value: 30000000 },
      { ticker: "ARTH", market: "IDX", value: 25000000 },
      { ticker: "AERO", market: "US", value: 45000000 }
    ],
    allocation: {
      cash: 60,
      idx: 22,
      us: 18
    },
    label: "DATA CONTOH · PAPER ONLY"
  },

  paper: {
    costRate: 0.0035,
    label: "asumsi contoh"
  },

  strategies: [
    {
      name: "Momentum 12-1",
      status: "UNTESTED",
      detail: "Dibangun dan lolos uji kode pada data sintetis. Belum diuji pada data pasar nyata."
    },
    {
      name: "Studi agresif TYPE-A",
      status: "REJECTED",
      detail: "Median akhir 0,9875x pada biaya 2x (sintetis). Keunggulan habis dimakan biaya."
    },
    {
      name: "Studi agresif TYPE-B",
      status: "REJECTED",
      detail: "Median akhir 0,9318x pada biaya 2x (sintetis). Ambang tidak dilonggarkan."
    }
  ],

  riskLimits: {
    maxDrawdownPct: 40,
    killSwitchPct: 35,
    targetVolatilityPct: 15,
    maxSinglePositionPct: 20,
    leverageAllowed: false,
    label: "DATA CONTOH · parameter kebijakan proyek, bukan hasil pengukuran"
  },

  // Status berikut adalah catatan proyek yang dinyatakan dalam brief,
  // bukan hasil pemantauan otomatis atau koneksi ke CI.
  alerts: [
    {
      level: "critical",
      title: "Uji maju enam bulan belum dimulai",
      detail: "Jam pengujian enam bulan belum berjalan. Jangan menyebut strategi telah lolos forward test.",
      status: "BELUM DIMULAI · status proyek"
    },
    {
      level: "warning",
      title: "Backfill baru 10 dari 48",
      detail: "Cakupan backfill tercatat 10/48. Sisa 38 bagian belum diselesaikan atau diverifikasi.",
      status: "BERJALAN · 10/48"
    },
    {
      level: "warning",
      title: "Kuota Index Alpha terbatas",
      detail: "Kuota Index Alpha masih terbatas; jangan menganggap cakupan datanya penuh.",
      status: "TERBATAS · status proyek"
    },
    {
      level: "warning",
      title: "Module 20 ditunda",
      detail: "Module 20 berstatus deferred dan belum boleh dianggap aktif.",
      status: "DEFERRED · status proyek"
    },
    {
      level: "critical",
      title: "CI berstatus merah",
      detail: "Catatan proyek menyebut CI merah sampai 1 Januari 2027. Perlu verifikasi langsung pada workflow sebelum menyatakan pulih.",
      status: "MERAH · perlu verifikasi"
    },
    {
      level: "warning",
      title: "Module 46 belum aktif",
      detail: "Research orchestration belum aktif karena Module 46 belum dibangun.",
      status: "BELUM AKTIF · status proyek"
    },
    {
      level: "warning",
      title: "Module 49 terkunci",
      detail: "Module 49 masih locked dan tidak boleh dianggap tersedia.",
      status: "LOCKED · status proyek"
    }
  ],

  forwardTest: {
    backfillCompleted: 10,
    backfillTarget: 48,
    backfillRemaining: 38,
    durationMonths: 6,
    clockStarted: false,
    status: "BELUM DIMULAI",
    label: "DATA STATUS PROYEK · bukan hasil forward test"
  },

  checks: [
    { done: true, status: "LULUS", label: "Mode paper-only dan tanpa leverage ditetapkan" },
    { done: false, status: "BERJALAN · 10/48", label: "Backfill lengkap: 48 dari 48 bagian" },
    { done: false, status: "BELUM", label: "Verifikasi kualitas data dan survivorship bias" },
    { done: false, status: "BELUM", label: "Uji biaya transaksi dan slippage dengan bukti" },
    { done: false, status: "BELUM", label: "Forward test enam bulan selesai" },
    { done: false, status: "BELUM", label: "Hasil out-of-sample direview dan disetujui" }
  ],

  stress: [
    { multiplier: "BIAYA 1×", result: "BELUM DIUJI", note: "Belum ada hasil terverifikasi · DATA CONTOH" },
    { multiplier: "BIAYA 2×", result: "BELUM DIUJI", note: "Belum ada hasil terverifikasi · DATA CONTOH" },
    { multiplier: "BIAYA 3×", result: "BELUM DIUJI", note: "Belum ada hasil terverifikasi · DATA CONTOH" }
  ]
};
