#!/usr/bin/env node
/* Dev server: builds once, rebuilds when a content JSON or asset changes,
   and serves site/ on http://localhost:5500. */
import { watch } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..', 'site');
const build = () => spawnSync(process.execPath, [join(here, 'build.mjs')], { stdio: 'inherit' });

build();
let timer = 0;
for (const dir of ['videos', 'projects', 'case-studies']) {
  watch(join(site, dir), { recursive: true }, (_, file) => {
    if (!file || file.endsWith('.html')) return; // ignore our own output
    clearTimeout(timer);
    timer = setTimeout(build, 150);
  });
}
spawn('npx', ['--yes', 'serve@14', site, '-l', '5500'], { stdio: 'inherit' });
