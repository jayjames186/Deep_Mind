'use strict';
const $ = s => document.querySelector(s);
const uid = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeImage(value){
  if(typeof value!=='string')return '';
  if(/^psychology-art\/(?:happiness|confidence|understanding|expressions|emotions|thoughts|stress|smiling|judgment|conversation|presence|selftalk|boundaries|listening|voice|starting|tidying|sleep|effort|checkin|greetings|enthusiasm|engagement)\.webp$/.test(value))return value;
  if(/^spanish-art\/(?:0[1-9]|[12]\d|3[0-6])\.webp$/.test(value))return value;
  if(/^sentence-art\/(?:cafe|kitchen|market|bus|home|park|library|beach|phone|travel)\.webp$/.test(value))return value;
  if(/^careerhub-art\/(?:0[1-9]|[1-6]\d|7[0-2])\.webp$/.test(value))return value;
  if(/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(value))return value;
  const text=value.trim();
  if(!/^https:\/\//i.test(text)||/[\u0000-\u001f\u007f]/.test(text))return '';
  try{const url=new URL(text);return url.protocol==='https:'&&url.hostname&&!url.username&&!url.password?url.href:'';}catch{return '';}
}
const linkedImage = value => typeof value==='string' && /^https:\/\//i.test(value.trim()) && !!safeImage(value);
function displayCards(set) {
  return typeof studioArtwork === 'undefined' ? set.cards : studioArtwork.cards(set);
}
// Only the study view changes direction. The editor and exports keep the original sides.
function studyCardsForSet(set) {
  const cards = displayCards(set);
  if (set.readFirst !== 'back') return cards;
  return cards.map(c => ({...c, reversed:true, front:c.back, back:c.front,
    frontImage:c.backImage, backImage:c.frontImage}));
}
function definitionSide(card, side) {
  return (side === 'back') !== !!card.reversed;
}
function studyImageLabel(card,side) {
  return definitionSide(card,side) ? 'Definition image' : 'Question image';
}
function setArtwork(set) {
  const number = typeof studioArtwork !== 'undefined' && studioArtwork.topic(set);
  if (number) return `<img class="studio-cover" src="studio-art/${number}.webp" width="960" height="400" alt="" loading="lazy" decoding="async">`;
  return `<span class="set-icon">${set.cards.some(c=>c.frontImage||c.backImage)?'▧':'▤'}</span>`;
}
function displayImage(card,side) {
  const image = safeImage(card[side+'Image']);
  if (image || definitionSide(card,side) || !/^(?:\d{2}|drawing|modeling|blender|photoshop|max|principles|maya|harmony|krita|aftereffects|painter)-\d{2}$/.test(card.studioDiagram)) return image;
  return 'studio-art/'+card.studioDiagram+'.webp';
}
const face = (c, side, image=displayImage(c,side)) => `<div>${esc(c[side])}</div>${image ? `<img src="${esc(image)}" alt="${definitionSide(c,side) ? 'Answer' : 'Question'} image" referrerpolicy="no-referrer">` : ''}`;
function quizAnswerImage(card){
  const image=displayImage(card,'back');
  // Matching the prompt photo would give away a text answer.
  return image && card.back.trim() && image===displayImage(card,'front') ? '' : image;
}
function studyAttachments(c,side){
  const images=[];
  for(const key of side==='back'?['front','back']:['front']){
    const image=displayImage(c,key);
    if(!image)continue;
    // A shared photo should use the visible side's caption and zoom context.
    if(image===images[0]?.image)images.pop();
    images.push({side:key,image,label:studyImageLabel(c,key)});
  }
  return images;
}
function studyFace(c,side){
  return `<div class="study-face-text">${esc(c[side])}</div>`+studyAttachments(c,side).map(item=>`<div class="study-attachment"><img src="${esc(item.image)}" alt="${item.label}" decoding="async" referrerpolicy="no-referrer"><span class="study-image-caption">${item.label}</span></div>`).join('');
}
function studyImageActions(c,side){
  const images=studyAttachments(c,side);
  return images.length?`<div class="study-image-actions">${images.map(item=>`<button type="button" class="secondary" data-study-image="${item.side}">View ${item.label.toLowerCase()}</button>`).join('')}</div>`:'';
}
function openStudyImage(side){
  const card=session?.cards[session.index];
  if(!card||!['front','back'].includes(side)||side==='back'&&(session.mode!=='flash'||!session.flipped))return;
  const source=displayImage(card,side);
  if(!source)return;
  const label=studyImageLabel(card,side);
  $('#studyImageTitle').textContent=label;
  $('#studyImageContext').textContent=card[side]||card.front||label;
  $('#studyImageError').textContent='';
  $('#fullStudyImage').src=source;$('#fullStudyImage').alt=label;
  $('#studyImageZoom').value='100';$('#studyImageCanvas').style.width='100%';
  $('#studyImageDialog').showModal();
}
$('#closeStudyImage').onclick=()=>$('#studyImageDialog').close();
$('#studyImageZoom').addEventListener('change',e=>{
  const zoom=Number(e.target.value);
  if([100,150,200,300].includes(zoom))$('#studyImageCanvas').style.width=zoom+'%';
});
$('#studyImageDialog').addEventListener('close',()=>{$('#fullStudyImage').removeAttribute('src');});
let db, sets = [], selected, editing, draft = [], session, toastTimer;
let imageLinkDrafts = new WeakMap();
function imageLinkValue(card,side){
  const pending=imageLinkDrafts.get(card);
  return pending&&Object.hasOwn(pending,side)?pending[side]:linkedImage(card[side+'Image'])?card[side+'Image']:'';
}
function setImageLinkDraft(card,side,value){
  imageLinkDrafts.set(card,{...imageLinkDrafts.get(card),[side]:value});
}
function editorImageLink(card,side,index){
  const id=`image-link-${index}-${side}`;
  return `<div class="image-link-field"><label class="image-link-label" for="${id}">${side==='front'?'Question':'Definition'} image link</label><div class="image-link-row"><input id="${id}" type="url" inputmode="url" autocomplete="off" spellcheck="false" data-image-url="${index}" data-side="${side}" value="${esc(imageLinkValue(card,side))}" placeholder="https://example.com/image.png" aria-describedby="${id}-help"><button type="button" class="secondary" data-link-image="${index}" data-side="${side}">Use link</button></div><small id="${id}-help" class="image-field-help">Paste a direct HTTPS image link, or upload a file above.</small></div>`;
}
function editorCardsWithImageLinks(){
  return draft.map((card,index)=>{
    const next={...card};
    for(const side of ['front','back']){
      const text=imageLinkValue(card,side).trim();
      if(text){
        const source=safeImage(text);
        if(!source||!linkedImage(source)){
          const input=document.querySelector(`[data-image-url="${index}"][data-side="${side}"]`);
          input?.setCustomValidity('Use a direct HTTPS image link.');input?.reportValidity();
          throw Error(`Card ${index+1}: use a direct HTTPS link for the ${side==='front'?'question':'definition'} image.`);
        }
        next[side+'Image']=source;
      }else if(linkedImage(next[side+'Image']))next[side+'Image']='';
    }
    return next;
  });
}
document.addEventListener('load',e=>{
  const img=e.target;
  if(!img.matches?.('img[data-preview-image]'))return;
  const status=img.closest('.editor-image-preview')?.querySelector('.image-preview-status');
  if(status)status.textContent=linkedImage(img.getAttribute('src'))?'Linked image preview.':'';
},true);
document.addEventListener('error',e=>{
  const img=e.target;
  if(!img.matches?.('img'))return;
  const preview=img.closest('.editor-image-preview'),attachment=img.closest('.study-attachment');
  if(preview){const status=preview.querySelector('.image-preview-status');if(status)status.textContent='Image could not load. Check that the link opens the image itself, or upload a file.';}
  if(attachment){const caption=attachment.querySelector('.study-image-caption');if(caption)caption.textContent=img.alt+' unavailable. Check the image link in Edit set.';}
  if(img.id==='fullStudyImage')$('#studyImageError').textContent='This image could not load. Its host may block linking, or the link may have changed.';
},true);
let groups = [], activeGroup = null, groupEditing = null;
let groupShuffle = true;
const pickedSets = new Set();
let addingToGroup = null;
const groupAddPicked = new Set();
const setGroup = s => typeof s.group === 'string' ? s.group.trim().slice(0,80) : '';
function libraryGroups(items, names = []) {
  return [...new Set([...names.filter(n=>typeof n==='string').map(n=>n.trim().slice(0,80)), ...items.map(setGroup)].filter(Boolean))].sort((a,b)=>a.localeCompare(b));
}
function toast(message){$('#toast').textContent=message;$('#toast').style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').style.display='none',4500);}
function request(req){return new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function persist(next, nextGroups = groups){const savedGroups=libraryGroups(next,nextGroups);const tx=db.transaction('library','readwrite');const done=new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});const store=tx.objectStore('library');store.put(next,'sets');store.put(savedGroups,'groups');await done;sets=next;groups=savedGroups;}
function show(name){if(name!=='study'&&typeof stopReadAloud==='function')stopReadAloud();for(const id of ['library','detail','study','math','max','settings','overclock','psychology'])$('#'+id).hidden=id!==name;const active=name==='psychology'?'psychology':name==='overclock'?'overclock':name==='settings'?'settings':name==='math'?'math':name==='max'?'max':'library';for(const id of ['library','math','max','settings','overclock','psychology']){const nav=$('#'+id+'Nav');nav.classList.toggle('active',id===active);nav.setAttribute('aria-current',id===active?'page':'false');}window.scrollTo(0,0);}
function visibleSets(){
  const query=$('#search').value.trim().toLowerCase();
  return sets.filter(s=>setGroup(s)===(activeGroup||'')&&(s.title+' '+(s.description||'')).toLowerCase().includes(query));
}
function groupOptions(value=''){
  return `<option value="">Ungrouped</option>`+groups.map(name=>`<option value="${esc(name)}" ${name===value?'selected':''}>${esc(name)}</option>`).join('');
}
function renderGroupFilters(){
  const chip=(name,label,count,all=false)=>`<button type="button" class="group-chip" ${all?'data-group-all':`data-group-filter="${esc(name)}"`} aria-pressed="${all?activeGroup===null:activeGroup===name}"><span>${esc(label)}</span><span class="group-count">${count}</span></button>`;
  const ungrouped=sets.filter(s=>!setGroup(s)).length;
  $('#groupFilters').innerHTML=`<div class="group-views">${chip('','All sets',ungrouped,true)}${chip('','Ungrouped',ungrouped)}</div><div class="group-list">${groups.map(name=>{
    const count=sets.filter(s=>setGroup(s)===name).length;
    return `<button type="button" class="group-folder" data-group-filter="${esc(name)}" aria-pressed="${activeGroup===name}"><svg class="folder-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="M3 8h18"/></svg><span class="group-folder-info"><strong>${esc(name)}</strong><small>${count} study set${count===1?'':'s'}</small></span><span aria-hidden="true">↗</span></button>`;
  }).join('')}</div>`;
  $('#groupActions').hidden=!activeGroup;
  renderGroupStudy();
}
function groupMembers(name){return name?sets.filter(s=>setGroup(s)===name):[];}
function groupStudyCards(name){
  return groupMembers(name).flatMap(s=>studyCardsForSet(s).map(c=>({...c,sourceSetId:s.id,sourceSetTitle:s.title})));
}
function renderGroupStudy(){
  $('#groupStudy').hidden=!activeGroup;
  if(!activeGroup)return;
  const members=groupMembers(activeGroup),count=members.reduce((total,s)=>total+s.cards.length,0);
  $('#groupStudyTitle').textContent=`Study ${activeGroup}`;
  $('#groupStudySummary').textContent=`${members.length} study set${members.length===1?'':'s'} · ${count} cards. Includes every card in this group.`;
  $('#studyEntireGroup').disabled=!count;
  $('#testEntireGroup').disabled=count<2;
  $('#groupShuffle').checked=groupShuffle;
}
$('#studyEntireGroup').onclick=()=>startGroupStudy('flash');
$('#testEntireGroup').onclick=()=>startGroupStudy('quiz');
$('#groupShuffle').addEventListener('change',e=>{groupShuffle=e.target.checked;});
function renderSelection(){
  const visible=visibleSets();
  $('#selectionCount').textContent=`${pickedSets.size} selected`;
  $('#moveSets').disabled=!pickedSets.size;
  $('#deleteSets').disabled=!pickedSets.size;
  $('#clearSelection').hidden=!pickedSets.size;
  $('#selectVisible').checked=visible.length>0&&visible.every(s=>pickedSets.has(s.id));
  $('#selectVisible').indeterminate=pickedSets.size>0&&!$('#selectVisible').checked;
  $('#selectVisible').disabled=!visible.length;
  for(const box of document.querySelectorAll('[data-pick-set]')){
    box.checked=pickedSets.has(box.dataset.pickSet);
    box.closest('.set-item').classList.toggle('is-picked',box.checked);
  }
}
function renderLibrary(){
  if($('#library').hidden)show('library');
  groups=libraryGroups(sets,groups);
  if(activeGroup&&!groups.includes(activeGroup))activeGroup=null;
  const filtered=visibleSets(),visibleIds=new Set(filtered.map(s=>s.id));
  for(const id of pickedSets)if(!visibleIds.has(id))pickedSets.delete(id);
  $('#libraryLabel').textContent=activeGroup===null?'Sets outside groups':activeGroup||'Ungrouped';
  $('#setCount').textContent=filtered.length;
  renderGroupFilters();
  const target=$('#moveGroup').value;
  $('#moveGroup').innerHTML=groupOptions(groups.includes(target)?target:activeGroup||'');
  $('#sets').innerHTML=filtered.map(s=>`<article class="set-item"><label class="set-picker"><input type="checkbox" data-pick-set="${esc(s.id)}" aria-label="Select ${esc(s.title)}"><span>Select</span></label><button class="set-card" data-set="${esc(s.id)}">${setArtwork(s)}<h3>${esc(s.title)}</h3><p>${esc(studyDescription(s) || 'A new opportunity to learn something.')}</p><span class="set-group-label">${esc(setGroup(s)||'Ungrouped')}</span><span class="set-meta"><span>${s.cards.length} cards</span><span>Study set ↗</span></span></button></article>`).join('')||`<div class="empty">${$('#search').value.trim()?'No sets match your search in this view.':activeGroup?'This group is empty. Choose Add study sets above to put your existing sets here.':activeGroup===''?'No ungrouped sets. You can create a new set or open a group.':sets.length?'Your sets are organized into groups. Open a group above to study or test it.':'No sets here yet. Create a set or import your cards to get started.'}</div>`;
  renderSelection();
}
function availableGroupSets(){
  const query=$('#groupSetSearch').value.trim().toLowerCase();
  return sets.filter(s=>setGroup(s)!==addingToGroup&&(s.title+' '+(s.description||'')).toLowerCase().includes(query));
}
function updateGroupAddSelection(){
  const visible=availableGroupSets();
  $('#groupAddCount').textContent=`${groupAddPicked.size} selected`;
  $('#confirmAddGroupSets').disabled=!groupAddPicked.size;
  $('#confirmAddGroupSets').textContent=groupAddPicked.size?`Add ${groupAddPicked.size} study set${groupAddPicked.size===1?'':'s'}`:'Add study sets';
  $('#selectGroupCandidates').disabled=!visible.length;
  $('#selectGroupCandidates').checked=visible.length>0&&visible.every(s=>groupAddPicked.has(s.id));
  $('#selectGroupCandidates').indeterminate=visible.some(s=>groupAddPicked.has(s.id))&&!$('#selectGroupCandidates').checked;
  for(const box of document.querySelectorAll('[data-group-add]'))box.checked=groupAddPicked.has(box.dataset.groupAdd);
}
function renderGroupAddPicker(){
  $('#groupSetChoices').innerHTML=availableGroupSets().map(s=>`<label class="group-set-choice"><input type="checkbox" data-group-add="${esc(s.id)}"><span><strong>${esc(s.title)}</strong><small>${s.cards.length} cards · ${esc(setGroup(s)?'Move from '+setGroup(s):'Ungrouped')}</small></span></label>`).join('')||`<p class="group-picker-empty">${$('#groupSetSearch').value.trim()?'No study sets match your search.':sets.length?'All your study sets are already in this group.':'Create or import study sets first, then add them here.'}</p>`;
  updateGroupAddSelection();
}
function openGroupSetPicker(){
  if(!activeGroup||!groups.includes(activeGroup))return;
  addingToGroup=activeGroup;groupAddPicked.clear();
  $('#groupAddName').textContent=addingToGroup;
  $('#groupSetSearch').value='';$('#groupAddError').textContent='';
  renderGroupAddPicker();$('#groupSetsDialog').showModal();$('#groupSetSearch').focus();
}
async function addSetsToGroup(event){
  event.preventDefault();
  if(!groupAddPicked.size)return;
  if(!groups.includes(addingToGroup)){$('#groupAddError').textContent='This group is no longer available. Close this window and choose another group.';return;}
  const count=sets.filter(s=>groupAddPicked.has(s.id)&&setGroup(s)!==addingToGroup).length;
  $('#confirmAddGroupSets').disabled=true;
  try{
    await persist(sets.map(s=>groupAddPicked.has(s.id)?{...s,group:addingToGroup}:s));
    activeGroup=addingToGroup;pickedSets.clear();$('#search').value='';
    $('#groupSetsDialog').close();groupAddPicked.clear();renderLibrary();
    toast(`${count} study set${count===1?'':'s'} added to ${addingToGroup}.`);
  }catch{$('#groupAddError').textContent='Could not add these study sets. Please try again.';updateGroupAddSelection();}
}
$('#addGroupSets').onclick=openGroupSetPicker;
$('#createGroupSet').onclick=()=>openEditor();
$('#closeGroupSets').onclick=()=>$('#groupSetsDialog').close();
$('#cancelGroupSets').onclick=()=>$('#groupSetsDialog').close();
$('#groupSetSearch').addEventListener('input',renderGroupAddPicker);
$('#groupSetsForm').addEventListener('submit',addSetsToGroup);
$('#groupSetChoices').addEventListener('change',e=>{
  if(!e.target.matches('[data-group-add]'))return;
  if(e.target.checked)groupAddPicked.add(e.target.dataset.groupAdd);else groupAddPicked.delete(e.target.dataset.groupAdd);
  updateGroupAddSelection();
});
$('#selectGroupCandidates').addEventListener('change',e=>{
  for(const s of availableGroupSets())if(e.target.checked)groupAddPicked.add(s.id);else groupAddPicked.delete(s.id);
  updateGroupAddSelection();
});
function openGroupEditor(rename=false){
  groupEditing=rename?activeGroup:null;
  $('#groupEditorTitle').textContent=rename?'Rename group':'Create a group';
  $('#groupName').value=groupEditing||'';
  $('#groupError').textContent='';
  $('#groupDialog').showModal();
  $('#groupName').focus();
}
async function saveGroup(event){
  event.preventDefault();
  const name=$('#groupName').value.trim(),previous=groupEditing;
  if(!name||name.length>80){$('#groupError').textContent='Enter a group name of up to 80 characters.';return;}
  if(groups.some(g=>g!==previous&&g.toLowerCase()===name.toLowerCase())){$('#groupError').textContent='A group with this name already exists.';return;}
  $('#saveGroup').disabled=true;
  try{
    const next=previous?sets.map(s=>setGroup(s)===previous?{...s,group:name}:s):sets;
    await persist(next,[...groups.filter(g=>g!==previous),name]);
    activeGroup=name;pickedSets.clear();$('#search').value='';
    $('#groupDialog').close();renderLibrary();toast(previous?'Group renamed.':'Group created. Choose Add study sets to fill it.');
    if(!previous)$('#addGroupSets').focus();
  }catch{$('#groupError').textContent='Could not save this group. Please try again.';}
  finally{$('#saveGroup').disabled=false;}
}
async function removeGroup(){
  const name=activeGroup;
  if(!name||!confirm(`Remove the group “${name}”? Its study sets will move to Ungrouped. No cards will be deleted.`))return;
  try{
    await persist(sets.map(s=>setGroup(s)===name?{...s,group:''}:s),groups.filter(g=>g!==name));
    activeGroup='';pickedSets.clear();renderLibrary();toast('Group removed. Your study sets are now in Ungrouped.');
  }catch{toast('Could not remove this group. Please try again.');}
}
async function movePickedSets(){
  const group=$('#moveGroup').value;
  if(!pickedSets.size||group&&!groups.includes(group))return;
  const count=pickedSets.size;
  $('#moveSets').disabled=true;
  try{
    await persist(sets.map(s=>pickedSets.has(s.id)?{...s,group}:s));
    pickedSets.clear();renderLibrary();toast(`${count} study set${count===1?'':'s'} moved to ${group||'Ungrouped'}.`);
  }catch{toast('Could not move your study sets. Please try again.');renderSelection();}
}
$('#newGroup').onclick=()=>openGroupEditor();
$('#renameGroup').onclick=()=>openGroupEditor(true);
$('#removeGroup').onclick=removeGroup;
$('#closeGroupEditor').onclick=()=>$('#groupDialog').close();
$('#groupForm').addEventListener('submit',saveGroup);
$('#groupFilters').addEventListener('click',e=>{
  const button=e.target.closest('[data-group-filter],[data-group-all]');
  if(!button)return;
  activeGroup=button.hasAttribute('data-group-all')?null:button.dataset.groupFilter;
  pickedSets.clear();renderLibrary();
  const key=button.hasAttribute('data-group-all')?'[data-group-all]':null;
  const replacement=key?$('#groupFilters').querySelector(key):[...$('#groupFilters').querySelectorAll('[data-group-filter]')].find(b=>b.dataset.groupFilter===activeGroup);
  replacement?.focus();
});
$('#sets').addEventListener('change',e=>{
  if(!e.target.matches('[data-pick-set]'))return;
  if(e.target.checked)pickedSets.add(e.target.dataset.pickSet);else pickedSets.delete(e.target.dataset.pickSet);
  renderSelection();
});
$('#selectVisible').addEventListener('change',e=>{for(const s of visibleSets())if(e.target.checked)pickedSets.add(s.id);else pickedSets.delete(s.id);renderSelection();});
$('#clearSelection').onclick=()=>{pickedSets.clear();renderSelection();};
$('#moveSets').onclick=movePickedSets;
$('#deleteSets').onclick=async () => {
  const ids = new Set(visibleSets().filter(set => pickedSets.has(set.id)).map(set => set.id));
  if (!ids.size) return;
  const selection = ids.size === 1 ? '1 selected study set' : `${ids.size} selected study sets`;
  if (!confirm(`Permanently delete ${selection} and all their cards?`)) return;

  $('#deleteSets').disabled = true;
  try {
    // Filter the latest saved library so changes from another tab survive.
    const tx = db.transaction('library', 'readwrite');
    const store = tx.objectStore('library');
    const savedSets = store.get('sets');
    const savedGroups = store.get('groups');
    let remaining, removed;
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
      savedSets.onsuccess = () => {
        const current = savedSets.result || [];
        remaining = current.filter(set => !ids.has(set.id));
        removed = current.length - remaining.length;
        if (removed) store.put(remaining, 'sets');
      };
    });
    sets = remaining;
    groups = libraryGroups(sets, savedGroups.result || []);
    renderLibrary();
    toast(`Deleted ${removed} study set${removed === 1 ? '' : 's'}.`);
  } catch {
    renderSelection();
    toast('Could not delete the selected study sets. Please try again.');
  }
};
function readFirstOptions(set) {
  const lang=typeof setFrontLanguage==='function' && setFrontLanguage(set?.id,set?.title);
  const labels=lang==='en'?['English · Question','Spanish · Answer']:
    lang==='es'?['Spanish · Question','English · Answer']:['Term / question','Definition / answer'];
  const first=set?.readFirst==='back'?'back':'front';
  return ['front','back'].map((side,i)=>`<option value="${side}" ${side===first?'selected':''}>${labels[i]}</option>`).join('');
}
function studyDescription(set) {
  if(set.readFirst!=='back')return set.description;
  if(typeof careerHubSet!=='undefined' && set.description===careerHubSet.description)
    return set.description.replace('Say each phrase in Spanish before you flip the card.', 'Say what each Spanish phrase means in English before you flip the card.');
  if(set.description===spanishPhraseSet.description)
    return '36 common phrases for greetings, polite conversation, getting help, dining, and travel. Read the English prompt and usage notes, then say the phrase in Spanish.';
  return set.description;
}
async function changeReadFirst(event) {
  const select=event.target;
  const set=sets.find(s=>s.id===selected);
  if(!set)return;
  const previous=set.readFirst;
  set.readFirst=select.value==='back'?'back':'front';
  select.disabled=true;
  try {
    await persist(sets);
  } catch {
    set.readFirst=previous;
    select.value=previous||'front';
    return toast('Could not save the read order.');
  } finally {select.disabled=false;}
  if(!select.isConnected)return;
  $('#detail .card-list').innerHTML=cardList(set);
  $('#detail .detail-heading h1 + p').textContent=studyDescription(set);
  toast('Read order saved.');
}
function cardList(s) {
  return studyCardsForSet(s).map(c=>`<div class="card-row"><div>${face(c,'front')}</div><div>${face(c,'back')}</div></div>`).join('');
}
function renderDetail(){const s=sets.find(s=>s.id===selected);if(!s)return renderLibrary();show('detail');$('#detail').innerHTML=`<button class="back-button" data-action="home">← Your library</button><div class="detail-heading"><div><p class="eyebrow">${s.cards.length} CARDS · ${esc(setGroup(s)||'Ungrouped')}</p><h1>${esc(s.title)}</h1><p>${esc(studyDescription(s))}</p></div><div class="actions"><button class="secondary" data-action="edit">Edit set</button><button class="secondary" data-action="export">Export CSV</button><button class="secondary danger" data-action="delete">Delete</button></div></div><div class="actions"><button class="primary" data-action="flash">Study flashcards →</button><button class="secondary" data-action="quiz">Take a quiz</button><label class="read-first">Read first<select id="readFirst">${readFirstOptions(s)}</select></label><label class="shuffle-cards"><input type="checkbox" id="shuffle"> Shuffle cards</label></div><div class="card-list">${cardList(s)}</div>`;
  $('#readFirst').onchange=changeReadFirst;
}
function blank(){return {front:'',back:'',frontImage:'',backImage:''};}
function openEditor(id){imageLinkDrafts=new WeakMap();editing=id||null;const s=sets.find(s=>s.id===id);draft=s?structuredClone(s.cards):[blank(),blank()];$('#setTitle').value=s?.title||'';$('#setDescription').value=s?.description||'';$('#setGroup').innerHTML=groupOptions(s?setGroup(s):activeGroup||'');$('#setReadFirst').innerHTML=readFirstOptions(s);$('#editorTitle').textContent=s?'Edit study set':'Create a study set';renderEditors();$('#editor').showModal();}
function renderEditors(){$('#cardEditors').innerHTML=draft.map((c,i)=>`<div class="card-editor"><div class="card-top"><span>CARD ${i+1}</span><button type="button" class="text-button danger" data-remove="${i}" aria-label="Remove card ${i+1}">Remove</button></div><div class="card-sides">${['front','back'].map(side=>`<div><label>${side==='front'?'Term / question':'Definition / answer'}<textarea data-index="${i}" data-side="${side}" placeholder="${side==='front'?'What do you want to remember?':'Add the answer…'}">${esc(c[side])}</textarea></label>${safeImage(c[side+'Image'])?`<div class="editor-image-preview"><img src="${esc(safeImage(c[side+'Image']))}" alt="${side} preview" data-preview-image referrerpolicy="no-referrer"><p class="image-preview-status" role="status">${linkedImage(c[side+'Image'])?'Loading linked image preview…':''}</p></div><button class="remove-image" type="button" data-clear="${i}" data-side="${side}">Remove image</button>`:''}<label>${side==='front'?'Question image':'Definition image'}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-image="${i}" data-side="${side}"><small class="image-field-help">${side==='front'?'Stays with the question.':'Stays with the answer.'}</small></label>${editorImageLink(c,side,i)}</div>`).join('')}</div></div>`).join('');}
$('#cardEditors').addEventListener('input',e=>{if(e.target.dataset.imageUrl!==undefined){setImageLinkDraft(draft[+e.target.dataset.imageUrl],e.target.dataset.side,e.target.value);e.target.setCustomValidity('');}if(e.target.matches('textarea'))draft[+e.target.dataset.index][e.target.dataset.side]=e.target.value;});
$('#cardEditors').addEventListener('click',e=>{const t=e.target;if(t.dataset.linkImage!==undefined){const index=+t.dataset.linkImage,side=t.dataset.side,card=draft[index],source=safeImage(imageLinkValue(card,side));if(!imageLinkValue(card,side).trim())return toast('Paste a direct HTTPS image link first.');if(!source||!linkedImage(source)){const input=document.querySelector(`[data-image-url="${index}"][data-side="${side}"]`);input.setCustomValidity('Paste a direct HTTPS image link.');input.reportValidity();return;}card[side+'Image']=source;setImageLinkDraft(card,side,source);renderEditors();return;}if(t.dataset.remove!==undefined){draft.splice(+t.dataset.remove,1);renderEditors();}if(t.dataset.clear!==undefined){const card=draft[+t.dataset.clear];card[t.dataset.side+'Image']='';setImageLinkDraft(card,t.dataset.side,'');renderEditors();}});
$('#cardEditors').addEventListener('change',async e=>{const t=e.target;if(t.dataset.image===undefined||!t.files[0])return;const file=t.files[0],card=draft[+t.dataset.image],side=t.dataset.side;if(!['image/png','image/jpeg','image/webp','image/gif'].includes(file.type)||file.size>10*1024*1024){t.value='';return toast('Choose a PNG, JPEG, WebP, or GIF under 10 MB.');}try{const result=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});if(!safeImage(result))throw Error();card[side+'Image']=result;setImageLinkDraft(card,side,'');renderEditors();}catch{toast('This image could not be loaded.');}});
$('#editForm').addEventListener('submit',async e=>{e.preventDefault();const title=$('#setTitle').value.trim();if(!title)return toast('Give your set a title.');let cards;try{cards=editorCardsWithImageLinks();}catch(error){return toast(error.message);}if(!cards.length||cards.some(c=>(!c.front.trim()&&!c.frontImage)||(!c.back.trim()&&!c.backImage)))return toast('Each card needs text or an image on both sides.');const s={id:editing||uid(),title,description:$('#setDescription').value.trim(),group:$('#setGroup').value,readFirst:$('#setReadFirst').value==='back'?'back':'front',cards:structuredClone(cards),updatedAt:Date.now()};try{await persist(editing?sets.map(x=>x.id===editing?s:x):[...sets,s]);$('#editor').close();selected=s.id;renderDetail();toast('Study set saved.');}catch{toast('Could not save. Your browser storage may be full; export a backup.');}});
function download(data,name,type='application/json'){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
const csvColumns=['set_id','set_title','set_description','term','definition','term_image','definition_image'];
function setsToCsv(items){const order=items.some(s=>s.readFirst==='back');const rows=[[...csvColumns,'set_group',...(order?['read_first']:[])]];for(const s of items)for(const c of s.cards)rows.push([s.id,s.title,s.description||'',c.front,c.back,c.frontImage||'',c.backImage||'',setGroup(s),...(order?[s.readFirst==='back'?'back':'front']:[])]);return '\uFEFF'+rows.map(row=>row.map(value=>'"'+String(value??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');}
function exportSets(items){download(setsToCsv(items),`deep-mind-${new Date().toISOString().slice(0,10)}.csv`,'text/csv;charset=utf-8');toast('CSV exported, including images and image links.');}
function importDelimited(text,name){const rows=parseDelimited(text.replace(/^\uFEFF/,''),/\.tsv$/i.test(name)?'\t':',');if(!rows.length)throw Error('This CSV file has no cards.');const headers=rows[0].map(v=>v.trim().toLowerCase());let imported;
if(headers.includes('set_id')){if(csvColumns.some(c=>!headers.includes(c))||new Set(headers).size!==headers.length)throw Error('The CSV backup is missing required columns or has duplicate headers.');rows.shift();const groups=new Map();const get=(row,key)=>row[headers.indexOf(key)];for(const row of rows){if(row.length!==headers.length)throw Error('A CSV row has a different number of columns from its header.');const id=get(row,'set_id'),title=get(row,'set_title'),description=get(row,'set_description'),group=headers.includes('set_group')?get(row,'set_group'):'',readFirst=get(row,'read_first')==='back'?'back':'front';if(!id.trim())throw Error('Each CSV card needs a set_id.');if(!groups.has(id))groups.set(id,{title,description,group,readFirst,cards:[]});const s=groups.get(id);if(s.title!==title||s.description!==description||s.group!==group||s.readFirst!==readFirst)throw Error('Cards with the same set_id must have matching set details.');s.cards.push({front:get(row,'term'),back:get(row,'definition'),frontImage:get(row,'term_image'),backImage:get(row,'definition_image')});}imported=[...groups.values()];
}else{if(/^(term|front|question)$/i.test(headers[0])&&/^(definition|back|answer)$/i.test(headers[1]||''))rows.shift();if(rows.some(r=>r.length!==2))throw Error('Use two columns (term, definition), or a complete Deep Mind CSV export.');imported=[{title:name.replace(/\.[^.]+$/,''),cards:rows.map(r=>({front:r[0],back:r[1]}))}];}
return {format:'deep-mind',version:1,sets:imported};}
function parseDelimited(text,delimiter){const rows=[];let row=[],field='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++;}else if(!field||quoted)quoted=!quoted;else field+=c;}else if(c===delimiter&&!quoted){row.push(field);field='';}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);if(row.some(x=>x.trim()))rows.push(row);row=[];field='';}else field+=c;}if(quoted)throw Error('An imported quoted field is not closed.');row.push(field);if(row.some(x=>x.trim()))rows.push(row);return rows;}
function validateImported(data){if(!data||!['deep-mind','brian-study'].includes(data.format)||data.version!==1||!Array.isArray(data.sets)||!data.sets.length)throw Error('Choose a Deep Mind CSV export or a CSV with term and definition columns.');return data.sets.map(s=>{if(typeof s.title!=='string'||!s.title.trim()||!Array.isArray(s.cards)||!s.cards.length)throw Error('Every imported set must have a title and cards.');if(s.group!==undefined&&(typeof s.group!=='string'||s.group.trim().length>80))throw Error('Group names must be text of up to 80 characters.');return {id:uid(),...(s.readFirst==='back'?{readFirst:'back'}:{}),...(s.group?.trim()?{group:s.group.trim()}:{}),title:s.title.slice(0,120),description:typeof s.description==='string'?s.description.slice(0,300):'',updatedAt:Date.now(),cards:s.cards.map(c=>{if(!c||typeof c.front!=='string'||typeof c.back!=='string')throw Error('Invalid card format.');for(const side of ['front','back']){if(c[side+'Image']&&!safeImage(c[side+'Image']))throw Error('An imported image is invalid.');if(!c[side].trim()&&!c[side+'Image'])throw Error('Every card needs content on both sides.');}return {front:c.front,back:c.back,frontImage:c.frontImage||'',backImage:c.backImage||''};})};});}
$('#importFile').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>100*1024*1024)throw Error('Please use a backup smaller than 100 MB.');const text=(await file.text()).replace(/^\uFEFF/,'');let data;if(/\.json$/i.test(file.name)){data=JSON.parse(text);}else{data=importDelimited(text,file.name);}const imported=validateImported(data);await persist([...sets,...imported]);activeGroup=null;pickedSets.clear();$('#search').value='';renderLibrary();toast(`Imported ${imported.length} study set${imported.length===1?'':'s'}.`);}catch(err){toast(err instanceof SyntaxError?'That JSON file could not be read.':err.message||'Import failed.');}finally{e.target.value='';}});
function shuffled(items){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function startStudy(mode){
  const s=sets.find(s=>s.id===selected);
  if(!s?.cards.length)return;
  if(mode==='quiz'&&s.cards.length<2)return toast('Add at least two cards to take a quiz.');
  const shuffle=$('#shuffle')?.checked||false;
  const cards=studyCardsForSet(s);
  session={scope:'set',setId:s.id,title:s.title,setCount:1,shuffle,mode,cards:shuffle?shuffled(cards):[...cards],index:0,flipped:false,score:0,answered:false};
  show('study');renderStudy();
}
function startGroupStudy(mode,name=activeGroup,shuffle=groupShuffle){
  if(!name||!groups.includes(name))return toast('Open a group to start studying.');
  const members=groupMembers(name),cards=groupStudyCards(name);
  if(!cards.length)return toast('Add study sets to this group first.');
  if(mode==='quiz'&&cards.length<2)return toast('Add at least two cards to take a group test.');
  session={scope:'group',group:name,title:name,setCount:members.length,shuffle,mode,cards:shuffle?shuffled(cards):cards,index:0,flipped:false,score:0,answered:false};
  show('study');renderStudy();
}
function returnToStudyGroup(){
  if(!session||session.scope!=='group')return renderLibrary();
  activeGroup=groups.includes(session.group)?session.group:null;
  pickedSets.clear();$('#search').value='';renderLibrary();
}
function restartStudy(){
  if(session.scope==='group')startGroupStudy(session.mode,session.group,session.shuffle);
  else startStudy(session.mode);
}
function renderStudy(){
  if(typeof stopReadAloud==='function')stopReadAloud();
  const q=session,c=q.cards[q.index],isGroup=q.scope==='group';
  const back=`<button class="back-button" data-action="${isGroup?'study-group':'detail'}">&larr; Back to ${isGroup?'group':'set'}</button>`;
  if(!c){
    if(!q.overclockAwarded&&typeof ocAwardLearning==='function'){
      const source=isGroup?'group:'+q.group:q.setId;
      const title=(isGroup?(q.mode==='quiz'?'Group test: ':'Group flashcards: '):(q.mode==='quiz'?'Quiz: ':'Flashcards: '))+q.title;
      ocAwardLearning('study:'+q.mode+':'+source,title);q.overclockAwarded=true;
    }
    const summary=isGroup?`${q.mode==='quiz'?'You answered':'You reviewed'} all ${q.cards.length} ${q.mode==='quiz'?'questions':'cards'} across ${q.setCount} study set${q.setCount===1?'':'s'}.${q.mode==='quiz'?' '+Math.round(q.score/q.cards.length*1000)/10+'% correct.':''}`:q.mode==='quiz'?'Every attempt makes it stick a little more.':`You reviewed all ${q.cards.length} cards. Keep that curiosity going.`;
    $('#study').innerHTML=`${back}<div class="result"><p class="eyebrow">${isGroup?esc(q.title)+' &middot; ':''}SESSION COMPLETE</p><h1>${q.mode==='quiz'?`${q.score} / ${q.cards.length}`:'Nicely done.'}</h1><p>${summary}</p><button class="primary" data-action="restart">${q.mode==='quiz'?'Take test again':'Study again'} &rarr;</button></div>`;
    return;
  }
  q.answered=false;
  const side=q.flipped?'back':'front';
  const heading=isGroup?`<div><p class="eyebrow">${q.mode==='quiz'?'GROUP TEST':'GROUP FLASHCARDS'}</p><h2>${esc(q.title)}</h2></div>`:`<h2>${q.mode==='quiz'?'Test your knowledge':'One card at a time.'}</h2>`;
  $('#study').innerHTML=`${back}<div class="study-top">${heading}<span>${q.index+1} / ${q.cards.length}</span></div>${isGroup?`<p class="group-card-source">From ${esc(c.sourceSetTitle)}</p>`:''}<div class="progress"><div style="width:${q.index/q.cards.length*100}%"></div></div>${typeof studySpeechControls==='function'?studySpeechControls():''}<${q.mode==='quiz'?'div':'button'} class="flashcard" ${q.mode==='quiz'?'':'data-action="flip" aria-label="Flip flashcard"'}><span class="face-label">${q.mode==='quiz'?'QUESTION':definitionSide(c,side)?'DEFINITION / ANSWER':'TERM / QUESTION'}</span><div class="flash-face">${studyFace(c,q.mode==='quiz'?'front':side)}</div>${q.mode==='quiz'?'':'<span class="flip-hint">Click to flip &middot; or press Space</span>'}</${q.mode==='quiz'?'div':'button'}>${studyImageActions(c,q.mode==='quiz'?'front':side)}${q.mode==='quiz'?'<div id="options" class="quiz-options"></div><p id="feedback" role="status" style="margin-top:18px"></p><div class="study-controls"><button class="primary" id="nextQuestion" data-action="next" hidden>Continue &rarr;</button></div>':`<div class="study-controls"><button class="secondary" data-action="previous" ${q.index===0?'disabled':''}>&larr; Previous</button><button class="secondary" data-action="flip">Flip card</button><button class="primary" data-action="next">${q.index===q.cards.length-1?'Finish':'Next &rarr;'}</button></div>`}`;
  if(q.mode==='quiz'){
    const key=x=>JSON.stringify([x.back,quizAnswerImage(x)]);
    const unique=[...new Map(q.cards.filter(x=>key(x)!==key(c)).map(x=>[key(x),x])).values()];
    q.options=shuffled([c,...shuffled(unique).slice(0,3)]);
    $('#options').innerHTML=q.options.map((x,i)=>`<button class="quiz-option" data-option="${i}">${face(x,'back',quizAnswerImage(x))}</button>`).join('');
  }
  if(typeof readStudyText==='function')readStudyText();
}
document.addEventListener('click',async e=>{const image=e.target.closest('[data-study-image]');if(image){openStudyImage(image.dataset.studyImage);return;}const set=e.target.closest('[data-set]');if(set){selected=set.dataset.set;renderDetail();return;}const option=e.target.closest('[data-option]');if(option&&session&&!session.answered){if(typeof stopReadAloud==='function')stopReadAloud();session.answered=true;const correct=session.options[+option.dataset.option]===session.cards[session.index];if(correct)session.score++;document.querySelectorAll('.quiz-option').forEach((b,i)=>{b.disabled=true;if(session.options[i]===session.cards[session.index])b.classList.add('correct');});if(!correct)option.classList.add('wrong');$('#feedback').textContent=correct?'That’s right!':'Keep going — the correct answer is highlighted.';$('#nextQuestion').hidden=false;return;}const action=e.target.closest('[data-action]')?.dataset.action;if(!action)return;if(action==='home')renderLibrary();if(action==='detail')renderDetail();if(action==='study-group')returnToStudyGroup();if(action==='edit')openEditor(selected);if(action==='export')exportSets(sets.filter(s=>s.id===selected));if(action==='delete'&&confirm('Delete this study set? Export it first if you want to keep a backup.')){try{await persist(sets.filter(s=>s.id!==selected));renderLibrary();toast('Study set deleted.');}catch{toast('Could not delete this set.');}}if(action==='flash'||action==='quiz')startStudy(action);if(action==='restart')restartStudy();if(action==='flip'){session.flipped=!session.flipped;renderStudy();}if(action==='next'){session.index++;session.flipped=false;renderStudy();}if(action==='previous'&&session.index>0){session.index--;session.flipped=false;renderStudy();}});
document.addEventListener('keydown',e=>{if($('#study').hidden||$('#editor').open||$('#studyImageDialog').open||session?.mode!=='flash'||!session.cards[session.index]||/INPUT|TEXTAREA|BUTTON|SELECT/.test(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();session.flipped=!session.flipped;renderStudy();}if(e.code==='ArrowRight'){session.index++;session.flipped=false;renderStudy();}if(e.code==='ArrowLeft'&&session.index>0){session.index--;session.flipped=false;renderStudy();}});
$('#newSet').onclick=()=>openEditor();$('#closeEditor').onclick=()=>$('#editor').close();$('#addCard').onclick=()=>{draft.push(blank());renderEditors();$('#cardEditors').lastElementChild.scrollIntoView({behavior:'smooth',block:'center'});};$('#libraryNav').onclick=renderLibrary;$('#search').oninput=renderLibrary;$('#importBtn').onclick=()=>$('#importFile').click();$('#exportBtn').onclick=()=>sets.length?exportSets(sets):toast('Create a study set first.');$('#quickStudy').onclick=()=>{if(activeGroup)return startGroupStudy('flash');const first=visibleSets()[0];if(!first)return sets.length?toast('Open a group or create a set to start studying.'):openEditor();selected=first.id;renderDetail();startStudy('flash');};
const spanishPhraseSet = {
  "id": "deep-mind-spanish-phrases-v1",
  "title": "Spanish Phrases — Everyday Conversations",
  "description": "36 common phrases for greetings, polite conversation, getting help, dining, and travel. Spanish on the front; English and usage notes on the back.",
  "cards": [
    {
      "front": "Hola, ¿qué tal?",
      "back": "Hi, how’s it going?",
      "frontImage": "spanish-art/01.webp",
      "backImage": ""
    },
    {
      "front": "Buenos días.",
      "back": "Good morning.",
      "frontImage": "spanish-art/02.webp",
      "backImage": ""
    },
    {
      "front": "Buenas tardes.",
      "back": "Good afternoon.",
      "frontImage": "spanish-art/03.webp",
      "backImage": ""
    },
    {
      "front": "Buenas noches.",
      "back": "Good evening / Good night.",
      "frontImage": "spanish-art/04.webp",
      "backImage": ""
    },
    {
      "front": "¿Cómo estás?",
      "back": "How are you? (informal, one person)",
      "frontImage": "spanish-art/05.webp",
      "backImage": ""
    },
    {
      "front": "Muy bien, gracias. ¿Y tú?",
      "back": "Very well, thank you. And you? (informal)",
      "frontImage": "spanish-art/06.webp",
      "backImage": ""
    },
    {
      "front": "Mucho gusto.",
      "back": "Nice to meet you.",
      "frontImage": "spanish-art/07.webp",
      "backImage": ""
    },
    {
      "front": "Me llamo…",
      "back": "My name is…",
      "frontImage": "spanish-art/08.webp",
      "backImage": ""
    },
    {
      "front": "¿Cómo te llamas?",
      "back": "What’s your name? (informal)",
      "frontImage": "spanish-art/09.webp",
      "backImage": ""
    },
    {
      "front": "Hasta luego.",
      "back": "See you later.",
      "frontImage": "spanish-art/10.webp",
      "backImage": ""
    },
    {
      "front": "Nos vemos mañana.",
      "back": "See you tomorrow.",
      "frontImage": "spanish-art/11.webp",
      "backImage": ""
    },
    {
      "front": "Por favor.",
      "back": "Please.",
      "frontImage": "spanish-art/12.webp",
      "backImage": ""
    },
    {
      "front": "Muchas gracias.",
      "back": "Thank you very much.",
      "frontImage": "spanish-art/13.webp",
      "backImage": ""
    },
    {
      "front": "De nada.",
      "back": "You’re welcome.",
      "frontImage": "spanish-art/14.webp",
      "backImage": ""
    },
    {
      "front": "Con permiso.",
      "back": "Excuse me. (when passing by or asking to get through)",
      "frontImage": "spanish-art/15.webp",
      "backImage": ""
    },
    {
      "front": "Lo siento.",
      "back": "I’m sorry.",
      "frontImage": "spanish-art/16.webp",
      "backImage": ""
    },
    {
      "front": "No pasa nada.",
      "back": "It’s okay / No problem.",
      "frontImage": "spanish-art/17.webp",
      "backImage": ""
    },
    {
      "front": "No entiendo.",
      "back": "I don’t understand.",
      "frontImage": "spanish-art/18.webp",
      "backImage": ""
    },
    {
      "front": "¿Puedes repetirlo, por favor?",
      "back": "Can you repeat that, please? (informal)",
      "frontImage": "spanish-art/19.webp",
      "backImage": ""
    },
    {
      "front": "Más despacio, por favor.",
      "back": "More slowly, please.",
      "frontImage": "spanish-art/20.webp",
      "backImage": ""
    },
    {
      "front": "¿Habla inglés?",
      "back": "Do you speak English? (formal, one person)",
      "frontImage": "spanish-art/21.webp",
      "backImage": ""
    },
    {
      "front": "Estoy aprendiendo español.",
      "back": "I’m learning Spanish.",
      "frontImage": "spanish-art/22.webp",
      "backImage": ""
    },
    {
      "front": "¿Qué significa esta palabra?",
      "back": "What does this word mean?",
      "frontImage": "spanish-art/23.webp",
      "backImage": ""
    },
    {
      "front": "¿Dónde está el baño?",
      "back": "Where is the bathroom?",
      "frontImage": "spanish-art/24.webp",
      "backImage": ""
    },
    {
      "front": "¿Cuánto cuesta?",
      "back": "How much does it cost?",
      "frontImage": "spanish-art/25.webp",
      "backImage": ""
    },
    {
      "front": "Quisiera un café, por favor.",
      "back": "I would like a coffee, please.",
      "frontImage": "spanish-art/26.webp",
      "backImage": ""
    },
    {
      "front": "La cuenta, por favor.",
      "back": "The bill, please.",
      "frontImage": "spanish-art/27.webp",
      "backImage": ""
    },
    {
      "front": "¿Puedo pagar con tarjeta?",
      "back": "Can I pay by card?",
      "frontImage": "spanish-art/28.webp",
      "backImage": ""
    },
    {
      "front": "¿Me puede ayudar, por favor?",
      "back": "Can you help me, please? (formal)",
      "frontImage": "spanish-art/29.webp",
      "backImage": ""
    },
    {
      "front": "Estoy buscando esta dirección.",
      "back": "I’m looking for this address.",
      "frontImage": "spanish-art/30.webp",
      "backImage": ""
    },
    {
      "front": "Tengo hambre.",
      "back": "I’m hungry.",
      "frontImage": "spanish-art/31.webp",
      "backImage": ""
    },
    {
      "front": "Tengo sed.",
      "back": "I’m thirsty.",
      "frontImage": "spanish-art/32.webp",
      "backImage": ""
    },
    {
      "front": "¿Qué hora es?",
      "back": "What time is it?",
      "frontImage": "spanish-art/33.webp",
      "backImage": ""
    },
    {
      "front": "Estoy de acuerdo.",
      "back": "I agree.",
      "frontImage": "spanish-art/34.webp",
      "backImage": ""
    },
    {
      "front": "No estoy seguro / segura.",
      "back": "I’m not sure. (seguro: masculine speaker; segura: feminine speaker)",
      "frontImage": "spanish-art/35.webp",
      "backImage": ""
    },
    {
      "front": "Que tengas un buen día.",
      "back": "Have a good day. (informal, one person)",
      "frontImage": "spanish-art/36.webp",
      "backImage": ""
    }
  ]
};
function illustrateSpanishSet(set){
  if(set.id!==spanishPhraseSet.id && set.title!==spanishPhraseSet.title)return set;
  const images=new Map(spanishPhraseSet.cards.map(c=>[c.front,c.frontImage]));
  let changed=false;
  const cards=set.cards.map(card=>{
    const frontImage=images.get(card.front.trim());
    if(card.frontImage || !frontImage)return card;
    changed=true;
    return {...card,frontImage};
  });
  return changed?{...set,cards}:set;
}
async function addSpanishPhraseSet(){
  // Save the migration marker and library together. User edits and deletions survive reloads.
  const tx=db.transaction('library','readwrite'), store=tx.objectStore('library');
  const done=new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});
  let next=sets;
  const marker=store.get('seed:spanish-phrases-v1');
  const artKey='seed:spanish-phrases-art-v1';
  const artwork=store.get(artKey);
  artwork.onsuccess=()=>{
    if(marker.result && artwork.result)return;
    const saved=store.get('sets');
    saved.onsuccess=()=>{
      const current=saved.result||[];
      next=artwork.result?current:current.map(illustrateSpanishSet);
      if(!marker.result && !current.some(s=>s.id===spanishPhraseSet.id)){
        next=[...next,{...spanishPhraseSet,updatedAt:Date.now()}];
      }
      if(next.length!==current.length || next.some((s,i)=>s!==current[i]))store.put(next,'sets');
      if(!marker.result)store.put(true,'seed:spanish-phrases-v1');
      if(!artwork.result)store.put(true,artKey);
    };
  };
  await done;sets=next;
}
// Only an explicit Animation update link modifies a library. A regular reload
// must respect pictures the user has removed or replaced in the editor.
async function openAnimationUpdate(){
  const labelSubjects = new URLSearchParams(location.search).get('subjects') === 'animation';
  try {
    if (!groupMembers('Animation').length) {
      renderLibrary();
      return toast('Open this link in the browser profile that holds your Animation group.');
    }
    const {illustrate, labelQuestions} = await import('./animation-images.js?v=2');
    const update = labelSubjects ? labelQuestions : illustrate;
    const {items, count} = await update(db, sets);
    sets = items;
    activeGroup = 'Animation';
    pickedSets.clear();
    $('#search').value = '';
    renderLibrary();
    const url = new URL(location.href);
    url.searchParams.delete(labelSubjects ? 'subjects' : 'illustrate');
    history.replaceState(null, '', url);
    if (labelSubjects) {
      toast(count ? `Added subjects to ${count} Animation questions.` : 'No matching Animation questions need subject labels.');
    } else {
      toast(count ? `Linked diagrams to ${count} Animation cards.` : 'No matching Animation questions need images.');
    }
  } catch {
    toast('Could not update the Animation group. Reload to try again.');
  }
}
async function init(){try{const req=indexedDB.open('brian-study',1);req.onupgradeneeded=()=>req.result.createObjectStore('library');db=await request(req);const stored=await request(db.transaction('library').objectStore('library').get('sets'));const savedGroups=await request(db.transaction('library').objectStore('library').get('groups'));groups=libraryGroups(stored||[],Array.isArray(savedGroups)?savedGroups:[]);if(stored){sets=stored;}else{const samples=[{title:'The art of learning',description:'Build better habits, one idea at a time.',cards:[['Active recall','Practice retrieving an answer from memory before looking at it.'],['Spaced repetition','Review material over increasing intervals of time.'],['Interleaving','Mix related topics during practice to learn when to apply each idea.'],['Elaboration','Explain an idea in your own words and connect it to what you already know.']]},{title:'A little everyday Spanish',description:'A few words to open up a whole new world.',cards:[['Hola','Hello'],['Gracias','Thank you'],['Por favor','Please'],['Hasta luego','See you later'],['Buenos días','Good morning']]},{title:'Our natural world',description:'A starting point for your next discovery.',cards:[['Photosynthesis','The process by which plants use light energy to make sugars from carbon dioxide and water.'],['Ecosystem','A community of organisms and the physical environment they interact with.'],['Biodiversity','The variety of life in a particular habitat or across Earth.']]}].map(s=>({...s,id:uid(),updatedAt:Date.now(),cards:s.cards.map(([front,back])=>({front,back,frontImage:'',backImage:''}))}));await persist(samples);}await addCareerHubSet();await addSentenceBuildingSet();await addSpanishPhraseSet();await addNaspaCpeSets();renderOverclock();
  const params=new URLSearchParams(location.search);
  if(['illustrate','subjects'].some(key=>params.get(key)==='animation'))await openAnimationUpdate();
  else if(params.has('psychology')){
    const index=psychologyLessons.findIndex(lesson=>lesson.id===params.get('psychology'));
    if(index===-1)renderPsychology();
    else openPsychologyLesson(index);
  }
}catch{$('#sets').innerHTML='<div class="empty">Browser storage is unavailable. Please enable site storage and reload to use your study library.</div>';for(const id of ['newSet','newGroup','importBtn','exportBtn','quickStudy'])$('#'+id).disabled=true;}}
// Initialize after all section scripts are ready, including on fast cached reloads.
document.addEventListener('DOMContentLoaded', init, {once: true});
