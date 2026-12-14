// Checks the Ukrainian texts against the source code. Run with `node --test`.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const I = require('../src/i18n.js');
const V = require('../src/content/viewmodels.js');

const SRC = path.join(__dirname, '..', 'src');
const read = (file) => fs.readFileSync(path.join(SRC, file), 'utf8');
const JS = ['background.js', 'lib/api.js', 'options/options.js', 'content/panel.js', 'content/attach-product.js', 'content/viewmodels.js'];
const STRING = String.raw`('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")`;
const text = (literal) => literal.slice(1, -1).replace(/\\(.)/g, '$1');
const marks = (value) => [...new Set(value.match(/\{\w+\}/g) || [])].sort();

function usedTexts() {
  const used = new Set();
  for (const file of JS) {
    const code = read(file);
    for (const m of code.matchAll(new RegExp(String.raw`\bt\(\s*${STRING}`, 'g'))) used.add(text(m[1]));
    for (const m of code.matchAll(new RegExp(String.raw`\bplural\([^,]+,\s*${STRING}`, 'g'))) used.add(text(m[1]));
    // Texts kept in constants and translated when they are shown.
    for (const m of code.matchAll(new RegExp(String.raw`(?:\bhint: |\b(?:timeout|error|disabled|not_needed): |_NOTE = |_NARROW = |\|\| )${STRING}`, 'g'))) {
      if (/ /.test(text(m[1]))) used.add(text(m[1]));
    }
  }
  for (const m of read('options/options.html').matchAll(/data-i18n>([^<]+)</g)) used.add(m[1].trim());
  // Shown to nobody: an answer to a script that has no right to ask.
  used.delete('Not permitted from this context.');
  return used;
}

test.afterEach(() => I.setLanguage('en'));

test('every text in the code has a Ukrainian translation', () => {
  const used = usedTexts();
  assert.ok(used.size > 120, `found only ${used.size} texts`);
  assert.deepEqual([...used].filter((key) => !Object.hasOwn(I.UK, key)), []);
});

test('translations keep the values of the English text', () => {
  for (const [key, value] of Object.entries(I.UK)) {
    for (const form of [].concat(value)) {
      assert.deepEqual(marks(form), marks(key), key);
    }
  }
});

test('no translation is left without use', () => {
  const code = [...JS, 'options/options.html'].map(read).join('\n').replace(/\\'/g, "'");
  // Server texts, which the code never names.
  const server = ['Great time to buy', 'Good price', 'About average', 'A bit pricey', "Wait — it's expensive right now", 'Not enough data yet'];
  assert.deepEqual(Object.keys(I.UK).filter((key) => !server.includes(key) && !code.includes(key)), []);
});

test('Ukrainian plurals', () => {
  I.setLanguage('uk');
  const stores = (n) => I.plural(n, '{n} store', '{n} stores');
  assert.deepEqual([1, 2, 5, 11, 21, 22].map(stores), ['1 магазин', '2 магазини', '5 магазинів', '11 магазинів', '21 магазин', '22 магазини']);
});

test('a text without a translation stays English, and a value is never read as a mark', () => {
  I.setLanguage('uk');
  assert.equal(I.t('Something new'), 'Something new');
  assert.equal(I.t('toString'), 'toString');
  assert.equal(I.t('Cheaper at {store}', { store: '$& {store}' }), 'Дешевше в $& {store}');
});

test('the insights are Ukrainian, with prices in hryvnia', () => {
  I.setLanguage('uk');
  const entry = (store_id, store_name, price, is_current) => ({ store_id, store_name, price, is_current, currency: 'UAH', locale: 'uk-UA', url: `https://${store_id}.test/`, history: {} });
  const vm = V.buildInsights(
    { id: 1, title: 'Товар', price_cache: [entry(1, 'Telemart', 4500, false), entry(2, 'Rozetka', 4999, true)] },
    { dealScore: { verdictKey: 'good', verdict: 'Good price' } },
    'https://2.test/',
  );
  assert.equal(vm.verdict.headline, 'Дешевше в Telemart');
  assert.equal(vm.verdict.detail.replace(/\s/g, ' '), 'Rozetka: Гарна ціна. Але в Telemart ви заощадите 499 ₴.');
  assert.equal(vm.here.priceLabel.replace(/\s/g, ' '), '4 999,00 ₴');
});

test('a product without price history gets no price verdict', () => {
  const vm = V.buildInsights(
    { id: 1, price_cache: [{ store_id: 1, store_name: 'Rozetka', price: 100, is_current: true, history: {} }] },
    { dealScore: { verdictKey: 'unknown', verdict: 'Not enough data yet' }, percentile: { percentCheaperThan: 0 } },
    'https://rozetka.com.ua/',
  );
  assert.equal(vm.verdict.headline, 'Not enough data yet');
  assert.equal(vm.verdict.detail, 'Rozetka has the best price right now.');
});

test('the reason of the server replaces the advice to change selectors', () => {
  const vm = V.buildTrack({ price: null, problem: 'No such product.' }, [{ id: 1 }], 'rozetka.com.ua');
  assert.equal(vm.problem, 'No such product.');
  assert.equal(vm.priceSub, 'the server explains why below');
  assert.equal(V.buildTrack({ price: 5, problem: null }, [], 'x.ua').problem, null);
});
