const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
const ctx = vm.createContext({
  document:{querySelector:()=>({addEventListener(){}}),addEventListener(){}},
  crypto:require('node:crypto').webcrypto, URL
});
const run = js => vm.runInContext(js,ctx);
const data = js => JSON.parse(JSON.stringify(run(js)));
for(const file of ['sentence-building.js','app.js','speech.js'])run(fs.readFileSync(__dirname+'/'+file,'utf8'));
const deck=data('sentenceBuildingSet');
assert.equal(deck.group,'Spanish');
assert.equal(deck.cards.length,100);
for(const side of ['front','back']){
  const lines=deck.cards.map(card=>card[side].split('\n'));
  assert(lines.every(row=>row.length===2 && row.every(line=>line && !line.includes('…'))));
  assert.equal(new Set(lines.flat()).size,200);
}
const first=deck.cards[0];
ctx.old={...deck,readFirst:'back',cards:[
  {...first,front:'I want to…\n'+first.front,back:'Quiero…\n'+first.back},
  {...first,front:'My note…\nMy custom example.',back:'Quiero…\n'+first.back}
]};
const updated=data('removeSentenceHeadings(old)');
assert.deepEqual(updated.cards[0],first);
assert.equal(updated.cards[1].front,ctx.old.cards[1].front);
assert.equal(updated.cards[1].back,first.back);
assert.equal(updated.readFirst,'back');
assert(run('removeSentenceHeadings(sentenceBuildingSet)===sentenceBuildingSet'));
assert(run("removeSentenceHeadings({...old,id:'other',title:'Other'}).cards===old.cards"));
const scenes=new Set(deck.cards.map(c=>c.frontImage));
assert.equal(scenes.size,10);
for(const file of scenes){
  assert.equal(deck.cards.filter(c=>c.frontImage===file && c.backImage===file).length,10);
  assert.equal(fs.readFileSync(__dirname+'/'+file).toString('ascii',8,12),'WEBP');
  assert.equal(run('safeImage('+JSON.stringify(file)+')'),file);
}
assert.equal(run("safeImage('sentence-art/../bus.webp')"),'');
assert.deepEqual(data("validateImported(importDelimited(setsToCsv([sentenceBuildingSet]),'set.csv'))[0].cards"),deck.cards);
for(const side of ['front','back']){
  ctx.side=side;
  run("sets=[{...sentenceBuildingSet,readFirst:side}]; session={mode:'flash',index:0,cards:groupStudyCards('Spanish')}");
  assert.equal(run('studySpeechLanguage()'),side==='front'?'en':'es');
  assert.equal(run('studySpeechText()'),deck.cards[0][side]);
  assert.equal(run('session.flipped=true;studySpeechLanguage()'),side==='front'?'es':'en');
  assert.equal(run("studyAttachments(session.cards[0],'back').length"),1);
  assert.equal(run('quizAnswerImage(session.cards[0])'),'');
}
console.log('Sentence building passed for 100 patterns, 200 examples, 10 scenes, CSV, and bilingual reading order.');
