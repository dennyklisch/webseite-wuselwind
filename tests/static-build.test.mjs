import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const result = await Promise.all(entries.map(e => e.isDirectory() ? walk(resolve(dir,e.name)) : resolve(dir,e.name)));
  return result.flat();
}
const files = await walk(dist);
const pages = files.filter(p => p.endsWith('.html'));
const markup = new Map(await Promise.all(pages.map(async p => [p,await readFile(p,'utf8')])));

test('all required foundation routes and 404 are built', () => {
  for (const route of ['', 'projekte/', 'projekte/sachspenden-2025/', 'projekte/buchlesung-2025/', 'ueber-uns/', 'spenden/', 'mitglied-werden/', 'unternehmen/', 'kontakt/', 'impressum/', 'datenschutz/']) {
    assert.ok(markup.has(resolve(dist,route,'index.html')), route);
  }
  assert.ok(markup.has(resolve(dist,'404.html')));
});
test('all pages have one H1, title, description, lang, skip link and preview noindex', () => {
  for (const [file,html] of markup) {
    assert.equal((html.match(/<h1(?:\s|>)/gi)||[]).length,1,file);
    assert.match(html,/<html[^>]+lang="de"/i,file);
    assert.match(html,/<title>[^<]+<\/title>/i,file);
    assert.match(html,/<meta name="description" content="[^"]+"/i,file);
    assert.match(html,/<meta name="robots" content="noindex,nofollow"/i,file);
    assert.match(html,/href="#main"/i,file);
    assert.match(html,/<main id="main"/i,file);
  }
});
test('internal hrefs, assets and fragment identifiers resolve', async () => {
  for (const [file,html] of markup) {
    for (const match of html.matchAll(/\b(?:href|src)="([^"]*)"/g)) {
      const url = match[1];
      if (!url.startsWith('/') && !url.startsWith('#')) continue;
      assert.ok(!url.startsWith('//'),`${file} - ${url}`);
      const [path,fragment] = url.split('#');
      let target = path ? resolve(dist,path.replace(/^\//,'')) : file;
      if ((await stat(target)).isDirectory()) target = resolve(target,'index.html');
      assert.ok(files.includes(target),`${file} - ${url}`);
      if (fragment) assert.ok(markup.get(target)?.includes(`id="${fragment}"`),`${file} - ${url}`);
    }
  }
});
test('privacy and payment release guard', () => {
  for (const [file,html] of markup) {
    assert.doesNotMatch(html,/\bDE\d{2}(?:\s*\d){18}\b/i,file);
    assert.doesNotMatch(html,/paypal\.me|<form\b|<iframe\b/i,file);
    assert.doesNotMatch(html,/<script[^>]+src="https?:/i,file);
    assert.doesNotMatch(html,/<style(?:\s|>)/i,file);
  }
});
test('preview crawl block, static headers and redirects copied', async () => {
  assert.match(await readFile(resolve(dist,'robots.txt'),'utf8'),/Disallow: \//);
  const headers = await readFile(resolve(dist,'_headers'),'utf8');
  for (const name of ['Content-Security-Policy','X-Robots-Tag','X-Content-Type-Options','X-Frame-Options','Referrer-Policy','Permissions-Policy']) assert.ok(headers.includes(name),name);
  const rules = await readFile(resolve(dist,'_redirects'),'utf8');
  for (const line of rules.trim().split('\n')) {
    const [from,to,code] = line.split(/\s+/);
    assert.notEqual(from,to);
    assert.equal(code,'301');
    assert.ok(markup.has(resolve(dist,to.replace(/^\//,''),'index.html')),to);
  }
});
