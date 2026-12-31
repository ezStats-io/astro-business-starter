import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('all demo routes render locally with preview index exclusions', async () => {
  for (const route of ['', 'services/', 'bookkeeping/', 'payroll/', 'tax-preparation/', 'about/', 'quote/', 'privacy/']) {
    const html = await readFile(new URL(`../dist/${route}index.html`, import.meta.url), 'utf8');
    assert.match(html, /name="robots" content="noindex, follow"/);
    assert.doesNotMatch(html, /(?:src|action)="https?:\/\//);
  }
  assert.match(await readFile(new URL('../dist/404.html', import.meta.url), 'utf8'), /Page unavailable/);
  assert.equal((await readFile(new URL('../dist/_redirects', import.meta.url), 'utf8')).trim(),
    '/services/bookkeeping/ /bookkeeping/ 301');
});
