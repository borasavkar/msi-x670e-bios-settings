/*
 * MSI X670E BIOS Ayar Rehberi — Veri Dosyası
 * ------------------------------------------------------------------
 * Kaynak: "Bios Tablosu.xlsx" (Claude sayfası ana referans;
 * Gemini / BORA / New Start sayfalarındaki detaylar birleştirildi).
 *
 * priority değerleri:
 *   "critical" 🔴  → Mutlaka değiştir / kritik ayar
 *   "optional" 🟡  → Tercihe / teste bağlı
 *   "keep"     🟢  → Bu şekilde kalsın / doğrula
 *   "info"     ⚪  → Sadece bilgi ekranı
 *
 * Her ayar:
 *   name     : Ayar ismi
 *   menu     : Menü yolu (dizi) — kırıntı (breadcrumb) olarak gösterilir
 *   current  : Mevcut (fabrika/şu anki) değer
 *   rec      : Önerilen değer
 *   priority : Yukarıdaki 4 değerden biri
 *   desc     : Kısa açıklama
 *   detail   : (opsiyonel) Detaylı açıklama / neden
 */

const BIOS_DATA = {
  system: {
    board: "MSI X670E Gaming Plus WiFi",
    bios: "E7E16AMS (MS-7E16) · 21.05.2026",
    cpu: "AMD Ryzen 5 9600X — 6 çekirdek / 12 thread (Zen 5, tek CCD)",
    ram: "DDR5 EXPO 6000 MT/s CL30",
    gpu: "NVIDIA RTX 5060 Ti",
    cooler: "Hava soğutucu (Air cooling)",
    storage: "Samsung 990 Pro (Windows) · KIOXIA Exceria · Seagate 2TB · WD 2TB · Samsung 860 · Samsung 840",
    usage: "Oyun + Yazılım geliştirme (Android Studio / emülatör)"
  },

  settings: [
    /* ============================================================
       1) EZ MODE (açılış ekranı — F7 ile Advanced'e geçilir)
       ============================================================ */
    { name: "GAME BOOST", menu: ["EZ Mode"], current: "Kapalı", rec: "Kapalı", priority: "keep",
      desc: "Otomatik aşırı-hız (auto-OC); voltajı zorlar.",
      detail: "Kullanmıyoruz çünkü performansı Precision Boost Overdrive (PBO) + Curve Optimizer ile daha kontrollü ve serin şekilde alacağız. GAME BOOST gereksiz voltaj basar." },
    { name: "A-XMP", menu: ["EZ Mode"], current: "—", rec: "Kullanma", priority: "keep",
      desc: "Intel XMP bellek profili.",
      detail: "Senin kitin AMD EXPO. A-XMP yerine EXPO profilini kullanacağız." },
    { name: "EXPO (kutu seçimi)", menu: ["EZ Mode"], current: "Seçili değil", rec: "Profile 1", priority: "critical",
      desc: "RAM'i 6000 MT/s CL30'a çıkarmanın hızlı yolu (OC menüsündekiyle aynı).",
      detail: "Bu, sistemdeki EN kritik tek ayar. EXPO açılmazsa RAM 4800 JEDEC hızında (yavaş) kalır. EXPO Profile 1 seçildiğinde bellek otomatik 6000 CL30'a, Infinity Fabric 2000 MHz'e, oran 1:1'e ayarlanır." },
    { name: "fTPM 2.0", menu: ["EZ Mode"], current: "ON", rec: "ON", priority: "keep",
      desc: "Windows 11 / BitLocker için gerekli TPM.", },
    { name: "ErP Ready", menu: ["EZ Mode"], current: "OFF", rec: "OFF", priority: "optional",
      desc: "OFF = kapalıyken USB şarj / Wake-on-LAN çalışır.",
      detail: "Bilgisayar kapalıyken USB'den şarj etmek veya ağ/klavye ile uyandırmak istiyorsan OFF kalsın. Maksimum güç tasarrufu istiyorsan Enabled yapılabilir." },
    { name: "HD Audio Controller", menu: ["EZ Mode"], current: "ON", rec: "ON", priority: "keep",
      desc: "Anakart ses çıkışı." },
    { name: "AHCI / RAID", menu: ["EZ Mode"], current: "AHCI", rec: "AHCI", priority: "keep",
      desc: "Disk modu; RAID kurmuyorsan doğru olan AHCI." },
    { name: "CSM / UEFI", menu: ["EZ Mode"], current: "UEFI", rec: "UEFI", priority: "keep",
      desc: "Saf UEFI; Secure Boot için şart." },
    { name: "EZ LED Control", menu: ["EZ Mode"], current: "ON", rec: "ON", priority: "optional",
      desc: "Anakart RGB kontrolü. Tercihe bağlı." },

    /* ============================================================
       2) OC MENÜSÜ — Ana Liste (en kritik bölüm)
       ============================================================ */
    { name: "OC Explore Mode", menu: ["OC", "Ana Liste"], current: "Expert", rec: "Expert", priority: "keep",
      desc: "Tüm OC seçeneklerini gösterir. Expert kalmalı ki gelişmiş ayarlar görünsün." },
    { name: "CPU Ratio Apply Mode", menu: ["OC", "Ana Liste"], current: "All Core", rec: "All Core", priority: "keep",
      desc: "Çarpanın tüm çekirdeklere uygulanma biçimi." },
    { name: "CPU Ratio", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Otomatik boost (~5.4 GHz). Elle girme — PBO yönetecek." },
    { name: "Adjusted CPU Frequency", menu: ["OC", "Ana Liste"], current: "3900 MHz", rec: "—", priority: "info",
      desc: "Anlık taban frekans göstergesi (sadece bilgi)." },
    { name: "X3D Gaming Mode", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Sadece X3D (3D V-Cache) işlemcilerde işe yarar. 9600X'te gereksiz." },
    { name: "TDP to 105W", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Opsiyonel", priority: "optional",
      desc: "Güç bütçesini artırır; PBO Motherboard limiti zaten bunu kapsıyor.",
      detail: "İstersen açabilirsin ama PBO Limits = Motherboard seçtiğimizde güç limitleri zaten yükseliyor, ayrıca gerek yok." },
    { name: "FCH Base Clock (MHz)", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "BCLK; 100 MHz'de kalmalı. Kesinlikle elleme." },
    { name: "Optimized Performance Profile", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "—" },
    { name: "A-XMP", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Intel XMP; EXPO kitinde kullanılmaz." },
    { name: "EXPO", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Profile 1", priority: "critical",
      desc: "RAM'i 4800 → 6000 CL30 yapar. ANA AYAR.",
      detail: "EZ Mode'daki EXPO ile aynı ayar. Profile 1 seçince DRAM Speed, FCLK ve UCLK oranları otomatik en verimli değere gelir." },
    { name: "DRAM Speed", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "EXPO açınca otomatik 6000 olur." },
    { name: "Adjusted DRAM Speed", menu: ["OC", "Ana Liste"], current: "4800 MT/s", rec: "—", priority: "info",
      desc: "EXPO sonrası 6000 gösterecek (sadece bilgi)." },
    { name: "FCLK Frequency", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Infinity Fabric hızı; EXPO ile 1:1 senkron (2000 MHz).",
      detail: "AM5 platformunda (Ryzen 5 9600X) Infinity Fabric için en stabil ve performanslı 'altın nokta' 2000 MHz'dir. EXPO açıldığında anakart bunu otomatik 2000'e kilitler. İstersen manuel 2000 MHz de girebilirsin; oyunlardaki anlık FPS düşüşlerini (stutter) azaltır. Auto yeterli." },
    { name: "UCLK DIV1 MODE", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Bellek/UMC oranı; Auto = 1:1 (UCLK = MEMCLK).",
      detail: "1:1 çalışma modu, gecikmeyi (latency) doğrudan düşürür ve ≤6000-6400 MT/s için idealdir. EXPO ile Auto zaten 1:1 seçer. İstersen manuel 'UCLK=MEMCLK' olarak kilitleyebilirsin." },
    { name: "Fclk VDCI Mode Pref", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Infinity Fabric voltaj/veri arayüzü tercihi." },
    { name: "Latency Killer", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto (istersen Enabled)", priority: "optional",
      desc: "Gecikmeyi düşüren ek mod; test ederek denenebilir." },
    { name: "High-Efficiency Mode", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Enabled (Faz 2, test)", priority: "optional",
      desc: "Yeni BIOS'un 'EXPO Ultra Low Latency' özelliği.",
      detail: "Sistem stabil olduktan sonra (Faz 2) denenmeli. Yeni mikrokodda aşırı yük yaratmaması için başlangıçta [Tightest] yerine [Tight] / [Tighter] seçilmesi önerilir." },
    { name: "Memory Try It !", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Hazır timing denemesi; EXPO varken gerekmez." },
    { name: "Memory Context Restore", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Enabled (opsiyonel)", priority: "optional",
      desc: "Bellek eğitim verilerini kaydederek açılışı (POST) hızlandırır.",
      detail: "Enabled yapılırsa her açılışta bellek yeniden eğitilmez, bilgisayarın açılış süresi ciddi oranda kısalır. Nadiren stabilite sorunu yaratabilir; sorun olursa Disabled yap." },
    { name: "Memory Changed Detect", menu: ["OC", "Ana Liste"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "Bellek donanımı değişince uyarır." },
    { name: "Software Inspection Workaround", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Dış yazılımların BIOS ayarlarını ezmesini denetler.",
      detail: "Not: Bazı kaynaklar Windows'taki programların (MSI Center vb.) PBO ayarlarını bozmaması için Enabled önerir. Sorun yaşamıyorsan Disabled kalabilir." },

    /* ============================================================
       OC › Voltaj Ayarları (Voltage Setting) — hepsi Auto
       ============================================================ */
    { name: "CPU Core Voltage", menu: ["OC", "Voltage Setting"], current: "1.30V / Auto", rec: "Auto", priority: "keep",
      desc: "EXPO/PBO otomatik yönetir. Curve Optimizer kullandığımız için elle girme." },
    { name: "CPU NB/SoC Voltage", menu: ["OC", "Voltage Setting"], current: "1.024V / Auto", rec: "Auto", priority: "keep",
      desc: "SoC voltajı; ≤1.30V güvenli. Auto bırak." },
    { name: "VDD MISC Voltage", menu: ["OC", "Voltage Setting"], current: "1.101V / Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "DRAM High Voltage Mode", menu: ["OC", "Voltage Setting"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Aşırı RAM OC için; 6000 CL30'da gerek yok." },
    { name: "DRAM Voltage", menu: ["OC", "Voltage Setting"], current: "1.10V / Auto", rec: "Auto", priority: "keep",
      desc: "EXPO açınca ~1.35V'u otomatik verir." },
    { name: "DRAM VDDQ Voltage", menu: ["OC", "Voltage Setting"], current: "1.10V / Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "DRAM VPP Voltage", menu: ["OC", "Voltage Setting"], current: "1.80V / Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "CPU VDDIO Voltage", menu: ["OC", "Voltage Setting"], current: "1.10V / Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "CPU 1P8 Voltage", menu: ["OC", "Voltage Setting"], current: "1.806V / Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "CHIPSET Core Voltage", menu: ["OC", "Voltage Setting"], current: "1.036V / Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "CHIPSET 1P8 Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep", desc: "—" },

    /* ============================================================
       3) OC › Advanced DRAM Configuration (timing'ler)
       EXPO açınca bu değerler otomatik CL30 profiline döner.
       Hepsi Auto kalsın, elle girme. Mevcut = 4800 JEDEC değerleri.
       ============================================================ */
    // Main Timing
    { name: "tCL", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "40", rec: "Auto", priority: "keep",
      desc: "CAS Latency → EXPO ile 30 olur." },
    { name: "tRCDWR", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "39", rec: "Auto", priority: "keep", desc: "RAS→CAS yazma gecikmesi." },
    { name: "tRCDRD", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "39", rec: "Auto", priority: "keep", desc: "RAS→CAS okuma gecikmesi." },
    { name: "tRP", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "39", rec: "Auto", priority: "keep", desc: "Row Precharge." },
    { name: "tRAS", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "77", rec: "Auto", priority: "keep", desc: "Row Active süresi." },
    { name: "tRC", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "116", rec: "Auto", priority: "keep", desc: "Row Cycle." },
    { name: "tWR", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "72", rec: "Auto", priority: "keep", desc: "Write Recovery." },
    { name: "tRFC1", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "708", rec: "Auto", priority: "keep", desc: "Refresh süresi." },
    { name: "tRFC2", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "384", rec: "Auto", priority: "keep", desc: "—" },
    { name: "tRFCSB", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "312", rec: "Auto", priority: "keep", desc: "—" },
    { name: "tREFI", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "9347", rec: "Auto", priority: "keep", desc: "Refresh aralığı." },
    // Sub Timing
    { name: "tRTP", menu: ["OC", "Advanced DRAM Configuration", "Sub Timing"], current: "18", rec: "Auto", priority: "keep", desc: "Read→Precharge." },
    { name: "tRRDL", menu: ["OC", "Advanced DRAM Configuration", "Sub Timing"], current: "12", rec: "Auto", priority: "keep", desc: "Sıra-sıra (aynı bank grubu)." },
    { name: "tRRDS", menu: ["OC", "Advanced DRAM Configuration", "Sub Timing"], current: "8", rec: "Auto", priority: "keep", desc: "Sıra-sıra (farklı bank grubu)." },
    { name: "tFAW", menu: ["OC", "Advanced DRAM Configuration", "Sub Timing"], current: "32", rec: "Auto", priority: "keep", desc: "Four Activate Window." },
    { name: "tWTRL", menu: ["OC", "Advanced DRAM Configuration", "Sub Timing"], current: "24", rec: "Auto", priority: "keep", desc: "Write→Read (long)." },
    { name: "tWTRS", menu: ["OC", "Advanced DRAM Configuration", "Sub Timing"], current: "6", rec: "Auto", priority: "keep", desc: "Write→Read (short)." },
    // Turn Around Timing
    { name: "tRDRDSCL", menu: ["OC", "Advanced DRAM Configuration", "Turn Around Timing"], current: "5", rec: "Auto", priority: "keep", desc: "Okuma turnaround." },
    { name: "tRDRDSC / SD / DD", menu: ["OC", "Advanced DRAM Configuration", "Turn Around Timing"], current: "1 / 6 / 6", rec: "Auto", priority: "keep", desc: "Okuma-okuma geçişleri." },
    { name: "tWRWRSCL", menu: ["OC", "Advanced DRAM Configuration", "Turn Around Timing"], current: "17", rec: "Auto", priority: "keep", desc: "Yazma turnaround." },
    { name: "tWRWRSC / SD / DD", menu: ["OC", "Advanced DRAM Configuration", "Turn Around Timing"], current: "1 / 15 / 15", rec: "Auto", priority: "keep", desc: "Yazma-yazma geçişleri." },
    { name: "tWRRD", menu: ["OC", "Advanced DRAM Configuration", "Turn Around Timing"], current: "7", rec: "Auto", priority: "keep", desc: "Yazma→Okuma." },
    { name: "tRDWR", menu: ["OC", "Advanced DRAM Configuration", "Turn Around Timing"], current: "20", rec: "Auto", priority: "keep", desc: "Okuma→Yazma." },
    // Misc / Training / Bus / PMU
    { name: "Misc Ayarları (Power Down Enable, Gear Down Mode, TSME, Data Scramble, Chipselect Interleaving, Address Hash Bank/CS, BankSwapMode, Bank Refresh Mode)", menu: ["OC", "Advanced DRAM Configuration", "Misc"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Bellek davranış ayarları; EXPO yönetir.",
      detail: "New Start notu: Data Scramble = Enabled, TSME = Disabled önerilir. EXPO ile Auto zaten uygun değerleri seçer." },
    { name: "DDR Training Options (DFE Read Training, PDA Enumerate, TX/RX DFE Taps, PPT Control, Runtime Reduction, RX/TX Burst Length, RX2D/TX2D TrainOpt)", menu: ["OC", "Advanced DRAM Configuration", "Training"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Sinyal eğitimi; otomatik bırakılmalı." },
    { name: "DDR Bus Config (CS/CK/CA/DQ drive strengths, ODT impedance, Dram ODT RTT_NOM/WR/PARK, CA/CK/CS ODT Group A/B)", menu: ["OC", "Advanced DRAM Configuration", "Bus Config"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Sürücü gücü / empedans; otomatik." },
    { name: "DDR PMU Training (Read/Write Preamble, PHY VrefDAC0/1, PMU DQ Vref, ARdPtrInitVal)", menu: ["OC", "Advanced DRAM Configuration", "PMU"], current: "Auto / 0", rec: "Auto", priority: "keep",
      desc: "Düşük seviye bellek eğitimi." },
    { name: "DDR Turnaround (Read/Write Drift Adjustment)", menu: ["OC", "Advanced DRAM Configuration", "PMU"], current: "Auto", rec: "Auto", priority: "keep", desc: "—" },

    /* ============================================================
       4) OC › DigitALL Power (VRM ayarları — hepsi Auto)
       ============================================================ */
    { name: "CPU Loadline Calibration Control", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Yük altında voltaj düşüşü (vdroop) telafisi." },
    { name: "CPU Over Voltage / Over Current Protection", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep", desc: "Koruma sınırları." },
    { name: "CPU Switching Frequency", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep", desc: "VRM anahtarlama frekansı." },
    { name: "CPU VRM Over Temperature Protection", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep", desc: "VRM ısı koruması." },
    { name: "CPU NB/SoC LLC / OCP / Switching Freq", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep", desc: "SoC tarafı VRM." },
    { name: "VR 12VIN OCP Expander", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep", desc: "—" },

    /* ============================================================
       5) OC › Advanced CPU Configuration
       ============================================================ */
    { name: "GFX Clock Frequency", menu: ["OC", "Advanced CPU Configuration"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "İşlemci içindeki dahili grafik biriminin (iGPU) frekansı.",
      detail: "GFX frekansını manuel zorlamak gereksiz güç tüketimine ve ısı artışına neden olur. Harici RTX kullandığın için Auto ideal." },
    { name: "Config TDP", menu: ["OC", "Advanced CPU Configuration"], current: "Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "PSS Support", menu: ["OC", "Advanced CPU Configuration"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "CPU güç durumları (P-state). Açık kalmalı." },
    { name: "PPC Adjustment", menu: ["OC", "Advanced CPU Configuration"], current: "PState 0", rec: "PState 0", priority: "keep", desc: "—" },
    { name: "NX Mode", menu: ["OC", "Advanced CPU Configuration"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "Güvenlik (DEP / No-Execute). Açık kalsın." },
    { name: "AVX / AVX2 / AVX512 Control", menu: ["OC", "Advanced CPU Configuration"], current: "Auto", rec: "Auto", priority: "keep", desc: "Komut setleri." },
    { name: "L3 DFLL Stretch Mode", menu: ["OC", "Advanced CPU Configuration"], current: "Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "FCH Spread Spectrum", menu: ["OC", "Advanced CPU Configuration"], current: "Auto", rec: "Disabled", priority: "critical",
      desc: "Elektromanyetik paraziti (EMI) azaltmak için frekansı hafifçe dalgalandırır.",
      detail: "Curve Optimizer (undervolt) kullandığımız için ÖNEMLİ: Disabled yapılmalı. Frekansı kaya gibi sabit tutarak Curve Optimizer ayarının kararsızlaşıp çökmesini engeller. (Tablonun birden çok sayfasında Disabled olarak revize edilmiş kritik ayardır.)" },

    /* ============================================================
       6) OC › … › AMD Overclocking › Precision Boost Overdrive
       (senin "tam ayar" seçimin)
       ============================================================ */
    { name: "Precision Boost Overdrive (PBO)", menu: ["OC", "AMD Overclocking", "Precision Boost Overdrive"], current: "Advanced", rec: "Advanced", priority: "critical",
      desc: "Alt seçenekleri (güç limitleri + Curve Optimizer) açar.",
      detail: "Advanced seçilmeden alttaki ince ayarlar (PBO Limits, Curve Optimizer, Thermal Limit) görünmez. Performansımızın kalbi bu menü." },
    { name: "PBO Limits", menu: ["OC", "AMD Overclocking", "Precision Boost Overdrive"], current: "Auto", rec: "Motherboard", priority: "critical",
      desc: "Güç sınırlarını (PPT/TDC/EDC) açar; 6 çekirdek için güvenli.",
      detail: "Motherboard seçilince işlemci fabrika limitlerinden biraz daha fazla güç çekebilir ve boost daha uzun sürer. 6 çekirdekli 9600X + güçlü X670E VRM için son derece güvenli." },
    { name: "PBO Scalar Ctrl", menu: ["OC", "AMD Overclocking", "Precision Boost Overdrive"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "İşlemcinin voltaj dayanıklılık çarpanı.",
      detail: "Alternatif (Gemini): İşlemci ömrünü korumak için Manual / 1x yapılabilir; anakartın gereksiz yüksek voltaj vermesini engeller. Auto da güvenlidir." },
    { name: "CPU Boost Clock Override", menu: ["OC", "AMD Overclocking", "Precision Boost Overdrive"], current: "Disabled", rec: "Sonra +100/+200 MHz", priority: "optional",
      desc: "Maksimum boost frekans limitini birkaç yüz MHz aşmayı dener.",
      detail: "Curve Optimizer stabil olduğu doğrulandıktan sonra (Faz 2) +100 veya +200 MHz eklenerek boost tavanı yükseltilebilir. Başlangıçta Disabled kalsın." },
    { name: "Platform Thermal Throttle Ctrl / Limit", menu: ["OC", "AMD Overclocking", "Precision Boost Overdrive"], current: "Auto", rec: "Manual → 85°C", priority: "optional",
      desc: "İşlemcinin çıkabileceği maksimum sıcaklık tavanı.",
      detail: "Hava soğutmada 85°C'ye sabitlemek, performans kaybı yaşatmadan sistemi serin tutar ve yaz sıcağına karşı kalkan olur. (Fabrika limiti 95°C.)" },
    { name: "Curve Optimizer", menu: ["OC", "AMD Overclocking", "Precision Boost Overdrive"], current: "All Cores / Positive / 0", rec: "All Cores · Negative · 15", priority: "critical",
      desc: "İşlemci voltaj eğrisini optimize eder (undervolt).",
      detail: "Aynı performansı çok daha düşük voltaj ve sıcaklıkla verir → daha serin + daha yüksek boost. All Cores · Negative · 15 ile başla; sistem stabil kalırsa test ederek -20 / -25'e kadar indirilebilir. Çok agresif değer (ör. -30) açılışta çökmelere / mavi ekranlara yol açabilir." },
    { name: "GFX Curve Optimizer", menu: ["OC", "AMD Overclocking", "Precision Boost Overdrive"], current: "Disable", rec: "Disable", priority: "keep",
      desc: "iGPU için eğri; harici ekran kartı kullandığın için gereksiz." },
    { name: "Curve Shaper (Min/Low/Med/High/Max × Low/Med/High Temp)", menu: ["OC", "AMD Overclocking", "Precision Boost Overdrive"], current: "Hepsi Auto", rec: "Auto", priority: "keep",
      desc: "İleri seviye sıcaklık-frekans eğrisi. Uzman ayarı; Auto kalsın." },

    /* ============================================================
       7) OC › … › AMD Overclocking › Diğer Alt Menüler
       ============================================================ */
    { name: "Manual CPU Overclocking (CPU Frequency / Voltage)", menu: ["OC", "AMD Overclocking", "Diğer"], current: "0 / 0", rec: "Boş bırak", priority: "keep",
      desc: "Sabit (all-core) OC; PBO kullandığımız için kullanma." },
    { name: "CPU Core Count Control / SMT Control", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "6 çekirdek / 12 thread açık kalsın.",
      detail: "SMT sayesinde her çekirdek aynı anda 2 iş yapar → çok-görevli performans artar. Kapatmak sadece özel sunucu/ekstrem test senaryolarında işe yarar. Hem kod yazıp hem oyun oynadığın için 12 thread'in tamamı açık kalmalı (Auto)." },
    { name: "Prochot VRM Throttling / Peak Current Control", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto (Prochot: Enabled)", priority: "keep",
      desc: "VRM ısınınca / aşırı akımda koruma.",
      detail: "6 çekirdekli 9600X + güçlü X670E VRM ile bu koruma neredeyse hiç tetiklenmez (VRM o kadar ısınmaz). Ama bedava bir güvenlik sigortası — Prochot VRM Throttling açık (Enabled/Auto) kalsın. Peak Current Control = Auto." },
    { name: "DDR & Infinity Fabric (DDR5 Nitro Mode dahil)", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "EXPO yönetir. Nitro Mode dahil Auto kalsın." },
    { name: "VDDG / VDDP Voltage Control", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep", desc: "Fabric / IO voltajları." },
    { name: "SoC/Uncore OC Mode", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Enabled", rec: "Bırak (Enabled)", priority: "keep",
      desc: "Varsayılan; SoC voltaj kilidini açar." },
    { name: "SoC Voltage", menu: ["OC", "AMD Overclocking", "Diğer"], current: "0 / Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "LN2 Mode", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Disabled / Auto", priority: "keep",
      desc: "Sıvı Azot (Liquid Nitrogen) modu.",
      detail: "LN2, işlemci korumalarını KALDIRAN ekstrem overclock modudur — normal kullanımda açık olması KÖTÜdür. Kesinlikle kapalı (Disabled) kalmalı. Auto zaten kapalı davranır." },
    { name: "VDD Misc / LCLK Frequency Control", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "Onboard Voltage Control (VDDIO / VPP)", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "ECO Mode", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Düşük güç modu; PBO ile çelişir, kullanma." },

    /* ============================================================
       8) OC › … › AMD CBS (çekirdek/sistem)
       ============================================================ */
    { name: "Prefetcher settings (L1/L2 Stream, L1 Stride/Region/Burst, L2 Up-Down)", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Önbellek ön-getirme (prefetch) ayarları." },
    { name: "Core Watchdog Timer Enable", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep", desc: "—" },
    { name: "Core Performance Boost", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "CPU boost; açık kalmalı." },
    { name: "Global C-state Control", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Enabled / Auto", priority: "keep",
      desc: "Boşta güç tasarrufu (çekirdek uyku).",
      detail: "PBO'nun yüksek frekanslara çıkabilmesi için boşta çekirdekleri uyutur. Enabled/Auto açık kalmalı." },
    { name: "Power Supply Idle Control", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Güç kaynağı boşta davranışı.",
      detail: "Eski güç kaynakları için 'Typical Current Idle', yeni modeller için 'Low Current Idle' uygundur. Emin değilsen Auto." },
    { name: "Opcache Control", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Enabled / Auto", priority: "keep",
      desc: "İşlemcinin çözülmüş komutları önbellekte tutması.",
      detail: "İşlemcinin aynı komutları tekrar tekrar çözmekle vakit kaybetmesini önler. Varsa Enabled, yoksa Auto." },
    { name: "Streaming Stores Control", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Enabled / Auto", priority: "keep",
      desc: "Devasa veri kaplamalarının önbellek yönetimi.",
      detail: "Açık dünya oyunlarında (RDR2, Bannerlord vb.) veri trafiğinin tıkanmasını engeller." },
    { name: "SVM Enable", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Enabled", priority: "critical",
      desc: "AMD donanımsal sanallaştırma (AMD-V).",
      detail: "Android Studio emülatörleri, WSL2, Docker ve sanal makineler için ŞART. Yazılım geliştirdiğin için Enabled yapılmalı." },
    { name: "Latency Under Load (LUL)", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "%100 yük altında bellek gecikmesi/bant genişliği dengesi.",
      detail: "UCLK=MEMCLK (1:1) ve FCLK 2000 MHz zaten veri yolunu en geniş haline getirdi. Bu ince trafik dengesini AGESA'ya bırakmak (Auto) en profesyonel seçim; Enabled bant genişliğini düşürebilir, Disabled tam yükte darboğaz yaratabilir." },
    { name: "ACPI SRAT L3 Cache As NUMA", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "L3 önbelleği NUMA domaini olarak tanıtma.",
      detail: "Bu özellik çift CCD işlemciler (9900X/9950X) için önemlidir. 9600X tek CCD'dir — 6 çekirdek zaten tek 32 MB L3 havuzunu paylaşır, bölünecek ikinci bir önbellek yok. Auto ideal." },
    { name: "TSME", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Disabled", priority: "optional",
      desc: "Transparent SME (bellek şifreleme).",
      detail: "New Start sayfası Disabled öneriyor; masaüstü oyun/geliştirme kullanımında gerekmez, küçük performans yükünü kaldırır." },
    { name: "Data Scramble", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Enabled", priority: "keep",
      desc: "Bellek veri karıştırma (sinyal bütünlüğü). Enabled kalsın." },
    { name: "IOMMU", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Enabled / Auto", priority: "optional",
      desc: "Donanım seviyesinde bellek sanallaştırma / DMA koruması.",
      detail: "İki işe yarar: (1) Sanal makineye ekran kartını doğrudan atama (PCIe passthrough) — sıfır performans kaybıyla. (2) DMA Protection: zararlı bir USB/aygıtın RAM'e yetkisiz erişimini (DMA saldırısı) donanım seviyesinde engeller. Standart geliştirme + emülatör için Auto yeterlidir; passthrough veya DMA Protection istiyorsan Enabled yap." },
    { name: "DMA Protection", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Enabled", priority: "optional",
      desc: "Direct Memory Access saldırılarına karşı donanımsal koruma.",
      detail: "Görünür olması için IOMMU = Enabled gerekir. Üst düzey donanımsal güvenlik kalkanı sağlar." },
    { name: "PCIe ARI Support / Enumeration", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "PCIe Alternative Routing-ID.",
      detail: "FPS'e, oyun veya derleme sürelerine hiçbir olumlu/olumsuz etkisi yoktur. Auto en doğru ve kaygısız seçenek." },
    { name: "PSPP Policy", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto (perf. için Disabled)", priority: "optional",
      desc: "PCIe hız/güç politikası (cihaz boştayken hızı düşürür).",
      detail: "Maksimum performans/sıfır gecikme isteniyorsa Disabled tercih edilebilir: PCIe hattının sürekli 'vites değiştirmesi' RDR2, Bannerlord, NBA 2K26 gibi ağır oyunlarda mikro takılmalara (stutter / DPC latency) yol açabilir. Güç tasarrufu önemliyse Auto kalsın." },
    { name: "TDP / PPT / Thermal / TDC / EDC / PROCHOT Control", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Güç ve termal limit mekanizmaları; PBO bunları yönetir.",
      detail: "Güvenlik mekanizmalarının AMD standartlarında çalışması için Auto bırakılmalı. (İleri kullanıcı notu: EDC manuel 170 A, PPT 142 W gibi değerler denenebilir ama Auto güvenlidir.)" },
    { name: "Mixed DIMM config extended NUMA domain", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto / Disabled", priority: "keep",
      desc: "Uyumsuz/farklı kapasitede RAM'ler için NUMA eşleştirme.",
      detail: "Farklı marka/kapasitede (ör. 16 GB + 8 GB) bellekler için tasarlanmıştır. Uyumlu bir kit (2×16 GB gibi) + tek CCD işlemci kullandığında hiçbir işlevi yoktur. Auto veya Disabled fark etmez." },

    /* ============================================================
       9) SETTINGS › System Status (bilgi ekranı)
       ============================================================ */
    { name: "System Date / Time", menu: ["Settings", "System Status"], current: "06.06.2026 ✓", rec: "Güncel tut", priority: "info",
      desc: "Sistem tarih/saati.",
      detail: "Tarih doğruysa CMOS pili sağlam demektir. Dosya kayıtları ve internet sertifikaları (HTTPS) için güncel olması gerekir." },
    { name: "SATA_P1–P4", menu: ["Settings", "System Status"], current: "Seagate 2TB · WD 2TB · Samsung 860 · Samsung 840", rec: "—", priority: "info",
      desc: "SATA disklerin algılanma durumu (sadece bilgi)." },
    { name: "M2_1 / M2_2", menu: ["Settings", "System Status"], current: "Samsung 990 Pro · KIOXIA Exceria", rec: "—", priority: "info",
      desc: "NVMe SSD'ler. 990 Pro = Windows diski (sadece bilgi)." },
    { name: "BIOS Version / Build", menu: ["Settings", "System Status"], current: "E7E16AMS · 21.05.2026", rec: "—", priority: "info",
      desc: "BIOS sürümü (sadece bilgi). Güncel sürüm." },

    /* ============================================================
       10) SETTINGS › Advanced
       ============================================================ */
    { name: "BIOS CSM/UEFI Mode", menu: ["Settings", "Advanced"], current: "UEFI", rec: "UEFI", priority: "keep",
      desc: "Secure Boot için şart. UEFI kalmalı." },
    { name: "MSI Driver Utility Installer", menu: ["Settings", "Advanced"], current: "Enabled", rec: "Tercih (Disabled önerilir)", priority: "optional",
      desc: "Windows'a otomatik MSI Center kuran özellik.",
      detail: "MSI Center'ın otomatik kurulmasını istemiyorsan Disabled yap. Temiz sistem için Disabled önerilir." },
    { name: "MicroSoft Security Level 2", menu: ["Settings", "Advanced"], current: "Enabled", rec: "Enabled (Level 2)", priority: "keep",
      desc: "Windows Secured-core donanımsal güvenlik altyapısı.",
      detail: "Performans kaybı olmadan Windows 11'in en güncel çekirdek güvenlik standartlarını (Secured-core PC) aktif eder." },
    { name: "Secure Erase+", menu: ["Settings", "Advanced"], current: "—", rec: "Kullanma (araç)", priority: "info",
      desc: "SSD güvenli silme aracı. Normal kullanımda dokunma." },

    // Advanced › PCIe Subsystem Settings
    { name: "Re-Size BAR Support", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "İşlemcinin GPU belleğinin tamamına erişmesi (Smart Access Memory).",
      detail: "RDR2, Assassin's Creed gibi oyunlarda doğrudan FPS artırır. Zaten açık." },
    { name: "Above 4G memory / Crypto Currency mining", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "64-bit bellek adreslemesini genişletir. Re-Size BAR için zorunlu." },
    { name: "M2_1/2/3/4 Gen Mode", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "M.2 yuvalarının PCIe nesil hızı. 990 Pro = Gen4.",
      detail: "Auto bırakmak gelecekteki disk yükseltmelerinde hız limitine takılmamanı sağlar." },
    { name: "PCI_E1 Gen Switch / Chipset Gen Switch", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Ekran kartı yuvasının PCIe nesil hızı.",
      detail: "Anakart en uyumlu ve yüksek hızı kendi seçer, siyah ekran riskini önler." },
    { name: "PCI_E1 Lanes Configuration", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "x16 hat dağılımı." },
    { name: "ASPM Control for CPU PCIe", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Auto", rec: "Disabled", priority: "critical",
      desc: "PCIe hatları için güç tasarrufu yönetimi.",
      detail: "Disabled önerilir: hatlar her zaman tam güçte/aktif kalır. Tasarruf yok ama maksimum tutarlılık — oyunlardaki anlık takılmaları (stutter) önler. (Birden çok sayfada Disabled olarak işaretlenmiş kritik ayardır.)" },

    // Advanced › ACPI Settings
    { name: "Power LED", menu: ["Settings", "Advanced", "ACPI Settings"], current: "Blinking", rec: "Tercih", priority: "optional",
      desc: "Uykuda güç LED'i davranışı (yanıp sönme / sürekli)." },
    { name: "CPU Over Temperature Alert", menu: ["Settings", "Advanced", "ACPI Settings"], current: "Auto", rec: "Enabled / Auto", priority: "optional",
      desc: "Aşırı ısı uyarısı.",
      detail: "İlk kurulum listesinde Enabled olarak işaretlenmiş — aşırı ısınmada seni uyarır. Ekstra güvenlik için Enabled." },
    { name: "CPU Fan Fail Warning Control", menu: ["Settings", "Advanced", "ACPI Settings"], current: "Disabled", rec: "Enabled", priority: "optional",
      desc: "CPU fanı dönmezse uyarır.",
      detail: "Hava soğutmada Enabled öneririm — fan arızasını erken fark etmen işlemciyi korur." },

    // Advanced › Integrated Peripherals
    { name: "Graphics Card Detection", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "Auto", rec: "Ignore / Auto", priority: "optional",
      desc: "Ekran kartı algılama davranışı.",
      detail: "İlk kurulum listesinde 'Ignore' olarak işaretlenmiş. Auto da sorunsuz çalışır." },
    { name: "Onboard LAN Controller", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "Kablolu Ethernet portu." },
    { name: "Network Stack", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Ağ üzerinden önyükleme (PXE Boot).",
      detail: "Sadece ağ-boot için gerekli. Kapalı olması sistemi gereksiz ağ taramasından kurtarıp açılışı hızlandırır." },
    { name: "Onboard Wi-Fi/BT Module Control", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Wi-Fi + Bluetooth modülü." },
    { name: "SATA Mode", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "AHCI", rec: "AHCI", priority: "keep",
      desc: "Disk modu. RAID kurmuyorsan AHCI doğru." },
    { name: "SATA_P1–P4 Hot Plug", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Çalışırken disk takma/çıkarma; gerek yok." },
    { name: "HD Audio Controller", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "Anakart ses." },

    // Advanced › Integrated Graphics Configuration
    { name: "Initiate Graphic Adapter", menu: ["Settings", "Advanced", "Integrated Graphics Configuration"], current: "PEG", rec: "PEG", priority: "keep",
      desc: "Birincil ekran çıkışı önceliği.",
      detail: "PEG = harici RTX ekran kartı önceliği. Öncelik her zaman dış ekran kartında olmalı." },
    { name: "Integrated Graphics", menu: ["Settings", "Advanced", "Integrated Graphics Configuration"], current: "UMA Auto", rec: "UMA Auto (istersen Disabled)", priority: "optional",
      desc: "İşlemci içindeki dahili ekran kartını (iGPU) yönetir.",
      detail: "Ekran kartın varken iGPU zaten pasif — UMA Auto sorunsuz. Alternatif (Gemini): Disabled yaparsan iGPU'ya ayrılan RAM'i sisteme geri kazanırsın. iGPU'yu acil durum yedeği olarak tutmak istersen UMA Auto bırak." },
    { name: "UMA Frame Buffer Size", menu: ["Settings", "Advanced", "Integrated Graphics Configuration"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "iGPU'ya ayrılan RAM miktarı." },
    { name: "HybridGraphics", menu: ["Settings", "Advanced", "Integrated Graphics Configuration"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "iGPU + dGPU birlikte çalışma; gerek yok." },

    // Advanced › USB Configuration
    { name: "XHCI Hand-off", menu: ["Settings", "Advanced", "USB Configuration"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "USB uyumluluğu (Windows için gerekli)." },
    { name: "Legacy USB Support", menu: ["Settings", "Advanced", "USB Configuration"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "BIOS içinde USB klavye/fare çalışması." },

    // Advanced › Power Management Setup
    { name: "ErP Ready", menu: ["Settings", "Advanced", "Power Management Setup"], current: "Disabled", rec: "Disabled", priority: "optional",
      desc: "USB şarj / Wake-on-LAN çalışsın istiyorsan Disabled." },
    { name: "Restore after AC Power Loss", menu: ["Settings", "Advanced", "Power Management Setup"], current: "Power off", rec: "Tercih", priority: "optional",
      desc: "Elektrik gelince davranış.",
      detail: "Elektrik gelince bilgisayarın otomatik açılmasını istiyorsan 'Power on' yap. Aksi halde 'Power off'." },
    { name: "System Power Fault Protection", menu: ["Settings", "Advanced", "Power Management Setup"], current: "Disabled", rec: "Disabled", priority: "optional",
      desc: "Anormal voltaj girişlerine karşı koruma.",
      detail: "Alternatif (Gemini): Donanımı elektrik dalgalanmalarından korumak için Enabled yapılabilir. Kaliteli bir güç kaynağı + priz koruman varsa Disabled da sorun değil." },

    // Advanced › Wake Up Event Setup
    { name: "Wake Up Event By", menu: ["Settings", "Advanced", "Wake Up Event Setup"], current: "BIOS", rec: "BIOS", priority: "keep",
      desc: "Uyandırma olaylarının kontrol yeri." },
    { name: "Resume By RTC Alarm", menu: ["Settings", "Advanced", "Wake Up Event Setup"], current: "Disabled", rec: "Tercih", priority: "optional",
      desc: "Belirli bir saatte otomatik açılma (zamanlayıcı)." },
    { name: "Resume By PCI-E Device", menu: ["Settings", "Advanced", "Wake Up Event Setup"], current: "Disabled", rec: "Tercih", priority: "optional",
      desc: "Ağ kartıyla uyanma (Wake-on-LAN)." },
    { name: "Resume By USB Device", menu: ["Settings", "Advanced", "Wake Up Event Setup"], current: "Disabled", rec: "Enabled (istersen)", priority: "optional",
      desc: "Klavye/fareyle uyandırma.",
      detail: "Bilgisayarı klavye/fare hareketiyle uykudan uyandırmak istersen Enabled yap." },

    /* ============================================================
       11) SETTINGS › Boot
       ============================================================ */
    { name: "Full Screen Logo Display", menu: ["Settings", "Boot"], current: "Enabled", rec: "Tercih", priority: "optional",
      desc: "Açılış logosu.",
      detail: "Disabled yaparsan açılışta POST detayları (donanım bilgileri) görünür. Estetik istiyorsan Enabled." },
    { name: "Bootup NumLock State", menu: ["Settings", "Boot"], current: "On", rec: "Tercih", priority: "optional",
      desc: "Açılışta NumLock durumu." },
    { name: "Info Block effect", menu: ["Settings", "Boot"], current: "Unlock", rec: "Unlock", priority: "keep", desc: "—" },
    { name: "POST Beep", menu: ["Settings", "Boot"], current: "Disabled", rec: "Tercih", priority: "optional",
      desc: "Açılış bip sesi." },
    { name: "Boot mode select", menu: ["Settings", "Boot"], current: "UEFI", rec: "UEFI", priority: "keep",
      desc: "Saf UEFI. Modern Windows standardı." },
    { name: "Boot Option #1", menu: ["Settings", "Boot"], current: "UEFI Hard Disk: W…", rec: "Windows Boot Manager (990 Pro)", priority: "keep",
      desc: "İlk önyükleme diski.",
      detail: "Windows Boot Manager'ın (Samsung 990 Pro) ilk sırada olduğunu doğrula." },
    { name: "Boot Option #2–#7", menu: ["Settings", "Boot"], current: "CD/DVD, USB HDD, USB CD, USB Key, USB Floppy, Network", rec: "Bırak", priority: "keep",
      desc: "Diğer önyükleme sırası. Dokunmaya gerek yok." },
    { name: "UEFI Hard Disk / USB Key BBS Priorities", menu: ["Settings", "Boot"], current: "—", rec: "Alt liste", priority: "info",
      desc: "Aynı tip cihazlar arası önyükleme sırası (alt liste)." },

    /* ============================================================
       12) SETTINGS › Security
       ============================================================ */
    { name: "Administrator Password", menu: ["Settings", "Security"], current: "Not installed", rec: "İstersen koy", priority: "optional",
      desc: "BIOS yönetici şifresi." },
    { name: "User Password", menu: ["Settings", "Security"], current: "Not installed", rec: "İstersen koy", priority: "optional",
      desc: "BIOS kullanıcı şifresi." },
    { name: "U-Key", menu: ["Settings", "Security"], current: "Disabled / Not installed", rec: "Disabled", priority: "keep",
      desc: "USB anahtarla BIOS girişi; gerek yok." },
    { name: "U-Key Execution Level", menu: ["Settings", "Security"], current: "Normal", rec: "Normal", priority: "keep", desc: "—" },
    { name: "Chassis Intrusion Configuration", menu: ["Settings", "Security"], current: "—", rec: "Disabled", priority: "keep",
      desc: "Kasa açılma sensörü. Kablo bağlı değilse gereksiz." },

    // Security › Trusted Computing (TPM)
    { name: "Security Device Support (fTPM)", menu: ["Settings", "Security", "Trusted Computing"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "AMD fTPM — Windows 11 için zorunlu. Zaten açık." },
    { name: "Device Select", menu: ["Settings", "Security", "Trusted Computing"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "AMD fTPM seçili." },
    { name: "SHA256 PCR Bank", menu: ["Settings", "Security", "Trusted Computing"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "Standart güvenlik şifreleme algoritması.",
      detail: "Güncel Windows ve anti-cheat yazılımları için yeterli." },
    { name: "SHA384 PCR Bank", menu: ["Settings", "Security", "Trusted Computing"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Gelişmiş sunucu tipi şifreleme.",
      detail: "Sisteme gereksiz şifreleme yükü bindirmemek için kapalı." },
    { name: "Pending operation", menu: ["Settings", "Security", "Trusted Computing"], current: "None", rec: "None", priority: "keep",
      desc: "TPM temizleme işlemi; dokunma." },
    { name: "Platform / Storage / Endorsement Hierarchy", menu: ["Settings", "Security", "Trusted Computing"], current: "Enabled", rec: "Enabled", priority: "keep", desc: "—" },
    { name: "Physical Presence Spec Version", menu: ["Settings", "Security", "Trusted Computing"], current: "1.3", rec: "1.3", priority: "keep", desc: "—" },
    { name: "Disable Block Sid", menu: ["Settings", "Security", "Trusted Computing"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "TPM'in dışarıdan sıfırlanmasını engelleyen kalkan; açık (Disabled) bırakılır." },

    // Security › Secure Boot
    { name: "Secure Boot Support", menu: ["Settings", "Security", "Secure Boot"], current: "(fotoğraf yok)", rec: "Enabled", priority: "critical",
      desc: "Sadece güvenilir yazılımların çalışmasına izin verir.",
      detail: "Windows 11 + anti-cheat oyunlar (Vanguard, FACEIT vb.) için ŞART. Enabled yapılmalı." },
    { name: "Secure Boot Mode", menu: ["Settings", "Security", "Secure Boot"], current: "(fotoğraf yok)", rec: "Standard", priority: "critical",
      desc: "Fabrika anahtarlarını otomatik kullanır.",
      detail: "Standard mod, fabrika Secure Boot anahtarlarını otomatik yükler — en kolay ve güvenli yol." },
    { name: "Key Management", menu: ["Settings", "Security", "Secure Boot"], current: "—", rec: "Gerekirse Restore Factory Keys", priority: "optional",
      desc: "Secure Boot anahtar yönetimi.",
      detail: "Menüde 'Setup Mode' görürsen 'Restore Factory Keys' ile fabrika anahtarlarını geri yükle." },

    /* ============================================================
       13) HARDWARE MONITOR (Fan Kontrolü — hava soğutucu)
       ============================================================ */
    { name: "Smart Fan Mode", menu: ["Hardware Monitor"], current: "Açık", rec: "Açık (Enabled)", priority: "keep",
      desc: "Fanların sıcaklığa göre otomatik eğriyle dönmesi." },
    { name: "Fan kontrol tipi", menu: ["Hardware Monitor"], current: "Auto", rec: "PWM (4 pinli fan ise)", priority: "optional",
      desc: "Fan hızı kontrol yöntemi.",
      detail: "4 pinli fan kullanıyorsan PWM daha sessiz ve hassas kontrol sağlar. 3 pinli fanlarda DC kalsın." },
    { name: "Temperature Source", menu: ["Hardware Monitor"], current: "CPU Core", rec: "CPU Core", priority: "keep",
      desc: "Fan eğrisinin baz aldığı sensör." },
    { name: "CPU Fan eğri noktaları", menu: ["Hardware Monitor"], current: "0°/20% · 45°/35% · 65°/70% · 80°/100%", rec: "35°/30 · 50°/40 · 65°/55 · 75°/75 · 85°/100", priority: "optional",
      desc: "Sıcaklık-hız fan eğrisi.",
      detail: "Önerilen eğri sessiz ama güvenli: düşük sıcaklıkta yavaş, 75°C üstünde hızlanır, 85°C'de tam devir." },
    { name: "CPU Fan1 step up/down time", menu: ["Hardware Monitor"], current: "0.1s", rec: "0.4–0.6s", priority: "optional",
      desc: "Fanın devir değiştirme tepki süresi.",
      detail: "Zen 5 için kritik: 0.4–0.6s yaparak fanın sürekli hızlanıp yavaşlaması sonucu oluşan 'uçak sesi' dalgalanmasını önler." },
    { name: "PUMP / System 1–6 Fan", menu: ["Hardware Monitor"], current: "Auto", rec: "Sessiz eğri", priority: "optional",
      desc: "Kasa fanları / pompa kontrolü.",
      detail: "Hava soğutmada pompa yok. Kasa fanlarını sessiz bir eğriye ayarla." }
  ]
};

// Global erişim (app.js window.BIOS_DATA üzerinden okur)
if (typeof window !== "undefined") { window.BIOS_DATA = BIOS_DATA; }
// Basit modül uyumu (opsiyonel)
if (typeof module !== "undefined" && module.exports) { module.exports = BIOS_DATA; }
