/*
 * MSI X670E BIOS Ayar Rehberi — Veri Dosyası
 * ------------------------------------------------------------------
 * Sistem: MSI X670E Gaming Plus WiFi + Ryzen 5 9600X + RX 9070 XT + 32 GB (2×16 GB) DDR5-6000 CL30
 *
 * priority değerleri:
 *   "critical" 🔴  → Her BIOS güncellemesinden sonra mutlaka değiştir
 *   "optional" 🟡  → Tercihe / Faz 2 testine bağlı
 *   "keep"     🟢  → Fabrika varsayılanında bırak / sadece doğrula
 *   "info"     ⚪  → Sadece bilgi ekranı
 *
 * checklist alanı (opsiyonel):
 *   key       : localStorage için sabit benzersiz kimlik
 *   phase     : 1 (Güncelleme sonrası hemen girilecekler) | 2 (İsteğe bağlı ince ayar / sorun giderme)
 *   step      : BIOS içinde yukarıdan aşağıya gezme sırası
 *   section   : Checklist grup başlığı
 *   action    : "change" (Değiştir) | "verify" (Kontrol Et / Doğrula) | "tune" (Test Ederek Dene)
 *   searchKey : MSI BIOS içinde Ctrl+F (Search) ile aratılacak tam İngilizce terim
 */

const BIOS_DATA = {
  system: {
    board: "MSI X670E Gaming Plus WiFi (MS-7E16)",
    bios: "Click BIOS (E7E16AMS serisi)",
    cpu: "AMD Ryzen 5 9600X — 6 çekirdek / 12 thread (Zen 5, tek CCD)",
    ram: "32 GB (2×16 GB) DDR5 EXPO 6000 MT/s CL30 (Dual Channel)",
    gpu: "AMD Radeon RX 9070 XT",
    cooler: "Hava soğutucu (Air cooling)",
    storage: "Samsung 990 Pro (Windows) · KIOXIA Exceria · Seagate 2TB · WD 2TB · Samsung 860 · Samsung 840",
    usage: "Oyun + Yazılım geliştirme (Android Studio / emülatör / WSL2)"
  },

  guides: {
    preUpdate: [
      {
        icon: "⚠️",
        title: "Eski BIOS Profilleri (.ocb) Yeni Sürümde Çalışmaz",
        text: "MSI M-Flash ile BIOS güncellediğinde tüm ayarlar sıfırlanır ve eski sürümden USB'ye kaydettiğin OC Profile dosyaları sürüm farkı nedeniyle yüklenemez. Güncelleme biter bitmez F7 ile Advanced Mode'a geçip aşağıdaki listeyi sırayla uygula."
      },
      {
        icon: "🔑",
        title: "Windows Hello PIN & BitLocker Kontrolü",
        text: "BIOS güncellemesi fTPM'i sıfırlayabilir. Windows'ta BitLocker / Cihaz Şifrelemesi açıksa kurtarma anahtarının Microsoft hesabında yedekli olduğundan emin ol. İlk açılışta Windows PIN'ini Microsoft şifrenle yenilemen istenebilir."
      },
      {
        icon: "⏱️",
        title: "İlk F10 Sonrası 40–60 Sn Sarı Işık Normaldir",
        text: "Ayarları kaydedip çıktıktan sonraki İLK açılışta anakart 32 GB DDR5 belleği sıfırdan eğiteceği için 40–60 saniye sürebilir (DRAM LED yanar, kapatma!). 2. açılıştan itibaren Memory Context Restore devreye girer ve PC ~10 saniyede açılır."
      }
    ],
    postUpdate: [
      {
        icon: "⚡",
        title: "Görev Yöneticisi → Performans → Bellek",
        text: "Hız: 6000 MT/s ve Toplam Bellek: 32.0 GB görünmeli (iGPU kapatıldığı için 'Donanıma Ayrılmış' bellek ~500+ MB yerine ~70–100 MB seviyesine iner)."
      },
      {
        icon: "🧩",
        title: "Görev Yöneticisi → Performans → CPU",
        text: "Sağ altta 'Sanallaştırma: Etkin' yazmalı (Android Studio emülatör ve WSL2 için)."
      },
      {
        icon: "🎮",
        title: "AMD Software: Adrenalin Edition",
        text: "Sistemde tek GPU olarak RX 9070 XT görünmeli (dahili Radeon Graphics kapalı) ve AMD Smart Access Memory (SAM) 'Etkin' olmalı."
      },
      {
        icon: "🔬",
        title: "ZenTimings veya HWiNFO64 (İsteğe Bağlı Detay Kontrol)",
        text: "MCLK = 3000 MHz · UCLK = 3000 MHz (1:1 senkron) · FCLK = 2000 MHz."
      }
    ]
  },

  /* Referans sekmesinde varsayılan olarak daraltılacak (tümü Auto→Auto olan) alt menü grupları */
  collapsibleGroups: [
    "OC › Voltage Setting",
    "OC › Advanced DRAM Configuration › Main Timing",
    "OC › Advanced DRAM Configuration › Sub Timing",
    "OC › Advanced DRAM Configuration › Turn Around Timing",
    "OC › Advanced DRAM Configuration › Training",
    "OC › Advanced DRAM Configuration › Bus Config",
    "OC › Advanced DRAM Configuration › PMU",
    "OC › DigitALL Power"
  ],

  settings: [
    /* ============================================================
       1) EZ MODE (açılış ekranı — F7 ile Advanced'e geçilir)
       ============================================================ */
    { name: "GAME BOOST", menu: ["EZ Mode"], current: "Kapalı", rec: "Kapalı", priority: "keep",
      desc: "Otomatik aşırı-hız (auto-OC); gereksiz yüksek voltaj verir.",
      detail: "Kesinlikle kapalı kalsın. Performansı PBO + Curve Optimizer (-15) ile çok daha serin ve kontrollü şekilde alıyoruz." },
    { name: "A-XMP", menu: ["EZ Mode"], current: "Kapalı", rec: "Kullanma", priority: "keep",
      desc: "Intel XMP bellek profili; EXPO kitinde kullanılmaz." },
    { name: "EXPO (EZ Mode kutusu)", menu: ["EZ Mode"], current: "Seçili değil", rec: "F7 → OC menüsünden aç", priority: "info",
      desc: "OC menüsündeki EXPO ile birebir aynı ayardır.",
      detail: "BIOS açılınca doğrudan F7 tuşuyla Advanced Mode'a geçip tüm ayarları OC menüsünden tek seferde yapıyoruz." },
    { name: "fTPM 2.0", menu: ["EZ Mode"], current: "ON", rec: "ON", priority: "keep",
      desc: "Windows 11 / güvenlik için gerekli donanımsal TPM (varsayılan açık)." },
    { name: "ErP Ready", menu: ["EZ Mode"], current: "OFF", rec: "OFF (Tercih)", priority: "optional",
      desc: "OFF = PC kapalıyken USB şarj / Wake-on-LAN çalışır.",
      detail: "PC kapalıyken klavye/fare/kulaklık ışıkları tamamen sönsün ve sıfır güç çeksin istersen Enabled yapabilirsin." },
    { name: "HD Audio Controller", menu: ["EZ Mode"], current: "ON", rec: "ON", priority: "keep",
      desc: "Anakart ses yongası." },
    { name: "AHCI / RAID", menu: ["EZ Mode"], current: "AHCI", rec: "AHCI", priority: "keep",
      desc: "Disk çalışma modu; RAID kurmuyorsan AHCI kalmalı." },
    { name: "CSM / UEFI", menu: ["EZ Mode"], current: "UEFI", rec: "UEFI", priority: "keep",
      desc: "Saf UEFI modu; Secure Boot ve Smart Access Memory için zorunlu." },
    { name: "EZ LED Control", menu: ["EZ Mode"], current: "ON", rec: "Tercih", priority: "optional",
      desc: "Anakart RGB/LED aydınlatma anahtarı." },

    /* ============================================================
       2) OC MENÜSÜ — Ana Liste (Bellek & Hızlı Açılış)
       ============================================================ */
    { name: "OC Explore Mode", menu: ["OC", "Ana Liste"], current: "Normal", rec: "Expert", priority: "critical",
      checklist: { key: "oc-explore", phase: 1, step: 1, section: "1. OC — Bellek & Hızlı Açılış", action: "change", searchKey: "OC Explore Mode" },
      desc: "Tüm gelişmiş bellek ve işlemci seçeneklerini görünür yapar.",
      detail: "BIOS sıfırlandığında 'Normal' gelebilir. İlk adım olarak 'Expert' seç ki aşağıdaki FCLK, UCLK ve DRAM alt menüleri eksiksiz açılsın." },
    { name: "CPU Ratio Apply Mode", menu: ["OC", "Ana Liste"], current: "All Core", rec: "All Core", priority: "keep",
      desc: "Çarpan uygulama modu (Auto çarpanla kullanılmaz)." },
    { name: "CPU Ratio", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Sabit çarpan girme — dinamik boost (~5.4 GHz) için PBO yönetecek." },
    { name: "Adjusted CPU Frequency", menu: ["OC", "Ana Liste"], current: "3900 MHz", rec: "—", priority: "info",
      desc: "Taban frekans bilgi satırı." },
    { name: "X3D Gaming Mode", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Sadece X3D / çift CCD işlemciler içindir; 9600X'te kesinlikle kapalı kalmalı (açılırsa SMT'yi kapatıp 6 thread'e düşürür!)." },
    { name: "TDP to 105W", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Disabled (PBO yönetiyor)", priority: "keep",
      desc: "65W → 105W hazır profil. PBO Limits = Motherboard + 85°C tavanı kullandığımız için ayrıca açmaya gerek yok." },
    { name: "FCH Base Clock (MHz)", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "BCLK taban saati (100 MHz); dokunma." },
    { name: "Optimized Performance Profile", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "AMD hazır Hynix profili; kendi EXPO profilimiz varken Auto kalmalı." },
    { name: "A-XMP", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Intel XMP; EXPO kullandığımız için Disabled." },
    { name: "EXPO", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Profile 1", priority: "critical",
      checklist: { key: "expo", phase: 1, step: 2, section: "1. OC — Bellek & Hızlı Açılış", action: "change", searchKey: "EXPO" },
      desc: "32 GB (2×16 GB) DDR5 RAM'i 4800 MT/s → 6000 MT/s CL30 hızına çıkarır.",
      detail: "Sistemdeki en yüksek performans farkını yaratan ana ayar. Açılmazsa RAM 4800 JEDEC hızında yavaş çalışır. Profile 1 seçildiğinde voltaj (~1.350V) ve CL30 ana gecikmeleri otomatik yüklenir. (Not: EXPO'yu ilk seçtiğinde henüz F10 yapmadıysan voltaj sensörü ekranda hâlâ 1.100V okur; F10 ile kaydedip yeniden başlattıktan sonra 1.350V değerine çıkar.)" },
    { name: "DRAM Speed", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto (EXPO ile 6000)", priority: "keep",
      desc: "EXPO Profile 1 seçilince otomatik DDR5-6000 olur." },
    { name: "Adjusted DRAM Speed", menu: ["OC", "Ana Liste"], current: "4800 MT/s", rec: "6000 MT/s (Bilgi)", priority: "info",
      desc: "EXPO seçildikten sonra 6000 MT/s gösterir." },
    { name: "FCLK Frequency", menu: ["OC", "Ana Liste"], current: "Auto", rec: "2000 MHz", priority: "critical",
      checklist: { key: "fclk", phase: 1, step: 3, section: "1. OC — Bellek & Hızlı Açılış", action: "change", searchKey: "FCLK Frequency" },
      desc: "Infinity Fabric hızı — DDR5-6000 için en verimli tatlı nokta (3:2 oranı).",
      detail: "DDR5-6000'de gerçek bellek saati 3000 MHz'dir; Zen 5'te Infinity Fabric için en düşük gecikmeli ve stabil değer 2000 MHz'dir. Auto çoğu zaman 2000 seçse de BIOS güncellemelerinde farklı değere kaymaması için elle 2000 MHz sabitlemek en doğrusudur." },
    { name: "UCLK DIV1 MODE", menu: ["OC", "Ana Liste"], current: "Auto", rec: "UCLK=MEMCLK", priority: "critical",
      checklist: { key: "uclk", phase: 1, step: 4, section: "1. OC — Bellek & Hızlı Açılış", action: "change", searchKey: "UCLK DIV1 MODE" },
      desc: "Bellek kontrolcüsü ile RAM'i gerçek 1:1 moduna (3000:3000 MHz) kilitler.",
      detail: "Bazı AGESA güncellemelerinde 'Auto' bırakıldığında anakart kazara UCLK=MEMCLK/2 (2:1 yarı hız) moduna düşüp oyun performansını baltalayabilir. Elle 'UCLK=MEMCLK' seçerek gerçek 1:1 çalışmayı garantiye alıyoruz." },
    { name: "Fclk VDCI Mode Pref", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Infinity Fabric veri arayüzü tercihi." },
    { name: "Memory Context Restore", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Enabled", priority: "critical",
      checklist: { key: "mcr", phase: 1, step: 5, section: "1. OC — Bellek & Hızlı Açılış", action: "change", searchKey: "Memory Context Restore" },
      desc: "PC'nin en hızlı şekilde (~10 sn) açılması için RAM eğitimini hafızada tutar (Adım 6 ile birlikte!).",
      detail: "32 GB DDR5 sistemde bu ayar kapalıysa her açılışta 35–50 sn bellek eğitimi beklenir. 'Enabled' yaparak POST süresini ~10 saniyeye indiriyoruz. ÇOK ÖNEMLİ KURAL: Mavi ekran (BSOD) almamak için hemen bir sonraki adımdaki 'Power Down Enable' ayarını da mutlaka 'Enabled' yap!" },
    { name: "Latency Killer", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Auto (Açma / Kapalı Bırak)", priority: "keep",
      desc: "Sentetik bellek gecikmesini düşürür ama gerçek CPU ve oyun performansını %3–5 azaltır — Auto bırak!",
      detail: "AIDA64 gibi sentetik testlerde bellek gecikmesini ~8–10 ns düşük göstermek için Zen 5'in yeni L3 önbellek ve prefetcher optimizasyonlarını eski davranışa geri çevirir. Hem High-Efficiency Mode kullandığın hem de derleme/oyun gibi CPU ağırlıklı iş yüklerin olduğu için kesinlikle açma; [Auto] (kapalı) konumunda kalsın." },
    { name: "High-Efficiency Mode", menu: ["OC", "Ana Liste"], current: "Auto", rec: "Enabled → Preset: Tighter (Yedek: Tight)", priority: "optional",
      checklist: { key: "high-efficiency", phase: 2, step: 24, section: "Faz 2 — İsteğe Bağlı İnce Ayarlar", action: "tune", searchKey: "High-Efficiency Mode" },
      desc: "DDR5 ikincil/üçüncül alt gecikmelerini sıkılaştırarak oyunlarda gerçek %3–5 FPS artışı sağlar.",
      detail: "Latency Killer'ın aksine gerçek performans kazandıran bellek ayarı budur. 6000 MT/s CL30 (Hynix) kitlerde 'Enabled' yapıp altındaki 'Memory Timing Preset' değerini [Tighter] seçebilirsin ([Tightest] seçme). MCR (hızlı açılış) ile birlikte kullanırken Power Down Enable = Enabled kaldığından emin ol; olur da soğuk açılışta en ufak kararsızlık görürsen [Tighter] → [Tight] yapman yeterlidir." },
    { name: "Memory Try It !", menu: ["OC", "Ana Liste"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Hazır RAM OC deneme listesi; EXPO varken kapalı kalmalı." },
    { name: "Memory Changed Detect", menu: ["OC", "Ana Liste"], current: "Enabled (Varsayılan)", rec: "Enabled", priority: "keep",
      checklist: { key: "mem-changed-detect", phase: 1, step: 8, section: "1. OC — Bellek & Hızlı Açılış", action: "verify", searchKey: "Memory Changed Detect" },
      desc: "İleride RAM değişiminde yeni belleği güvenle tanıması için Enabled kalmalı (Disabled ise aç!).",
      detail: "Özellikle Memory Context Restore (MCR) açık kullandığımız için önemlidir: Disabled kalırsa ileride RAM söküp taktığında anakart eski eğitim verisiyle açmaya çalışıp POST ekranında takılabilir. Yanındaki Software Inspection Workaround ayarının da [Enabled] olduğunu aynı ekranda doğrula." },
    { name: "Software Inspection Workaround", menu: ["OC", "Ana Liste"], current: "Enabled (Varsayılan)", rec: "Enabled", priority: "keep",
      desc: "HWiNFO64 vb. izleme araçları açıkken Windows 'Yeniden Başlat' sırasında sarı DRAM ışığında takılmayı önler.",
      detail: "Yeni MSI BIOS sürümlerinde bu ayarda [Auto] seçeneği yoktur, yalnızca Enabled / Disabled bulunur ve varsayılan olarak [Enabled] gelir. Üçüncü parti sensör okuma yazılımlarının yeniden başlatma (warm reboot) anında bellek/SMBus başlatmasını kilitlemesini engeller; [Enabled] olarak koru." },

    /* ============================================================
       OC › Voltaj Ayarları (Voltage Setting) — hepsi Auto
       ============================================================ */
    { name: "CPU Core Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "PBO + Curve Optimizer yönetir; kesinlikle elle sabit voltaj girme." },
    { name: "CPU NB/SoC Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "EXPO ile otomatik ayarlanır (≤1.30V güvenli sınır içindedir). Auto bırak." },
    { name: "VDD MISC Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep", desc: "Auto bırak." },
    { name: "DRAM High Voltage Mode", menu: ["OC", "Voltage Setting"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "DDR5 voltaj kilidini 1.435V üzerine (ekstrem OC için) açar; 1.350V kitinde kesinlikle Disabled kalmalı." },
    { name: "DRAM Voltage", menu: ["OC", "Voltage Setting"], current: "Auto (JEDEC: 1.100V)", rec: "Auto (EXPO sonrası 1.350V)", priority: "keep",
      desc: "EXPO Profile 1 seçip F10 ile yeniden başlattıktan sonra otomatik 1.350V olur (kaydetmeden önce 1.100V görünmesi normaldir)." },
    { name: "DRAM VDDQ Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep", desc: "EXPO otomatik yönetir." },
    { name: "DRAM VPP Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep", desc: "Auto (1.80V)." },
    { name: "CPU VDDIO Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep", desc: "EXPO otomatik yönetir." },
    { name: "CPU 1P8 Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep", desc: "Auto bırak." },
    { name: "CHIPSET Core Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep", desc: "Auto bırak." },
    { name: "CHIPSET 1P8 Voltage", menu: ["OC", "Voltage Setting"], current: "Auto", rec: "Auto", priority: "keep", desc: "Auto bırak." },

    /* ============================================================
       3) OC › Advanced DRAM Configuration
       ============================================================ */
    // Misc — Power Down Enable & TSME
    { name: "Power Down Enable", menu: ["OC", "Advanced DRAM Configuration", "Misc"], current: "Auto", rec: "Enabled", priority: "critical",
      checklist: { key: "power-down", phase: 1, step: 6, section: "1. OC — Bellek & Hızlı Açılış", action: "change", searchKey: "Power Down Enable" },
      desc: "Memory Context Restore (MCR) açıkken mavi ekranı önleyen zorunlu eşlikçi ayar!",
      detail: "En kolay bulma yolu: BIOS'ta Ctrl+F tuşuna basıp 'Power Down' yazmak (veya OC › Advanced DRAM Configuration › en alttaki Misc bölümüne inmek). MSI AM5 anakartlarda MCR = Enabled iken Power Down Enable 'Auto' bırakılıp bir şekilde kapanırsa Windows açılışta MEMORY_MANAGEMENT mavi ekranı verir. Hızlı ve %100 stabil açılış için MCR = Enabled + Power Down Enable = Enabled ikilisini birlikte sabitle!" },
    { name: "TSME (Transparent SME)", menu: ["OC", "Advanced DRAM Configuration", "Misc"], current: "Auto", rec: "Disabled", priority: "critical",
      checklist: { key: "tsme", phase: 1, step: 7, section: "1. OC — Bellek & Hızlı Açılış", action: "change", searchKey: "TSME" },
      desc: "Kurumsal gerçek zamanlı RAM şifrelemesini kapatır; gereksiz ~5–7 ns bellek gecikmesini önler.",
      detail: "Power Down Enable ile aynı Misc menüsünde (veya Ctrl+F: TSME ile) hemen altındadır. Ev/oyun/geliştirme masaüstünde gereksiz bellek gecikmesi eklememesi için [Disabled] olarak sabitle." },
    { name: "Diğer DRAM Misc Ayarları (Gear Down Mode, Data Scramble, Interleaving, Address Hash, BankSwap)", menu: ["OC", "Advanced DRAM Configuration", "Misc"], current: "Auto", rec: "Auto (Data Scramble: Enabled)", priority: "keep",
      desc: "Sinyal bütünlüğü ve adresleme ayarları; EXPO ile Auto bırakılmalı." },

    // Main Timing (daraltılabilir grup)
    { name: "tCL", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "40 (JEDEC)", rec: "Auto (EXPO → 30)", priority: "keep",
      desc: "CAS Latency; EXPO Profile 1 ile otomatik 30 olur." },
    { name: "tRCDWR", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "39", rec: "Auto", priority: "keep", desc: "RAS→CAS yazma gecikmesi (EXPO yönetir)." },
    { name: "tRCDRD", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "39", rec: "Auto", priority: "keep", desc: "RAS→CAS okuma gecikmesi (EXPO yönetir)." },
    { name: "tRP", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "39", rec: "Auto", priority: "keep", desc: "Row Precharge (EXPO yönetir)." },
    { name: "tRAS", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "77", rec: "Auto", priority: "keep", desc: "Row Active süresi (EXPO yönetir)." },
    { name: "tRC", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "116", rec: "Auto", priority: "keep", desc: "Row Cycle (EXPO yönetir)." },
    { name: "tWR", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "72", rec: "Auto", priority: "keep", desc: "Write Recovery." },
    { name: "tRFC1 / tRFC2 / tRFCSB", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "708 / 384 / 312", rec: "Auto", priority: "keep", desc: "Yenileme (Refresh) süreleri." },
    { name: "tREFI", menu: ["OC", "Advanced DRAM Configuration", "Main Timing"], current: "9347", rec: "Auto", priority: "keep", desc: "Refresh aralığı." },
    // Sub Timing
    { name: "tRTP / tRRDL / tRRDS / tFAW / tWTRL / tWTRS", menu: ["OC", "Advanced DRAM Configuration", "Sub Timing"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "İkincil bellek zamanlamaları; EXPO (ve açarsan High-Efficiency Mode) otomatik yönetir." },
    // Turn Around Timing
    { name: "tRDRDSCL / tWRWRSCL / tWRRD / tRDWR ve geçiş zamanlamaları", menu: ["OC", "Advanced DRAM Configuration", "Turn Around Timing"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Okuma/yazma yön değiştirme gecikmeleri; Auto bırak." },
    // Training / Bus / PMU
    { name: "DDR Training Options", menu: ["OC", "Advanced DRAM Configuration", "Training"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Sinyal eğitimi parametreleri; otomatik kalmalı." },
    { name: "DDR Bus Config (ODT / Drive Strengths)", menu: ["OC", "Advanced DRAM Configuration", "Bus Config"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Bellek veri yolu empedans ayarları; otomatik kalmalı." },
    { name: "DDR PMU Training & Turnaround", menu: ["OC", "Advanced DRAM Configuration", "PMU"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Düşük seviye PMU eğitim ayarları; otomatik kalmalı." },

    /* ============================================================
       4) OC › DigitALL Power (VRM ayarları — hepsi Auto)
       ============================================================ */
    { name: "CPU Loadline Calibration Control (LLC)", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Yük altında voltaj düşüşü (vdroop) dengesi; Curve Optimizer ile Auto en doğrusudur." },
    { name: "CPU & SoC Over Voltage / Over Current / Over Temp Protection", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "VRM güvenlik korumaları; açık/Auto kalmalı." },
    { name: "CPU & SoC Switching Frequency / VR 12VIN OCP", menu: ["OC", "DigitALL Power"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "VRM anahtarlama frekansı; Auto bırak." },

    /* ============================================================
       5) OC › Advanced CPU Configuration (CPU, SVM & PBO Tek Merkez!)
       ============================================================ */
    { name: "SVM Mode (& IOMMU)", menu: ["OC", "Advanced CPU Configuration"], current: "Enabled / Compatible Mode", rec: "SVM: Enabled · IOMMU: Compatible Mode", priority: "keep",
      checklist: { key: "svm", phase: 1, step: 9, section: "2. OC — İşlemci, Sanallaştırma & PBO", action: "verify", searchKey: "SVM Mode" },
      desc: "AMD sanallaştırma (Android Studio emülatör / WSL2) ve Windows 11 çekirdek/DMA güvenliği.",
      detail: "Güncel MSI BIOS sürümlerinde SVM Mode = [Enabled] ve IOMMU = [Compatible Mode] varsayılan olarak açık gelir; kesinlikle Disabled yapma. MSI'ın [Compatible Mode] seçeneği IOMMU güvenliğini aktif tutarken ekran kartı (RX 9070 XT) uyumluluk sorunlarını önler." },
    { name: "FCH Spread Spectrum", menu: ["OC", "Advanced CPU Configuration"], current: "Auto", rec: "Disabled", priority: "critical",
      checklist: { key: "spread-spectrum", phase: 1, step: 10, section: "2. OC — İşlemci, Sanallaştırma & PBO", action: "change", searchKey: "Spread Spectrum" },
      desc: "EMI azaltmak için taban saatte yapılan küçük dalgalanmayı kapatır; BCLK'yi tam 100.0 MHz sabitler.",
      detail: "Açıkken taban saat 99.8 MHz civarında hafifçe gezinir. Disabled yaparak tüm saat çarpanlarının tam 100.0 MHz üzerinden temiz çalışmasını sağlıyoruz." },
    { name: "PSS Support", menu: ["OC", "Advanced CPU Configuration"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "CPU güç/frekans durumları (Cool'n'Quiet P-states); açık kalmalı." },
    { name: "PPC Adjustment", menu: ["OC", "Advanced CPU Configuration"], current: "PState 0", rec: "PState 0", priority: "keep", desc: "Varsayılan P-state tavanı." },
    { name: "NX Mode", menu: ["OC", "Advanced CPU Configuration"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "Donanımsal bellek koruma biti (Windows için zorunlu, açık kalsın)." },
    { name: "AVX / AVX2 / AVX512 Control", menu: ["OC", "Advanced CPU Configuration"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Zen 5'in tam 512-bit AVX-512 üniteleri açık kalmalı (Auto)." },
    { name: "GFX Clock Frequency / Config TDP / L3 DFLL", menu: ["OC", "Advanced CPU Configuration"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Harici RX 9070 XT kullandığımız ve iGPU'yu kapattığımız için Auto kalmalı." },

    /* ============================================================
       6) OC › Advanced CPU Configuration › AMD Overclocking (PBO)
       Not: Tüm PBO ayarlarını TEK YERDEN (OC menüsü altından) yap!
       ============================================================ */
    { name: "Precision Boost Overdrive (PBO)", menu: ["OC", "Advanced CPU Configuration", "Precision Boost Overdrive"], current: "Auto", rec: "Advanced", priority: "critical",
      checklist: { key: "pbo", phase: 1, step: 11, section: "2. OC — İşlemci, Sanallaştırma & PBO", action: "change", searchKey: "Precision Boost Overdrive" },
      desc: "Güç limitleri, 85°C sıcaklık tavanı ve Curve Optimizer alt seçeneklerini açar.",
      detail: "ÖNEMLİ İPUCU: MSI BIOS'ta PBO hem 'OC › Advanced CPU Configuration' içinde hem de 'Settings › Advanced › AMD Overclocking' altında görünür. Çakışma olmaması ve F10 kayıt özetinde görünmesi için tüm PBO ayarlarını yalnızca OC menüsü içindeki yerden yap! BIOS sıfırlandığında 'Auto' gelir → 'Advanced' seç." },
    { name: "PBO Limits", menu: ["OC", "Advanced CPU Configuration", "Precision Boost Overdrive"], current: "Auto", rec: "Motherboard", priority: "critical",
      checklist: { key: "pbo-limits", phase: 1, step: 12, section: "2. OC — İşlemci, Sanallaştırma & PBO", action: "change", searchKey: "PBO Limits" },
      desc: "9600X'in 65W (88W PPT) fabrika kısıtlamasını kaldırıp çoklu çekirdek boost süresini uzatır.",
      detail: "Gradle/Android derlemelerinde ve ağır oyunlarda işlemcinin güç limitine takılıp frekans kısmasını önler. Hava soğutma kullandığın için hemen alttaki 85°C termal limitle birlikte kullanılması şarttır — böylece hem tam performans hem güvenli sıcaklık elde edilir." },
    { name: "PBO Scalar Ctrl", menu: ["OC", "Advanced CPU Configuration", "Precision Boost Overdrive"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "FIT voltaj çarpanı; işlemci silikon ömrünü korumak için Auto (1x) bırakılmalı." },
    { name: "Platform Thermal Throttle Ctrl / Limit", menu: ["OC", "Advanced CPU Configuration", "Precision Boost Overdrive"], current: "Auto (95°C)", rec: "Manual → 85", priority: "critical",
      checklist: { key: "thermal-limit", phase: 1, step: 13, section: "2. OC — İşlemci, Sanallaştırma & PBO", action: "change", searchKey: "Platform Thermal Throttle" },
      desc: "Hava soğutmada işlemci sıcaklık tavanını 95°C yerine güvenli ve sessiz 85°C'ye sabitler.",
      detail: "'Platform Thermal Throttle Ctrl' ayarını [Manual] yapıp açılan kutuya [85] yaz. PBO Limits = Motherboard açtığımız için ağır derleme yüklerinde işlemcinin 95°C'ye vurup fanları çıldırtmasını sıfır oyun performansı kaybıyla engeller." },
    { name: "Curve Optimizer", menu: ["OC", "Advanced CPU Configuration", "Precision Boost Overdrive"], current: "Disabled / 0", rec: "All Cores · Negative · 15", priority: "critical",
      checklist: { key: "curve-optimizer", phase: 1, step: 14, section: "2. OC — İşlemci, Sanallaştırma & PBO", action: "change", searchKey: "Curve Optimizer" },
      desc: "İşlemci voltaj-frekans eğrisini düşürür (undervolt): daha düşük ısı + daha yüksek boost hızı!",
      detail: "Curve Optimizer → [All Cores], Sign → [Negative], Magnitude → [15]. -15 hemen her Ryzen 5 9600X silikonunda kutudan çıktığı gibi kaya gibi stabildir. (Daha önce kendi işlemcinde -20 veya -25 test edip doğruladıysan yukarıdaki kişisel not kutusuna yazdığın değeri girebilirsin.)" },
    { name: "CPU Boost Clock Override", menu: ["OC", "Advanced CPU Configuration", "Precision Boost Overdrive"], current: "Disabled", rec: "Disabled (Faz 2: Positive +100/+200 MHz)", priority: "optional",
      checklist: { key: "boost-override", phase: 2, step: 25, section: "Faz 2 — İsteğe Bağlı İnce Ayarlar", action: "tune", searchKey: "CPU Boost Clock Override" },
      desc: "Tek çekirdek tavan frekansını 5.45 GHz üzerine (+100 / +200 MHz) taşır.",
      detail: "İlk kurulumda Disabled bırak. Sistem stabil çalışıyorsa Faz 2'de Enabled (Positive) → 100 veya 200 MHz deneyebilirsin. Not: CO -15/-20 ile birlikte +200 MHz bazı işlemcilerde boşta/hafif yükte kararsızlık yapabilir; yaparsa Disabled'a dön." },
    { name: "GFX Curve Optimizer", menu: ["OC", "Advanced CPU Configuration", "Precision Boost Overdrive"], current: "Disable", rec: "Disable", priority: "keep",
      desc: "Dahili GPU eğrisi; iGPU kapalı ve RX 9070 XT takılı olduğu için Disable." },
    { name: "Curve Shaper", menu: ["OC", "Advanced CPU Configuration", "Precision Boost Overdrive"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "15 noktalı ileri seviye sıcaklık/frekans eğrisi; Curve Optimizer yeterli olduğu için Auto." },

    /* ============================================================
       7) OC › AMD Overclocking › Diğer & AMD CBS (Referans)
       ============================================================ */
    { name: "Manual CPU Overclocking", menu: ["OC", "AMD Overclocking", "Diğer"], current: "0 / 0", rec: "Boş bırak", priority: "keep",
      desc: "Sabit frekans/voltaj OC; PBO'yu devre dışı bırakacağı için dokunma." },
    { name: "CPU Core Count / SMT Control", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto (6C / 12T açık)", priority: "keep",
      desc: "12 thread'in tamamı hem oyun hem Android Studio için açık kalmalı." },
    { name: "Prochot VRM Throttling / Peak Current", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "VRM aşırı ısı koruması; güvenlik sigortası olarak Auto bırak." },
    { name: "DDR & Infinity Fabric / Nitro Mode", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "6000 MT/s 1:1 için Nitro Mode ayarlarıyla oynamaya gerek yok; Auto." },
    { name: "LN2 Mode", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto / Disabled", priority: "keep",
      desc: "Sıvı azot ekstrem OC modu (korumaları kapatır); kesinlikle açma." },
    { name: "ECO Mode", menu: ["OC", "AMD Overclocking", "Diğer"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Düşük güç kısıtlama modu; PBO kullandığımız için Auto." },
    { name: "Core Performance Boost & Global C-state Control", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto (Açık)", priority: "keep",
      desc: "Tek çekirdek boost ve boşta uyku tasarrufu için açık (Auto) kalmalı." },
    { name: "Power Supply Idle Control / Opcache / Streaming Stores / Prefetchers", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "AGESA varsayılanları Zen 5 için en doğru değerleri otomatik seçer." },
    { name: "Latency Under Load (LUL)", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Aşırı bant genişliği yükünde gecikmeyi dengelemek için tepe CCD bant genişliğini hafifçe yönetir.",
      detail: "Tek CCD'li Ryzen 5 9600X'te manuel zorlamaya gerek yoktur; AGESA varsayılanı olan [Auto] en dengeli seçenektir." },
    { name: "ACPI SRAT L3 Cache As NUMA", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "Sadece çift CCD işlemcileri ilgilendirir; 9600X tek CCD (tek 32 MB L3) olduğu için Auto." },
    { name: "IOMMU & DMA Protection", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Compatible Mode (Varsayılan)", rec: "Compatible Mode (Disabled yapma!)", priority: "keep",
      desc: "Windows 11 çekirdek/DMA güvenliği için açık kalmalı; MSI varsayılanı [Compatible Mode] en sorunsuz seçimdir.",
      detail: "RX 9070 XT ile doğrudan [Enabled] de çalışır ancak MSI'ın varsayılan [Compatible Mode] ayarı IOMMU korumalarını aktif tutarken ekran kartı/aygıt uyumluluk sorunlarını önler." },
    { name: "PSPP Policy", menu: ["OC", "AMD Overclocking", "AMD CBS"], current: "Auto", rec: "Auto", priority: "optional",
      desc: "PCIe hız/güç yönetimi. RX 9070 XT ile sorunsuz çalışır; sadece PCIe takılması yaşarsan Disabled dene." },

    /* ============================================================
       8) SETTINGS › System Status (Bilgi Ekranı)
       ============================================================ */
    { name: "System Date / Time", menu: ["Settings", "System Status"], current: "Güncel tarih", rec: "Doğrula", priority: "info",
      desc: "CMOS sıfırlanması sonrası saat kaydıysa düzelt (HTTPS ve Windows saat senkronu için)." },
    { name: "M2_1 / M2_2 & SATA_P1–P4", menu: ["Settings", "System Status"], current: "990 Pro + Exceria + 4× SATA", rec: "6 diskin göründüğünü doğrula", priority: "info",
      desc: "Bağlı tüm NVMe ve SATA disklerin listesi." },
    { name: "BIOS Version / Build Date", menu: ["Settings", "System Status"], current: "E7E16AMS.xxx", rec: "Yeni sürüm numarasını kontrol et", priority: "info",
      desc: "M-Flash sonrası yeni BIOS sürümünün başarıyla yazıldığını buradan görürsün." },

    /* ============================================================
       9) SETTINGS › Advanced (Sistem, iGPU, PCIe, Uyarılar)
       ============================================================ */
    { name: "BIOS CSM/UEFI Mode", menu: ["Settings", "Advanced"], current: "UEFI", rec: "UEFI", priority: "keep",
      desc: "Windows 11, Secure Boot ve RX 9070 XT Smart Access Memory için UEFI kalmalı." },
    { name: "MSI Driver Utility Installer", menu: ["Settings", "Advanced"], current: "Enabled", rec: "Disabled", priority: "critical",
      checklist: { key: "msi-driver-installer", phase: 1, step: 15, section: "3. Settings — Sistem, iGPU & Güvenlik", action: "change", searchKey: "MSI Driver Utility" },
      desc: "Windows açılınca otomatik MSI Center / sürücü kurucu penceresi fırlamasını engeller!",
      detail: "Her BIOS güncellemesinden sonra otomatik olarak 'Enabled' durumuna sıfırlanır! İlk açılışta Windows'a MSI bloatware enjekte etmeye çalışmaması için mutlaka 'Disabled' yap." },
    { name: "MicroSoft Security Level 2", menu: ["Settings", "Advanced"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "Windows 11 Secured-core PC güvenlik profili." },
    { name: "Secure Erase+", menu: ["Settings", "Advanced"], current: "—", rec: "Dokunma (SSD silme aracı)", priority: "info",
      desc: "SSD sıfırlama aracıdır; normal kullanımda girme." },

    // Advanced › Integrated Graphics Configuration (iGPU KAPALI!)
    { name: "Integrated Graphics", menu: ["Settings", "Advanced", "Integrated Graphics Configuration"], current: "UMA Auto", rec: "Disabled", priority: "critical",
      checklist: { key: "igpu", phase: 1, step: 16, section: "3. Settings — Sistem, iGPU & Güvenlik", action: "change", searchKey: "Integrated Graphics" },
      desc: "9600X içindeki dahili Radeon GPU'yu kapatır — sadece harici RX 9070 XT aktif kalır.",
      detail: "Hem işlemcideki iGPU hem de ekran kartın (RX 9070 XT) AMD Adrenalin sürücüsü kullandığı için iGPU'yu kapatmak harika bir tercihtir: (1) Sistem RAM'inden ayrılan ~512 MB+ donanım belleğini 32 GB havuzuna geri kazandırır, (2) İşlemci SoC/paket boşta güç tüketimini ve sıcaklığını düşürür, (3) Oyunların, Android Emülatörün veya Adrenalin arayüzünün GPU 0 / GPU 1 karıştırmasını %100 önler. (Unutma: Monitör kablon anakarta değil RX 9070 XT'ye takılı olmalı!)" },
    { name: "Initiate Graphic Adapter", menu: ["Settings", "Advanced", "Integrated Graphics Configuration"], current: "PEG", rec: "PEG", priority: "keep",
      desc: "Birincil görüntü çıkışı = PEG (PCIe yuvasındaki RX 9070 XT)." },
    { name: "UMA Frame Buffer Size & HybridGraphics", menu: ["Settings", "Advanced", "Integrated Graphics Configuration"], current: "Auto / Disabled", rec: "iGPU kapanınca devre dışı", priority: "keep",
      desc: "Integrated Graphics = Disabled seçildiğinde otomatik pasif olur." },

    // Advanced › PCIe Subsystem Settings
    { name: "Re-Size BAR Support (& Above 4G Memory)", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Enabled (Varsayılan)", rec: "Enabled", priority: "keep",
      checklist: { key: "resize-bar", phase: 1, step: 17, section: "3. Settings — Sistem, iGPU & Güvenlik", action: "verify", searchKey: "Re-Size BAR" },
      desc: "Ryzen 5 9600X + RX 9070 XT için AMD Smart Access Memory (SAM) desteğini açar.",
      detail: "Güncel MSI BIOS'larda hem 'Re-Size BAR Support' hem de 'Above 4G memory' fabrika varsayılanı olarak Enabled gelir. RX 9070 XT'nin 16 GB VRAM'ine işlemcinin tek seferde tam erişmesi ve oyunlarda ciddi FPS artışı için açık olduğunu doğrula." },
    { name: "PCI_E1 & M2_1–4 Gen Mode / Lanes", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Auto", rec: "Auto", priority: "keep",
      desc: "X670E PCIe 5.0 ekran kartı yuvasını (RX 9070 XT Gen5 x16) ve Gen4 NVMe SSD'yi otomatik tam hızda çalıştırır." },
    { name: "ASPM Control for CPU PCIe", menu: ["Settings", "Advanced", "PCIe Subsystem Settings"], current: "Auto", rec: "Auto (Sadece takılma varsa Disabled)", priority: "optional",
      checklist: { key: "aspm", phase: 2, step: 26, section: "Faz 2 — İsteğe Bağlı İnce Ayarlar", action: "tune", searchKey: "ASPM Control" },
      desc: "PCIe hattı boşta güç tasarrufu; normalde Auto bırakılmalı.",
      detail: "Dikkat: Bunu 'Disabled' yapmak RX 9070 XT ve Samsung 990 Pro'nun masaüstünde boştayken düşük güç moduna (L1) geçmesini engelleyip boşta güç tüketimini/sıcaklığı artırabilir. Yalnızca oyunlarda açıklanamayan mikro-takılma (DPC/PCIe stutter) yaşarsan sorun giderme amacıyla Disabled yap." },

    // Advanced › ACPI Settings
    { name: "CPU Fan Fail Warning Control", menu: ["Settings", "Advanced", "ACPI Settings"], current: "Disabled", rec: "Enabled", priority: "critical",
      checklist: { key: "fan-fail-warning", phase: 1, step: 18, section: "3. Settings — Sistem, iGPU & Güvenlik", action: "change", searchKey: "CPU Fan Fail" },
      desc: "Hava soğutucu fanı durursa veya kablosu çıkarsa açılışta sesli/görsel uyarı verir.",
      detail: "Hava soğutmada bedava hayat sigortasıdır; BIOS sıfırlanınca Disabled gelir, Enabled yap." },
    { name: "CPU Over Temperature Alert & Power LED", menu: ["Settings", "Advanced", "ACPI Settings"], current: "Auto / Blinking", rec: "Auto / Tercih", priority: "optional",
      desc: "Aşırı sıcaklık uyarısı ve uyku LED efekti." },

    // Advanced › Integrated Peripherals / USB / Power / Wake Up
    { name: "Onboard LAN & Wi-Fi/BT & HD Audio", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "Enabled / Auto", rec: "Enabled / Auto", priority: "keep",
      desc: "Ethernet, Wi-Fi/Bluetooth ve ses yongaları açık." },
    { name: "Network Stack", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "Disabled", rec: "Disabled", priority: "keep",
      desc: "Ağdan boot (PXE); hızlı PC açılışı için mutlaka Disabled kalmalı (varsayılan Disabled)." },
    { name: "SATA Mode & Hot Plug", menu: ["Settings", "Advanced", "Integrated Peripherals"], current: "AHCI / Disabled", rec: "AHCI / Disabled", priority: "keep",
      desc: "4 adet SATA diskin için doğru standart mod." },
    { name: "XHCI Hand-off & Legacy USB Support", menu: ["Settings", "Advanced", "USB Configuration"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "USB port uyumluluğu ve BIOS'ta klavye/fare desteği." },
    { name: "ErP Ready / AC Power Loss / Power Fault Protection", menu: ["Settings", "Advanced", "Power Management Setup"], current: "Disabled / Power off", rec: "Tercih", priority: "optional",
      desc: "Kapalıyken USB gücü ve elektrik kesintisi sonrası davranış tercihleri." },
    { name: "Resume By USB / PCI-E / RTC Alarm", menu: ["Settings", "Advanced", "Wake Up Event Setup"], current: "Disabled", rec: "Klavye ile uyandırma istersen USB: Enabled", priority: "optional",
      desc: "Uykudan klavye/fare tıklamasıyla uyandırmak istiyorsan 'Resume By USB Device = Enabled' yapabilirsin." },

    /* ============================================================
       10) SETTINGS › Security (Secure Boot & fTPM)
       ============================================================ */
    { name: "Secure Boot Support & Mode", menu: ["Settings", "Security", "Secure Boot"], current: "Disabled veya Enabled", rec: "Enabled (Mode: Standard)", priority: "critical",
      checklist: { key: "secure-boot", phase: 1, step: 19, section: "3. Settings — Sistem, iGPU & Güvenlik", action: "change", searchKey: "Secure Boot" },
      desc: "Windows 11 ve modern anti-cheat oyunlar (Valorant, FACEIT, EA AntiCheat vb.) için zorunlu.",
      detail: "BIOS güncellemesi sonrası bazen 'Disabled' dönebilir; mutlaka kontrol et ve 'Enabled' + 'Standard' yap. Eğer açarken 'Platform in Setup Mode' uyarısı verirse: Secure Boot Mode'u geçici olarak [Custom] yap → Key Management → [Enroll All Factory Default Keys] onayla → tekrar [Standard] ve [Enabled] seç." },
    { name: "Security Device Support (AMD fTPM)", menu: ["Settings", "Security", "Trusted Computing"], current: "Enabled", rec: "Enabled", priority: "keep",
      desc: "Windows 11 için fTPM 2.0 (varsayılan açık gelir; Pending Operation = None kalmalı, dokunma)." },
    { name: "SHA256 PCR Bank / Disable Block Sid", menu: ["Settings", "Security", "Trusted Computing"], current: "Enabled / Disabled", rec: "Varsayılan bırak", priority: "keep",
      desc: "Standart TPM kriptografi ayarları." },
    { name: "Admin / User Password / Chassis Intrusion / U-Key", menu: ["Settings", "Security"], current: "Not installed / Disabled", rec: "Varsayılan bırak", priority: "optional",
      desc: "BIOS şifresi ve kasa açılma sensörü (gerekmez)." },

    /* ============================================================
       11) SETTINGS › Boot (En Hızlı ve Sorunsuz Önyükleme)
       ============================================================ */
    { name: "Boot Option #1", menu: ["Settings", "Boot"], current: "UEFI Hard Disk", rec: "Windows Boot Manager (Samsung 990 Pro)", priority: "keep",
      checklist: { key: "boot-order", phase: 1, step: 20, section: "3. Settings — Sistem, iGPU & Güvenlik", action: "verify", searchKey: "Boot Option #1" },
      desc: "6 adet disk bağlı olduğu için ilk sırada Samsung 990 Pro (Windows Boot Manager) olduğundan emin ol.",
      detail: "Yanlış disk ilk sıraya geçerse açılışta birkaç saniye boşa disk arar. Eğer listede başka bir UEFI disk görünüyorsa 'UEFI Hard Disk Drive BBS Priorities' alt satırından 990 Pro'yu 1. sıraya al." },
    { name: "Full Screen Logo Display", menu: ["Settings", "Boot"], current: "Enabled", rec: "Enabled (veya POST yazısı için Disabled)", priority: "optional",
      desc: "Açılışta tam ekran MSI logosu (Windows yükleme halkasıyla bütünleşik görünür)." },
    { name: "Boot mode select", menu: ["Settings", "Boot"], current: "UEFI", rec: "UEFI", priority: "keep",
      desc: "Saf UEFI önyükleme." },
    { name: "Bootup NumLock State & POST Beep", menu: ["Settings", "Boot"], current: "On / Disabled", rec: "On / Tercih", priority: "optional",
      desc: "Açılışta klavye NumLock açık gelir." },

    /* ============================================================
       12) HARDWARE MONITOR (Hava Soğutma Fan & Sessizlik Ayarları)
       ============================================================ */
    { name: "CPU1 & Kasa Fanları: PWM + Smart Fan Mode", menu: ["Hardware Monitor"], current: "Auto / Varsayılan", rec: "PWM · Smart Fan Mode: Açık", priority: "critical",
      checklist: { key: "fan-pwm", phase: 1, step: 21, section: "4. Hardware Monitor — Fan & Sessizlik", action: "change", searchKey: "Hardware Monitor" },
      desc: "BIOS güncellemesi tüm fan ayarlarını sıfırlar! 4-pin fanları PWM ve Smart Fan moduna al.",
      detail: "Üst menüden Hardware Monitor'ü aç: CPU1 (ve 4-pinli SYS_FAN kasa fanları) için kontrol tipini 'Auto/DC' yerine 'PWM' seç ve 'Smart Fan Mode' kutucuğunu işaretle. Sıcaklık kaynağı (Temperature Source) = CPU Core kalsın." },
    { name: "CPU Fan1 (& SYS Fan) Step Up / Step Down Time", menu: ["Hardware Monitor"], current: "0.1s", rec: "0.5s (veya 0.4s – 0.7s)", priority: "critical",
      checklist: { key: "fan-step-time", phase: 1, step: 22, section: "4. Hardware Monitor — Fan & Sessizlik", action: "change", searchKey: "Hardware Monitor" },
      desc: "Zen 5'teki anlık sıcaklık sıçramalarında fanın sürekli bağırıp susmasını ('uçak sesi' dalgalanmasını) keser!",
      detail: "BIOS sıfırlanınca 0.1 saniyeye döner; bu yüzden tarayıcıda sekme açarken bile fan aniden hızlanıp yavaşlar. Hem Step Up hem Step Down süresini 0.5s (veya 0.7s) yaparsan fanlar yumuşak ve sessiz geçiş yapar." },
    { name: "CPU Fan Eğri Noktaları (Hava Soğutma)", menu: ["Hardware Monitor"], current: "Fabrika agresif eğrisi", rec: "35°/30% · 50°/40% · 65°/55% · 75°/75% · 85°/100%", priority: "critical",
      checklist: { key: "fan-curve", phase: 1, step: 23, section: "4. Hardware Monitor — Fan & Sessizlik", action: "change", searchKey: "Hardware Monitor" },
      desc: "Masaüstünde fısıltı sessizliği, oyun/derleme yükünde güçlü soğutma sağlayan 85°C uyumlu eğri.",
      detail: "PBO termal tavanımızı 85°C yaptığımız için son noktayı 85°C = %100 olarak ayarlamak tam uyumludur. Kasa fanlarını (SYS_FAN) da benzer şekilde boşta %25–35, yükte %60–75 civarı sessiz bir eğriye çekebilirsin. Bitince Hardware Monitor'ü kapatıp F10 (Save & Exit) ile kaydet!" },
    { name: "Temperature Source", menu: ["Hardware Monitor"], current: "CPU Core", rec: "CPU Core", priority: "keep",
      desc: "CPU fanının baz aldığı sıcaklık sensörü." }
  ]
};

// Global erişim (app.js window.BIOS_DATA üzerinden okur)
if (typeof window !== "undefined") { window.BIOS_DATA = BIOS_DATA; }
// Basit modül uyumu (opsiyonel)
if (typeof module !== "undefined" && module.exports) { module.exports = BIOS_DATA; }
