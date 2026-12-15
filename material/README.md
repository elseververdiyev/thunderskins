<p align="left"><a href="../README.md">← Thunderskins</a></p>

<p align="center">
  <img src="screenshots/framed-light.png" alt="Thunderskins Material in Thunderbird, light mode" width="100%">
</p>

<p align="center">
  <a href="https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi"><img alt="Download" src="https://img.shields.io/badge/Download-.xpi-0b57d0?style=for-the-badge"></a>
  <img alt="Thunderbird 162+" src="https://img.shields.io/badge/Thunderbird-162%2B-062e6f?style=for-the-badge">
  <img alt="Version 3.2.0" src="https://img.shields.io/badge/Version-3.2.0-0842a0?style=for-the-badge">
  <a href="../LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/License-MIT-5e6472?style=for-the-badge"></a>
</p>

<p align="center">
  🇬🇧 <b>English</b> · <a href="README.az.md">🇦🇿 Azərbaycanca</a> · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.tr.md">🇹🇷 Türkçe</a>
</p>

# Thunderskins Material

**A Material Design look for Thunderbird, together with the inbox tools you know from webmail: categories, contact photos, status labels and undo send. All in one add-on.**

## Light and dark

The theme follows Thunderbird's light and dark mode. The 🌙 button in the message list header switches it by hand.

<table>
<tr>
<td width="50%"><img src="screenshots/framed-light.png" alt="Light mode"></td>
<td width="50%"><img src="screenshots/framed-dark.png" alt="Dark mode"></td>
</tr>
<tr>
<td align="center"><b>Light</b></td>
<td align="center"><b>Dark</b></td>
</tr>
</table>

## Features

| | Feature | How it works |
|---|---|---|
| 🎨 | **Material theme** | Mail, calendar, address book, compose and settings windows, in light and dark mode |
| 🗂️ | **Inbox categories** | **All, Primary, Promotions, Social** and **Updates** tabs above the message list |
| 🏷️ | **Status labels** | Urgent, Waiting, Done and Work |
| 📌 | **Pin and snooze** | Pin a message to the top of the list, or snooze it for later |
| 📖 | **Reading view** | Open a message right in the list, and expand it to full width |
| ⚡ | **Quick replies** | Reply from the message list, with saved templates |
| 🖼️ | **Contact photos** | Photos from your address book in the message list; initials when there is no photo |
| ↩️ | **Undo send** | A countdown window lets you cancel, pause or schedule an outgoing message |
| 🌐 | **Four languages** | English, Azerbaijani, Russian and Turkish |

## Four languages

<p align="center"><img src="screenshots/languages.png" alt="Inbox category tabs in English, Azerbaijani, Russian and Turkish" width="100%"></p>

The add-on uses Thunderbird's language by default. To change it, open the 🌐 menu in the message list header, pick a language and restart Thunderbird. Thunderbird's own menus keep Thunderbird's language.

> The screenshots were taken in Thunderbird with a Turkish interface, so Thunderbird's own labels (folder names, search, quick filter) are in Turkish. The add-on's labels follow the language picked in the 🌐 menu.

## Install

Requires Thunderbird 162 or newer.

1. Download [**Thunderskins-Material.xpi**](https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi) from the latest release.
2. In Thunderbird open **Add-ons and Themes** (`Ctrl+Shift+A`).
3. Click the ⚙️ gear icon and choose **Install Add-on From File…**.
4. Select the file, confirm the permissions and restart Thunderbird.

<details>
<summary>Coming from Material Mail?</summary>

Thunderskins replaces Material Mail as an update. Remove the separate *Material Inbox Tabs* and *Material Contact Photos* add-ons, and remove the theme import from `userChrome.css` if you added one.
</details>

## Privacy

- **Nothing is collected or sent anywhere.** No analytics, no tracking, no ads.
- The add-on makes no network requests of its own. Settings stay in your Thunderbird profile.
- Contact photos come from your local address book.

## Build from source

Requires Node.js 22.2 or newer; there are no dependencies to install.

```sh
cd material
node build.cjs            # builds dist/Thunderskins-Material.xpi with the Material theme
```

The build checks that every language file has the same keys and that the add-on scripts load together.

Tests run a simulated Thunderbird pane in Chromium through [`playwright-core`](https://www.npmjs.com/package/playwright-core):

```sh
node build.cjs
node tests/pane.test.cjs   # pane, categories, reading view, compose
node tests/send.test.cjs   # undo send and scheduling
```

If `playwright-core` is installed elsewhere, set `PLAYWRIGHT_PATH` to its folder.

<details>
<summary>Project layout</summary>

| Path | Contents |
| --- | --- |
| `addon/` | Add-on code: manifest, background scripts, Experiment APIs |
| `theme/` | Material theme stylesheets and icons |
| `locales/` | Interface strings: `en`, `az`, `ru`, `tr` |
| `tests/` | Simulation tests |
| `screenshots/` | Thunderbird screenshots and the framed README images made from them by [`../scripts/readme-art.cjs`](../scripts/readme-art.cjs) |
</details>

## Add a language

1. Copy `locales/en.json` to `locales/<code>.json` and translate the values. Keep the `{n}` placeholder.
2. Add the language to `languageNames` in `addon/pane.js`.
3. Run `node build.cjs`; it stops with an error if a key is missing.

## License

Thunderskins is released under the [MIT License](../LICENSE). The Material icons are adapted from Google Material Symbols under the Apache License 2.0; see [theme/icons/NOTICE.md](theme/icons/NOTICE.md).

Thunderskins is an independent project and is not affiliated with MZLA Technologies or Google.
