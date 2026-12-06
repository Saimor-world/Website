import { copyFile, cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const folder = dirname(fileURLToPath(import.meta.url));
const root = resolve(folder, '../..');
const output = resolve(process.argv[2] ?? join(folder, 'dist'));
const previous = JSON.parse(await readFile(join(folder, '../website-beta-2026-12-06/bundle.json'), 'utf8'));

await mkdir(output, { recursive: true });
await cp(join(folder, 'site'), output, { recursive: true });
await mkdir(join(output, 'mora'), { recursive: true });
await copyFile(join(output, 'de/index.html'), join(output, 'index.html'));
await copyFile(join(output, 'os/index.html'), join(output, 'mora/index.html'));
await writeFile(join(output, 'art/os-universe.svg'), previous.files['art/os-universe.svg']);

for (const [asset, original] of Object.entries(previous.assets)) {
  await copyFile(join(root, original), join(output, asset));
}
