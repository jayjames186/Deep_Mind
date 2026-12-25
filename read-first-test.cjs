const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ctx = vm.createContext({
  document:{querySelector:()=>({addEventListener(){}}),addEventListener(){}},
  crypto:require('node:crypto').webcrypto, URL
});
const run = js => vm.runInContext(js,ctx);
const data = js => JSON.parse(JSON.stringify(run(js)));
for(const file of ['careerhub.js','app.js','speech.js'])run(fs.readFileSync(__dirname+'/'+file,'utf8'));

const original = data('careerHubSet');
run(`sets=[{...careerHubSet,readFirst:'back'}, {...spanishPhraseSet,group:'Spanish'}];
  session={mode:'flash', index:0, flipped:false, cards:groupStudyCards('Spanish')}`);
assert.match(run('readFirstOptions(sets[0])'), /selected>Spanish · Answer/);
assert.match(run('readFirstOptions(sets[1])'), /selected>Spanish · Question/);
assert.match(run('readFirstOptions()'), /selected>Term \/ question/);

function checkSpeech(text,lang,definition) {
  assert.equal(run('studySpeechText()'),text);
  assert.equal(run('studySpeechLanguage()'),lang);
  assert.equal(run('studyReadsDefinition()'),definition);
}
checkSpeech(original.cards[0].back,'es',true);
assert.deepEqual(data("studyAttachments(session.cards[0],'front')"),[
  {side:'front', image:original.cards[0].backImage, label:'Definition image'}
]);
run('session.flipped=true');
checkSpeech(original.cards[0].front,'en',false);
assert.deepEqual(data("studyAttachments(session.cards[0],'back')"),[
  {side:'back', image:original.cards[0].frontImage, label:'Question image'}
]);
run('session.index=careerHubSet.cards.length; session.flipped=false');
checkSpeech('Hola, ¿qué tal?','es',false);
run("session.mode='quiz';session.index=0");
checkSpeech(original.cards[0].back,'es',true);
assert.equal(run("session.cards[0].back"),original.cards[0].front);
assert.deepEqual(data('careerHubSet'),original);

run(`const diagram=studyCardsForSet({readFirst:'back',cards:[
  {front:'Sketch',back:'Gesture',studioDiagram:'drawing-01',backImage:'spanish-art/01.webp'}
]})[0]`);
assert.deepEqual(data("studyAttachments(diagram,'back').map(x=>x.image)"),
  ['spanish-art/01.webp','studio-art/drawing-01.webp']);
assert.equal(run("studyAttachments(diagram,'front')[0].label"),'Definition image');

const fromCsv=data("validateImported(importDelimited(setsToCsv(sets),'cards.csv'))");
assert.equal(fromCsv[0].readFirst,'back');
assert.equal(fromCsv[0].cards[0].front,original.cards[0].front);
assert.equal(fromCsv[0].cards[0].frontImage,original.cards[0].frontImage);
assert.notEqual(fromCsv[1].readFirst,'back');
assert.ok(!run('setsToCsv([careerHubSet])').includes('read_first'));
console.log('Read order passed for group study, quiz prompts, speech, images and CSV backups.');
