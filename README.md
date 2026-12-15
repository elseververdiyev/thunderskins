**English** · [Azərbaycanca](README.az.md) · [Русский](README.ru.md) · [Türkçe](README.tr.md)

# Thunderskins

Design themes and inbox tools for Thunderbird, in one add-on. The first theme is **Material**; more styles will follow.

![Thunderskins Material theme, light](docs/screenshots/inbox-en.png)

![Thunderskins Material theme, dark](docs/screenshots/dark-en.png)

## Features

- **Material theme** for the mail, calendar, address book, compose and settings windows. It follows Thunderbird's light and dark mode, and the theme button switches it by hand.
- **Inbox categories**: All, Primary, Promotions, Social and Updates tabs above the message list.
- **Message tools**: status labels (Urgent, Waiting, Done, Work), pinning, snoozing, a reading view and quick replies with templates.
- **Contact photos** in the message list.
- **Undo send and scheduled sending**: a countdown window lets you cancel, pause or schedule an outgoing message.
- **Four languages**: English, Azerbaijani, Russian and Turkish.

## Install

Requires Thunderbird 162 or newer.

1. Download `Thunderskins.xpi` from the [latest release](../../releases/latest).
2. In Thunderbird open **Add-ons and Themes** (`Ctrl+Shift+A`), click the gear icon and choose **Install Add-on From File…**.
3. Select the file, confirm the permissions and restart Thunderbird.

If you used Material Mail before, Thunderskins replaces it as an update. Remove the separate *Material Inbox Tabs* and *Material Contact Photos* add-ons, and remove the theme import from `userChrome.css` if you added one.

## Language

The add-on uses Thunderbird's language by default. To change it, open the 🌐 menu in the message list header, pick a language and restart Thunderbird. Thunderbird's own menus keep Thunderbird's language.

## Build from source

Requires Node.js 22.2 or newer; there are no dependencies to install.

```sh
node build.cjs            # builds dist/Thunderskins.xpi with the Material theme
node build.cjs <theme>    # builds with themes/<theme>/
```

The build checks that every language file has the same keys and that the add-on scripts load together.

Tests run a simulated Thunderbird pane in Chromium through [`playwright-core`](https://www.npmjs.com/package/playwright-core):

```sh
node build.cjs
node tests/pane.test.cjs   # pane, categories, reading view, compose
node tests/send.test.cjs   # undo send and scheduling
```

If `playwright-core` is installed elsewhere, set `PLAYWRIGHT_PATH` to its folder.

## Project layout

| Path | Contents |
| --- | --- |
| `addon/` | Add-on code: manifest, background scripts, Experiment APIs |
| `themes/material/` | Material theme stylesheets and icons |
| `locales/` | Interface strings: `en`, `az`, `ru`, `tr` |
| `tests/` | Simulation tests |
| `docs/screenshots/` | Images used in this README |

## Add a theme

1. Create `themes/<name>/index.css`. It can `@import` other files from the same folder and use icons from `themes/<name>/icons/` as `url("icons/<file>.svg")`.
2. Run `node build.cjs <name>` and install `dist/Thunderskins.xpi`.

## Add a language

1. Copy `locales/en.json` to `locales/<code>.json` and translate the values. Keep the `{n}` placeholder.
2. Add the language to `languageNames` in `addon/pane.js`.
3. Run `node build.cjs`; it stops with an error if a key is missing.

## License

Thunderskins is released under the [MIT License](LICENSE). The Material icons are adapted from Google Material Symbols under the Apache License 2.0; see [themes/material/icons/NOTICE.md](themes/material/icons/NOTICE.md).

Thunderskins is an independent project and is not affiliated with MZLA Technologies or Google.
