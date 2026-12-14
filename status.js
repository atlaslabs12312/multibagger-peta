/* Data nyata proyek. Hanya status dan hasil terverifikasi, tanpa harga pasar. Diperbarui lewat commit ke berkas ini. */
window.STATUS = {
  updated: "15 Des 2026",
  headline: "Belum ada bukti keuntungan. Semua hasil mesin masih dari data sintetis. Bukti nyata hanya akan datang dari uji maju 6 bulan, dan jam itu belum mulai.",
  forward: {
    backfillCompleted: 15, backfillTarget: 48, backfillRemaining: 33,
    quota: "belum tersedia (ringkasan kuota belum disimpan)", dailyCap: 5, universe: "24 saham IDX",
    eta: "sekitar 22 Des 2026", clockStarted: false,
    log: [
      {"date":"13 Des","done":5,"failed":0,"note":"Run pertama berhasil. Dua saham pertama masuk lengkap."},
      {"date":"14 Des","done":5,"failed":0,"note":"Run kedua berhasil. Total 10 dari 48."},
      {"date":"15 Des","done":5,"failed":0,"note":"Run ketiga berhasil. Total 15 dari 48."}
    ]
  },
  layers: [
    ["Layer 1 · Global Intelligence", "minimal dan belakangan", [
      [1,"Global Market","plan"],
      [2,"Global Capital Flow","plan"],
      [3,"Macroeconomic","plan"],
      [4,"Emerging Industry Radar","plan"],
      [5,"Technology Disruption Radar","plan"],
      [6,"Institutional Activity","plan"]
    ]],
    ["Layer 2 · Opportunity Discovery", "setelah Layer 3", [
      [7,"Global Opportunity Radar","plan"],
      [8,"Multibagger Hunting Engine","plan"],
      [9,"Early Growth Detection","plan"],
      [10,"Fundamental Inflection Detector","plan"],
      [11,"Supply Chain Intelligence","plan"],
      [12,"Catalyst & Event Intelligence","plan"],
      [13,"Earnings Revision Intelligence","plan"],
      [14,"Undervalued Growth Discovery","plan"]
    ]],
    ["Layer 3 · Company Intelligence", "data fundamental SEC (AS)", [
      [15,"Business Quality","next","Fase 3.3, dari laporan keuangan"],
      [16,"Revenue & Earnings Growth","done","Implementasi dan tes ada (data uji sintetis). Pembacaan data EDGAR nyata belum terdokumentasi. Bukan bukti alpha."],
      [17,"Competitive Advantage","plan"],
      [18,"Management & Capital Allocation","plan"],
      [19,"TAM & Market Expansion","plan"],
      [20,"Valuation Re-rating Engine","held","Butuh data harga jangka panjang"],
      [21,"Future Growth Scenario Engine","plan"]
    ]],
    ["Layer 4 · Alpha Research Factory", "", [
      [22,"Alpha Discovery Engine","done","Kerangka dan penjaga anti-lookahead"],
      [23,"Growth Alpha","plan"],
      [24,"Earnings Revision","plan"],
      [25,"Momentum","done","Sintetis; belum diuji pada data nyata"],
      [26,"Value Re-rating","plan"],
      [27,"Event-Driven","done","Sintetis"],
      [28,"Cross-Market","plan"],
      [29,"Strategy Generation Lab","plan"],
      [30,"Strategy Optimization Lab","plan"]
    ]],
    ["Layer 5 · Validation & Market Adaptation", "", [
      [31,"Independent Alpha Validation","done","Pintu validasi terpadu"],
      [32,"Out-of-Sample Testing","done"],
      [33,"Walk-Forward Validation","done"],
      [34,"Transaction Cost Model","done","Sweep biaya dasar"],
      [35,"Market Regime Intelligence","plan"],
      [36,"Strategy Robustness Testing","done"],
      [37,"Strategy Selection Engine","done"]
    ]],
    ["Layer 6 · Multibagger Portfolio", "", [
      [38,"Conviction Scoring","plan"],
      [39,"Opportunity Ranking","plan"],
      [40,"Adaptive Capital Allocation","done","Batas drawdown 40%"],
      [41,"Portfolio Construction","plan"],
      [42,"Position Sizing","done"],
      [43,"Portfolio Compounding","done"],
      [44,"Exit & Re-allocation Intelligence","plan"]
    ]],
    ["Layer 7 · Autonomous Operations", "", [
      [45,"Investment Intelligence Orchestrator","plan"],
      [46,"Autonomous Research Agents","plan"],
      [47,"Autonomous Portfolio Monitoring","plan"],
      [48,"Automated Decision Workflow","plan"],
      [49,"Broker Execution Integration","locked","Terkunci sampai uji maju terbukti"],
      [50,"Exception & Alert Management","plan"],
      [51,"Investment Memory","plan"]
    ]],
    ["Layer 8 · Performance & Evolution", "berjalan bersama uji maju", [
      [52,"Actual Performance","prep","Pengumpulan data uji maju berjalan"],
      [53,"Multibagger Attribution","plan"],
      [54,"Alpha Attribution","plan"],
      [55,"Error & Failure Analysis","plan"],
      [56,"Strategy Evolution","plan"],
      [57,"Model Calibration","plan"],
      [58,"Self-Improving Alpha Engine","plan"]
    ]]
  ],
  study: {
    title: "Studi agresif (sintetis)",
    summary: "Tidak ada profil strategi yang memenuhi syarat. Tahap 2 tidak dijalankan dan ambang tidak dilonggarkan.",
    rows: [["TYPE-A","0,9875x"],["TYPE-B","0,9318x"]],
    note: "Median di bawah 1,0x berarti keunggulan kecil habis dimakan biaya. Hasil ini sintetis, bukan klaim pasar nyata.",
    findings: [
      ["Gerbang Sharpe sampel pendek menyesatkan","88 dari 400 strategi acak (22%) lolos Sharpe 1 atau lebih pada 160 bar derau, jadi gerbang itu tidak bermakna tanpa uji signifikansi dan koreksi multiple-testing."],
      ["Validator tidak mendeteksi kalender palsu","Pada eksperimen event-driven dengan kalender yang bocor, validator statistik tidak menangkapnya. Kontrolnya adalah integritas metadata tanggal tersedia."],
      ["Overlay risiko bekerja, tetapi tidak menumbuhkan","Batas drawdown berfungsi, namun tidak menambah pertumbuhan."]
    ]
  },
  milestones: [
    ["28 Nov","Proyek dimulai, fondasi data dan rekonsiliasi"],
    ["2 Des","Phase 0.3 ditutup: GOOGL lulus, SRIL dieksekusi, BBCA dan Hertz tertunda"],
    ["4 Des","Wave 1 selesai: validasi (data, backtest, evaluasi, walk-forward, robustness)"],
    ["7 Des","Kerangka alpha, momentum, seleksi, event-driven ter-merge"],
    ["12 Des","Studi agresif ditutup: nol profil lolos, tidak ada pelonggaran ambang"],
    ["13 Des","Fase 3.1 dan 3.2 selesai (data fundamental titik-waktu, pertumbuhan)"],
    ["13 Des","Uji maju: run pertama berhasil"],
    ["14 Des","Command Center tayang di GitHub Pages (data contoh); uji maju 10 dari 48"],
    ["15 Des","Kontrak dash-feed dan 58 modul lulus; pengekspor status lulus uji data nyata; uji maju 15 dari 48"]
  ]
};
