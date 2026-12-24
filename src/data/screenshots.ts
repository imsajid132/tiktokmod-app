/* Настоящие скриншоты приложения, снятые на телефоне.

   Имена файлов — транслитерация запросов, по которым эти экраны и ищут:
   картинки Яндекса и Google читают имя файла, и «lenta-bez-reklamy» для них
   значит больше, чем «img_0417». Alt описывает экран целиком и называет
   приложение — это и подпись для поиска по картинкам, и текст для тех, у
   кого картинки не загрузились.

   Real screenshots, taken on a phone. The file names carry the queries the
   screens answer; the alt text names the app and says what the screen shows.

   Меняете сборку — переснимите экраны и положите файлы под теми же именами. */

export type Shot = {
  src: string;
  w: number;
  h: number;
  alt: { ru: string; en: string };
  cap: { ru: string; en: string };
};

export const SHOTS: Shot[] = [
  {
    src: '/screenshots/tik-tok-mod-lenta-bez-reklamy.webp',
    w: 900,
    h: 2000,
    alt: {
      ru: 'Лента «Для вас» в Тик Ток Моде на Андроиде: ролик идёт без рекламных вставок',
      en: 'The For You feed in TikTok Mod on Android, playing with no ad inserts',
    },
    cap: { ru: 'Лента без рекламы', en: 'A feed with no ads' },
  },
  {
    src: '/screenshots/tik-tok-mod-sohranit-video-bez-vodyanogo-znaka.webp',
    w: 900,
    h: 2000,
    alt: {
      ru: 'Меню «Поделиться» в Тик Ток Моде с кнопкой «Сохранить видео» без водяного знака',
      en: 'The share sheet in TikTok Mod with Save video, which writes the file without a watermark',
    },
    cap: { ru: 'Сохранение без водяного знака', en: 'Saving without the watermark' },
  },
  {
    src: '/screenshots/tik-tok-mod-smena-regiona.webp',
    w: 838,
    h: 1877,
    alt: {
      ru: 'Настройки аккаунта в Тик Ток Моде: регион аккаунта переключён на Россию',
      en: 'Account settings in TikTok Mod with the account region switched to Russia',
    },
    cap: { ru: 'Смена региона в настройках', en: 'The region switch in settings' },
  },
  {
    src: '/screenshots/tik-tok-mod-video-v-galeree.webp',
    w: 900,
    h: 2000,
    alt: {
      ru: 'Скачанный через Тик Ток Мод ролик играет из галереи телефона — водяного знака на кадре нет',
      en: 'A clip downloaded with TikTok Mod playing from the phone gallery, with no watermark on the frame',
    },
    cap: { ru: 'Готовый ролик без водяного знака', en: 'The finished clip, no watermark' },
  },
];
