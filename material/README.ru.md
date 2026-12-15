[← Thunderskins](../README.ru.md)

[English](README.md) · [Azərbaycanca](README.az.md) · **Русский** · [Türkçe](README.tr.md)

# Thunderskins Material

Оформление Material для Thunderbird: тема в стиле Material Design и инструменты для почты в одном дополнении.

![Тема Material в Thunderskins, светлый режим](screenshots/inbox-ru.png)

![Тема Material в Thunderskins, тёмный режим](screenshots/dark-en.png)

## Возможности

- **Тема Material** для окон почты, календаря, адресной книги, нового письма и настроек. Следует светлому и тёмному режиму Thunderbird, режим можно переключить и вручную кнопкой темы.
- **Категории входящих**: вкладки «Все», «Основные», «Промоакции», «Соцсети» и «Оповещения» над списком писем.
- **Инструменты для писем**: метки статуса («Срочно», «В ожидании», «Готово», «Работа»), закрепление, откладывание, режим чтения и быстрые ответы с шаблонами.
- **Фотографии контактов** в списке писем.
- **Отмена и отложенная отправка**: в окне обратного отсчёта можно отменить отправку, поставить её на паузу или назначить время.
- **Четыре языка**: английский, азербайджанский, русский и турецкий.

## Установка

Нужен Thunderbird 162 или новее.

1. Скачайте `Thunderskins-Material.xpi` из [последнего выпуска](https://github.com/elseververdiyev/thunderskins/releases/latest).
2. В Thunderbird откройте **Дополнения и темы** (`Ctrl+Shift+A`), нажмите на шестерёнку и выберите **Установить дополнение из файла…**.
3. Выберите файл, подтвердите разрешения и перезапустите Thunderbird.

Если раньше у вас был Material Mail, Thunderskins заменит его как обновление. Удалите отдельные дополнения *Material Inbox Tabs* и *Material Contact Photos*, а также строку с темой из `userChrome.css`, если вы её добавляли.

## Язык

По умолчанию дополнение использует язык Thunderbird. Чтобы сменить его, откройте меню 🌐 в заголовке списка писем, выберите язык и перезапустите Thunderbird. Меню самого Thunderbird остаются на языке Thunderbird.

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

## Структура проекта

| Папка | Содержимое |
| --- | --- |
| `addon/` | Код дополнения: манифест, фоновые скрипты, Experiment API |
| `theme/` | Стили и иконки темы Material |
| `locales/` | Строки интерфейса: `en`, `az`, `ru`, `tr` |
| `tests/` | Тесты-симуляции |
| `screenshots/` | Изображения для README |

## Добавить язык

1. Скопируйте `locales/en.json` в `locales/<код>.json` и переведите значения. Сохраните заполнитель `{n}`.
2. Добавьте язык в `languageNames` в файле `addon/pane.js`.
3. Запустите `node build.cjs`: если какого-то ключа не хватает, сборка остановится с ошибкой.

## Лицензия

Thunderskins распространяется по [лицензии MIT](../LICENSE). Иконки Material основаны на Google Material Symbols и распространяются по лицензии Apache 2.0: [theme/icons/NOTICE.md](theme/icons/NOTICE.md).

Thunderskins — независимый проект, не связанный с MZLA Technologies или Google.
