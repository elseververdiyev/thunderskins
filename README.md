<p align="center">
  <img src="docs/images/hero.png" alt="Thunderskins: design skins for Thunderbird" width="100%">
</p>

<p align="center">
  <a href="https://github.com/elseververdiyev/thunderskins/releases/latest"><img alt="Download" src="https://img.shields.io/badge/Download-.xpi-0b57d0?style=for-the-badge"></a>
  <img alt="Thunderbird 162+" src="https://img.shields.io/badge/Thunderbird-162%2B-062e6f?style=for-the-badge">
  <img alt="Material 3.2.0" src="https://img.shields.io/badge/Material-3.2.0-0842a0?style=for-the-badge">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/License-MIT-5e6472?style=for-the-badge"></a>
</p>

<p align="center">
  🇬🇧 <b>English</b> · <a href="README.az.md">🇦🇿 Azərbaycanca</a> · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.tr.md">🇹🇷 Türkçe</a>
</p>

# Thunderskins

**Design skins for Thunderbird. Each skin is one add-on that changes how Thunderbird looks and adds the inbox tools you miss from webmail.**

Install the `.xpi`, restart Thunderbird, and the mail, calendar, address book and compose windows get a new look. No `userChrome.css`, no manual setup.

## Why?

| Thunderbird as it is | With Thunderskins Material |
|---|---|
| One long list of every message | **All, Primary, Promotions, Social, Updates** tabs above the list |
| Grey rows, no faces | Cards with **contact photos** from your address book, or initials |
| Sent is sent: a typo goes out with it | A countdown to **cancel, pause or schedule** the message |
| Tags and stars only | **Status labels**, pinning, snoozing and quick replies with templates |
| The default Thunderbird look | **Material Design** that follows light and dark mode |

## Skins

### Material

A Material Design theme in light and dark mode, together with inbox categories, contact photos, message tools and undo send. In English, Azerbaijani, Russian and Turkish.

**[Read more →](material/README.md)** · **[Download Thunderskins-Material.xpi](https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi)**

<table>
<tr>
<td width="50%"><img src="material/screenshots/framed-light.png" alt="Material skin, light mode"></td>
<td width="50%"><img src="material/screenshots/framed-dark.png" alt="Material skin, dark mode"></td>
</tr>
<tr>
<td align="center"><b>Light</b></td>
<td align="center"><b>Dark</b></td>
</tr>
</table>

> More skins will be added over time. Each one gets its own folder, README and release.

## Install

Requires Thunderbird 162 or newer.

1. Download the `.xpi` of a skin from [**Releases**](https://github.com/elseververdiyev/thunderskins/releases/latest).
2. In Thunderbird open **Add-ons and Themes** (`Ctrl+Shift+A`).
3. Click the ⚙️ gear icon and choose **Install Add-on From File…**.
4. Select the file, confirm the permissions and restart Thunderbird.

Install one skin at a time.

<details>
<summary>How do I update?</summary>

Download the new `.xpi` and install it the same way. Thunderbird replaces the old version; your settings stay.
</details>

## Privacy

- **Nothing is collected or sent anywhere.** No analytics, no tracking, no ads.
- The add-ons make no network requests of their own. Settings stay in your Thunderbird profile.
- Contact photos come from your local address book.

## Repository layout

| Path | Contents |
|---|---|
| [`material/`](material/) | Material skin: add-on code, theme, translations, tests, screenshots |
| `docs/images/` | Images for this README |
| `scripts/readme-art.cjs` | Draws the README images from the screenshots (Playwright) |
| `LICENSE` | MIT License for the whole repository |

## Add a skin

1. Create a new folder next to `material/`, for example `classic/`.
2. Give it its own add-on ID, `build.cjs` and README. Copying `material/` is the quickest start.
3. Add it to the **Skins** section above.

## Ideas and bugs

Found a bug or want a new skin? [Open an issue](https://github.com/elseververdiyev/thunderskins/issues).

## Author

**Elsevar Verdiyev**

[![GitHub](https://img.shields.io/badge/GitHub-elseververdiyev-181717?style=flat-square&logo=github)](https://github.com/elseververdiyev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-elseververdiyev-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/elseververdiyev/)

Other projects: [**Manatla**](https://github.com/elseververdiyev/Manatla) and [**Bazarla**](https://github.com/elseververdiyev/Bazarla).

## License

[MIT](LICENSE) © Elsevar Verdiyev. Some skins include third-party assets; see the notice files inside each skin folder.

Thunderskins is an independent project and is not affiliated with MZLA Technologies.
