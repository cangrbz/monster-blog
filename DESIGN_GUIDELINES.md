# Design Guidelines — Dark Gaming / Neon Green

> Kaynak: Monster Notebook "Medya Merkezi" sayfa tasarımı.
> Renk değerleri görselden piksel ölçümüyle alınmıştır. Ölçüler 1680px genişliğindeki tasarım çıktısına göre hesaplanmış ve 4/8px ızgarasına yuvarlanmıştır.
> Font ailesi görselden tahmin edilmiştir (bkz. §3).

---

## 1. Tasarım Karakteri

- **Tema:** Varsayılan ve marka teması koyu: saf siyah zemin üzerinde neon yeşil vurgu. Kullanıcı header'daki düğmeyle açık temaya geçebilir (bkz. §2.7).
- **His:** Gaming, teknoloji, performans. Keskin köşeler, köşeli/sıkıştırılmış (condensed) tipografi.
- **Vurgu kullanımı:** Yeşil az ama net kullanılır: aktif durumlar, başlık üstü çizgiler, rozetler, linkler, birincil buton çerçevesi. Geniş yüzeyler asla yeşil boyanmaz.
- **Yüzey hiyerarşisi:** Derinlik gölgeyle değil, siyahın tonlarıyla (#000 → #101011 → #141415 → #1B1C1D) ve 1px ince çerçevelerle verilir.
- **Köşeler:** Keskin. Butonlarda radius **0**; input ve rozette en fazla 2px.

---

## 2. Renk Paleti

### 2.1 Zemin & Yüzeyler

| Token | Hex | Kullanım |
|---|---|---|
| `--bg-base` | `#000000` | Sayfa zemini, header, hero, ana içerik alanı |
| `--bg-section-alt` | `#101011` | Alternatif bölüm zemini (video, inceleme, bülten, footer). Üst/alt çizgi almaz; siyahtan yalnızca tonuyla ayrılır |
| `--bg-subtle` | `#0B0B0C` | Breadcrumb şeridi |
| `--bg-surface` | `#141415` | Kart gövdesi (haber kartları) |
| `--bg-input` | `#1B1C1D` | Arama inputu, form alanları |

> Not: "Yönetimden Mesajlar" ve "Kaynaklar" kartları, `#101011` bölüm zemininin üzerinde **`#000000`** iç zeminle (negatif kart) durur.

### 2.2 Çizgi & Çerçeve

| Token | Hex | Kullanım |
|---|---|---|
| `--border-strong` | `#49494A` | Buton çerçeveleri, sayfalama kutuları, sosyal ikon kutuları (ayırıcı çizgide **kullanılmaz**) |
| `--border-subtle` | `#1A1A1A` | Bölüm içi kart/kutu çerçeveleri (mesaj kartı, kaynak kartı, öne çıkan video) |
| `--border-input` | `#323233` | Input üst/kenar çizgisi |
| `--border-divider` | `#1F1F21` | **Tüm ayırıcı çizgiler:** header/nav alt çizgisi, liste satırları, bölüm üst/alt çizgileri, tab satırı alt çizgisi, footer çizgileri |

> **Ayırıcı kuralı:** Ayırıcılar baskın olmaz; hepsi tek renk `--border-divider` kullanır. Listelerde çizgi yalnızca satırların **arasında** olur, ilk satırın üstünde ve son satırın altında çizgi yoktur. Thumbnail görsellerine çerçeve verilmez.

### 2.3 Marka & Vurgu

| Token | Hex | Kullanım |
|---|---|---|
| `--accent` | `#00FF00` | Ana neon yeşil: başlık üstü çizgi, aktif tab alt çizgisi, aktif nav metni, link, rozet metni, birincil buton çerçevesi/metni |
| `--accent-strong` | `#00D000` | Hover / basılı durum, ikonlar |
| `--accent-soft-bg` | `#123B13` | Rozet (badge) zemini |
| `--accent-tint-bg` | `#002900` | Aktif sayfalama kutusu zemini |
| `--accent-dim` | `#006000` | Aktif nav alt çizgisi (koyu ton) |

### 2.4 Yardımcı Renkler

| Token | Hex | Kullanım |
|---|---|---|
| `--warning` | `#FAB839` | "YENİ" etiketi zemini (metin siyah) |
| `--utility-link` | `#C9962E` | En üstteki yardımcı link barı metni (amber/altın) |
| `--danger` | `#FF1010` | Sepet bildirim noktası |

### 2.5 Metin

| Token | Hex | Kullanım |
|---|---|---|
| `--text-primary` | `#FFFFFF` | Başlıklar, kart başlıkları, buton metinleri |
| `--text-secondary` | `#C4C4C5` | Hero alt başlığı, menü metni |
| `--text-muted` | `#89898A` | Paragraf metni (mesaj önizlemeleri), tarih, breadcrumb |
| `--text-disabled` | `#6C6C6D` | Pasif sayfalama oku, ikincil meta |

### 2.6 Hero Gradyanı

Hero arka planı: siyah zemin + sağ üstten/ortadan sızan, bulanık, koyu yeşil ışık hüzmeleri.

```css
background:
  radial-gradient(ellipse 60% 70% at 70% 35%, rgba(0, 120, 0, 0.35), transparent 70%),
  radial-gradient(ellipse 40% 50% at 30% 20%, rgba(0, 80, 0, 0.25), transparent 70%),
  #000;
```
Alt kenara doğru siyaha karışır (`linear-gradient(to bottom, transparent 60%, #000)` overlay).

### 2.7 Açık Tema

`<html data-theme="light">` ile açılır. Header'daki tema düğmesi (40×40, köşesiz, arama karesinin solunda; koyuda güneş, açıkta ay ikonu) değiştirir. Seçim `localStorage` içinde `mb-theme` anahtarıyla saklanır; kayıt yoksa koyu tema açılır. `index.html` içindeki küçük betik temayı sayfa çizilmeden uygular (yanıp sönme olmaz).

Yalnızca aşağıdaki token'lar değişir; diğerleri (tipografi, boşluk, köşe, hareket) aynıdır.

| Token | Koyu | Açık |
|---|---|---|
| `--bg-base` | `#000000` | `#F5F5F5` |
| `--bg-section-alt` | `#101011` | `#EBEBEB` |
| `--bg-subtle` | `#0B0B0C` | `#EEF0EE` |
| `--bg-surface` | `#141415` | `#FFFFFF` |
| `--bg-input` | `#1B1C1D` | `#FFFFFF` |
| `--border-strong` | `#49494A` | `#B4B9B4` |
| `--border-subtle` | `#1A1A1A` | `#DDE0DD` |
| `--border-input` | `#323233` | `#C6CBC6` |
| `--border-divider` | `#1F1F21` | `#D9DDD9` |
| `--accent` (metin vurgusu) | `#00FF00` | `#007A1B` |
| `--accent-strong` | `#00D000` | `#00651A` |
| `--accent-soft-bg` (rozet zemini) | `#123B13` | `#DCF3DF` |
| `--accent-tint-bg` | `#002900` | `#E8F8EA` |
| `--accent-fill` (dolu buton zemini) | `#00FF00` | `#22D445` |
| `--accent-fill-hover` | `#00D000` | `#1CBB3C` |
| `--utility-link` | `#C9962E` | `#8A5D00` |
| `--text-primary` | `#FFFFFF` | `#111312` |
| `--text-secondary` | `#C4C4C5` | `#3B403C` |
| `--text-muted` | `#89898A` | `#5C625D` |
| `--text-disabled` | `#6C6C6D` | `#8A908B` |

**Kurallar**
- Neon `#00FF00` açık zeminde okunmaz; açık temada metin vurguları (etiket, link, rozet, başlık çizgisi) `#007A1B` kullanır. Dolu butonlar parlak yeşil (`#22D445`) zemin + siyah metinle kalır.
- Görsel/video üstündeki öğeler (hero, öne çıkan video, e-spor kartları, puan halkası, play butonları) her iki temada **koyu paleti** korur: beyaz metin, koyu karartma, `#00FF00` vurgu. CSS'te bu alanlarda token'lar koyu değerlere geri alınır.
- Bölümler yine çizgisiz, zemin tonuyla ayrılır; ayırıcılar `--border-divider`.
- Tema geçişi `background-color` ve `color` için 150ms.

---

## 3. Tipografi

### 3.1 Font Ailesi

Köşeli, hafif sıkıştırılmış, teknik bir sans-serif.

| Rol | Önerilen | Alternatif |
|---|---|---|
| Başlık & UI | **Saira Semi Condensed** (600 / 700) | Rajdhani, Chakra Petch |
| Gövde metni | **Saira Semi Condensed** (400 / 500) | Saira, Titillium Web |

```css
--font-sans: "Saira Semi Condensed", system-ui, sans-serif;
```

> Saira Semi Condensed küçük boyutlarda da okunaklı kalır; gövde metninde 500 ağırlık önerilir.

### 3.2 Tip Ölçeği

| Token | Boyut / Satır yüksekliği | Ağırlık | Kullanım |
|---|---|---|---|
| `display` | 56px / 1.2 | 700 | Hero başlığı ("Monster Notebook Medya Merkezi") |
| `h2` | 30px / 1.1 | 700 | Bölüm başlıkları, BÜYÜK HARF ("SON HABERLER") |
| `h3` | 24px / 1.3 | 600 | Bölüm şerit başlığı ("Basın Bültenleri") |
| `title` | 18px / 1.45 | 600 | Kart başlıkları, kişi adı |
| `body-lg` | 18px / 1.5 | 400 | Hero alt metni |
| `body` | 15px / 1.6 | 400 | Paragraf |
| `ui` | 14px / 1 | 600 | Buton, nav menüsü (BÜYÜK HARF) |
| `caption` | 12px / 1.4 | 400 | Tarih, rol ("Co-CEO"), breadcrumb |
| `overline` | 11–12px / 1 | 600 | Rozet, tab, üst bar linkleri (BÜYÜK HARF, `letter-spacing: 0.04em`); bölüm etiketi (`letter-spacing: 0.12em`) |

### 3.3 Kurallar

- Navigasyon, tablar, rozetler ve küçük butonlar **BÜYÜK HARF**.
- Bölüm başlıkları (h2) ve üstlerindeki etiket **BÜYÜK HARF**; hero, kart ve diğer başlıklar cümle düzeninde (sentence case).
- Paragraf genişliği en fazla ~65 karakter.
- Uzun önizleme metinleri 3 satırda kesilip alta doğru siyaha karışan fade ile biter (`mask-image: linear-gradient(to bottom, #000 50%, transparent)`).

---

## 4. Boşluk (Spacing)

8px tabanlı ölçek:

| Token | Değer |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-24` | 96px |

### Uygulanan değerler

| Alan | Değer |
|---|---|
| Bölüm dikey padding'i | 96px (mobil 56px) |
| Bölüm başlığı → içerik | 40px |
| Kart grid boşluğu (gap) | 24px |
| Kart iç padding'i | 20px |
| Rozet → kart başlığı | 12px |
| Kart başlığı → tarih | 12px |
| Bölüm etiketi → başlık | 8px |
| Başlık → accent çizgi | 12px |
| Hero başlık → alt metin | 24px |
| Grid → sayfalama | 48px |
| Mesaj kartı iç padding'i | 28–32px |

---

## 5. Layout & Grid

| Özellik | Değer |
|---|---|
| İçerik konteyneri | `max-width: 1160px`, ortalanmış |
| Yatay gutter | 24px (mobil 16px) |
| Kart grid'i | 3 sütun → tablet 2 → mobil 1 |
| Mesaj kartları | 2 sütun, 24px gap |
| Header/nav | tam genişlik zemin, içerik konteyner içinde |

### Breakpoint'ler

```css
--bp-sm: 640px;   /* 1 sütun */
--bp-md: 960px;   /* 2 sütun */
--bp-lg: 1200px;  /* 3 sütun, tam layout */
```

### Sayfa yapısı (yukarıdan aşağıya)

1. **Utility bar** (~32px): sağa yaslı, amber renkli küçük BÜYÜK HARF linkler, harici linklerde `↗` ikonu.
2. **Ana header** (~88px): solda logo, ortada arama inputu (~490px), sağda butonlar.
3. **Kategori nav** (~44px): ortalanmış BÜYÜK HARF menü, alt kenarda `#1F1F21` 1px çizgi, gruplar arasında dikey ayırıcı.
4. **Breadcrumb şeridi** (~44px, `#0B0B0C`).
5. **Hero** (~640px): tam genişlik görsel, sola yaslı içerik görselin üstünde, soldan sağa ve alttan siyah gradyan. İçerik ve görsel ayarları `src/content/hero.ts` dosyasından yönetilir (`focus`, `overlay: light | medium | strong`, `imageMobile`). Görsel yoksa §2.6'daki yeşil ışıklı zemin kullanılır.
6. **Bölüm şerit başlığı**: başlık solda, filtre butonu sağda, altta 1px çizgi.
7. **Tablar + kart grid'i + sayfalama**.
8. **Alternatif zeminli bölümler** (`#101011`).
8a. **Tam genişlik carousel** (ör. E-Spor Gündemi): başlık konteyner içinde, kartlar kenardan kenara (bkz. §7.13).
9. **Footer**: ortalanmış, kısa iletişim bilgisi.

---

## 6. Köşe, Çizgi, Gölge

| Token | Değer |
|---|---|
| `--radius-none` | 0 |
| `--radius-sm` | 2px (input, rozet, arama kutusu) |
| `--radius-btn` | 0 (tüm butonlar: metin butonları, ikon butonları, carousel okları, play butonları, sosyal ikonlar) |
| `--border-width` | 1px |
| `--accent-bar` | başlık genişliğinin %20'si (min 32px) × 2px, `#00FF00` |

- **Gölge kullanılmaz.** Derinlik zemin tonu + çerçeve ile sağlanır.
- Neon parıltı yalnızca hover/odak için ve ölçülü: `box-shadow: 0 0 0 1px #00FF00, 0 0 16px rgba(0,255,0,.25);`

---

## 7. Bileşenler

### 7.1 Bölüm Başlığı (etiket + alt çizgi)
```
GÜNCEL KAL        (overline, #00FF00, BÜYÜK HARF, letter-spacing 0.12em)
  ↕ 8px
SON HABERLER      (h2, #FFF, BÜYÜK HARF)
  ↕ 12px
───               (başlık genişliğinin %20'si, min 32px × 2px, #00FF00)
```
- Çizgi başlığın altında, sola yaslı (`h2::after`, `position: absolute; bottom: 0`).
- Sağda opsiyonel "TÜMÜNÜ GÖR →" linki (`caption`, #C4C4C5, hover'da #00FF00), başlıkla alttan hizalı.
- Yan sütun başlıkları (trend, editör seçimleri) `h3` boyutunda (24px); etiket tek satırda kalır (`white-space: nowrap`).
- Başlık bloğu → içerik: 40px.

### 7.2 Butonlar

| Varyant | Zemin | Çerçeve | Metin | Not |
|---|---|---|---|---|
| Primary (outline-accent) | `#000` | 1px `#49494A` | `#00FF00`, 600 | "Harici Ödeme" |
| Secondary | `#000` | 1px `#49494A` | `#FFF`, 600 | "Sepetim", kullanıcı butonu |
| Ghost / Filter | transparent | 1px `#49494A` | `#FFF`, BÜYÜK HARF 12px | ikon + metin, ikonla 8px boşluk |
| Filled (CTA) | `#00FF00` | yok | `#000`, 700, BÜYÜK HARF | Form gönderme (ör. bülten "ABONE OL"); ikon yok. Hover zemin `#00D000` |

- Köşeler: **0** (`--radius-btn`), tüm varyantlarda.
- Yükseklik: 40px (header), 36px (filtre). Yatay padding: 16–20px.
- Hover: çerçeve `#00FF00`, Primary için zemin `rgba(0,255,0,.08)`.
- Focus: `outline: 2px solid #00FF00; outline-offset: 2px;`

### 7.3 Arama Inputu
- Zemin `#1B1C1D`, üst/kenar 1px `#323233`, yükseklik 44px, radius 2px.
- Placeholder `#C4C4C5`, 14px. Sağda büyüteç ikonu (`#C4C4C5`).
- Focus: çerçeve `#00FF00`.

### 7.4 Navigasyon
- Metin: 12–13px, 600, BÜYÜK HARF, `#FFF`.
- Aktif öğe: metin `#00FF00` + altta 2px yeşil çizgi.
- "YENİ" etiketi: öğenin sağ üstünde, `#FAB839` zemin, siyah 8px metin, 2px radius.

### 7.5 Tablar
- Metin: 12–13px, 600, BÜYÜK HARF. Pasif `#C4C4C5`, aktif `#00FF00`.
- Tüm tab satırının altında 1px `#1F1F21`; aktif tab altında 2px `#00FF00` (çizginin üstüne biner).
- Tablar arası 16–24px.

### 7.6 Haber Kartı
```
┌───────────────────────┐
│  Görsel (16:9)        │  object-fit: cover, kenarsız
├───────────────────────┤
│  [BASIN ODASI]        │  rozet
│  Kart başlığı 2 satır │  title, #FFF, max 2 satır
│  27 Şubat 2026        │  caption, #89898A
└───────────────────────┘
```
- Zemin `#141415`, çerçeve yok, radius 0.
- Gövde padding 20px, eşit kart yüksekliği (grid `align-items: stretch`).
- Hover: görselde `scale(1.04)` (overflow hidden, 300ms), başlık `#00FF00`'e geçer.

### 7.7 Rozet (Badge)
- Zemin `#123B13`, metin `#00FF00`, 11px, 600, BÜYÜK HARF.
- Padding: 4px 8px. Radius 0–2px.

### 7.8 Mesaj Kartı (Yönetimden Mesajlar)
- Zemin `#000`, çerçeve 1px `#1A1A1A`, padding 28–32px.
- Üstte avatar (56px daire) + isim (title, #FFF) + rol (caption, #89898A), aralarında 16px.
- Önizleme metni: 3 satır, alta doğru fade.
- Alt link: "Mesajın Tamamını Oku", `#00FF00`, 13px, hover'da alt çizgi.

### 7.9 Kaynak / İndirme Kartı
- Zemin `#000`, çerçeve 1px `#1A1A1A`, iki sütun: solda ortalanmış logo önizlemesi, sağda başlık + açıklama + format linkleri.
- Format linkleri: `#00FF00`, 11px, BÜYÜK HARF, aralarında `|` ayırıcı (`#49494A`), ilk linkte indirme ikonu.

### 7.10 Sayfalama
- Kutu: 32×32px, 1px `#49494A`, metin `#FFF` 12px.
- Aktif: zemin `#002900`, çerçeve ve metin `#00FF00`.
- Pasif ok: metin `#6C6C6D`. Kutular arası 8px, "…" ayırıcı.

### 7.11 Breadcrumb
- Zemin `#0B0B0C`, 12px metin `#89898A`, ev ikonu, `›` ayırıcı. Aktif sayfa `#C4C4C5`.

### 7.12 Footer
- Zemin `#101011`, üstte 1px `#1F1F21`. Ortalanmış: etiket (`#89898A`, 13px) + e-posta linki (`#00FF00`).

### 7.13 Carousel (tam genişlik)
```
REKABETİN NABZI                                  [←] [→]
E-SPOR GÜNDEMİ
───
┌──────────────┬──────────────┬──────────────┬─ ─ ─
│   görsel      │   görsel      │   görsel      │
│ [ROZET]       │ [ROZET]       │ [ROZET]       │
│ Başlık 3 satır│ Başlık        │ Başlık        │
│ tarih · süre  │ tarih · süre  │ tarih · süre  │
└──────────────┴──────────────┴──────────────┴─ ─ ─
```
- Bölüm başlığı (§7.1) konteyner içinde; ok butonları başlıkla alttan hizalı, sağda.
- Kartlar kenardan kenara (tam genişlik), aralarında 2px boşluk (zemin rengi görünür), radius 0.
- Görünen kart sayısı: masaüstü 3 → ≤1100px 2 → ≤720px 1 + sonraki kartın kenarı (%85 genişlik).
- Kart yüksekliği: 540px → 480px → 420px. Görsel kartı tam kaplar (`object-fit: cover`).
- Metin **sola hizalı**, kartın altında: rozet (§7.7) → 12px → başlık (`h3`, 700, en fazla 3 satır) → 12px → meta (`caption`, #C4C4C5). İç boşluk 32px (mobil 20px).
- Metnin arkasında alttan siyah gradyan: `rgba(0,0,0,.92) 0% → .62 30% → .1 58% → transparent 70%`.
- Ok butonları: 40×40px, zemin `#000`, 1px `#49494A`, radius 0, ikon 18px. Hover: ikon ve çerçeve `#00FF00`. Uçta pasif: ikon `#6C6C6D`, çerçeve `#1A1A1A`.
- Davranış: yatay kaydırma + `scroll-snap` (dokunmatik/trackpad ile sürüklenir), oklar bir kart genişliği kadar kaydırır. Kaydırma çubuğu gizlidir.
- Hover: görsel `scale(1.04)` (300ms), başlık `#00FF00`. `prefers-reduced-motion` açıkken kaydırma animasyonsuzdur.
- Erişilebilirlik: bölüm `aria-roledescription="carousel"`, her kart `aria-roledescription="slide"` ve "1 / 6" etiketi; oklar `aria-label` taşır.
- İçerik `src/content/esports.ts` dosyasından gelir.

---

## 8. İkonografi
- Çizgisel (stroke) ikonlar, 1.5–2px kalınlık, 16–20px.
- Renk metinle aynı (`currentColor`); vurgu gerekiyorsa `#00FF00`.
- Önerilen set: Lucide / Phosphor (regular).

## 9. Görseller
- Kart görselleri 16:9, kenarsız, karanlık ve yüksek kontrastlı; yeşil ışık temalı fotoğraflar tercih edilir.
- Hero ve öne çıkan video gibi büyük alanlarda metin görselin üstünde durabilir; bu durumda metin her zaman okunabilirliği sağlayan bir siyah gradyanın üstündedir. Küçük kartlarda metin kart gövdesinde kalır.

## 10. Hareket
- Süre: 150ms (renk/çerçeve), 300ms (görsel zoom).
- Easing: `cubic-bezier(.2, .7, .2, 1)`.
- `prefers-reduced-motion` durumunda zoom kapatılır.

## 11. Erişilebilirlik
- `#00FF00` / `#000` kontrastı ≈ 15.3:1 ✔. `#89898A` / `#000` ≈ 6:1 ✔. `#89898A` / `#141415` ≈ 5.3:1 ✔.
- `#6C6C6D` yalnızca pasif/dekoratif öğelerde kullanılmalı (metin için sınırda).
- Yalnızca renkle durum bildirilmez: aktif tab/nav'da alt çizgi de bulunur.
- Tüm etkileşimli öğelerde görünür yeşil focus halkası.
- Açık tema: `#007A1B` beyazda ≈ 5.5:1, `#F5F5F5`'te ≈ 5.1:1, rozet zemini `#DCF3DF`'te ≈ 4.7:1 ✔. `#5C625D` / `#F5F5F5` ≈ 5.7:1, / `#EBEBEB` ≈ 5.2:1 ✔; `#007A1B` / `#EBEBEB` ≈ 4.6:1 ✔. Siyah / `#22D445` ≈ 10.6:1 ✔. (`#008A1E` rozet zemininde 3.9:1 ile AA'yı geçmediği için kullanılmaz.)

---

## 12. CSS Token'ları (kopyala-yapıştır)

```css
:root {
  /* Surfaces */
  --bg-base: #000000;
  --bg-section-alt: #101011;
  --bg-subtle: #0B0B0C;
  --bg-surface: #141415;
  --bg-input: #1B1C1D;

  /* Borders */
  --border-strong: #49494A;
  --border-subtle: #1A1A1A;
  --border-divider: #1F1F21;
  --border-input: #323233;

  /* Accent */
  --accent: #00FF00;
  --accent-strong: #00D000;
  --accent-dim: #006000;
  --accent-soft-bg: #123B13;
  --accent-tint-bg: #002900;
  --accent-fill: #00FF00;
  --accent-fill-hover: #00D000;

  /* Utility */
  --warning: #FAB839;
  --utility-link: #C9962E;
  --danger: #FF1010;

  /* Text */
  --text-primary: #FFFFFF;
  --text-secondary: #C4C4C5;
  --text-muted: #89898A;
  --text-disabled: #6C6C6D;

  /* Typography */
  --font-sans: "Saira Semi Condensed", system-ui, sans-serif;
  --fs-display: 56px;
  --fs-h2: 30px;
  --fs-h3: 24px;
  --fs-title: 18px;
  --fs-body-lg: 18px;
  --fs-body: 15px;
  --fs-ui: 14px;
  --fs-caption: 12px;
  --fs-overline: 11px;

  /* Spacing */
  --space-1: 4px;  --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
  --space-5: 20px; --space-6: 24px;  --space-8: 32px;  --space-10: 40px;
  --space-12: 48px; --space-16: 64px; --space-24: 96px;

  /* Layout */
  --container: 1160px;
  --gutter: 24px;
  --grid-gap: 24px;

  /* Shape */
  --radius-sm: 2px;
  --radius-btn: 0;
  --accent-bar-w: 20%; /* min 32px */
  --accent-bar-h: 2px;

  /* Motion */
  --ease: cubic-bezier(.2, .7, .2, 1);
  --dur-fast: 150ms;
  --dur-base: 300ms;
}

/* Açık tema — yalnızca değişen token'lar (tam liste §2.7) */
:root[data-theme="light"] {
  color-scheme: light;
  --bg-base: #F5F5F5;  --bg-section-alt: #EBEBEB;  --bg-subtle: #EEF0EE;
  --bg-surface: #FFFFFF;  --bg-input: #FFFFFF;
  --border-strong: #B4B9B4;  --border-subtle: #DDE0DD;  --border-input: #C6CBC6;  --border-divider: #D9DDD9;
  --accent: #007A1B;  --accent-strong: #00651A;  --accent-soft-bg: #DCF3DF;  --accent-tint-bg: #E8F8EA;
  --accent-fill: #22D445;  --accent-fill-hover: #1CBB3C;
  --utility-link: #8A5D00;
  --text-primary: #111312;  --text-secondary: #3B403C;  --text-muted: #5C625D;  --text-disabled: #8A908B;
}
```

## 13. Tailwind Uyarlaması (opsiyonel)

```js
// tailwind.config.js → theme.extend
colors: {
  base: '#000000', 'section-alt': '#101011', subtle: '#0B0B0C',
  surface: '#141415', input: '#1B1C1D',
  line: { strong: '#49494A', subtle: '#1A1A1A', input: '#323233', divider: '#1F1F21' },
  accent: { DEFAULT: '#00FF00', strong: '#00D000', dim: '#006000', soft: '#123B13', tint: '#002900' },
  warning: '#FAB839', utility: '#C9962E', danger: '#FF1010',
  ink: { DEFAULT: '#FFFFFF', secondary: '#C4C4C5', muted: '#89898A', disabled: '#6C6C6D' },
},
fontFamily: { sans: ['Saira Semi Condensed', 'system-ui', 'sans-serif'] },
borderRadius: { sm: '2px', btn: '0' },
maxWidth: { container: '1160px' },
```

## 14. Yapılacaklar / Yapılmayacaklar

**Yap**
- Koyu temada zemini siyah tut, yeşili yalnızca vurgu ve durum için kullan.
- Yeni bir renk eklerken açık tema karşılığını da tanımla; görsel üstündeki metinleri her iki temada koyu palette tut.
- Her bölüm başlığını yeşil BÜYÜK HARF etiket + BÜYÜK HARF başlık + altında kısa yeşil çizgi düzeniyle kur.
- Kartları zemin tonuyla ayır, çerçeveleri 1px ve koyu tut.
- Satır ve bölüm ayırıcılarında yalnızca `--border-divider` kullan; listenin ilk/son çizgisini koyma.

**Yapma**
- Büyük yüzeyleri yeşile boyama, yeşil-üstüne-beyaz metin kullanma.
- Butonlara yuvarlak köşe verme (0); diğer öğelerde 2px'ten büyük köşe ve yumuşak gölge ekleme (avatar ve puan halkası hariç).
- Aynı ekranda ikinci bir vurgu rengi kullanma. Amber yalnızca utility bar ve "YENİ" etiketi içindir.
