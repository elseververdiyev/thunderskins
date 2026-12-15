[English](README.md) · **Azərbaycanca** · [Русский](README.ru.md) · [Türkçe](README.tr.md)

# Thunderskins

Thunderbird üçün dizayn temaları və poçt alətləri, hamısı bir əlavədə. İlk tema **Material**-dır, sonra başqa üslublar da əlavə olunacaq.

![Thunderskins Material teması, açıq rejim](docs/screenshots/inbox-az.png)

![Thunderskins Material teması, tünd rejim](docs/screenshots/dark-en.png)

## İmkanlar

- **Material teması**: poçt, təqvim, ünvan kitabçası, məktub yazma və ayarlar pəncərələri üçün. Thunderbird-in açıq və tünd rejiminə uyğunlaşır, tema düyməsi ilə əl ilə də dəyişmək olar.
- **Gələn məktubların kateqoriyaları**: siyahının üstündə Hamısı, Əsas, Reklamlar, Sosial və Yeniliklər tabları.
- **Məktub alətləri**: status etiketləri (Təcili, Gözləyir, Tamamlandı, İş), sabitləmə, təxirə salma, oxuma görünüşü və şablonlarla sürətli cavab.
- **Kontakt şəkilləri** məktub siyahısında.
- **Göndərməni geri alma və planlı göndəriş**: geri sayım pəncərəsində göndərişi ləğv etmək, dayandırmaq və ya vaxtını təyin etmək olur.
- **Dörd dil**: Azərbaycan, ingilis, rus və türk.

## Quraşdırma

Thunderbird 162 və ya daha yeni versiya lazımdır.

1. [Son buraxılışdan](../../releases/latest) `Thunderskins.xpi` faylını yükləyin.
2. Thunderbird-də **Əlavələr və Temalar** bölməsini açın (`Ctrl+Shift+A`), dişli ikonuna basın və **Əlavəni fayldan quraşdır…** seçin.
3. Faylı seçin, icazələri təsdiqləyin və Thunderbird-i yenidən başladın.

Əvvəl Material Mail işlədirdinizsə, Thunderskins onu yeniləmə kimi əvəz edir. Ayrıca *Material Inbox Tabs* və *Material Contact Photos* əlavələrini silin. `userChrome.css`-ə temanı əlavə etmisinizsə, o sətri də silin.

## Dil

Əlavə Thunderbird-in dilini götürür. Dili dəyişmək üçün məktub siyahısının başlığındakı 🌐 menyusunu açın, dili seçin və Thunderbird-i yenidən başladın. Thunderbird-in öz menyuları Thunderbird-in dilində qalır.

## Mənbədən yığmaq

Node.js 22.2 və ya daha yeni versiya lazımdır. Əlavə paket quraşdırmaq lazım deyil.

```sh
node build.cjs            # Material teması ilə dist/Thunderskins.xpi yaradır
node build.cjs <tema>     # themes/<tema>/ qovluğundakı tema ilə yığır
```

Build bütün dil fayllarında eyni açarların olduğunu və əlavə skriptlərinin birlikdə yükləndiyini yoxlayır.

Testlər [`playwright-core`](https://www.npmjs.com/package/playwright-core) vasitəsilə Chromium-da Thunderbird panelini simulyasiya edir:

```sh
node build.cjs
node tests/pane.test.cjs   # panel, kateqoriyalar, oxuma görünüşü, məktub yazma
node tests/send.test.cjs   # göndərməni geri alma və planlaşdırma
```

`playwright-core` başqa yerdə quraşdırılıbsa, `PLAYWRIGHT_PATH` dəyişəninə onun qovluğunu yazın.

## Layihənin quruluşu

| Qovluq | Məzmun |
| --- | --- |
| `addon/` | Əlavənin kodu: manifest, fon skriptləri, Experiment API-lər |
| `themes/material/` | Material temasının üslub faylları və ikonları |
| `locales/` | İnterfeys mətnləri: `en`, `az`, `ru`, `tr` |
| `tests/` | Simulyasiya testləri |
| `docs/screenshots/` | README-dəki şəkillər |

## Yeni tema əlavə etmək

1. `themes/<ad>/index.css` faylını yaradın. O, eyni qovluqdakı başqa faylları `@import` edə və `themes/<ad>/icons/` içindəki ikonları `url("icons/<fayl>.svg")` kimi işlədə bilər.
2. `node build.cjs <ad>` işə salın və `dist/Thunderskins.xpi` faylını quraşdırın.

## Yeni dil əlavə etmək

1. `locales/en.json` faylını `locales/<kod>.json` adı ilə kopyalayın və dəyərləri tərcümə edin. `{n}` yer tutucusunu saxlayın.
2. Dili `addon/pane.js` faylındakı `languageNames` siyahısına əlavə edin.
3. `node build.cjs` işə salın. Hər hansı açar çatışmırsa, build xəta ilə dayanır.

## Lisenziya

Thunderskins [MIT lisenziyası](LICENSE) ilə yayılır. Material ikonları Google Material Symbols əsasında hazırlanıb və Apache License 2.0 lisenziyasındadır: [themes/material/icons/NOTICE.md](themes/material/icons/NOTICE.md).

Thunderskins müstəqil layihədir, MZLA Technologies və ya Google ilə əlaqəsi yoxdur.
