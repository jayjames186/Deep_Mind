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
  assert.ok(set.cards.every(c=>c[side].trim() && c.backImage===c.frontImage));
}
for (const [i,c] of set.cards.entries()) {
  assert.equal(c.frontImage, 'careerhub-art/' + String(i+1).padStart(2,'0') + '.webp');
  assert.equal(fs.readFileSync(__dirname+'/'+c.frontImage).toString('ascii',8,12),'WEBP');
}
assert.equal(run("safeImage('careerhub-art/73.webp')"),'');
assert.equal(run("safeImage('careerhub-art/../01.webp')"),'');
ctx.existing = {...set,cards:set.cards.map(c=>({...c,frontImage:'',backImage:''})).reverse()};
ctx.existing.cards[1].frontImage='https://example.com/photo.jpg';
ctx.existing.cards[2].backImage='https://example.com/answer.jpg';
ctx.existing.cards[3].front='Edited prompt';
const upgraded=json('addCareerHubImages(existing)');
assert.equal(upgraded.cards[0].frontImage,'careerhub-art/72.webp');
assert.equal(upgraded.cards[0].backImage,'careerhub-art/72.webp');
assert.equal(upgraded.cards[1].frontImage,ctx.existing.cards[1].frontImage);
assert.equal(upgraded.cards[1].backImage,ctx.existing.cards[1].frontImage);
assert.equal(upgraded.cards[2].backImage,ctx.existing.cards[2].backImage);
assert.equal(upgraded.cards[3].frontImage,'');
assert.equal(ctx.existing.cards[0].frontImage,'');
ctx.previous = {...set,readFirst:'back',cards:set.cards.map(c=>({...c,backImage:''})).reverse()};
assert.deepEqual(json('addCareerHubImages(previous,true).cards'),[...set.cards].reverse());
assert.equal(run('addCareerHubImages(previous,true).readFirst'),'back');
assert.equal(run('addCareerHubImages(existing,true).cards[0].frontImage'),'');
assert.equal(run('addCareerHubImages(careerHubSet,true)===careerHubSet'),true);
assert.equal(run('quizAnswerImage(careerHubSet.cards[0])'),'');
assert.equal(run("quizAnswerImage({...careerHubSet.cards[0],back:''})"),set.cards[0].backImage);
assert.equal(run("quizAnswerImage({...careerHubSet.cards[0],backImage:'careerhub-art/02.webp'})"),'careerhub-art/02.webp');
assert.equal(run("addCareerHubImages({...existing,id:'other',title:'Other'}).cards === existing.cards"),true);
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
