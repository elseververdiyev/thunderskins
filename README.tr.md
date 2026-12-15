[English](README.md) · [Azərbaycanca](README.az.md) · [Русский](README.ru.md) · **Türkçe**

# Thunderskins

Thunderbird için tasarım görünümleri koleksiyonu. Her görünüm, kendi klasöründe, kendi README'si ve sürümüyle ayrı bir eklentidir.

## Görünümler

| Görünüm | Açıklama |
| --- | --- |
| [**Material**](material/README.tr.md)<br><img src="material/screenshots/inbox-tr.png" width="360" alt="Material görünümü"> | Açık ve koyu modlu Material Design teması; gelen kutusu kategorileri, kişi fotoğrafları, ileti araçları ve gönderimi geri alma ile. İngilizce, Azerbaycan Türkçesi, Rusça, Türkçe. |

Zamanla yeni görünümler eklenecek.

## Kurulum

İstediğiniz görünümün `.xpi` dosyasını [Releases](https://github.com/elseververdiyev/thunderskins/releases) sayfasından indirin. Thunderbird'de **Eklentiler ve Temalar** sayfasını açın (`Ctrl+Shift+A`), dişli simgesine tıklayın, **Dosyadan Eklenti Yükle…** seçeneğini seçin ve Thunderbird'ü yeniden başlatın. Aynı anda yalnızca bir görünüm kurun.

## Depo yapısı

```
material/     Material görünümü: eklenti kodu, tema, çeviriler, testler, ekran görüntüleri
LICENSE       Tüm depo için MIT Lisansı
```

## Görünüm ekleme

1. `material/` klasörünün yanında yeni bir klasör oluşturun, örneğin `classic/`.
2. Ona ayrı bir eklenti kimliği, `build.cjs` ve README verin. En hızlı başlangıç `material/` klasörünü kopyalamaktır.
3. Yeni görünümü yukarıdaki tabloya ekleyin.

## Lisans

[MIT](LICENSE). Bazı görünümler üçüncü taraf dosyalar içerir; ayrıntılar görünüm klasöründeki NOTICE dosyalarındadır.

Thunderskins bağımsız bir projedir; MZLA Technologies ile bağlantısı yoktur.
