// @ts-check
import { defineConfig } from 'astro/config';

// Si el repo se llama "martinonervi.github.io", el sitio queda en la raíz.
// Si se llama distinto (por ejemplo "portfolio"), poné base: '/portfolio'.
export default defineConfig({
  site: 'https://martinonervi.github.io',
  base: '/',
  trailingSlash: 'always',
});
