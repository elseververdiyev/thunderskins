<p align="center">
  <img src="docs/images/hero-ru.png" alt="Thunderskins: скины для Thunderbird" width="100%">
</p>

<p align="center">
  <a href="https://github.com/elseververdiyev/thunderskins/releases/latest"><img alt="Скачать" src="https://img.shields.io/badge/%D0%A1%D0%BA%D0%B0%D1%87%D0%B0%D1%82%D1%8C-.xpi-0b57d0?style=for-the-badge"></a>
  <img alt="Thunderbird 162+" src="https://img.shields.io/badge/Thunderbird-162%2B-062e6f?style=for-the-badge">
  <img alt="Material 3.2.0" src="https://img.shields.io/badge/Material-3.2.0-0842a0?style=for-the-badge">
  <a href="LICENSE"><img alt="Лицензия MIT" src="https://img.shields.io/badge/%D0%9B%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F-MIT-5e6472?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.az.md">🇦🇿 Azərbaycanca</a> · 🇷🇺 <b>Русский</b> · <a href="README.tr.md">🇹🇷 Türkçe</a>
</p>

# Thunderskins

**Скины для Thunderbird. Каждый скин — это одно дополнение: оно меняет внешний вид Thunderbird и добавляет инструменты, привычные по веб-почте.**

Установите `.xpi`, перезапустите Thunderbird — и окна почты, календаря, адресной книги и нового письма получат новый вид. Без `userChrome.css` и ручной настройки.

## Зачем?

| Обычный Thunderbird | С Thunderskins Material |
|---|---|
| Все письма в одном длинном списке | Вкладки **Все, Основные, Промоакции, Соцсети, Оповещения** над списком |
| Серые строки без лиц | Карточки с **фото контактов** из адресной книги или инициалами |
| Отправил — и опечатка ушла вместе с письмом | Обратный отсчёт: письмо можно **отменить, приостановить или запланировать** |
| Только метки и звёздочки | **Статусы**, закрепление, отложенные письма и быстрые ответы по шаблонам |
| Стандартный вид Thunderbird | **Material Design**, который следует светлой и тёмной теме |

## Скины

### Material

Тема Material Design в светлом и тёмном режиме вместе с категориями входящих, фото контактов, инструментами для писем и отменой отправки. На английском, азербайджанском, русском и турецком.

**[Подробнее →](material/README.ru.md)** · **[Скачать Thunderskins-Material.xpi](https://github.com/elseververdiyev/thunderskins/releases/latest/download/Thunderskins-Material.xpi)**

<table>
<tr>
<td width="50%"><img src="material/screenshots/framed-light.png" alt="Скин Material, светлый режим"></td>
<td width="50%"><img src="material/screenshots/framed-dark.png" alt="Скин Material, тёмный режим"></td>
</tr>
<tr>
<td align="center"><b>Светлый</b></td>
<td align="center"><b>Тёмный</b></td>
</tr>
</table>

> Со временем появятся новые скины. У каждого будет своя папка, README и выпуск.

## Установка

Нужен Thunderbird 162 или новее.

1. Скачайте `.xpi` нужного скина на странице [**Releases**](https://github.com/elseververdiyev/thunderskins/releases/latest).
2. В Thunderbird откройте **Дополнения и темы** (`Ctrl+Shift+A`).
3. Нажмите на ⚙️ шестерёнку и выберите **Установить дополнение из файла…**.
4. Выберите файл, подтвердите разрешения и перезапустите Thunderbird.

Устанавливайте по одному скину.

<details>
<summary>Как обновить?</summary>

Скачайте новый `.xpi` и установите его так же. Thunderbird заменит старую версию, настройки сохранятся.
</details>

## Конфиденциальность

- **Ничего не собирается и никуда не отправляется.** Нет аналитики, слежки и рекламы.
- Дополнения сами не делают сетевых запросов. Настройки хранятся в профиле Thunderbird.
- Фото контактов берутся из локальной адресной книги.

## Структура репозитория

| Путь | Содержимое |
|---|---|
| [`material/`](material/) | Скин Material: код дополнения, тема, переводы, тесты, скриншоты |
| `docs/images/` | Изображения для этого README |
| `scripts/readme-art.cjs` | Готовит изображения README из скриншотов (Playwright) |
| `LICENSE` | Лицензия MIT для всего репозитория |

## Добавить скин

1. Создайте новую папку рядом с `material/`, например `classic/`.
2. Дайте ей свой ID дополнения, `build.cjs` и README. Быстрее всего скопировать `material/`.
3. Добавьте скин в раздел **Скины** выше.

## Идеи и ошибки

Нашли ошибку или хотите новый скин? [Откройте issue](https://github.com/elseververdiyev/thunderskins/issues).

## Автор

**Elsevar Verdiyev**

[![GitHub](https://img.shields.io/badge/GitHub-elseververdiyev-181717?style=flat-square&logo=github)](https://github.com/elseververdiyev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-elseververdiyev-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/elseververdiyev/)

Другие проекты: [**Manatla**](https://github.com/elseververdiyev/Manatla) и [**Bazarla**](https://github.com/elseververdiyev/Bazarla).

## Лицензия

[MIT](LICENSE) © Elsevar Verdiyev. Некоторые скины содержат сторонние материалы; см. файлы с уведомлениями в папке каждого скина.

Thunderskins — независимый проект, не связанный с MZLA Technologies.
