import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const web = import.meta.dirname;
const outDir = resolve(web, 'dist-preview');
const publicAssets = ['scenes/paris-paper.jpg', 'jackets/camus.jpg', 'jackets/sartre.jpg'];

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
      writeFileSync(resolve(outDir, '.nojekyll'), '');
    },
  }],
  build: { outDir, emptyOutDir: true },
});
