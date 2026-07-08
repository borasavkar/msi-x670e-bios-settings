# MSI X670E BIOS Ayar Rehberi

**MSI X670E Gaming Plus WiFi + AMD Ryzen 5 9600X** sistemi için aranabilir, mobil uyumlu bir BIOS ayar rehberi. Her ayarın **hangi menü altında olduğunu (menü yolu)**, **mevcut ve önerilen değerini** ve **detaylı açıklamasını** tek ekranda gösterir.

🔗 **Canlı demo:** GitHub Pages'te yayınlandıktan sonra `https://<kullanıcı-adın>.github.io/msi-x670e-bios-settings/`

---

## ✨ Özellikler

- 🔎 **Anlık arama** — ayar adı, menü yolu veya açıklamada (Türkçe karakter duyarsız). Klavyede `/` ile aramaya odaklan.
- 🧭 **Menü ağacı** — soldaki panelden (mobilde ☰ çekmece) her BIOS menüsüne tek dokunuşla filtrele.
- 🧩 **Menü yolu (breadcrumb)** — her ayarın hangi menü → alt menü altında olduğu kart üzerinde görünür.
- 🎯 **Öncelik filtreleri** — 🔴 Değiştir · 🟡 Tercih/Test · 🟢 Koru · ⚪ Bilgi.
- 💡 **Detaylı açıklama** — karta dokununca "Ne işe yarar?" ve "Neden?" açıklamaları modalda açılır.
- 🌙 **Karanlık / Aydınlık tema** — otomatik + elle geçiş (tercih hatırlanır).
- 📱 **Mobil öncelikli** — büyük dokunma alanları, okunaklı tipografi, yatay kaydırmasız.

## 📊 İçerik

Tüm ayarlar `data.js` içinde yapılandırılmış veri olarak tutulur (kaynak: kişisel `Bios Tablosu.xlsx`).
Bölümler: **EZ Mode**, **OC** (Ana Liste, Voltage, Advanced DRAM Configuration, DigitALL Power, Advanced CPU Configuration, AMD Overclocking → PBO / AMD CBS), **Settings** (System Status, Advanced, Boot, Security) ve **Hardware Monitor**.

## 🗂️ Dosya yapısı

```
msi-x670e-bios-settings/
├── index.html      # sayfa iskeleti
├── styles.css      # tema + responsive stiller
├── app.js          # arama / filtre / menü / modal mantığı
├── data.js         # tüm BIOS ayarları (düzenlenebilir veri)
└── README.md
```

Yeni ayar eklemek/düzenlemek için sadece `data.js` içindeki `settings` dizisine dokunman yeterli — kod değişikliği gerekmez.

## 🚀 GitHub'da yayınlama (GitHub Pages)

1. GitHub'da **`msi-x670e-bios-settings`** adında yeni bir repo oluştur (boş, README'siz).
2. Bu klasörde:
   ```bash
   git remote add origin https://github.com/<kullanıcı-adın>/msi-x670e-bios-settings.git
   git branch -M main
   git push -u origin main
   ```
   > Bu klasör zaten `git init` + ilk commit ile hazırlandı.
3. GitHub'da repo → **Settings → Pages** → *Branch:* `main` / `/ (root)` → **Save**.
4. Birkaç dakika sonra site `https://<kullanıcı-adın>.github.io/msi-x670e-bios-settings/` adresinde yayında olur.

Statik site olduğu için derleme (build) adımı yoktur; herhangi bir statik barındırıcıda (Netlify, Vercel, Cloudflare Pages) da doğrudan çalışır.

## 🖥️ Yerelde çalıştırma

`index.html` dosyasını doğrudan tarayıcıda açabilirsin. Bazı tarayıcılar yerel `file://` üzerinden `data.js`'i kısıtlarsa basit bir sunucu kullan:

```bash
python -m http.server 8000
# sonra: http://localhost:8000
```

## ⚠️ Uyarı

Buradaki öneriler **bu belirli sisteme** (Ryzen 5 9600X — tek CCD, hava soğutma, DDR5 EXPO 6000 CL30) göredir. PBO / Curve Optimizer / bellek ayarları **teste tabidir**; kendi donanımına uyarlarken kararlılık testleri yap (OCCT, Cinebench, y-cruncher, MemTest86).
