import { cpSync, existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const browser = 'dist/portfolio/browser';
const origin = 'https://ricardomedlovalus.com.br';
const excluded = new Set(['pagina-nao-encontrada', 'assets', 'fonts', 'media']);

const notFound = join(browser, 'pagina-nao-encontrada', 'index.html');
if (!existsSync(notFound)) {
  throw new Error('Prerender da página 404 não foi gerado.');
}
cpSync(notFound, join(browser, '404.html'));

function collectPaths(dir, prefix = '') {
  const paths = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || excluded.has(entry.name)) {
      continue;
    }
    const next = `${prefix}/${entry.name}`;
    const nestedIndex = join(dir, entry.name, 'index.html');
    if (existsSync(nestedIndex)) {
      paths.push(next);
    }
    paths.push(...collectPaths(join(dir, entry.name), next));
  }
  return paths;
}

const paths = ['/', ...collectPaths(browser)];
const lastmod = statSync(join(browser, 'index.html')).mtime.toISOString().slice(0, 10);
const body = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map((path) => {
    const loc = path === '/' ? `${origin}/` : `${origin}${path}`;
    return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
  }),
  '</urlset>',
  '',
].join('\n');

writeFileSync(join(browser, 'sitemap.xml'), body);
writeFileSync('public/sitemap.xml', body);
