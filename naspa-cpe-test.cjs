const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const elements = new Map();
const ctx = vm.createContext({
  document: {
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, {addEventListener() {}});
      return elements.get(selector);
    },
    addEventListener() {}
  },
  crypto: require('node:crypto').webcrypto
});
const run = code => vm.runInContext(code, ctx);
const data = code => JSON.parse(JSON.stringify(run(code)));
run(fs.readFileSync(__dirname + '/naspa-cpe.js', 'utf8'));
const app = fs.readFileSync(__dirname + '/app.js', 'utf8');
run(app.replace(/init\(\);\s*$/, ''));

const modules = data('naspaCpeSets');
assert.equal(modules.length, 8);
assert.equal(new Set(modules.map(s => s.id)).size, 8);
modules.forEach((s, i) => {
  assert.ok(s.title.startsWith(`NASPA CPE Module ${i + 1} - `));
  assert.equal(s.cards.length, 10);
  assert.ok(s.cards.every(c => c.front && c.back));
});
assert.match(modules[0].cards[7].back, /“I keep those conversations private/);
const restored = data("validateImported(importDelimited(setsToCsv(naspaCpeSets), 'NASPA.csv'))");
restored.forEach((s, i) => {
  assert.equal(s.title, modules[i].title);
  assert.equal(s.description, modules[i].description);
  assert.deepEqual(s.cards, modules[i].cards);
});
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
assert.ok(html.indexOf('src="naspa-cpe.js"') < html.indexOf('src="app.js"'));
assert.match(app, /await addSpanishPhraseSet\(\);await addNaspaCpeSets\(\);renderOverclock\(\)/);
assert.match(app, /document.addEventListener\('DOMContentLoaded', init, \{once: true\}\)/);

(async () => {
  const userSet = {id: 'user-set', title: 'My own set', cards: [{front: 'A', back: 'B'}]};
  const memory = new Map([['sets', [userSet]]]);
  ctx.mockDb = {
    transaction() {
      let pending = 0;
      const tx = {};
      const store = {
        get(key) {
          pending++;
          const req = {};
          setImmediate(() => {
            req.result = memory.get(key);
            req.onsuccess?.();
            if (--pending === 0) setImmediate(() => tx.oncomplete?.());
          });
          return req;
        },
        put(value, key) { memory.set(key, value); }
      };
      tx.objectStore = () => store;
      return tx;
    }
  };
  run('db = mockDb; sets = []');
  await run('addNaspaCpeSets()');
  assert.equal(memory.get('sets').length, 9);
  assert.deepEqual(memory.get('sets')[0], userSet);
  assert.equal(data('sets').slice(1).reduce((n, s) => n + s.cards.length, 0), 80);
  await run('addNaspaCpeSets()');
  assert.equal(memory.get('sets').length, 9);

  const edited = {...memory.get('sets')[1], title: 'My edited CPE module'};
  memory.set('sets', [userSet, edited]);
  await run('addNaspaCpeSets()');
  assert.deepEqual(data('sets'), [userSet, JSON.parse(JSON.stringify(edited))]);

  // Existing IDs are retained even if the marker has not yet been written.
  memory.delete('seed:naspa-cpe-modules-1-8-v1');
  await run('addNaspaCpeSets()');
  assert.equal(memory.get('sets').length, 9);
  assert.equal(memory.get('sets')[1].title, edited.title);
  assert.equal(memory.get('sets').filter(s => s.id === edited.id).length, 1);

  // A new/empty library receives all eight modules.
  memory.clear();
  await run('addNaspaCpeSets()');
  assert.equal(memory.get('sets').length, 8);
  console.log('Passed: all 80 CPE cards, Unicode, CSV round-trip, startup order, new/existing libraries, repeat loads, edits, deletions, and existing IDs.');
})().catch(error => { console.error(error); process.exitCode = 1; });
