/**
 * Copia el sitio compilado de dist/ a la raíz del proyecto para que GitHub Pages
 * lo publique desde la rama main, carpeta raíz (/).
 *
 * Uso: npm run build:pages
 */
import { cpSync, existsSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('No se encontró dist/index.html. Ejecuta primero: npm run build');
  process.exit(1);
}

const filesToCopy = [
  'index.html',
  'foto.jpg',
  'Curriculum_Vitae_Dos_Hojas-v3.pdf',
  '.nojekyll',
];

for (const file of filesToCopy) {
  const src = join(dist, file);
  if (!existsSync(src)) {
    console.error(`Falta el archivo compilado: dist/${file}`);
    process.exit(1);
  }
  copyFileSync(src, join(root, file));
  console.log(`Copiado dist/${file} -> ${file}`);
}

const astroSrc = join(dist, '_astro');
const astroDest = join(root, '_astro');
if (existsSync(astroSrc)) {
  rmSync(astroDest, { recursive: true, force: true });
  mkdirSync(astroDest, { recursive: true });
  cpSync(astroSrc, astroDest, { recursive: true });
  console.log('Copiado dist/_astro -> _astro');
}

console.log('Sitio listo en la raíz del proyecto.');
