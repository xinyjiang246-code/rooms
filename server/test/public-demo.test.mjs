import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../', import.meta.url));
const flags = { ...process.env, ROOMS_PUBLIC_DEMO: '1', MODEL_PROVIDER: 'placeholder', MODEL_API_KEY: '', PORT: '0' };

test('the demo opens only an in-memory database', () => {
  const files = execFileSync(process.execPath, [
    '--import', 'tsx', '--input-type=module', '-e',
    "import { db } from './src/db.ts'; console.log(JSON.stringify(db.prepare('PRAGMA database_list').all()));",
  ], { cwd, env: flags, encoding: 'utf8' });
  const main = JSON.parse(files.trim().split('\n').at(-1)).find(row => row.name === 'main');
  assert.equal(main.file, '');
});

test('the public preview shows the catalog but does not run or collect chats', { timeout: 15_000 }, async (t) => {
  const child = spawn(process.execPath, ['--import', 'tsx', 'src/index.ts'], { cwd, env: flags });
  t.after(() => child.kill());
  let log = '';
  const origin = await new Promise((resolve, reject) => {
    child.on('error', reject);
    child.stderr.on('data', chunk => { log += chunk; });
    child.once('exit', code => reject(new Error(`Preview exited with ${code}: ${log}`)));
    child.stdout.on('data', chunk => {
      log += chunk;
      const url = log.match(/server on (http:\/\/127\.0\.0\.1:\d+)/)?.[1];
      if (url) resolve(url);
    });
  });
  const health = await fetch(origin + '/api/health');
  const status = await health.json();
  assert.equal(status.publicDemo, true);
  assert.equal(status.localChatConfigured, false);
  assert.equal(health.headers.get('cache-control'), 'no-store');
  const people = await (await fetch(origin + '/api/people')).json();
  assert.ok(people.some(person => person.id === 'camus'));
  const sessions = await (await fetch(origin + '/api/sessions')).json();
  assert.deepEqual(sessions, []);
  const search = await (await fetch(origin + '/api/search?q=Camus')).json();
  assert.deepEqual(search.lines, []);
  const demoWrite = await fetch(origin + '/api/cities/paris/turns', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}',
  });
  assert.equal(demoWrite.status, 403);
});
