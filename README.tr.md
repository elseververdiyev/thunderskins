[English](README.md) · [Azərbaycanca](README.az.md) · [Русский](README.ru.md) · **Türkçe**

# Thunderskins

Thunderbird için tasarım temaları ve e-posta araçları, hepsi tek bir eklentide. İlk tema **Material**; başka stiller de eklenecek.

![Thunderskins Material teması, açık mod](docs/screenshots/inbox-tr.png)

![Thunderskins Material teması, koyu mod](docs/screenshots/dark-en.png)

## Özellikler

- **Material teması**: posta, takvim, adres defteri, ileti yazma ve ayarlar pencereleri için. Thunderbird'ün açık ve koyu moduna uyar; tema düğmesiyle elle de değiştirilebilir.
- **Gelen kutusu kategorileri**: ileti listesinin üstünde Tümü, Birincil, Tanıtımlar, Sosyal ve Güncellemeler sekmeleri.
- **İleti araçları**: durum etiketleri (Acil, Bekliyor, Tamamlandı, İş), sabitleme, erteleme, okuma görünümü ve şablonlu hızlı yanıt.
- İleti listesinde **kişi fotoğrafları**.
- **Gönderimi geri alma ve zamanlı gönderim**: geri sayım penceresinde gönderimi iptal edebilir, duraklatabilir veya zamanlayabilirsiniz.
- **Dört dil**: İngilizce, Azerbaycan Türkçesi, Rusça ve Türkçe.

## Kurulum

Thunderbird 162 veya daha yeni bir sürüm gerekir.

1. [Son sürümden](../../releases/latest) `Thunderskins.xpi` dosyasını indirin.
2. Thunderbird'de **Eklentiler ve Temalar** sayfasını açın (`Ctrl+Shift+A`), dişli simgesine tıklayın ve **Dosyadan Eklenti Yükle…** seçeneğini seçin.
3. Dosyayı seçin, izinleri onaylayın ve Thunderbird'ü yeniden başlatın.

Daha önce Material Mail kullandıysanız, Thunderskins onu güncelleme olarak değiştirir. Ayrı *Material Inbox Tabs* ve *Material Contact Photos* eklentilerini kaldırın; `userChrome.css` dosyasına temayı eklediyseniz o satırı da silin.

## Dil

Eklenti varsayılan olarak Thunderbird'ün dilini kullanır. Değiştirmek için ileti listesi başlığındaki 🌐 menüsünü açın, dili seçin ve Thunderbird'ü yeniden başlatın. Thunderbird'ün kendi menüleri Thunderbird'ün dilinde kalır.

## Kaynaktan derleme

Node.js 22.2 veya daha yeni bir sürüm gerekir; ek paket kurmanız gerekmez.

```sh
node build.cjs            # Material temasıyla dist/Thunderskins.xpi oluşturur
node build.cjs <tema>     # themes/<tema>/ klasöründeki temayla derler
```

Derleme, tüm dil dosyalarında aynı anahtarların bulunduğunu ve eklenti betiklerinin birlikte yüklenebildiğini denetler.

Testler, [`playwright-core`](https://www.npmjs.com/package/playwright-core) ile Chromium'da Thunderbird panelinin bir benzetimini çalıştırır:

```sh
node build.cjs
node tests/pane.test.cjs   # panel, kategoriler, okuma görünümü, ileti yazma
node tests/send.test.cjs   # gönderimi geri alma ve zamanlama
```

`playwright-core` başka bir yerde kuruluysa, klasörünü `PLAYWRIGHT_PATH` değişkenine yazın.

## Proje yapısı

| Klasör | İçerik |
| --- | --- |
| `addon/` | Eklenti kodu: manifest, arka plan betikleri, Experiment API'leri |
| `themes/material/` | Material temasının stil dosyaları ve simgeleri |
| `locales/` | Arayüz metinleri: `en`, `az`, `ru`, `tr` |
| `tests/` | Benzetim testleri |
| `docs/screenshots/` | README görselleri |

## Tema ekleme

1. `themes/<ad>/index.css` dosyasını oluşturun. Bu dosya aynı klasördeki diğer dosyaları `@import` ile ekleyebilir ve `themes/<ad>/icons/` içindeki simgeleri `url("icons/<dosya>.svg")` olarak kullanabilir.
2. `node build.cjs <ad>` komutunu çalıştırın ve `dist/Thunderskins.xpi` dosyasını kurun.

## Dil ekleme

1. `locales/en.json` dosyasını `locales/<kod>.json` olarak kopyalayın ve değerleri çevirin. `{n}` yer tutucusunu koruyun.
2. Dili `addon/pane.js` dosyasındaki `languageNames` listesine ekleyin.
3. `node build.cjs` komutunu çalıştırın; eksik bir anahtar varsa derleme hata vererek durur.

## Lisans

Thunderskins [MIT Lisansı](LICENSE) ile dağıtılır. Material simgeleri Google Material Symbols'tan uyarlanmıştır ve Apache 2.0 lisansı altındadır: [themes/material/icons/NOTICE.md](themes/material/icons/NOTICE.md).

Thunderskins bağımsız bir projedir; MZLA Technologies veya Google ile bağlantısı yoktur.
