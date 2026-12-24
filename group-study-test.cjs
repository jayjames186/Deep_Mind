const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const nodes=new Map(), awards=[];
const element=id=>{
  if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',innerHTML:'',hidden:false,checked:false,classList:{toggle(){}},setAttribute(){},addEventListener(){},focus(){},querySelector(){return null;},querySelectorAll(){return [];}});
  return nodes.get(id);
};
const ctx=vm.createContext({document:{querySelector:element,querySelectorAll(){return [];},addEventListener(){}},window:{scrollTo(){}},crypto:require('node:crypto').webcrypto,setTimeout(){},clearTimeout(){},ocAwardLearning:(source,title)=>awards.push({source,title})});
vm.runInContext(fs.readFileSync(__dirname+'/app.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx),data=s=>JSON.parse(JSON.stringify(run(s)));
const card=(front,back,image='')=>({front,back,frontImage:image,backImage:''});
ctx.input=[
  {id:'outside',title:'Outside groups',cards:[card('Outside question','Outside answer')]},
  {id:'a',title:'Gesture <img src=x onerror=alert(1)>',group:'Animation',cards:[card('Question 1','Shared answer','data:image/png;base64,AAAA'),card('Question 2','Answer 2')]},
  {id:'b',title:'Lighting',group:'Animation',cards:[card('Question 3','Shared answer'),card('Question 4','Answer 4'),card('Question 5','Answer 5')]},
  {id:'other',title:'Another group',group:'Other',cards:[card('Other question','Other answer')]}
];
const original=JSON.stringify(ctx.input);
run("sets=input;groups=['Animation','Other','Empty'];activeGroup=null");
assert.deepEqual(data('visibleSets().map(s=>s.id)'),['outside']);
run("activeGroup='Animation'");element('#search').value='Question that does not match';
assert.equal(data('visibleSets()').length,0);
run("startGroupStudy('flash','Animation',false)");
assert.equal(run('session.cards.length'),5);assert.equal(run('session.setCount'),2);
assert.deepEqual(data('session.cards.map(c=>c.sourceSetId)'),['a','a','b','b','b']);
assert.equal(run('session.cards[0].frontImage'),'data:image/png;base64,AAAA');
assert.ok(element('#study').innerHTML.includes('&lt;img'));
assert.ok(!element('#study').innerHTML.includes('<img src=x'));
assert.ok(element('#study').innerHTML.includes('1 / 5'));
run('session.index=5;renderStudy();renderStudy()');
assert.equal(awards.length,1);assert.equal(awards[0].source,'study:flash:group:Animation');
assert.ok(element('#study').innerHTML.includes('all 5 cards across 2 study sets'));
run('restartStudy()');assert.equal(run('session.scope'),'group');assert.equal(run('session.index'),0);assert.equal(run('session.shuffle'),false);
run("startGroupStudy('quiz','Animation',false)");
for(let index=0;index<5;index++){
  run(`session.index=${index};renderStudy()`);
  const options=data('session.options');
  assert.ok(options.every(c=>c.sourceSetId==='a'||c.sourceSetId==='b'));
  assert.equal(options.length,new Set(options.map(c=>JSON.stringify([c.back,c.backImage]))).size);
  assert.equal(run('session.options.filter(c=>c===session.cards[session.index]).length'),1);
}
run('session.index=5;session.score=4;renderStudy()');
assert.ok(element('#study').innerHTML.includes('4 / 5'));assert.ok(element('#study').innerHTML.includes('80% correct.'));
assert.ok(element('#study').innerHTML.includes('all 5 questions across 2 study sets'));
run('returnToStudyGroup()');assert.equal(run('activeGroup'),'Animation');assert.equal(element('#search').value,'');
assert.equal(run('visibleSets().length'),2);
assert.equal(JSON.stringify(ctx.input),original);
run("activeGroup='Empty';renderGroupStudy()");assert.equal(element('#studyEntireGroup').disabled,true);assert.equal(element('#testEntireGroup').disabled,true);
run("sets=[{id:'one',title:'One card',group:'Animation',cards:[{front:'Q',back:'A'}]}];activeGroup='Animation';renderGroupStudy()");
assert.equal(element('#studyEntireGroup').disabled,false);assert.equal(element('#testEntireGroup').disabled,true);
ctx.large=[120,110,130].map((count,index)=>({id:'set-'+index,title:'Set '+index,group:'Animation',cards:Array.from({length:count},(_,i)=>card('Q '+index+' '+i,'A '+index+' '+i))}));
run("sets=large;startGroupStudy('quiz','Animation',true)");
assert.equal(run('session.cards.length'),360);assert.equal(run('new Set(session.cards.map(c=>c.front)).size'),360);
assert.equal(run('new Set(session.cards.map(c=>c.sourceSetId)).size'),3);
console.log('Passed: grouped sets excluded from All sets, complete group coverage independent of search, images and provenance, escaped titles, restart/back navigation, distinct in-group choices, scoring, one completion award, empty/single-card groups, and 360-question tests without a cap.');
