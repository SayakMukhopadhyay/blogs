import { spawn } from 'node:child_process';
import { cp, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteId } from '../lib/profiles.ts';

const [command, profile, ...args] = process.argv.slice(2);
const site = siteId(profile);
const cwd = fileURLToPath(new URL('../', import.meta.url));
const env = { ...process.env, BLOG_SITE: site, NODE_ENV: command === 'dev' ? 'development' : 'production' };
const require = createRequire(import.meta.url);

function run(entry, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [require.resolve(entry), ...args], { cwd, env, stdio: 'inherit' });
    child.once('error', reject);
    child.once('exit', (code) => resolve(code ?? 1));
  });
}

if (command === 'check') {
  const code = await run('next/dist/bin/next', ['typegen']);
  process.exitCode = code || (await run('typescript/bin/tsc', ['--noEmit', ...args]));
} else {
  const publicDir = join(cwd, 'public');
  await rm(publicDir, { recursive: true, force: true });
  await cp(join(cwd, 'content', site, 'public'), publicDir, { recursive: true });
  process.exitCode = await run('next/dist/bin/next', [command, ...args]);
}
