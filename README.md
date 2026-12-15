# Material Mail

A Material-style theme and productivity add-on for Thunderbird, packaged as a single `.xpi`.

## Features

- **Material theme** for the mail, calendar, address book, compose and settings windows (light and dark). Icons are embedded, so no `userChrome.css` is needed.
- **Inbox categories**: tabs such as Main, Promotions, Social and Updates above the message list.
- **Mail pane**: status labels (Urgent, Waiting, Done, Work), pinning, snoozing, a reader view and quick compose actions.
- **Contact photos** in the message list.
- **Undo send / scheduled sending**: a countdown window lets you cancel, pause or reschedule an outgoing message.
- **Languages**: English, Azərbaycanca, Русский, Türkçe. Follows Thunderbird's language by default. You can also pick a language in the pane's toolbar; restart Thunderbird after changing it.

## Requirements

Thunderbird 162 or newer. The add-on uses Experiment APIs, so it is installed from a file rather than from addons.thunderbird.net.

## Install

1. Download `Material-Mail.xpi` from the Releases page, or build it yourself (see below).
2. In Thunderbird open **Add-ons and Themes**, click the gear icon, choose **Install Add-on From File…** and select the `.xpi`.
3. Restart Thunderbird.

If you used the earlier separate add-ons, remove **Material Inbox Tabs** and **Material Contact Photos** first; this package includes both. If your `userChrome.css` imports the Material theme, comment that line out so the theme is not applied twice.

## Build

Requires Node.js 22.2 or newer. There are no dependencies to install.

```sh
node build.cjs
```

The build writes:

- `dist/Material-Mail.xpi` — the installable add-on
- `dist/Material-Mail-source.zip` — the source archive
- `dist/extension/` — the unpacked add-on, useful for debugging

The build also checks that every language file has the same keys and that every string used in the code exists.

## Tests

The tests use Playwright (`playwright-core` with Chromium) to simulate the Thunderbird pane:

```sh
node build.cjs
node tests/material-native.cjs   # pane, categories, reader, compose
node tests/material-send.cjs     # undo send and scheduling
```

If `playwright-core` is installed outside the project, set `PLAYWRIGHT_PATH` to its folder.

## Project layout

| Path | Contents |
| --- | --- |
| `src/` | Add-on code: manifest, background scripts, Experiment APIs |
| `theme/` | Theme stylesheets, merged into one `theme.css` at build time |
| `icons/` | Material Symbols SVG icons, embedded into the theme |
| `locales/` | UI strings: `en`, `az`, `ru`, `tr` |
| `tests/` | Simulation tests |

## Adding a language

1. Copy `locales/en.json` to `locales/<code>.json` and translate the values. Keep the `{n}` placeholder.
2. Add the code to the language list in `build.cjs` and to the language menu in `src/pane.js`.
3. Run `node build.cjs`. It stops with an error if any key is missing.

## License

Material Mail is released under the [MIT License](LICENSE).

The icons are adapted from Google Material Symbols under the Apache License 2.0. See [NOTICE.md](NOTICE.md).
