const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = file => fs.readFileSync(__dirname + '/' + file, 'utf8');
const ctx = vm.createContext({
  document:{querySelector:()=>({addEventListener(){}}),addEventListener(){}},
  crypto:require('node:crypto').webcrypto, URL
});
const run = js => vm.runInContext(js, ctx);
const json = js => JSON.parse(JSON.stringify(run(js)));
for (const file of ['careerhub.js','app.js','speech.js']) run(source(file));
const set = json('careerHubSet');
assert.equal(set.group, 'Spanish');
assert.equal(set.cards.length, 72);
for (const side of ['front','back']) {
  assert.equal(new Set(set.cards.map(c=>c[side])).size, set.cards.length);
  assert.ok(set.cards.every(c=>c[side].trim() && !c[side+'Image']));
}
assert.deepEqual(json("validateImported(importDelimited(setsToCsv([careerHubSet]),'test.csv'))[0].cards"),set.cards);
run("session={setId:careerHubSet.id,mode:'flash',index:0,cards:careerHubSet.cards}");
assert.equal(run('studySpeechLanguage()'),'en');
assert.equal(run('studySpeechText()'),'Good morning. How can I help you?');
assert.equal(run('session.flipped=true;studySpeechLanguage()'),'es');
assert.equal(run('studySpeechText()'),'Buenos días. ¿En qué le puedo ayudar?');
run("session={mode:'quiz',index:0,cards:[{sourceSetTitle:careerHubSet.title},{sourceSetId:spanishPhraseSet.id}]}");
assert.equal(run('studySpeechLanguage()'),'en');
assert.equal(run('session.index=1;studySpeechLanguage()'),'es');
assert.equal(run("session.mode='flash';session.flipped=true;studySpeechLanguage()"),'en');
assert.equal(run('session.index=0;studySpeechLanguage()'),'es');
console.log('Passed CareerHub text, CSV, and bilingual reading order for both sets.');
