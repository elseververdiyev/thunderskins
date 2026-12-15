[English](README.md) · **Azərbaycanca** · [Русский](README.ru.md) · [Türkçe](README.tr.md)

# Thunderskins

Thunderbird üçün dizayn görünüşləri toplusu. Hər görünüş ayrıca əlavədir: öz qovluğu, öz README-si və öz buraxılışı var.

## Görünüşlər

| Görünüş | Təsvir |
| --- | --- |
| [**Material**](material/README.az.md)<br><img src="material/screenshots/inbox-az.png" width="360" alt="Material görünüşü"> | Açıq və tünd rejimli Material Design teması. İçində gələn məktubların kateqoriyaları, kontakt şəkilləri, məktub alətləri və göndərməni geri alma var. Azərbaycan, ingilis, rus və türk dillərində. |

Zamanla yeni görünüşlər əlavə olunacaq.

## Quraşdırma

İstədiyiniz görünüşün `.xpi` faylını [Buraxılışlar](https://github.com/elseververdiyev/thunderskins/releases) səhifəsindən yükləyin. Thunderbird-də **Əlavələr və Temalar** bölməsini açın (`Ctrl+Shift+A`), dişli ikonuna basın, **Əlavəni fayldan quraşdır…** seçin və Thunderbird-i yenidən başladın. Eyni anda yalnız bir görünüş quraşdırın.

## Repo-nun quruluşu

```
material/     Material görünüşü: əlavənin kodu, tema, tərcümələr, testlər, şəkillər
LICENSE       Bütün repo üçün MIT lisenziyası
```

## Yeni görünüş əlavə etmək

1. `material/` qovluğunun yanında yeni qovluq yaradın, məsələn `classic/`.
2. Ona ayrıca əlavə ID-si, `build.cjs` və README verin. Ən tez yol `material/` qovluğunu kopyalamaqdır.
3. Yeni görünüşü yuxarıdakı cədvələ əlavə edin.

## Lisenziya

[MIT](LICENSE). Bəzi görünüşlərdə başqa müəlliflərin faylları var, onların lisenziyası həmin görünüşün qovluğundakı NOTICE faylında yazılıb.

Thunderskins müstəqil layihədir, MZLA Technologies ilə əlaqəsi yoxdur.
