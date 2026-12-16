import { spawn, type ChildProcess } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const API_PORT = 8787;

function listening(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = net.connect({ port, host: '127.0.0.1' });
    const end = (open: boolean) => { socket.destroy(); resolve(open); };
    socket.setTimeout(500);
    socket.once('connect', () => end(true));
    socket.once('timeout', () => end(false));
    socket.once('error', () => end(false));
  });
}

// The page is useless without the API: people, profiles and threads all come
// from :8787. So the dev server brings it up itself when nothing is listening —
// open the site and the room behind it is already running. When `npm run dev`
// starts both, the API binds within a second and this stands down.
function apiBehindThePage(): Plugin {
  let child: ChildProcess | null = null;
  let timer: ReturnType<typeof setInterval> | null = null;
  let lastSpawn = 0;

  const spawnApi = () => {
    if (child) return;
    lastSpawn = Date.now();
    child = spawn(
      process.execPath,
      ['--env-file-if-exists=.env', '--import', 'tsx', 'src/index.ts'],
      { cwd: path.join(root, 'server'), stdio: 'inherit' },
    );
    child.on('exit', () => { child = null; });
  };

  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
    child?.kill();
    child = null;
  };

  return {
    name: 'rooms-api',
    async configureServer(server) {
      let up = await listening(API_PORT);
      for (let i = 0; i < 5 && !up; i++) {
        await new Promise((r) => setTimeout(r, 600));
        up = await listening(API_PORT);
      }
      if (!up) spawnApi();

      // And keep it alive: if the API dies mid-session, the page goes blank, so
      // the dev server checks every few seconds and brings it back.
      timer = setInterval(async () => {
        if (child || Date.now() - lastSpawn < 4000) return;
        if (!(await listening(API_PORT))) spawnApi();
      }, 4000);

      server.httpServer?.once('close', stop);
      process.once('exit', stop);
    },
  };
}

export default defineConfig({
  plugins: [react(), apiBehindThePage()],
  server: {
    // One address, like the API: bound to 127.0.0.1 so "localhost" cannot
    // resolve to ::1 and land on nothing.
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: { '/api': 'http://127.0.0.1:8787' },
  },
});
