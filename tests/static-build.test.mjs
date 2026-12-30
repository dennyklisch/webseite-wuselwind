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

test('all design routes, project details and 404 are built', () => {
  for (const route of ['', 'projekte/', 'projekte/sachspenden-2025/', 'projekte/buchlesung-2025/', 'projekte/fruehlingsfest-2026/', 'projekte/sommerfest-zirkus-2026/', 'projekte/st-martinsfest-2026/', 'ueber-uns/', 'spenden/', 'mitglied-werden/', 'unternehmen/', 'kontakt/', 'impressum/', 'datenschutz/']) {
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
test('privacy and approved bank details only on donation page', () => {
  for (const [file,html] of markup) {
    const ibanPattern = /\bDE\d{2}(?:\s*\d){18}\b/gi;
    const matches = html.match(ibanPattern) ?? [];
    if (file === resolve(dist,'spenden','index.html')) {
      assert.equal(matches.length, 1, 'one approved IBAN on the donation page');
      const iban = matches[0].replace(/\s/g,'');
      const converted = (iban.slice(4) + iban.slice(0,4)).replace(/[A-Z]/g,c => String(c.charCodeAt(0)-55));
      assert.equal(BigInt(converted) % 97n, 1n, 'IBAN checksum');
      assert.match(html,/id="copy-iban"/);
    } else assert.equal(matches.length,0,file);
    assert.doesNotMatch(html,/paypal\.me|<form\b|<iframe\b/i,file);
    assert.doesNotMatch(html,/<script[^>]+src="https?:/i,file);
    assert.doesNotMatch(html,/<style(?:\s|>)|\bstyle="/i,file);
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

test('approved JHV results agree on all entry pages', () => {
  for (const route of ['', 'projekte/', 'spenden/', 'mitglied-werden/', 'unternehmen/']) {
    assert.match(markup.get(resolve(dist,route,'index.html')),/2\.240,51\s*€/);
  }
  const projects = markup.get(resolve(dist,'projekte','index.html'));
  for (const value of ['946 €', '868,01 €', '426,50 €', '57 Stimmen', '17 Stimmen', '13 Stimmen', '11 Stimmen', 'Kinderyoga', '3D-Drucker', 'nicht stattfinden']) assert.ok(projects.includes(value),value);
  assert.equal((projects.match(/8 Stimmen/g)||[]).length,2);
  assert.doesNotMatch(projects,/3\.186,01/,'internal account balance must not be published');
});
test('local design assets and interaction script are built', async () => {
  for (const path of ['assets/logo.png','assets/uebergabe.jpg','assets/kita.jpg','site.js']) assert.ok((await stat(resolve(dist,path))).size>0,path);
  const script=await readFile(resolve(dist,'site.js'),'utf8');
  assert.doesNotMatch(script,/DE\d{20}/,'bank data must come from the rendered approved data source, not a second hard-coded value');
});
