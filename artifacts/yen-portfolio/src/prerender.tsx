import { readFile, writeFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import App from './App';

const path = 'dist/public/index.html';
const template = await readFile(path, 'utf8');
if (!template.includes('<!--portfolio-->'))
  throw Error('Missing portfolio placeholder');
await writeFile(
  path,
  template.replace('<!--portfolio-->', () => renderToString(<App />)),
);
