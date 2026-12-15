<p align="left"><a href="../README.az.md">← Thunderskins</a></p>

<p align="center">
  <img src="screenshots/framed-light.png" alt="Thunderbird-də Thunderskins Material, açıq rejim" width="100%">
</p>

<p align="center">
  <a href="https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi"><img alt="Yüklə" src="https://img.shields.io/badge/Y%C3%BCkl%C9%99-.xpi-0b57d0?style=for-the-badge"></a>
  <img alt="Thunderbird 162+" src="https://img.shields.io/badge/Thunderbird-162%2B-062e6f?style=for-the-badge">
  <img alt="Versiya 3.2.0" src="https://img.shields.io/badge/Versiya-3.2.0-0842a0?style=for-the-badge">
  <a href="../LICENSE"><img alt="MIT lisenziya" src="https://img.shields.io/badge/Lisenziya-MIT-5e6472?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="README.md">🇬🇧 English</a> · 🇦🇿 <b>Azərbaycanca</b> · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.tr.md">🇹🇷 Türkçe</a>
</p>

# Thunderskins Material

**Thunderbird üçün Material Design görünüşü və veb-poçtdan tanıdığın alətlər: kateqoriyalar, kontakt şəkilləri, status etiketləri və göndərməni geri alma. Hamısı bir əlavədə.**

## Açıq və tünd

Tema Thunderbird-in açıq və tünd rejiminə uyğunlaşır. Məktub siyahısının başlığındakı 🌙 düyməsi ilə əl ilə də dəyişmək olar.

<table>
<tr>
<td width="50%"><img src="screenshots/framed-light.png" alt="Açıq rejim"></td>
<td width="50%"><img src="screenshots/framed-dark.png" alt="Tünd rejim"></td>
</tr>
<tr>
<td align="center"><b>Açıq</b></td>
<td align="center"><b>Tünd</b></td>
</tr>
</table>

## İmkanlar

| | İmkan | Necə işləyir |
|---|---|---|
| 🎨 | **Material teması** | Poçt, təqvim, ünvan kitabçası, məktub yazma və ayarlar pəncərələri, açıq və tünd rejimdə |
| 🗂️ | **Kateqoriyalar** | Məktub siyahısının üstündə **Hamısı, Əsas, Reklamlar, Sosial** və **Yeniliklər** tabları |
| 🏷️ | **Status etiketləri** | Təcili, Gözləyir, Tamamlandı və İş |
| 📌 | **Sabitləmə və təxirə salma** | Məktubu siyahının başına sabitlə və ya sonraya saxla |
| 📖 | **Oxuma görünüşü** | Məktubu elə siyahının içində aç, lazım olsa tam enə genişləndir |
| ⚡ | **Sürətli cavab** | Məktub siyahısından cavab yaz, hazır şablonlarla |
| 🖼️ | **Kontakt şəkilləri** | Ünvan kitabçasındakı şəkillər məktub siyahısında; şəkil yoxdursa, baş hərflər |
| ↩️ | **Göndərməni geri alma** | Geri sayım pəncərəsində göndərişi ləğv et, dayandır və ya vaxtını təyin et |
| 🌐 | **Dörd dil** | Azərbaycan, ingilis, rus və türk |

## Dörd dil

<p align="center"><img src="screenshots/languages.png" alt="Kateqoriya tabları ingilis, Azərbaycan, rus və türk dillərində" width="100%"></p>

Əlavə Thunderbird-in dilini götürür. Dili dəyişmək üçün məktub siyahısının başlığındakı 🌐 menyusunu aç, dili seç və Thunderbird-i yenidən başlat. Thunderbird-in öz menyuları Thunderbird-in dilində qalır.

> Ekran görüntüləri türkcə interfeysli Thunderbird-də çəkilib, ona görə Thunderbird-in öz yazıları (qovluq adları, axtarış, sürətli süzgəc) türkcədir. Əlavənin yazıları 🌐 menyusunda seçilən dildədir.

## Quraşdırma

Thunderbird 162 və ya daha yeni versiya lazımdır.

1. Son buraxılışdan [**Thunderskins-Material.xpi**](https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi) faylını yüklə.
2. Thunderbird-də **Əlavələr və Temalar** bölməsini aç (`Ctrl+Shift+A`).
3. ⚙️ dişli ikonuna bas və **Əlavəni fayldan quraşdır…** seç.
4. Faylı seç, icazələri təsdiqlə və Thunderbird-i yenidən başlat.

<details>
<summary>Əvvəl Material Mail işlədirdin?</summary>

Thunderskins Material Mail-i yeniləmə kimi əvəz edir. Ayrıca *Material Inbox Tabs* və *Material Contact Photos* əlavələrini sil. `userChrome.css`-ə temanı əlavə etmisənsə, o sətri də sil.
</details>

## Məxfilik

- **Heç bir məlumat toplanmır və heç yerə göndərilmir.** Analitika, izləmə və reklam yoxdur.
- Əlavə özü heç bir şəbəkə sorğusu göndərmir. Ayarlar Thunderbird profilində qalır.
- Kontakt şəkilləri yerli ünvan kitabçasından götürülür.

## Mənbədən yığmaq

Node.js 22.2 və ya daha yeni versiya lazımdır. Əlavə paket quraşdırmaq lazım deyil.

```sh
cd material
node build.cjs            # Material teması ilə dist/Thunderskins-Material.xpi yaradır
```

Build bütün dil fayllarında eyni açarların olduğunu və əlavə skriptlərinin birlikdə yükləndiyini yoxlayır.

Testlər [`playwright-core`](https://www.npmjs.com/package/playwright-core) vasitəsilə Chromium-da Thunderbird panelini simulyasiya edir:

```sh
node build.cjs
node tests/pane.test.cjs   # panel, kateqoriyalar, oxuma görünüşü, məktub yazma
node tests/send.test.cjs   # göndərməni geri alma və planlaşdırma
```

`playwright-core` başqa yerdə quraşdırılıbsa, `PLAYWRIGHT_PATH` dəyişəninə onun qovluğunu yaz.

<details>
<summary>Layihənin quruluşu</summary>

| Qovluq | Məzmun |
| --- | --- |
| `addon/` | Əlavənin kodu: manifest, fon skriptləri, Experiment API-lər |
| `theme/` | Material temasının üslub faylları və ikonları |
| `locales/` | İnterfeys mətnləri: `en`, `az`, `ru`, `tr` |
| `tests/` | Simulyasiya testləri |
| `screenshots/` | Thunderbird ekran görüntüləri və onlardan [`../scripts/readme-art.cjs`](../scripts/readme-art.cjs) ilə hazırlanan README şəkilləri |
</details>

## Yeni dil əlavə etmək

1. `locales/en.json` faylını `locales/<kod>.json` adı ilə kopyala və dəyərləri tərcümə et. `{n}` yer tutucusunu saxla.
2. Dili `addon/pane.js` faylındakı `languageNames` siyahısına əlavə et.
3. `node build.cjs` işə sal. Hər hansı açar çatışmırsa, build xəta ilə dayanır.

## Lisenziya

Thunderskins [MIT lisenziyası](../LICENSE) ilə yayılır. Material ikonları Google Material Symbols əsasında hazırlanıb və Apache License 2.0 lisenziyasındadır: [theme/icons/NOTICE.md](theme/icons/NOTICE.md).

Thunderskins müstəqil layihədir, MZLA Technologies və ya Google ilə əlaqəsi yoxdur.
