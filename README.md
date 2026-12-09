# MSI X670E BIOS Güncelleme Checklist & Ayar Rehberi

**MSI X670E Gaming Plus WiFi + AMD Ryzen 5 9600X + AMD Radeon RX 9070 XT + 32 GB (2×16 GB) DDR5-6000 CL30** sistemi için her BIOS güncellemesinden sonra sıfırlanan ayarları adım adım uygulamak üzere tasarlanmış, mobil öncelikli interaktif checklist ve tam BIOS referans uygulaması.

🔗 **Canlı demo:** `https://borasavkar.github.io/msi-x670e-bios-settings/`

---

## ✨ Özellikler

- ⚡ **Güncelleme Sonrası Kurulum Checklist'i (Varsayılan Mod)** — BIOS'a girip `F7` (Advanced Mode) bastıktan sonra menülerde yukarıdan aşağıya tek geçişte (`OC` → `Settings` → `Hardware Monitor` → `F10`) değiştirmen/doğrulaman gereken **23 temel adım (Faz 1)** + **3 isteğe bağlı ince ayar (Faz 2)**.
- ☑️ **İlerleme Takibi & Sıfırlama** — Yaptığın her ayara dokunup tik at (`localStorage`'da saklanır); bir sonraki BIOS güncellemesinde tek tuşla sıfırla.
- 🚀 **En Hızlı PC Açılışı (~10 sn POST)** — Mavi ekran riski olmadan hızlı DDR5 önyükleme için **`Memory Context Restore = Enabled` + `Power Down Enable = Enabled`** eşleşmesi.
- 📝 **Kişisel BIOS Sürüm & Stabil Değer Not Defteri** — En son kurduğun BIOS sürümünü, tarihini ve işlemcinde doğruladığın Curve Optimizer değerini (ör. `-15` / `-20`) tarayıcı hafızasında sakla.
- ⌨️ **MSI BIOS `Ctrl+F` Arama Etiketleri** — Her kartta BIOS içi arama kutusunda yazacağın tam İngilizce ayar ismi yer alır.
- 📚 **Tüm BIOS Referansı Sekmesi** — Tüm BIOS menü ağacı, Türkçe karakter duyarsız anlık arama ve dokunulmaması gereken (`Auto → Auto`) voltaj/timing gruplarını daraltılmış gösterme.
- 🌙 **Karanlık / Aydınlık Tema** — Otomatik algılama + elle geçiş.

## 🗂️ Dosya Yapısı

```text
msi-x670e-bios-settings/
├── index.html      # Çift modlu sayfa iskeleti (Checklist + Referans)
├── styles.css      # Mobil öncelikli dark/light tema stilleri
├── app.js          # Checklist ilerleme, notlar, arama, filtre ve modal mantığı
├── data.js         # Tüm BIOS ayarları, checklist sırası ve öncesi/sonrası rehberleri
└── README.md
```

Yeni ayar eklemek veya öneri değerini değiştirmek için yalnızca `data.js` dosyasını düzenlemen yeterlidir.

## 🖥️ Yerelde Çalıştırma

`index.html` dosyasını doğrudan tarayıcıda açabilir veya yerel bir sunucu başlatabilirsin:

```bash
python -m http.server 8000
# http://localhost:8000
```

## ⚠️ Uyarı

Buradaki öneriler **bu belirli donanım kombinasyonuna** (Ryzen 5 9600X tek CCD, hava soğutma, Radeon RX 9070 XT tek GPU — iGPU kapalı, 32 GB 2×16 GB DDR5 EXPO 6000 CL30) göredir. Faz 2 ince ayarları (High-Efficiency Mode, Boost Override, agresif Curve Optimizer) silikon kalitesine bağlıdır; kararlılık testleri (OCCT, Cinebench, MemTest86) ile doğrulanmalıdır.
