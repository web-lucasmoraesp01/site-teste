// @ts-check
import { defineConfig } from 'astro/config';

// Site de projeto no GitHub Pages: https://web-lucasmoraesp01.github.io/site-teste/
// Com domínio próprio, troque `site` pelo domínio e remova `base`.
export default defineConfig({
  site: 'https://web-lucasmoraesp01.github.io',
  base: '/site-teste',
  build: {
    // CSS sempre em arquivo externo: permite uma CSP sem 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
});
