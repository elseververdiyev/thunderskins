**English** · [Azərbaycanca](README.az.md) · [Русский](README.ru.md) · [Türkçe](README.tr.md)

# Thunderskins

A collection of design skins for Thunderbird. Each skin is a separate add-on in its own folder, with its own README and release.

## Skins

| Skin | Description |
| --- | --- |
| [**Material**](material/README.md)<br><img src="material/screenshots/inbox-en.png" width="360" alt="Material skin"> | Material Design theme in light and dark mode, with inbox categories, contact photos, message tools and undo send. English, Azerbaijani, Russian, Turkish. |

More skins will be added over time.

## Install

Download the `.xpi` of a skin from [Releases](https://github.com/elseververdiyev/thunderskins/releases). In Thunderbird open **Add-ons and Themes** (`Ctrl+Shift+A`), click the gear icon, choose **Install Add-on From File…** and restart Thunderbird. Install one skin at a time.

## Repository layout

```
material/     Material skin: add-on code, theme, translations, tests, screenshots
LICENSE       MIT License for the whole repository
```

## Add a skin

1. Create a new folder next to `material/`, for example `classic/`.
2. Give it its own add-on ID, `build.cjs` and README. Copying `material/` is the quickest start.
3. Link it in the table above.

## License

[MIT](LICENSE). Some skins include third-party assets; see the notice files inside each skin folder.

Thunderskins is an independent project and is not affiliated with MZLA Technologies.
