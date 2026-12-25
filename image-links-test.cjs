const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes=new Map();
function node(id){
  if(!nodes.has(id))nodes.set(id,{value:'',innerHTML:'',textContent:'',hidden:false,listeners:{},addEventListener(type,fn){this.listeners[type]=fn;},setCustomValidity(message){this.validityMessage=message;},reportValidity(){this.reported=true;}});
  return nodes.get(id);
}
const ctx=vm.createContext({URL,document:{querySelector:node,addEventListener(){}},crypto:require('node:crypto').webcrypto});
vm.runInContext(fs.readFileSync(__dirname+'/app.js','utf8'),ctx);
const run=code=>vm.runInContext(code,ctx),data=code=>JSON.parse(JSON.stringify(run(code)));
const url='https://images.example.test/picture?card=one&size=large';
ctx.url=url;
assert.equal(run('safeImage(url)'),url);
assert.equal(run("safeImage('  https://images.example.test/photo.png  ')"),'https://images.example.test/photo.png');
for(const invalid of ['javascript:alert(1)','file:///C:/photo.png','http://example.com/picture.png','//example.com/picture.png','blob:https://example.com/id','https://user:password@example.com/picture','https://bad host/picture','https://example.com/a\nb','data:text/html;base64,AAAA']){
  ctx.invalid=invalid;assert.equal(run('safeImage(invalid)'),'');
}
ctx.cards=[{front:'Question',back:'Answer',frontImage:'data:image/png;base64,AAAA',backImage:''},{front:'Another',back:'Definition',frontImage:'',backImage:''}];
run('draft=cards;setImageLinkDraft(draft[0],"front",url);setImageLinkDraft(draft[1],"back","https://images.example.test/answer.png")');
const ready=data('editorCardsWithImageLinks()');
assert.equal(ready[0].frontImage,url);assert.equal(ready[1].backImage,'https://images.example.test/answer.png');
assert.equal(ctx.cards[0].frontImage,'data:image/png;base64,AAAA');
node('#cardEditors').listeners.click({target:{dataset:{linkImage:'0',side:'front'}}});
assert.equal(ctx.cards[0].frontImage,url);
assert.equal(run('imageLinkValue(draft[1],"back")'),'https://images.example.test/answer.png');
assert.ok(node('#cardEditors').innerHTML.includes('card=one&amp;size=large'));
assert.ok(run('face(draft[0],"front")').includes('referrerpolicy="no-referrer"'));
assert.ok(run('studyFace(draft[0],"front")').includes('card=one&amp;size=large'));
run('setImageLinkDraft(draft[0],"front","")');assert.equal(data('editorCardsWithImageLinks()')[0].frontImage,'');
run('draft[0].frontImage="data:image/png;base64,AAAA"');assert.equal(data('editorCardsWithImageLinks()')[0].frontImage,'data:image/png;base64,AAAA');
run('setImageLinkDraft(draft[1],"back","http://example.com/no.png")');assert.throws(()=>run('editorCardsWithImageLinks()'),/direct HTTPS/);
assert.equal(ctx.cards[1].backImage,'');
ctx.backup={format:'deep-mind',version:1,sets:[{title:'Linked images',group:'Animation',cards:[{front:'',back:'An image question',frontImage:url,backImage:'https://images.example.test/answer?x=1&y=2'}]}]};
const imported=data('validateImported(backup)');assert.equal(imported[0].cards[0].frontImage,url);
ctx.imported=imported;const restored=data('validateImported(importDelimited(setsToCsv(imported),"links.csv"))');
assert.deepEqual(restored[0].cards,imported[0].cards);assert.equal(restored[0].group,'Animation');
console.log('Passed: direct HTTPS links with query strings, rejected unsupported schemes/credentials/control characters, escaped URLs, file preservation, pending links, save without preview, link removal, image-only cards, and grouped CSV round-trip.');
