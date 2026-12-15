<p align="center">
  <img src="docs/images/hero-az.png" alt="Thunderskins: Thunderbird üçün dizayn skinləri" width="100%">
</p>

<p align="center">
  <a href="https://github.com/elseververdiyev/thunderskins/releases/latest"><img alt="Yüklə" src="https://img.shields.io/badge/Y%C3%BCkl%C9%99-.xpi-0b57d0?style=for-the-badge"></a>
  <img alt="Thunderbird 162+" src="https://img.shields.io/badge/Thunderbird-162%2B-062e6f?style=for-the-badge">
  <img alt="Material 3.2.0" src="https://img.shields.io/badge/Material-3.2.0-0842a0?style=for-the-badge">
  <a href="LICENSE"><img alt="MIT lisenziya" src="https://img.shields.io/badge/Lisenziya-MIT-5e6472?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="README.md">🇬🇧 English</a> · 🇦🇿 <b>Azərbaycanca</b> · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.tr.md">🇹🇷 Türkçe</a>
</p>

# Thunderskins

**Thunderbird üçün dizayn skinləri. Hər skin bir əlavədir: Thunderbird-in görünüşünü dəyişir və veb-poçtdan tanıdığın alətləri gətirir.**

`.xpi` faylını quraşdır, Thunderbird-i yenidən başlat: poçt, təqvim, ünvan kitabçası və məktub yazma pəncərələri yeni görünüş alır. `userChrome.css` yox, əl ilə ayar yox.

## Niyə lazımdır?

| Adi Thunderbird | Thunderskins Material ilə |
|---|---|
| Bütün məktublar bir uzun siyahıda | Siyahının üstündə **Hamısı, Əsas, Reklamlar, Sosial, Yeniliklər** tabları |
| Boz sətirlər, üz yoxdur | Ünvan kitabçasından **kontakt şəkilləri** və ya baş hərflər olan kartlar |
| Göndərdin, getdi: səhv də onunla gedir | Geri sayım: məktubu **ləğv et, dayandır və ya vaxtını təyin et** |
| Yalnız etiket və ulduz | **Status etiketləri**, sabitləmə, təxirə salma, şablonlarla sürətli cavab |
| Thunderbird-in standart görünüşü | Açıq və tünd rejimə uyğunlaşan **Material Design** |

## Skinlər

### Material

Açıq və tünd rejimli Material Design teması. İçində gələn qutusu kateqoriyaları, kontakt şəkilləri, məktub alətləri və göndərməni geri alma var. Azərbaycan, ingilis, rus və türk dillərində.

**[Ətraflı →](material/README.az.md)** · **[Thunderskins-Material.xpi yüklə](https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi)**

<table>
<tr>
<td width="50%"><img src="material/screenshots/framed-light.png" alt="Material skini, açıq rejim"></td>
<td width="50%"><img src="material/screenshots/framed-dark.png" alt="Material skini, tünd rejim"></td>
</tr>
<tr>
<td align="center"><b>Açıq</b></td>
<td align="center"><b>Tünd</b></td>
</tr>
</table>

> Zamanla yeni skinlər əlavə olunacaq. Hər birinin öz qovluğu, README-si və buraxılışı olacaq.

## Quraşdırma

Thunderbird 162 və ya daha yeni versiya lazımdır.

1. [**Releases**](https://github.com/elseververdiyev/thunderskins/releases/latest) səhifəsindən skinin `.xpi` faylını yüklə.
2. Thunderbird-də **Əlavələr və Temalar** bölməsini aç (`Ctrl+Shift+A`).
3. ⚙️ dişli ikonuna bas və **Əlavəni fayldan quraşdır…** seç.
4. Faylı seç, icazələri təsdiqlə və Thunderbird-i yenidən başlat.

Eyni anda bir skin quraşdır.

<details>
<summary>Yeniləmək necə olur?</summary>

Yeni `.xpi` faylını yüklə və eyni qaydada quraşdır. Thunderbird köhnə versiyanı əvəz edir, ayarların yerində qalır.
</details>

## Məxfilik

- **Heç bir məlumat toplanmır və heç yerə göndərilmir.** Analitika, izləmə və reklam yoxdur.
- Əlavələr özləri heç bir şəbəkə sorğusu göndərmir. Ayarlar Thunderbird profilində qalır.
- Kontakt şəkilləri yerli ünvan kitabçasından götürülür.

## Repozitoriyanın quruluşu

| Yol | Nə var |
|---|---|
| [`material/`](material/) | Material skini: əlavənin kodu, tema, tərcümələr, testlər, ekran görüntüləri |
| `docs/images/` | Bu README üçün şəkillər |
| `scripts/readme-art.cjs` | README şəkillərini ekran görüntülərindən hazırlayır (Playwright) |
| `LICENSE` | Bütün repozitoriya üçün MIT lisenziyası |

## Yeni skin əlavə etmək

1. `material/` qovluğunun yanında yeni qovluq yarat, məsələn `classic/`.
2. Ona ayrıca əlavə ID-si, `build.cjs` və README ver. Ən tez yol `material/` qovluğunu köçürməkdir.
3. Onu yuxarıdakı **Skinlər** bölməsinə əlavə et.

## Təklif və xətalar

Xəta tapdın və ya yeni skin istəyirsən? [Issue aç](https://github.com/elseververdiyev/thunderskins/issues), birlikdə baxaq.

## Müəllif

**Elsevar Verdiyev**

[![GitHub](https://img.shields.io/badge/GitHub-elseververdiyev-181717?style=flat-square&logo=github)](https://github.com/elseververdiyev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-elseververdiyev-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/elseververdiyev/)

Digər layihələr: [**Manatla**](https://github.com/elseververdiyev/Manatla) və [**Bazarla**](https://github.com/elseververdiyev/Bazarla).

## Lisenziya

[MIT](LICENSE) © Elsevar Verdiyev. Bəzi skinlərdə üçüncü tərəf materialları var; hər skin qovluğundakı bildiriş fayllarına bax.

Thunderskins müstəqil layihədir və MZLA Technologies ilə əlaqəli deyil.
