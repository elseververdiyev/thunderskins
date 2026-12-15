<p align="left"><a href="../README.ru.md">← Thunderskins</a></p>

<p align="center">
  <img src="screenshots/framed-light.png" alt="Thunderskins Material в Thunderbird, светлый режим" width="100%">
</p>

<p align="center">
  <a href="https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi"><img alt="Скачать" src="https://img.shields.io/badge/%D0%A1%D0%BA%D0%B0%D1%87%D0%B0%D1%82%D1%8C-.xpi-0b57d0?style=for-the-badge"></a>
  <img alt="Thunderbird 162+" src="https://img.shields.io/badge/Thunderbird-162%2B-062e6f?style=for-the-badge">
  <img alt="Версия 3.2.0" src="https://img.shields.io/badge/%D0%92%D0%B5%D1%80%D1%81%D0%B8%D1%8F-3.2.0-0842a0?style=for-the-badge">
  <a href="../LICENSE"><img alt="Лицензия MIT" src="https://img.shields.io/badge/%D0%9B%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F-MIT-5e6472?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.az.md">🇦🇿 Azərbaycanca</a> · 🇷🇺 <b>Русский</b> · <a href="README.tr.md">🇹🇷 Türkçe</a>
</p>

# Thunderskins Material

**Material Design для Thunderbird вместе с инструментами, привычными по веб-почте: категории, фото контактов, статусы и отмена отправки. Всё в одном дополнении.**

## Светлый и тёмный режим

Тема следует светлому и тёмному режиму Thunderbird. Кнопка 🌙 в заголовке списка писем переключает режим вручную.

<table>
<tr>
<td width="50%"><img src="screenshots/framed-light.png" alt="Светлый режим"></td>
<td width="50%"><img src="screenshots/framed-dark.png" alt="Тёмный режим"></td>
</tr>
<tr>
<td align="center"><b>Светлый</b></td>
<td align="center"><b>Тёмный</b></td>
</tr>
</table>

## Возможности

| | Возможность | Как работает |
|---|---|---|
| 🎨 | **Тема Material** | Окна почты, календаря, адресной книги, нового письма и настроек, в светлом и тёмном режиме |
| 🗂️ | **Категории входящих** | Вкладки **Все, Основные, Промоакции, Соцсети** и **Оповещения** над списком писем |
| 🏷️ | **Статусы** | «Срочно», «В ожидании», «Готово» и «Работа» |
| 📌 | **Закрепление и откладывание** | Закрепите письмо вверху списка или отложите его на потом |
| 📖 | **Режим чтения** | Письмо открывается прямо в списке и разворачивается на всю ширину |
| ⚡ | **Быстрые ответы** | Ответ прямо из списка писем, с сохранёнными шаблонами |
| 🖼️ | **Фото контактов** | Фото из адресной книги в списке писем; если фото нет — инициалы |
| ↩️ | **Отмена отправки** | В окне обратного отсчёта отправку можно отменить, приостановить или запланировать |
| 🌐 | **Четыре языка** | Английский, азербайджанский, русский и турецкий |

## Четыре языка

<p align="center"><img src="screenshots/languages.png" alt="Вкладки категорий на английском, азербайджанском, русском и турецком" width="100%"></p>

По умолчанию дополнение использует язык Thunderbird. Чтобы сменить его, откройте меню 🌐 в заголовке списка писем, выберите язык и перезапустите Thunderbird. Меню самого Thunderbird остаются на языке Thunderbird.

> Скриншоты сделаны в Thunderbird с турецким интерфейсом, поэтому надписи самого Thunderbird (названия папок, поиск, быстрый фильтр) на турецком. Надписи дополнения следуют языку, выбранному в меню 🌐.

## Установка

Нужен Thunderbird 162 или новее.

1. Скачайте [**Thunderskins-Material.xpi**](https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi) из последнего выпуска.
2. В Thunderbird откройте **Дополнения и темы** (`Ctrl+Shift+A`).
3. Нажмите на ⚙️ шестерёнку и выберите **Установить дополнение из файла…**.
4. Выберите файл, подтвердите разрешения и перезапустите Thunderbird.

<details>
<summary>Раньше пользовались Material Mail?</summary>

Thunderskins заменит Material Mail как обновление. Удалите отдельные дополнения *Material Inbox Tabs* и *Material Contact Photos*, а также строку с темой из `userChrome.css`, если вы её добавляли.
</details>

## Конфиденциальность

- **Ничего не собирается и никуда не отправляется.** Нет аналитики, слежки и рекламы.
- Дополнение само не делает сетевых запросов. Настройки хранятся в профиле Thunderbird.
- Фото контактов берутся из локальной адресной книги.

## Сборка из исходников

Нужен Node.js 22.2 или новее, устанавливать зависимости не требуется.

```sh
cd material
node build.cjs            # собирает dist/Thunderskins-Material.xpi с темой Material
```

Сборка проверяет, что во всех языковых файлах одинаковые ключи и что скрипты дополнения загружаются вместе.

Тесты запускают симуляцию панели Thunderbird в Chromium через [`playwright-core`](https://www.npmjs.com/package/playwright-core):

```sh
node build.cjs
node tests/pane.test.cjs   # панель, категории, режим чтения, новое письмо
node tests/send.test.cjs   # отмена и отложенная отправка
```

Если `playwright-core` установлен в другом месте, укажите его папку в `PLAYWRIGHT_PATH`.

<details>
<summary>Структура проекта</summary>

| Папка | Содержимое |
| --- | --- |
| `addon/` | Код дополнения: манифест, фоновые скрипты, Experiment API |
| `theme/` | Стили и иконки темы Material |
| `locales/` | Строки интерфейса: `en`, `az`, `ru`, `tr` |
| `tests/` | Тесты-симуляции |
| `screenshots/` | Скриншоты Thunderbird и изображения README, которые из них делает [`../scripts/readme-art.cjs`](../scripts/readme-art.cjs) |
</details>

## Добавить язык

1. Скопируйте `locales/en.json` в `locales/<код>.json` и переведите значения. Сохраните заполнитель `{n}`.
2. Добавьте язык в `languageNames` в файле `addon/pane.js`.
3. Запустите `node build.cjs`: если какого-то ключа не хватает, сборка остановится с ошибкой.

## Лицензия

Thunderskins распространяется по [лицензии MIT](../LICENSE). Иконки Material основаны на Google Material Symbols и распространяются по лицензии Apache 2.0: [theme/icons/NOTICE.md](theme/icons/NOTICE.md).

Thunderskins — независимый проект, не связанный с MZLA Technologies или Google.
