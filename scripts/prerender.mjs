import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../.ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const year = new Date().getFullYear();
const placeholder = '<div id="root"></div>';

if (!html.includes(placeholder)) throw new Error('Missing React mount point in built HTML.');
await writeFile(file, html.replace(placeholder, () =>
  `<div id="root" data-rendered-year="${year}">${render(year)}</div>`,
));
