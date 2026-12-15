<p align="center">
  <img src="docs/images/hero-tr.png" alt="Thunderskins: Thunderbird için tasarım skinleri" width="100%">
</p>

<p align="center">
  <a href="https://github.com/elseververdiyev/thunderskins/releases/latest"><img alt="İndir" src="https://img.shields.io/badge/%C4%B0ndir-.xpi-0b57d0?style=for-the-badge"></a>
  <img alt="Thunderbird 162+" src="https://img.shields.io/badge/Thunderbird-162%2B-062e6f?style=for-the-badge">
  <img alt="Material 3.2.0" src="https://img.shields.io/badge/Material-3.2.0-0842a0?style=for-the-badge">
  <a href="LICENSE"><img alt="MIT lisansı" src="https://img.shields.io/badge/Lisans-MIT-5e6472?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.az.md">🇦🇿 Azərbaycanca</a> · <a href="README.ru.md">🇷🇺 Русский</a> · 🇹🇷 <b>Türkçe</b>
</p>

# Thunderskins

**Thunderbird için tasarım skinleri. Her skin tek bir eklentidir: Thunderbird'ün görünümünü değiştirir ve web postasından alıştığın araçları getirir.**

`.xpi` dosyasını kur, Thunderbird'ü yeniden başlat: posta, takvim, adres defteri ve ileti yazma pencereleri yeni bir görünüm kazanır. `userChrome.css` yok, elle ayar yok.

## Neden?

| Normal Thunderbird | Thunderskins Material ile |
|---|---|
| Tüm iletiler tek uzun bir listede | Listenin üstünde **Tümü, Birincil, Tanıtımlar, Sosyal, Güncellemeler** sekmeleri |
| Gri satırlar, yüz yok | Adres defterinden **kişi fotoğrafları** veya baş harfler içeren kartlar |
| Gönderdin, gitti: yazım hatası da onunla | Geri sayım: iletiyi **iptal et, duraklat veya zamanla** |
| Sadece etiket ve yıldız | **Durum etiketleri**, sabitleme, erteleme ve şablonlu hızlı yanıtlar |
| Thunderbird'ün varsayılan görünümü | Açık ve koyu moda uyan **Material Design** |

## Skinler

### Material

Açık ve koyu modlu Material Design teması. İçinde gelen kutusu kategorileri, kişi fotoğrafları, ileti araçları ve gönderimi geri alma var. İngilizce, Azerbaycanca, Rusça ve Türkçe.

**[Ayrıntılar →](material/README.tr.md)** · **[Thunderskins-Material.xpi indir](https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi)**

<table>
<tr>
<td width="50%"><img src="material/screenshots/framed-light.png" alt="Material skini, açık mod"></td>
<td width="50%"><img src="material/screenshots/framed-dark.png" alt="Material skini, koyu mod"></td>
</tr>
<tr>
<td align="center"><b>Açık</b></td>
<td align="center"><b>Koyu</b></td>
</tr>
</table>

> Zamanla yeni skinler eklenecek. Her birinin kendi klasörü, README'si ve sürümü olacak.

## Kurulum

Thunderbird 162 veya daha yeni bir sürüm gerekir.

1. [**Releases**](https://github.com/elseververdiyev/thunderskins/releases/latest) sayfasından skinin `.xpi` dosyasını indir.
2. Thunderbird'de **Eklentiler ve Temalar** bölümünü aç (`Ctrl+Shift+A`).
3. ⚙️ dişli simgesine tıkla ve **Dosyadan Eklenti Yükle…** seç.
4. Dosyayı seç, izinleri onayla ve Thunderbird'ü yeniden başlat.

Aynı anda tek skin kur.

<details>
<summary>Nasıl güncellenir?</summary>

Yeni `.xpi` dosyasını indir ve aynı şekilde kur. Thunderbird eski sürümü değiştirir, ayarların yerinde kalır.
</details>

## Gizlilik

- **Hiçbir veri toplanmaz ve hiçbir yere gönderilmez.** Analitik, izleme ve reklam yok.
- Eklentiler kendi başına hiçbir ağ isteği göndermez. Ayarlar Thunderbird profilinde kalır.
- Kişi fotoğrafları yerel adres defterinden alınır.

## Depo yapısı

| Yol | İçerik |
|---|---|
| [`material/`](material/) | Material skini: eklenti kodu, tema, çeviriler, testler, ekran görüntüleri |
| `docs/images/` | Bu README için görseller |
| `scripts/readme-art.cjs` | README görsellerini ekran görüntülerinden hazırlar (Playwright) |
| `LICENSE` | Tüm depo için MIT lisansı |

## Skin eklemek

1. `material/` klasörünün yanında yeni bir klasör oluştur, örneğin `classic/`.
2. Ona ayrı bir eklenti kimliği, `build.cjs` ve README ver. En hızlı yol `material/` klasörünü kopyalamaktır.
3. Onu yukarıdaki **Skinler** bölümüne ekle.

## Öneri ve hatalar

Bir hata buldun veya yeni bir skin mi istiyorsun? [Issue aç](https://github.com/elseververdiyev/thunderskins/issues).

## Yazar

**Elsevar Verdiyev**

[![GitHub](https://img.shields.io/badge/GitHub-elseververdiyev-181717?style=flat-square&logo=github)](https://github.com/elseververdiyev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-elseververdiyev-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/elseververdiyev/)

Diğer projeler: [**Manatla**](https://github.com/elseververdiyev/Manatla) ve [**Bazarla**](https://github.com/elseververdiyev/Bazarla).

## Lisans

[MIT](LICENSE) © Elsevar Verdiyev. Bazı skinler üçüncü taraf materyaller içerir; her skin klasöründeki bildirim dosyalarına bak.

Thunderskins bağımsız bir projedir ve MZLA Technologies ile bağlantılı değildir.
