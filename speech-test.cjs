const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const code = fs.readFileSync(__dirname + '/speech.js', 'utf8');
const female = {name:'Microsoft Zira Desktop - English (United States)', voiceURI:'zira', lang:'en-US', localService:true, default:true};
const male = {name:'Microsoft David Desktop - English (United States)', voiceURI:'david', lang:'en-US', localService:true, default:false};
const mark = {name:'Microsoft Mark Desktop - English (United States)', voiceURI:'mark', lang:'en-US', localService:true, default:false};
function harness(options = {}) {
  const nodes = new Map(), stored = new Map(), timers = new Map(), events = new Map();
  for (const id of ['study','speechVoice','speechGender','speechEnabled','previewSpeech','speechVoiceHelp','speechSaveStatus','speechPreviewStatus','speechStudyStatus','stopSpeechPreview','stopStudySpeech']) nodes.set('#'+id,{hidden:false,value:'',textContent:'',innerHTML:'',listeners:{},addEventListener(type, fn){this.listeners[type]=fn;}});
  const speakers = [], engine = {voices:options.voices ?? [female,male,mark],cancelled:0,getVoices(){return this.voices;},speak(u){speakers.push(u);},cancel(){this.cancelled++;},addEventListener(type,fn){events.set(type,fn);}};
  let timerId = 0;
  if (options.stored !== undefined) stored.set('deep-mind:read-aloud', options.stored);
  const document = {hidden:false,addEventListener(type,fn){events.set(type,fn);}};
  const window = {addEventListener(type,fn){events.set(type,fn);}};
  if (!options.unsupported) {window.speechSynthesis=engine;window.SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};}
  const ctx = vm.createContext({window,document,navigator:{language:'en-US'},$:s=>nodes.get(s)||null,
    esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
    localStorage:{getItem:k=>stored.get(k)??null,setItem:(k,v)=>stored.set(k,v)},
    session:{mode:'flash',flipped:false,index:0,cards:[{front:'Read this question.',back:'First definition.'},{front:'Next question.',back:'Second definition.'}]},
    setTimeout:fn=>{timers.set(++timerId,fn);return timerId;},clearTimeout:id=>timers.delete(id)
  });
  vm.runInContext(code,ctx);
  return {run:s=>vm.runInContext(s,ctx),ctx,nodes,stored,timers,events,speakers,engine};
}
const h = harness();
h.run('readStudyText()'); assert.equal(h.speakers.length,0);
h.run("saveSpeechPreferences({enabled:true,gender:'female'})"); h.run('readStudyText()');
assert.equal(h.speakers[0].text,'Read this question.'); assert.equal(h.speakers[0].voice.name,female.name);
const old = h.speakers[0]; h.run('session.index=1;readStudyText()'); assert.equal(h.engine.cancelled,1);
assert.equal(h.speakers[1].text,'Next question.'); old.onerror({error:'canceled'});
assert.equal(h.nodes.get('#speechStudyStatus').textContent,'Reading…');
h.run('stopReadAloud();session.flipped=true;readStudyText()'); assert.equal(h.speakers.length,3);
assert.equal(h.speakers.at(-1).text,'Second definition.');
assert.ok(h.run('studySpeechControls()').includes('Read definition'));
const quizStart = h.speakers.length;
h.run("session.mode='quiz';readStudyText()"); assert.equal(h.speakers.at(-1).text,'Next question.');
assert.ok(h.speakers.slice(quizStart).every(u=>!u.text.includes('definition')));
h.run("saveSpeechPreferences({gender:'male',voice:''});readStudyText()"); assert.equal(h.speakers.at(-1).voice.name,male.name);
h.ctx.markId = h.run('speechVoiceId(speechVoices[2])');
h.run('saveSpeechPreferences({voice:markId});readStudyText()'); assert.equal(h.speakers.at(-1).voice.name,mark.name);
assert.equal(JSON.parse(h.stored.get('deep-mind:read-aloud')).voice,h.ctx.markId);
h.speakers.at(-1).onend(); assert.equal(h.nodes.get('#stopStudySpeech').disabled,true);
h.run('readStudyText()'); h.speakers.at(-1).onerror({error:'not-allowed'});
assert.ok(h.nodes.get('#speechStudyStatus').textContent.includes('Press the read'));
h.run('saveSpeechPreferences({enabled:false})'); const count=h.speakers.length;
h.run('readStudyText()'); assert.equal(h.speakers.length,count);
h.run('bindSpeechSettings()'); h.nodes.get('#previewSpeech').onclick(); assert.equal(h.speakers.length,count+1);
h.ctx.document.hidden=true; h.events.get('visibilitychange')(); assert.equal(h.run('speechUtterance'),null);
h.ctx.document.hidden=false; h.run("saveSpeechPreferences({enabled:true});session.cards[1].front='   ';readStudyText()"); assert.equal(h.speakers.length,count+1);
assert.ok(h.run('studySpeechControls()').includes('disabled'));
const emptyBack = harness({stored:JSON.stringify({enabled:true})});
emptyBack.run("session.flipped=true;session.cards[0].back='   ';readStudyText()");
assert.equal(emptyBack.speakers.length,0);assert.ok(emptyBack.run('studySpeechControls()').includes('disabled'));
emptyBack.run("session.cards[0].back='Definition to read.';saveSpeechPreferences({enabled:false});readStudyText()");
assert.equal(emptyBack.speakers.length,0);

const late = harness({voices:[],stored:JSON.stringify({enabled:true,gender:'female'})});
late.run('readStudyText()'); assert.equal(late.speakers.length,0);assert.equal(late.nodes.get('#stopStudySpeech').disabled,false);
late.engine.voices=[female];late.events.get('voiceschanged')();assert.equal(late.speakers.length,1);
const canceled = harness({voices:[],stored:JSON.stringify({enabled:true})});
canceled.run('readStudyText();stopReadAloud()');canceled.engine.voices=[female];canceled.events.get('voiceschanged')();assert.equal(canceled.speakers.length,0);
const timeout = harness({voices:[],stored:JSON.stringify({enabled:true})});timeout.run('readStudyText()');[...timeout.timers.values()][0]();
assert.equal(timeout.run('speechPending'),null);assert.ok(timeout.nodes.get('#speechStudyStatus').textContent.includes('No voices'));
const missing = harness({voices:[female],stored:JSON.stringify({enabled:true,gender:'male'})});missing.run('readStudyText()');
assert.equal(missing.speakers.length,0);assert.ok(missing.nodes.get('#speechVoiceHelp').textContent.includes('No male voice'));
const deck=JSON.parse(fs.readFileSync(__dirname+'/app.js','utf8').match(/const spanishPhraseSet = (\{[\s\S]+?\n\});/)[1]);
const mx={name:'Spanish',voiceURI:'mexico',lang:'es-MX',localService:true};
const es={name:'Spanish Spain',voiceURI:'spain',lang:'es-ES',localService:true};
const bilingual=harness({voices:[male,mx,es],stored:JSON.stringify({enabled:true,gender:'male'})});
bilingual.ctx.spanishPhraseSet=deck;
Object.assign(bilingual.ctx.session,{setId:deck.id,title:'Renamed',cards:deck.cards});
bilingual.run('readStudyText()');
assert.equal(bilingual.speakers.at(-1).lang,'es-MX');
assert.equal(bilingual.speakers.at(-1).rate,0.9);
assert.equal(bilingual.speakers.at(-1).text,'Hola, ¿qué tal?');
bilingual.run("saveSpeechPreferences({gender:'default',voice:speechVoiceId(speechVoices[2])});readStudyText()");
assert.equal(bilingual.speakers.at(-1).voice,es);
bilingual.run('session.flipped=true;readStudyText()');
assert.equal(bilingual.speakers.at(-1).voice,male);
assert.equal(bilingual.speakers.at(-1).text,deck.cards[0].back);
bilingual.run("session.mode='quiz';session.index=34;readStudyText()");
assert.equal(bilingual.speakers.at(-1).text,'No estoy seguro. No estoy segura.');
assert.equal(bilingual.speakers.at(-1).voice,es);
bilingual.ctx.session={mode:'quiz',index:0,title:'Mixed group',cards:[{...deck.cards[3],sourceSetTitle:deck.title}]};
bilingual.run('readStudyText()');
assert.equal(bilingual.speakers.at(-1).voice,es);
const clips=[];
bilingual.ctx.window.Audio=class {
  constructor(src){this.src=src;clips.push(this)}
  play(){return Promise.resolve()}
  pause(){this.paused=true}
};
bilingual.run('readStudyText()');
bilingual.speakers.at(-1).onerror({error:'network'});
assert.equal(clips[0].src,'spanish-audio/04.mp3');
bilingual.engine.voices=[male];bilingual.events.get('voiceschanged')();
bilingual.run('readStudyText()');assert.equal(clips[0].paused,true);
clips[0].onended();
assert.equal(bilingual.nodes.get('#stopStudySpeech').disabled,false);
bilingual.run('stopReadAloud()');assert.equal(clips[1].paused,true);
for(const [i,c] of deck.cards.entries()){
  const file=bilingual.run('spanishRecording(spanishPhraseSet.cards['+i+'].front)');
  assert.equal(file,'spanish-audio/'+String(i+1).padStart(2,'0')+'.mp3');
  assert.ok(fs.statSync(__dirname+'/'+file).size>1000);
}
bilingual.run("session.cards[0].front='Una frase nueva.';readStudyText()");
assert.equal(clips.length,2);assert.match(bilingual.nodes.get('#speechStudyStatus').textContent,/Spanish/);
const delayed=harness({voices:[],stored:JSON.stringify({enabled:true})});
delayed.ctx.spanishPhraseSet=deck;delayed.ctx.session.title=deck.title;
delayed.run('readStudyText()');delayed.engine.voices=[male,mx];delayed.events.get('voiceschanged')();
assert.equal(delayed.speakers.at(-1).voice,mx);
const unsupported = harness({unsupported:true});unsupported.run('bindSpeechSettings();readStudyText()');assert.equal(unsupported.run('studySpeechControls()'),'');
assert.ok(unsupported.nodes.get('#speechVoiceHelp').textContent.includes('unavailable'));
const corrupt = harness({stored:'not JSON'});assert.equal(corrupt.run('speechPreferences.enabled'),false);
corrupt.ctx.localStorage={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}};
corrupt.run('saveSpeechPreferences({enabled:true})');assert.ok(corrupt.nodes.get('#speechSaveStatus').textContent.includes('session'));
const escaped = harness({voices:[{...female,name:'<img src=x onerror=alert(1)>'}]});
assert.ok(!escaped.nodes.get('#speechVoice').innerHTML.includes('<img'));
assert.equal(h.run("speechVoiceGender({name:'Google UK English Female'})"),'female');
assert.equal(h.run("speechVoiceGender({name:'Google UK English Male'})"),'male');
assert.equal(h.run("speechVoiceGender({name:'Unknown voice'})"),'');
console.log('Passed: silent default, term/definition speech, quiz questions only, male/female and specific voices, replay/cancel, stale callbacks, saved preferences, previews, blank sides, hidden tabs, late voices, timeouts, unavailable voices, unsupported browsers, storage failure, and escaping.');
