<p align="left"><a href="../README.tr.md">← Thunderskins</a></p>

<p align="center">
  <img src="screenshots/framed-light.png" alt="Thunderbird'de Thunderskins Material, açık mod" width="100%">
</p>

<p align="center">
  <a href="https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi"><img alt="İndir" src="https://img.shields.io/badge/%C4%B0ndir-.xpi-0b57d0?style=for-the-badge"></a>
  <img alt="Thunderbird 162+" src="https://img.shields.io/badge/Thunderbird-162%2B-062e6f?style=for-the-badge">
  <img alt="Sürüm 3.2.0" src="https://img.shields.io/badge/S%C3%BCr%C3%BCm-3.2.0-0842a0?style=for-the-badge">
  <a href="../LICENSE"><img alt="MIT lisansı" src="https://img.shields.io/badge/Lisans-MIT-5e6472?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.az.md">🇦🇿 Azərbaycanca</a> · <a href="README.ru.md">🇷🇺 Русский</a> · 🇹🇷 <b>Türkçe</b>
</p>

# Thunderskins Material

**Thunderbird için Material Design görünümü ve web postasından alıştığın araçlar: kategoriler, kişi fotoğrafları, durum etiketleri ve gönderimi geri alma. Hepsi tek eklentide.**

## Açık ve koyu

Tema Thunderbird'ün açık ve koyu moduna uyar. İleti listesi başlığındaki 🌙 düğmesiyle elle de değiştirilebilir.

<table>
<tr>
<td width="50%"><img src="screenshots/framed-light.png" alt="Açık mod"></td>
<td width="50%"><img src="screenshots/framed-dark.png" alt="Koyu mod"></td>
</tr>
<tr>
<td align="center"><b>Açık</b></td>
<td align="center"><b>Koyu</b></td>
</tr>
</table>

## Özellikler

| | Özellik | Nasıl çalışır |
|---|---|---|
| 🎨 | **Material teması** | Posta, takvim, adres defteri, ileti yazma ve ayarlar pencereleri, açık ve koyu modda |
| 🗂️ | **Gelen kutusu kategorileri** | İleti listesinin üstünde **Tümü, Birincil, Tanıtımlar, Sosyal** ve **Güncellemeler** sekmeleri |
| 🏷️ | **Durum etiketleri** | Acil, Bekliyor, Tamamlandı ve İş |
| 📌 | **Sabitleme ve erteleme** | İletiyi listenin en üstüne sabitle veya sonraya ertele |
| 📖 | **Okuma görünümü** | İletiyi doğrudan listede aç, gerekirse tam genişliğe büyüt |
| ⚡ | **Hızlı yanıt** | İleti listesinden yanıt yaz, kayıtlı şablonlarla |
| 🖼️ | **Kişi fotoğrafları** | Adres defterindeki fotoğraflar ileti listesinde; fotoğraf yoksa baş harfler |
| ↩️ | **Gönderimi geri alma** | Geri sayım penceresinde gönderimi iptal et, duraklat veya zamanla |
| 🌐 | **Dört dil** | İngilizce, Azerbaycanca, Rusça ve Türkçe |

## Dört dil

<p align="center"><img src="screenshots/languages.png" alt="Kategori sekmeleri İngilizce, Azerbaycanca, Rusça ve Türkçe" width="100%"></p>

Eklenti varsayılan olarak Thunderbird'ün dilini kullanır. Değiştirmek için ileti listesi başlığındaki 🌐 menüsünü aç, dili seç ve Thunderbird'ü yeniden başlat. Thunderbird'ün kendi menüleri Thunderbird'ün dilinde kalır.

> Ekran görüntüleri Türkçe arayüzlü Thunderbird'de alındı; bu yüzden Thunderbird'ün kendi yazıları (klasör adları, arama, hızlı süzgeç) Türkçedir. Eklentinin yazıları 🌐 menüsünde seçilen dili izler.

## Kurulum

Thunderbird 162 veya daha yeni bir sürüm gerekir.

1. Son sürümden [**Thunderskins-Material.xpi**](https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi) dosyasını indir.
2. Thunderbird'de **Eklentiler ve Temalar** sayfasını aç (`Ctrl+Shift+A`).
3. ⚙️ dişli simgesine tıkla ve **Dosyadan Eklenti Yükle…** seç.
4. Dosyayı seç, izinleri onayla ve Thunderbird'ü yeniden başlat.

<details>
<summary>Daha önce Material Mail mi kullanıyordun?</summary>

Thunderskins, Material Mail'i güncelleme olarak değiştirir. Ayrı *Material Inbox Tabs* ve *Material Contact Photos* eklentilerini kaldır; `userChrome.css` dosyasına temayı eklediysen o satırı da sil.
</details>

## Gizlilik

- **Hiçbir veri toplanmaz ve hiçbir yere gönderilmez.** Analitik, izleme ve reklam yok.
- Eklenti kendi başına hiçbir ağ isteği göndermez. Ayarlar Thunderbird profilinde kalır.
- Kişi fotoğrafları yerel adres defterinden alınır.

## Kaynaktan derleme

Node.js 22.2 veya daha yeni bir sürüm gerekir; ek paket kurmana gerek yok.

```sh
cd material
node build.cjs            # Material temasıyla dist/Thunderskins-Material.xpi oluşturur
```

Derleme, tüm dil dosyalarında aynı anahtarların bulunduğunu ve eklenti betiklerinin birlikte yüklenebildiğini denetler.

Testler, [`playwright-core`](https://www.npmjs.com/package/playwright-core) ile Chromium'da Thunderbird panelinin bir benzetimini çalıştırır:

```sh
node build.cjs
node tests/pane.test.cjs   # panel, kategoriler, okuma görünümü, ileti yazma
node tests/send.test.cjs   # gönderimi geri alma ve zamanlama
```

`playwright-core` başka bir yerde kuruluysa, klasörünü `PLAYWRIGHT_PATH` değişkenine yaz.

<details>
<summary>Proje yapısı</summary>

| Klasör | İçerik |
| --- | --- |
| `addon/` | Eklenti kodu: manifest, arka plan betikleri, Experiment API'leri |
| `theme/` | Material temasının stil dosyaları ve simgeleri |
| `locales/` | Arayüz metinleri: `en`, `az`, `ru`, `tr` |
| `tests/` | Benzetim testleri |
| `screenshots/` | Thunderbird ekran görüntüleri ve bunlardan [`../scripts/readme-art.cjs`](../scripts/readme-art.cjs) ile hazırlanan README görselleri |
</details>

## Dil ekleme

1. `locales/en.json` dosyasını `locales/<kod>.json` olarak kopyala ve değerleri çevir. `{n}` yer tutucusunu koru.
2. Dili `addon/pane.js` dosyasındaki `languageNames` listesine ekle.
3. `node build.cjs` komutunu çalıştır; eksik bir anahtar varsa derleme hata vererek durur.

## Lisans

Thunderskins [MIT Lisansı](../LICENSE) ile dağıtılır. Material simgeleri Google Material Symbols'tan uyarlanmıştır ve Apache 2.0 lisansı altındadır: [theme/icons/NOTICE.md](theme/icons/NOTICE.md).

Thunderskins bağımsız bir projedir; MZLA Technologies veya Google ile bağlantısı yoktur.
