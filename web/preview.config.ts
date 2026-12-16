import { copyFileSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const web = import.meta.dirname;
const outDir = resolve(web, 'dist-preview');
const publicAssets = ['favicon.svg', 'scenes/paris-paper.jpg', 'jackets/camus.jpg', 'jackets/sartre.jpg'];

export default defineConfig({
  root: resolve(web, 'preview'),
  base: process.env.ROOMS_PREVIEW_BASE || '/rooms/',
  publicDir: false,
  plugins: [react(), {
    name: 'rooms-public-asset-allowlist',
    closeBundle() {
      for (const name of publicAssets) {
        const target = resolve(outDir, name);
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(resolve(web, 'public', name), target);
      }
      // This share-only package targets browsers that support WOFF2. Every
      // removed WOFF is a duplicate of a WOFF2 in the same face declaration.
      const assetsDir = resolve(outDir, 'assets');
      const assetNames = readdirSync(assetsDir);
      const unneeded = new Set<string>();
      for (const name of assetNames.filter((path) => path.endsWith('.css'))) {
        const file = resolve(assetsDir, name);
        const css = readFileSync(file, 'utf8').replace(/src:([^;{}]+)/g, (match, sources: string) => {
          if (!sources.includes('.woff2')) return match;
          return 'src:' + sources.replace(/,url\([^()]*\/([\w.-]+\.woff)\)format\(["']?woff["']?\)/g, (_, font: string) => {
            unneeded.add(font);
            return '';
          });
        });
        writeFileSync(file, css);
      }
      const remaining = assetNames.filter((name) => /\.(css|js)$/.test(name))
        .map((name) => readFileSync(resolve(assetsDir, name), 'utf8')).join('\n');
      for (const name of unneeded) {
        if (assetNames.includes(name) && !remaining.includes(name)) unlinkSync(resolve(assetsDir, name));
      }
      writeFileSync(resolve(outDir, '.nojekyll'), '');
    },
  }],
  build: { outDir, emptyOutDir: true },
});
