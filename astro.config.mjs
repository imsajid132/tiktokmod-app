// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { ROUTES, LOCALE_TAGS } from './src/i18n/config.ts';

// Canonical tags, OG urls and the sitemap all read from this.
// CHANGE THIS when the domain is registered.
const SITE = 'https://tiktokmod.app';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Only the eight indexable URLs. /go/tg/ is a redirect, not a page.
      filter: (page) => !page.includes('/go/'),
      // The two languages use different slugs (/obnovit/ vs /en/update/), so
      // the integration's own i18n pairing cannot find the pairs. The pairs
      // come from ROUTES instead — the same map the pages link through.
      serialize(item) {
        const path = new URL(item.url).pathname;
        const pair = Object.values(ROUTES).find((r) =>
          Object.values(r).includes(path),
        );
        if (pair) {
          item.links = Object.entries(pair).map(([lang, href]) => ({
            lang: LOCALE_TAGS[lang],
            url: new URL(href, SITE).href,
          }));
        }
        return item;
      },
    }),
  ],
  build: {
    // 99% of this traffic is mobile on a Russian network: one request beats
    // two, so the stylesheet rides inline.
    inlineStylesheets: 'always',
    format: 'directory',
  },
});
