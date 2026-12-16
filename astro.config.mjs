import { defineConfig } from 'astro/config';

// El sitio se publica en GitHub Pages desde la rama main, carpeta raíz:
// https://gabrielc086-jpg.github.io/cv/
export default defineConfig({
  site: 'https://gabrielc086-jpg.github.io',
  base: '/cv',
  output: 'static',
  trailingSlash: 'ignore',
});
