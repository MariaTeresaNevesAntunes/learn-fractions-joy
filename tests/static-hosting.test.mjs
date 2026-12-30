import { readFileSync, readdirSync } from 'node:fs';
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

test('the single Pages workflow builds main pushes and publishes dist', () => {
  const workflow = read('.github/workflows/deploy.yml');
  const workflows = readdirSync(new URL('../.github/workflows/', import.meta.url))
    .filter((file) => /\.ya?ml$/.test(file))
    .filter((file) => read(`.github/workflows/${file}`).includes('actions/deploy-pages@'));
  assert.deepEqual(workflows, ['deploy.yml']);
  assert.match(workflow, /push:\s+branches:\s+- main/);
  assert.match(workflow, /run: npm ci && npm run build/);
  assert.match(workflow, /uses: actions\/upload-pages-artifact@v3\s+with:\s+path: dist/);
  assert.match(workflow, /needs: build/);
  assert.match(workflow, /uses: actions\/deploy-pages@v4/);
});

test('Pages verifies CNAME, ads.txt and 404.html before uploading', () => {
  const workflow = read('.github/workflows/deploy.yml');
  assert.match(workflow, /for file in CNAME ads\.txt 404\.html; do/);
  assert.match(workflow, /cp "public\/\$file" "dist\/\$file"/);
  assert.match(workflow, /test -s "dist\/\$file"/);
  assert.match(workflow, /cmp "public\/\$file" "dist\/\$file"/);
  assert.ok(workflow.indexOf('cmp "public/$file" "dist/$file"') < workflow.indexOf('actions/upload-pages-artifact@'));
});

test('the npm lockfile matches every direct dependency in the manifest', () => {
  const manifest = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  for (const group of ['dependencies', 'devDependencies']) {
    assert.deepEqual(lock.packages[''][group], manifest[group]);
    for (const name of Object.keys(manifest[group])) {
      assert.ok(lock.packages[`node_modules/${name}`], `${name} must have a locked package`);
    }
  }
});

test('Pages has publication permissions and uses the verified Node version', () => {
  const workflow = read('.github/workflows/deploy.yml');
  assert.match(workflow, /permissions:\s+contents: read\s+pages: write\s+id-token: write/);
  assert.match(workflow, /node-version: 22/);
  assert.match(workflow, /cache: npm\s+cache-dependency-path: package-lock\.json/);
});
test('every public page is in the sitemap and the Pages route copies', () => {
  const paths = [...read('src/App.tsx').matchAll(/<Route path="\/([^"*:]+)"/g)].map((m) => m[1]);
  assert.ok(paths.includes('fracoes-algebricas'));
  const copies = read('.github/workflows/deploy.yml').match(/for route in (.+); do/)[1].split(' ');
  const sitemap = read('public/sitemap.xml');
  for (const path of paths) {
    assert.ok(copies.includes(path), `route copy missing for ${path}`);
    if (path !== 'contato') assert.ok(sitemap.includes(`https://learn-fractions-joy.com/${path}/</loc>`), `sitemap missing ${path}`);
  }
});
