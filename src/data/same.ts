/* Четыре вещи, ради которых в Тик Ток и заходят: лента, съёмка, подписки,
   эфиры. Конкуренты описывают их как рекламу самого приложения — «бесконечная
   сокровищница развлечений». Нам это ничего не даёт: читатель и так знает, что
   такое Тик Ток. Его настоящий вопрос другой — не сломается ли всё это в моде.
   Поэтому к каждому блоку идёт строка «В моде»: что осталось, что изменилось. */

export type Same = {
  icon: string;
  h: { ru: string; en: string };
  p: { ru: string; en: string };
  mod: { ru: string; en: string };
};

export const SAME: Same[] = [
  {
    icon: 'feed',
    h: { ru: 'Лента «Для вас»', en: 'The For You feed' },
    p: {
      ru: 'Ленту собирает алгоритм Тик Тока: он смотрит, какие ролики вы досматриваете и пересматриваете, и подкладывает похожие. У каждого она своя, и мод в неё не вмешивается — он её не фильтрует и не подменяет. Ролики идут от десяти секунд до десяти минут и листаются одним движением вверх.',
      en: 'The feed is built by TikTok’s own algorithm: it watches which clips you finish and rewatch, then serves more of the same. Everyone’s is different, and the mod does not touch it — it neither filters nor replaces it. Clips run from ten seconds to ten minutes and move on with one swipe up.',
    },
    mod: {
      ru: 'В моде то же самое, только без рекламных вставок между роликами.',
      en: 'In the mod it is the same, only with no ad inserts between clips.',
    },
  },
  {
    icon: 'camera',
    h: { ru: 'Съёмка и эффекты', en: 'Filming and effects' },
    p: {
      ru: 'Снять ролик можно прямо в приложении: фильтры, текст, стикеры и эффекты на месте. Звуки и музыка из трендов подставляются так же, как в официальной версии. Челленджи никуда не делись — участвовать в них можно обычным способом.',
      en: 'You shoot a clip right in the app: filters, text, stickers and effects are all there. Trending sounds and music drop in exactly as they do in the official version. The challenges are still running, and you join them the usual way.',
    },
    mod: {
      ru: 'В моде то же самое, плюс выкладывать ролики можно из любой страны.',
      en: 'In the mod it is the same, and you can post from any country.',
    },
  },
  {
    icon: 'follow',
    h: { ru: 'Подписки', en: 'Following' },
    p: {
      ru: 'Подписка на автора, знаменитость или хештег говорит алгоритму, что вам нравится такое. После этого их ролики попадаются чаще, а рядом появляются похожие авторы. Так и находятся целые сообщества: юмор, животные, спорт, самоделки.',
      en: 'Following a creator, a celebrity or a hashtag tells the algorithm what you are after. Their clips then turn up more often, and similar creators appear beside them. That is how whole communities surface: comedy, pets, sport, things people build.',
    },
    mod: {
      ru: 'В моде то же самое, а аккаунт и подписки переживают обновление.',
      en: 'In the mod it is the same, and your account and follows survive an update.',
    },
  },
  {
    icon: 'live',
    h: { ru: 'Прямые эфиры', en: 'Live streams' },
    p: {
      ru: 'Эфир идёт в реальном времени: автор говорит, зрители пишут в чат, он отвечает. Если вы подписаны, о начале эфира приходит уведомление. Ссылку на эфир можно скинуть друзьям, чтобы они подключились.',
      en: 'A stream runs in real time: the creator talks, viewers type in the chat, and they answer. If you follow them, a notice lands when the stream starts. You can pass the link to friends so they can join.',
    },
    mod: {
      ru: 'В моде открываются и те трансляции, которые в России не показываются.',
      en: 'In the mod you also get the broadcasts that stay closed in Russia.',
    },
  },
];
