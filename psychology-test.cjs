const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes=new Map(),saved=new Map();
const getNode=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',value:'',style:{},classList:{toggle(){},add(){}},listeners:{},addEventListener(event,fn){this.listeners[event]=fn},setAttribute(){},querySelectorAll(){return []},focus(){}});return nodes.get(id);};
const ctx=vm.createContext({document:{querySelector:getNode,querySelectorAll(){return []},addEventListener(){}},window:{scrollTo(){}},localStorage:{getItem:key=>saved.get(key)??null,setItem:(key,value)=>saved.set(key,value)},crypto:require('node:crypto').webcrypto,setTimeout(){},clearTimeout(){},renderMath(){},renderMax(){},console});
const run=code=>vm.runInContext(code,ctx);
run(fs.readFileSync(__dirname+'/app.js','utf8').replace(/init\(\);\s*$/,''));
for(const file of ['overclock.js','psychology.js'])run(fs.readFileSync(__dirname+'/'+file,'utf8'));
const lessonCount=run('psychologyLessons.length');
assert.equal(lessonCount,23);
for(const id of ['listening','voice','starting','tidying','sleep','effort','checkin','greetings','enthusiasm','engagement']){
 const lesson=run("psychologyLessons.find(l=>l.id==='"+id+"')");
 assert.equal(lesson.steps.length,3);
 assert.equal(lesson.answers.length,3);
 assert.ok(lesson.answers[lesson.correct]);
}
assert.equal(run('psychologyGroups.length'),5);
assert.equal(run('psychologyPath.length'),lessonCount);
assert.equal(run('new Set(psychologyPath).size'),lessonCount);
assert.ok(run('psychologyPath.every(i=>psychologyLessons[i])'));
assert.doesNotMatch(run('JSON.stringify(psychologyLessons)'),/\bmatc\b|careerhub/i);
run('openPsychologyLesson(psychologyPath[0])');
for(let i=0;i<lessonCount;i++){
 assert.equal(run('psychologyCurrent'),run('psychologyPath['+i+']'));
 getNode('#psychNext').onclick();
}
assert.equal(run('psychologyCurrent'),run('psychologyPath[0]'));
run('startPsychologyShuffle()');
const visited=new Set();
for(let i=0;i<lessonCount;i++){
 const current=run('psychologyCurrent');
 visited.add(current);
 getNode('#psychAdvance').onclick();
 assert.notEqual(run('psychologyCurrent'),current);
}
assert.equal(visited.size,lessonCount);
assert.equal(run('ocStats().tracks.psychology'),0);
assert.equal(run('psychologyLessons[7].id'),'smiling');
assert.equal(run('psychologyLessons[7].steps.length'),3);
assert.equal(run('psychologySources(psychologyLessons[7]).length'),5);
assert.equal(run('new Set(psychologyLessons.map(psychologyImage)).size'),lessonCount);
assert.equal(run("safeImage('psychology-art/../smiling.webp')"),'');
for(let i=0;i<lessonCount;i++){
 run(`openPsychologyLesson(${i})`);assert.ok(getNode('#psychology').innerHTML.includes('TRY THE SCENARIO'));assert.ok(getNode('#psychology').innerHTML.includes('rel="noopener noreferrer"'));
 const image=run(`psychologyImage(psychologyLessons[${i}])`);
 assert.ok(getNode('#psychology').innerHTML.includes(image));
 assert.ok(run(`psychologyLessons[${i}].alt.length>10`));
 assert.equal(fs.readFileSync(__dirname+'/'+image).toString('ascii',8,12),'WEBP');
 run(`answerPsychology((psychologyLessons[${i}].correct+1)%3,{classList:{add(){}}})`);assert.equal(run('psychologyAnswered'),false);
 run(`answerPsychology(psychologyLessons[${i}].correct,{classList:{add(){}}})`);assert.equal(run('psychologyAnswered'),true);
 run(`answerPsychology(psychologyLessons[${i}].correct,{classList:{add(){}}})`);
}
assert.equal(run('ocStats().tracks.psychology'),lessonCount*25);assert.equal(run('ocStats().tracks.mind'),0);
run('openPsychologyLesson(0);answerPsychology(psychologyLessons[0].correct,{classList:{add(){}}})');assert.equal(run('ocStats().tracks.psychology'),lessonCount*25);assert.ok(getNode('#psychFeedback').textContent.includes('already been recorded today'));
getNode('#psychReflection').listeners.input({target:{value:'PRIVATE REFLECTION'}});assert.equal(run('psychologyNotes.happiness'),'PRIVATE REFLECTION');
assert.ok(!saved.get('deep-mind:overclock-v1').includes('PRIVATE REFLECTION'));
run('renderPsychology()');assert.ok(getNode('#psychology').innerHTML.includes(`${lessonCount} / ${lessonCount}`));
let exported;ctx.capture=value=>exported=value;run('exportSets=capture');getNode('#psychExport').onclick();assert.equal(exported[0].cards.length,lessonCount);assert.ok(!JSON.stringify(exported).includes('PRIVATE REFLECTION'));assert.ok(exported[0].cards.every(c=>c.back.includes('https://')));
ctx.exported=exported;
assert.ok(run("exported[0].cards.every(c=>safeImage(c.frontImage)&&c.frontImage===c.backImage)"));
assert.deepEqual(JSON.parse(run("JSON.stringify(validateImported(importDelimited(setsToCsv(exported),'psychology.csv'))[0].cards)")), JSON.parse(JSON.stringify(exported[0].cards)));
run('openPsychologyLesson(0)');assert.ok(getNode('#psychology').innerHTML.includes('PRIVATE REFLECTION'));getNode('#psychClear').onclick();assert.equal(run('psychologyNotes.happiness'),'');
assert.ok(run("psychologyLessons.find(l=>l.id==='expressions').intro.includes('context')")||run("psychologyLessons.find(l=>l.id==='expressions').intro.includes('Context')"));
console.log('Passed all illustrated lessons, wrong/correct answers, Psychology XP, daily deduplication, saved completion, session-only notes, clear notes, and CSV export.');
