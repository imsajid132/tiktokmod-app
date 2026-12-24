/* Полный список правок в сборке — так, как его описывает сборщик мода.
   Восемь карточек выше мы проверяли сами; здесь список целиком, своими
   словами, разбитый по темам. Поэтому блок и подписан как список сборщика:
   каждый пункт из сорока с лишним мы проверить не можем и не делаем вид. */

export type Group = { icon: string; title: { ru: string; en: string }; items: { ru: string; en: string }[] };

export const GROUPS: Group[] = [
  {
    icon: 'noads',
    title: { ru: 'Реклама и запреты', en: 'Ads and blocks' },
    items: [
      { ru: 'Реклама вырезана из ленты целиком', en: 'Every ad is cut out of the feed' },
      { ru: 'Реклама убрана и из «Интересного»', en: 'Ads are gone from the Discover list too' },
      { ru: 'Скачать можно любой ролик, без исключений', en: 'Any clip can be saved, with no exceptions' },
      { ru: 'Региональные ограничения сняты', en: 'Regional blocks are lifted' },
      { ru: 'Дуэты и сшивки работают без запретов', en: 'Duets and stitches work with no limits' },
      { ru: 'Чужие настройки приватности на дуэты обходятся', en: 'Other people’s duet privacy settings are bypassed' },
      { ru: 'Вход в аккаунт больше не обязателен', en: 'Signing in is no longer required' },
    ],
  },
  {
    icon: 'save',
    title: { ru: 'Сохранение роликов', en: 'Saving clips' },
    items: [
      { ru: 'Видео, фото и GIF сохраняются без водяного знака', en: 'Videos, photos and GIFs save with no watermark' },
      { ru: 'Файлы ложатся в Movies/TikTok, а не в галерею камеры', en: 'Files land in Movies/TikTok, not in the camera roll' },
      { ru: 'Папку для загрузок вы выбираете сами', en: 'You pick the download folder yourself' },
      { ru: 'Имя автора подставляется в имя файла', en: 'The author’s name goes into the file name' },
      { ru: 'Ролик можно сохранить без звука — с пометкой mute', en: 'A clip can be saved without sound, marked mute' },
      { ru: 'Аватарку профиля тоже можно скачать', en: 'Profile pictures can be downloaded as well' },
    ],
  },
  {
    icon: 'quality',
    title: { ru: 'Качество и воспроизведение', en: 'Quality and playback' },
    items: [
      { ru: 'Звук высокого качества включён', en: 'High-quality audio is switched on' },
      { ru: 'Видео высокого качества включено', en: 'High-quality video is switched on' },
      { ru: 'Режим Ultra Resolution включён', en: 'Ultra Resolution is switched on' },
      { ru: 'Сглаживание картинки включено', en: 'Anti-aliasing is switched on' },
      { ru: 'Перемотка работает на любом ролике', en: 'Rewind works on every clip' },
      { ru: 'Добавлены скорости 1.25x, 1.5x, 2.25x и 2.5x', en: 'Added 1.25x, 1.5x, 2.25x and 2.5x speeds' },
      { ru: 'Зацикливание видео можно выключить', en: 'Looping can be turned off' },
    ],
  },
  {
    icon: 'feed',
    title: { ru: 'Лента под себя', en: 'The feed your way' },
    items: [
      { ru: 'Чёрный список слов: ролики с ними в ленту не попадут', en: 'A word blocklist keeps those clips out of the feed' },
      { ru: 'Длинные ролики можно скрыть, длину задаёте вы', en: 'Long clips can be hidden, and you set the length' },
      { ru: 'Прямые эфиры убираются из ленты', en: 'Live streams can be pulled out of the feed' },
      { ru: 'Подписи к роликам можно скрыть везде', en: 'Captions can be hidden everywhere' },
      { ru: 'Можно оставить в ленте только выбранный регион', en: 'The feed can be kept to your chosen region only' },
    ],
  },
  {
    icon: 'region',
    title: { ru: 'Регион и вход', en: 'Region and sign-in' },
    items: [
      { ru: 'Подробности по региону — долгое нажатие на пункт «Регион»', en: 'Region details open on a long press on Region' },
      { ru: 'Вход через Google починен', en: 'Google sign-in is fixed' },
      { ru: 'Вход через Facebook починен', en: 'Facebook sign-in is fixed' },
      { ru: 'Вход через Twitter починен', en: 'Twitter sign-in is fixed' },
      { ru: 'Вход через VK починен', en: 'VK sign-in is fixed' },
      { ru: 'Есть аварийный вход на случай отказа обычного', en: 'An emergency sign-in is there if the usual one fails' },
      { ru: 'Ошибка «слишком много попыток» уходит, когда регион аккаунта совпадает с выбранным', en: 'The “too many attempts” error clears when the account region matches the one you picked' },
    ],
  },
  {
    icon: 'privacy',
    title: { ru: 'Слежка и фон', en: 'Tracking and background' },
    items: [
      { ru: 'Аналитика отключена вся', en: 'Every kind of analytics is off' },
      { ru: 'Сбор измерений отключён', en: 'Measurement collection is off' },
      { ru: 'Встроенные покупки отключены', en: 'In-app billing is off' },
      { ru: 'Права root спрятаны от приложения', en: 'Root access is hidden from the app' },
      { ru: 'Автозапуск выключен', en: 'Autostart is off' },
      { ru: 'Лишние экраны и службы отключены', en: 'Needless screens and services are off' },
      { ru: 'Расход батареи оптимизирован', en: 'Battery drain is optimised' },
    ],
  },
  {
    icon: 'ui',
    title: { ru: 'Вид и мелочи', en: 'Look and small things' },
    items: [
      { ru: 'У меню мода своя тема', en: 'The mod menu has its own theme' },
      { ru: 'Четыре новых шрифта плюс стандартный', en: 'Four new fonts plus the default one' },
      { ru: 'Цвета интерфейса настраиваются', en: 'Interface colours can be changed' },
      { ru: 'Настройки мода сбрасываются одним пунктом', en: 'Mod settings reset from a single item' },
      { ru: 'Нажатие на шапку возвращает к началу списка', en: 'Tapping the bar jumps back to the top of the list' },
      { ru: 'Долгое нажатие на пункт показывает, что он делает', en: 'A long press on an item explains what it does' },
      { ru: 'Ссылки открываются внутри TikTok', en: 'Links open inside TikTok' },
      { ru: 'История просмотров включена', en: 'Watch history is switched on' },
      { ru: 'Иконка в стиле Monet для Android 13 и новее', en: 'A Monet-style icon on Android 13 and up' },
      { ru: 'Сборка сжата и выровнена ZipAlign', en: 'The build is compressed and ZipAligned' },
    ],
  },
];

export const TOTAL = GROUPS.reduce((n, g) => n + g.items.length, 0);
