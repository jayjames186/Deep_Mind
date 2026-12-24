const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const elements = new Map();
const context = vm.createContext({
  document: {querySelector(selector) {
    if (!elements.has(selector)) elements.set(selector, {addEventListener() {}, value: ''});
    return elements.get(selector);
  }, addEventListener() {}},
  crypto: require('node:crypto').webcrypto
});
vm.runInContext(fs.readFileSync(__dirname + '/app.js', 'utf8'), context);
const run = code => vm.runInContext(code, context);
const data = code => JSON.parse(JSON.stringify(run(code)));
context.source = [
  {id: 'one', title: 'Identical title', group: 'Studio, "A"\n2027', cards: [{front: 'Question', back: 'Answer', frontImage: 'data:image/png;base64,AAAA', backImage: ''}]},
  {id: 'two', title: 'Identical title', cards: [{front: 'Other question', back: 'Other answer'}]}
];
const restored = data("validateImported(importDelimited(setsToCsv(source),'groups.csv'))");
assert.equal(restored[0].group, context.source[0].group);
assert.equal(restored[1].group, undefined);
assert.deepEqual(restored[0].cards, context.source[0].cards);
assert.notEqual(restored[0].id, restored[1].id);
context.legacy = 'set_id,set_title,set_description,term,definition,term_image,definition_image\n1,Old set,,Q,A,,';
assert.equal(data("validateImported(importDelimited(legacy,'legacy.csv'))")[0].group, undefined);
context.conflict = 'set_id,set_title,set_description,term,definition,term_image,definition_image,set_group\n1,Set,,Q,A,,,A\n1,Set,,Q2,A2,,,B';
assert.throws(() => run("importDelimited(conflict,'conflict.csv')"), /matching set details/);
context.bad = {format: 'deep-mind', version: 1, sets: [{...context.source[0], group: {name: 'Bad'}}]};
assert.throws(() => run('validateImported(bad)'), /Group names/);
context.bad.sets[0].group = 'a'.repeat(81);
assert.throws(() => run('validateImported(bad)'), /Group names/);
assert.deepEqual(data("libraryGroups([{group:'Studio'},{group:'   '},{}],['Empty','Empty',null])"), ['Empty', 'Studio']);
context.items = [{id: 'one', title: 'Biology', description: 'Cells', group: 'Science'}, {id: 'two', title: 'Spanish', description: ''}];
run("sets=items;activeGroup='Science'");
assert.equal(data('visibleSets()').length, 1);
elements.get('#search').value = 'spanish';
assert.equal(data('visibleSets()').length, 0);
run('activeGroup=null');
assert.equal(data('visibleSets()')[0].id, 'two');
elements.get('#search').value = '';
assert.deepEqual(data('visibleSets().map(s=>s.id)'), ['two']);
elements.get('#search').value = 'Biology';
assert.equal(data('visibleSets()').length,0);
run("addingToGroup='Science'");
assert.deepEqual(data('availableGroupSets().map(s=>s.id)'), ['two']);
elements.get('#groupSetSearch').value = 'Cells';
assert.equal(data('availableGroupSets()').length, 0);
elements.get('#groupSetSearch').value = 'Spanish';
assert.equal(data('availableGroupSets()')[0].id, 'two');
run("groups=['<img src=x onerror=alert(1)>']");
assert.ok(!run('groupOptions()').includes('<img'));
run('renderGroupFilters()');
assert.ok(!elements.get('#groupFilters').innerHTML.includes('<img'));

(async () => {
  const memory = new Map();
  let fail = false;
  context.mockDb = {transaction() {
    const tx = {}, staged = new Map();
    tx.objectStore = () => ({put(value, key) {staged.set(key, value);}});
    setImmediate(() => {
      if (fail) {tx.error = new Error('Storage full'); tx.onabort();}
      else {for (const [key, value] of staged) memory.set(key, value); tx.oncomplete();}
    });
    return tx;
  }};
  run("db=mockDb;groups=['Empty'];sets=[]");
  await run('persist(items)');
  assert.deepEqual(data('groups'), ['Empty', 'Science']);
  assert.deepEqual(JSON.parse(JSON.stringify(memory.get('groups'))), ['Empty', 'Science']);
  assert.equal(memory.get('sets').length, 2);
  fail = true;
  await assert.rejects(run("persist([],['Replacement'])"), /Storage full/);
  assert.equal(run('sets.length'), 2);
  assert.deepEqual(data('groups'), ['Empty', 'Science']);
  assert.equal(memory.get('sets').length, 2);
  console.log('Passed: group CSV round-trip with images and quoted names, legacy imports, conflicting metadata, invalid names, filtering, escaping, empty groups, atomic persistence, and failed saves.');
})().catch(error => {console.error(error); process.exitCode = 1;});
