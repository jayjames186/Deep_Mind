'use strict';
const speechPreferencesKey = 'deep-mind:read-aloud';
function normalizeSpeechPreferences(value) {
  return {enabled: value?.enabled === true, gender: ['male','female'].includes(value?.gender) ? value.gender : 'default', voice: typeof value?.voice === 'string' ? value.voice : ''};
}
function loadSpeechPreferences() {
  try {return normalizeSpeechPreferences(JSON.parse(localStorage.getItem(speechPreferencesKey)));}
  catch {return normalizeSpeechPreferences(null);}
}
let speechPreferences = loadSpeechPreferences();
const speechEngine = typeof window !== 'undefined' && typeof window.SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : null;
const speechSupported = !!speechEngine && typeof speechEngine.speak === 'function' && typeof speechEngine.getVoices === 'function';
let speechVoices = [], speechUtterance = null, speechPending = null, speechWaitTimer;
let phraseAudio = null;
function speechVoiceId(voice) {return JSON.stringify([voice.voiceURI || voice.name, voice.lang, voice.name]);}
function speechVoiceGender(voice) {
  // The Web Speech API has no gender field. Only use explicit labels and known Windows voices.
  const name = voice.name || '';
  if (/\bfemale\b/i.test(name) || /^Microsoft Zira(?:\s|$)/i.test(name)) return 'female';
  if (/\bmale\b/i.test(name) || /^Microsoft (David|Mark)(?:\s|$)/i.test(name)) return 'male';
  return '';
}
function matchingSpeechVoices() {
  return speechVoices.filter(voice => speechPreferences.gender === 'default' || speechVoiceGender(voice) === speechPreferences.gender);
}
function selectedSpeechVoice(language = '') {
  const matches = voice => !language || voice.lang.toLowerCase().split(/[-_]/)[0] === language;
  let choices = matchingSpeechVoices().filter(matches);
  // Some Spanish voices have no gender label. Language takes priority on bilingual cards.
  if (language && !choices.length) choices = speechVoices.filter(matches);
  const saved = choices.find(voice => speechVoiceId(voice) === speechPreferences.voice);
  if (saved) return saved;
  const lang = (typeof navigator !== 'undefined' && navigator.language || 'en-US').toLowerCase();
  return choices.find(voice => voice.lang.toLowerCase() === lang && voice.default) || choices.find(voice => voice.lang.toLowerCase() === lang) || choices.find(voice => voice.lang.split('-')[0].toLowerCase() === lang.split('-')[0]) || choices.find(voice => voice.default) || choices[0] || null;
}
function speechStatus(target, message, speaking = false) {
  const node = $(target === 'preview' ? '#speechPreviewStatus' : '#speechStudyStatus');
  if (node) node.textContent = message;
  const stop = $(target === 'preview' ? '#stopSpeechPreview' : '#stopStudySpeech');
  if (stop) stop.disabled = !speaking;
}
function stopReadAloud() {
  if (phraseAudio) {
    phraseAudio.pause();
    phraseAudio = null;
  }
  const wasActive = speechUtterance || speechPending;
  speechUtterance = null; speechPending = null; clearTimeout(speechWaitTimer);
  if (speechSupported && wasActive) {try {speechEngine.cancel();} catch {}}
  speechStatus('study', ''); speechStatus('preview', '');
}
function spanishRecording(text) {
  if (typeof spanishPhraseSet === 'undefined') return '';
  // Match the original term, never the current position in a shuffled or edited deck.
  const index = spanishPhraseSet.cards.findIndex(card => card.front === text.trim());
  return index < 0 ? '' : 'spanish-audio/' + String(index + 1).padStart(2, '0') + '.mp3';
}
function playSpanishRecording(src) {
  const clip = new window.Audio(src);
  phraseAudio = clip;
  const finish = message => {
    if (phraseAudio !== clip) return;
    phraseAudio = null;
    speechStatus('study', message);
  };
  clip.onended = () => finish('Finished reading.');
  clip.onerror = () => finish('Spanish audio unavailable. Check your connection and try again.');
  speechStatus('study', 'Reading in Spanish…', true);
  clip.play().catch(error => finish(error.name === 'NotAllowedError'
    ? 'Press the read button to start Spanish audio.'
    : 'Could not play Spanish audio. Try reading again.'));
}
function speakReadAloud(text, target = 'study', language = '') {
  stopReadAloud();
  if (!speechSupported || !text.trim() || document.hidden) return;
  const recording = language === 'es' && typeof window.Audio === 'function' && spanishRecording(text);
  const voice = selectedSpeechVoice(language);
  if (!voice && recording) return playSpanishRecording(recording);
  if (!speechVoices.length) {
    const pending = {text, target, language}; speechPending = pending;
    speechStatus(target, 'Loading Chrome voices…', true);
    speechWaitTimer = setTimeout(() => {
      if (speechPending !== pending) return;
      refreshSpeechVoices();
      if (speechPending === pending) {speechPending = null; speechStatus(target, 'No voices are available yet. Try reading again in a moment.');}
    }, 5000);
    return;
  }
  if (!voice && language) {
    const name = language === 'es' ? 'Spanish' : 'English';
    speechStatus(target, `No ${name} voice found. Add a voice for ${name} on your device, then try again.`);
    return;
  }
  if (!voice) {speechStatus(target, `No ${speechPreferences.gender} voice is available. Choose another voice in Settings.`); return;}
  // The slash separates two gendered forms. Say each complete phrase.
  const spoken = language === 'es' && text.trim() === 'No estoy seguro / segura.'
    ? 'No estoy seguro. No estoy segura.' : text;
  const utterance = new window.SpeechSynthesisUtterance(spoken);
  utterance.voice = voice; utterance.lang = voice.lang.replaceAll('_','-');
  if (language === 'es') utterance.rate = 0.9;
  speechUtterance = utterance;
  speechStatus(target, target === 'preview' ? 'Playing voice preview…' : 'Reading…', true);
  utterance.onend = () => {
    if (speechUtterance !== utterance) return;
    speechUtterance = null; speechStatus(target, 'Finished reading.');
  };
  utterance.onerror = event => {
    if (speechUtterance !== utterance) return;
    speechUtterance = null;
    if (recording && !['canceled','interrupted'].includes(event.error)) return playSpanishRecording(recording);
    speechStatus(target, event.error === 'not-allowed' ? 'Press the read or preview button to start Chrome reading.' : 'Chrome could not read this text. Try another voice in Settings.');
  };
  try {speechEngine.speak(utterance);}
  catch {
    speechUtterance = null;
    if (recording) return playSpanishRecording(recording);
    speechStatus(target, 'Chrome could not start reading. Try another voice in Settings.');
  }
}
function setFrontLanguage(id,title) {
  if (typeof sentenceBuildingSet !== 'undefined' && (id === sentenceBuildingSet.id || title === sentenceBuildingSet.title)) {
    return 'en';
  }
  if (typeof careerHubSet !== 'undefined' && (id === careerHubSet.id || title === careerHubSet.title)) {
    return 'en';
  }
  const spanish = title === 'A little everyday Spanish' ||
    (typeof spanishPhraseSet !== 'undefined' && (id === spanishPhraseSet.id || title === spanishPhraseSet.title));
  return spanish ? 'es' : '';
}
function studyReadsDefinition() {
  return (session.mode === 'flash' && !!session.flipped) !== !!session.cards[session.index]?.reversed;
}
function studySpeechLanguage() {
  const card = session.cards[session.index];
  const lang = setFrontLanguage(card?.sourceSetId || session.setId, card?.sourceSetTitle || session.title);
  if (!lang || !studyReadsDefinition()) return lang;
  return lang === 'en' ? 'es' : 'en';
}
function studySpeechText() {
  const side = session.mode === 'flash' && session.flipped ? 'back' : 'front';
  return session.cards[session.index]?.[side] || '';
}
function studySpeechControls() {
  if (!speechSupported || !speechPreferences.enabled) return '';
  const text = studySpeechText().trim();
  const label = session.mode === 'quiz' ? 'Read question' : studyReadsDefinition() ? 'Read definition' : 'Read term';
  return `<div class="study-speech"><button type="button" class="secondary" id="readStudySpeech" ${text ? '' : 'disabled'}>${label}</button><button type="button" class="text-button" id="stopStudySpeech" disabled>Stop reading</button><span id="speechStudyStatus" role="status" aria-live="polite">${text ? '' : 'This side has no text to read.'}</span></div>`;
}
function readStudyText() {
  if (!speechPreferences.enabled || !speechSupported || $('#study').hidden) return;
  const text = studySpeechText();
  if (typeof text !== 'string' || !text.trim()) return;
  speakReadAloud(text, 'study', studySpeechLanguage());
}
function refreshSpeechVoices() {
  if (!speechSupported) {refreshSpeechSettings(); return;}
  try {speechVoices = [...new Map(speechEngine.getVoices().map(voice => [speechVoiceId(voice), voice])).values()];}
  catch {speechVoices = [];}
  refreshSpeechSettings();
  if (speechVoices.length && speechPending) {
    const pending = speechPending;
    speakReadAloud(pending.text, pending.target, pending.language);
  }
}
function speechSettingsMarkup() {
  return `<section class="settings-panel speech-settings" aria-labelledby="speechSettingsTitle"><div class="settings-title"><div><h2 id="speechSettingsTitle">Read aloud</h2><p>Let Chrome read flashcard terms, definitions, and quiz questions aloud as you study.</p></div></div><label class="speech-toggle"><input type="checkbox" id="speechEnabled" ${speechPreferences.enabled ? 'checked' : ''} ${speechSupported ? '' : 'disabled'}><span>Read flashcard terms, definitions, and quiz questions aloud</span></label><p class="speech-settings-help">Choose which side to read first in each study set. On Spanish study sets, the voice follows the language of the displayed side. Quiz answer choices stay silent. You can replay either side or stop reading at any time.</p><div class="speech-voice-fields"><label for="speechGender">Voice gender<select id="speechGender" ${speechSupported ? '' : 'disabled'}><option value="default">Browser default / all voices</option><option value="female">Female</option><option value="male">Male</option></select></label><label for="speechVoice">Voice<select id="speechVoice" aria-describedby="speechVoiceHelp"></select></label></div><p id="speechVoiceHelp" class="speech-settings-help" role="status"></p><div class="speech-preview-actions"><button type="button" class="secondary" id="previewSpeech">Preview voice</button><button type="button" class="text-button" id="stopSpeechPreview" disabled>Stop preview</button></div><p id="speechPreviewStatus" role="status" aria-live="polite"></p><p id="speechSaveStatus" role="status">Your read-aloud preferences save automatically in this browser.</p></section>`;
}
function refreshSpeechSettings() {
  if (!$('#speechVoice')) return;
  const choices = matchingSpeechVoices(), selected = selectedSpeechVoice();
  $('#speechGender').value = speechPreferences.gender;
  $('#speechEnabled').checked = speechPreferences.enabled;
  $('#speechVoice').innerHTML = '<option value="">Automatic voice</option>' + choices.map(voice => `<option value="${esc(speechVoiceId(voice))}">${esc(voice.name)} (${esc(voice.lang)})${speechVoiceGender(voice) ? ' · ' + speechVoiceGender(voice) : ''}${voice.localService ? ' · On device' : ' · Online'}</option>`).join('');
  $('#speechVoice').value = choices.some(voice => speechVoiceId(voice) === speechPreferences.voice) ? speechPreferences.voice : '';
  $('#speechVoice').disabled = !speechSupported || !choices.length;
  $('#previewSpeech').disabled = !speechSupported || !selected;
  let message;
  if (!speechSupported) message = 'Read aloud is unavailable in this browser. Open Deep Mind in Chrome to use it.';
  else if (!speechVoices.length) message = 'Chrome is loading its voices. Available voices depend on your device.';
  else if (!selected) message = `No ${speechPreferences.gender} voice was found. Choose Browser default / all voices to see every available voice.`;
  else {
    message = `Using ${selected.name} (${selected.lang}). `;
    if (speechPreferences.voice && speechVoiceId(selected) !== speechPreferences.voice) message += 'Your saved voice is unavailable; using an automatic choice. ';
    message += selected.localService ? 'This voice runs on your device.' : 'This online voice may send the text to its speech provider.';
  }
  $('#speechVoiceHelp').textContent = message;
}
function saveSpeechPreferences(patch) {
  stopReadAloud();
  speechPreferences = normalizeSpeechPreferences({...speechPreferences, ...patch});
  let message = 'Read-aloud preferences saved in this browser.';
  try {localStorage.setItem(speechPreferencesKey, JSON.stringify(speechPreferences));}
  catch {message = 'Read-aloud preferences apply for this session; browser storage is unavailable.';}
  refreshSpeechSettings(); $('#speechSaveStatus').textContent = message;
}
function bindSpeechSettings() {
  $('#speechEnabled').addEventListener('change', e => saveSpeechPreferences({enabled: e.target.checked}));
  $('#speechGender').addEventListener('change', e => saveSpeechPreferences({gender: e.target.value, voice: ''}));
  $('#speechVoice').addEventListener('change', e => saveSpeechPreferences({voice: e.target.value}));
  $('#previewSpeech').onclick = () => speakReadAloud('This is the voice that will read your flashcard terms, definitions, and quiz questions.', 'preview');
  $('#stopSpeechPreview').onclick = stopReadAloud;
  refreshSpeechVoices();
}
document.addEventListener('click', event => {
  if (event.target.closest('#readStudySpeech')) readStudyText();
  if (event.target.closest('#stopStudySpeech')) stopReadAloud();
});
document.addEventListener('visibilitychange', () => {if (document.hidden) stopReadAloud();});
if (typeof window !== 'undefined') window.addEventListener('pagehide', stopReadAloud);
if (speechSupported) {speechEngine.addEventListener('voiceschanged', refreshSpeechVoices); refreshSpeechVoices();}
