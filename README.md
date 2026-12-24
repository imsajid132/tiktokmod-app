# тик ток мод — сайт / TikTok Mod site

Astro, статика, две языковые версии, 8 индексируемых URL.
Astro, static, two languages, 8 indexable URLs.

| RU | EN |
|---|---|
| `/` | `/en/` |
| `/obnovit/` | `/en/update/` |
| `/faq/` | `/en/faq/` |
| `/cloud/` | `/en/cloud/` |

Слаги различаются намеренно: русский читатель ищет «обновить», английский —
«update». Пары собирает `src/i18n/config.ts`, и оттуда же их берут hreflang,
переключатель языка в шапке и sitemap.

## Запуск / Run

```
npm run dev      # http://localhost:4321
npm run build    # в dist/
```

Фоновый режим: `npx astro dev --background --host`, дальше `astro dev stop | status | logs`.
Флаг `--host` открывает сервер в локальной сети — сайт можно посмотреть с телефона.

## Перед запуском заменить / Replace before launch

| Где | Что |
|---|---|
| `astro.config.mjs` | `SITE` — настоящий домен |
| `public/robots.txt` | строка `Sitemap:` — тот же домен |
| `src/i18n/config.ts` | `TG_URL` — адрес телеграм-канала |
| `src/data/release.json` | всё: версия, размер, даты, **SHA256**, ссылка на VirusTotal, `history` |
| `public/download/` | сам APK |
| `public/screenshots/` | **настоящие скриншоты** вместо макетов, см. ниже |

`release.json` сейчас содержит пример, а не реальный релиз. Поле `sha256` обязано быть хешем
именно того файла, который лежит в `public/download/`, иначе проверка на странице теряет смысл.

### Скриншоты

`public/screenshots/*.svg` — схематичные макеты, а не снимки приложения. Снимите четыре экрана
на телефоне (пропорции 9:19.5), положите их рядом как `.jpg` или `.webp` и поменяйте `src`
в `src/data/screenshots.ts`. Подписи и вёрстка останутся теми же.

The SVGs in `public/screenshots/` are schematic mockups, not real captures. Replace them with
four real screens and point `src` at the new files.

## Один файл на релиз / One file per release

Каждый релиз TikTok, в течение нескольких дней:

1. Новый APK → `public/download/tik-tok-mod-{ver}.apk`
2. Свежая проверка на VirusTotal → копируем SHA256 **этого файла**
3. Правим `release.json`: версия, размер, даты, хеш, ссылка на VirusTotal, путь к файлу,
   `whats_new` (оба языка); прошлый релиз уезжает в `history`
4. `npm run build` + деплой — заголовки, H1, даты, карточки, таблица версий и график
   на обеих языковых версиях меняются сами
5. Публикуем релиз в телеграм-канале
6. Переобход `/` и `/en/` в Search Console

Новых URL не появляется никогда.

## Что где / Layout

```
src/i18n/config.ts            языки, пары URL, форматы дат
src/content/ru.ts             весь русский текст
src/content/en.ts             весь английский текст, та же структура
src/data/release.json         единственный источник фактов о сборке
src/data/screenshots.ts       список экранов и подписей
src/styles/global.css         дизайн-система (тёмная тема приложения)
src/components/               карточка скачивания, таблицы, шаги, FAQ, карусель экранов
src/components/infographics/  шесть схем: установка, VPN, хеш, обновление, Cloud, график сборок
src/components/pages/         один шаблон на тип страницы, оба языка через него
src/pages/                    тонкие файлы маршрутов + /go/tg/ и 404
```

В шаблонах страниц нет ни одной строки текста: английская версия — это второй словарь,
а не вторая копия вёрстки.

## Разметка / Schema

- `SoftwareApplication` — только на главных (`/` и `/en/`)
- `FAQPage` — только на `/faq/` и `/en/faq/`
- `aggregateRating` нет и не будет, пока нет настоящих отзывов

## Реклама / Ads

Если ставите блоки: один после раздела «Что нового», один после таблицы версий. Между H1
и кнопкой скачивания — никогда.
