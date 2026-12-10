import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const index = read('index.html');
const fallback = read('public/404.html');
const inlineScript = (html) => html.match(/<script>([\s\S]*?)<\/script>/)?.[1];

test('ads.txt has exactly the required publisher line', () => {
  assert.equal(read('public/ads.txt').trimEnd(), 'google.com, pub-8664195567929159, DIRECT, f08c47fec0942fa0');
});

test('CNAME contains only the GitHub Pages custom domain', () => {
  assert.equal(read('public/CNAME'), 'learn-fractions-joy.com');
});

test('AdSense is declared in the head and remains inert before consent', () => {
  const head = index.split('</head>')[0];
  assert.match(head, /<script\s+id="mtna-adsense-script"\s+type="text\/plain"\s+async\s+src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-8664195567929159"\s+crossorigin="anonymous"/);
});

test('GitHub Pages fallback restores a subpage including query and fragment', () => {
  let redirected;
  vm.runInNewContext(inlineScript(fallback), { window: { location: {
    pathname: '/teoria/module-1', search: '?exemplo=1%2F2', hash: '#pratica',
    replace: (value) => { redirected = value; },
  } } });
  let restored;
  vm.runInNewContext(inlineScript(index), { URLSearchParams, window: {
    location: { search: new URL(redirected, 'https://learn-fractions-joy.com').search },
    history: { replaceState: (_state, _title, value) => { restored = value; } },
  } });
  assert.equal(restored, '/teoria/module-1?exemplo=1%2F2#pratica');
});

test('route recovery refuses an external protocol-relative address', () => {
  let changed = false;
  vm.runInNewContext(inlineScript(index), { URLSearchParams, window: {
    location: { search: '?mtna-route=%2F%2Fexample.com' },
    history: { replaceState: () => { changed = true; } },
  } });
  assert.equal(changed, false);
});