import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://felix.delval.eu',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  prefetch: false,
  // Old Pelican URLs -> new ones
  redirects: {
    '/ddd-europe-2017.html': '/blog/ddd-europe-2017/',
    '/setting-up-pelican-with-git.html': '/blog/setting-up-pelican-with-git/',
    '/there-is-always-a-first-step.html': '/blog/there-is-always-a-first-step/',
    '/unit-test-with-behavioural-mock.html': '/blog/unit-test-with-behavioural-mock/',
    '/writing-expressiv-unit-test-injected-dependancy.html': '/blog/writing-expressiv-unit-test-injected-dependancy/',
    '/pages/about-me.html': '/',
    '/feeds/all.atom.xml': '/rss.xml',
  },
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
});
