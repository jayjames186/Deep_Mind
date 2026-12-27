'use strict';
const psychologyLessons=[
{id:'happiness',alt:'A woman watering herbs in a sunlit kitchen.',title:'Happiness & everyday wellbeing',tag:'BUILD A FOUNDATION',summary:'Support your wellbeing with small, repeatable habits.',intro:'Happiness is not a permanent state. Difficult feelings can coexist with a meaningful life. Self-care can support wellbeing, but no routine guarantees a good mood.',ideas:[['Build a base','Protect time for sleep, enjoyable movement, and people who support you.'],['Notice what matters','Pay attention to meaningful activities and small things you appreciate.'],['Keep it realistic','Choose one manageable action instead of demanding constant positivity.']],example:'A hard day does not erase progress. You might still make time for a short conversation or an activity you enjoy.',practice:'Choose one enjoyable or meaningful action for today. Afterward, note what you noticed without requiring yourself to feel happier.',question:'After a difficult day, which approach best supports wellbeing?',answers:['Force yourself to feel positive immediately.','Choose one manageable, meaningful action and allow your feelings.','Decide that a low mood means you have failed.'],correct:1,why:'Supportive habits matter even when your mood does not change immediately.',hint:'Look for a response that supports you without judging the feeling.',source:'https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health',sourceName:'NIMH · Caring for Your Mental Health'},
{id:'confidence',alt:'A student shares an idea with two classmates at a table.',title:'Confidence & self-respect',tag:'PRACTICE BEFORE PERFECTION',summary:'Build trust in yourself through manageable actions.',intro:'Confidence can vary by situation. Feeling nervous does not mean you are incapable. Small challenges and a fairer view of yourself can help build self-esteem.',ideas:[['Challenge the verdict','Question sweeping labels such as “I am bad at everything.”'],['Collect real evidence','Notice effort, skills, and examples of handling difficulties.'],['Take a small step','Choose a manageable challenge and review what you learned.']],example:'Instead of “I must impress everyone,” try “I can contribute one prepared idea.”',practice:'Write a small challenge, the action you will take, and one fair way to judge your effort afterward.',question:'You are nervous about speaking in a group. What is a useful next step?',answers:['Wait until you never feel nervous.','Treat nervousness as proof you cannot speak.','Prepare one contribution and try it despite some nerves.'],correct:2,why:'A manageable challenge provides practice without requiring perfect confidence.',hint:'Confidence can develop through trying, rather than needing to come first.',source:'https://www.nhs.uk/mental-health/self-help/tips-and-support/raise-low-self-esteem/',sourceName:'NHS · Raising low self-esteem'},
{id:'understanding',alt:'Two friends sit facing one another on a park bench as one listens.',title:'Understanding & empathy',tag:'CURIOSITY OVER ASSUMPTIONS',summary:'Listen carefully and check what another person means.',intro:'Understanding someone starts with curiosity. Listening is more useful when you give the person room to explain instead of deciding their meaning in advance.',ideas:[['Ask openly','Try “What was that like for you?” rather than a leading question.'],['Reflect and check','Summarize what you heard and invite correction.'],['Keep your boundaries','You can acknowledge someone’s experience without agreeing with every request.']],example:'“It sounds like you felt overlooked. Have I understood that correctly?”',practice:'In a conversation, ask one open question, listen without interrupting, and check your understanding.',question:'A friend describes a stressful day. Which response checks understanding?',answers:['“It sounds frustrating. Is that how it felt?”','“I know exactly what you feel.”','“You should stop thinking about it.”'],correct:0,why:'The first response leaves room for the person to correct your interpretation.',hint:'Acknowledge what you heard while leaving the other person in charge of their experience.',source:'https://www.nhs.uk/every-mind-matters/lifes-challenges/maintaining-healthy-relationships-and-mental-wellbeing/',sourceName:'NHS · Maintaining healthy relationships'},
{id:'expressions',alt:'A woman studies a model with a furrowed brow while a colleague looks on.',title:'Facial expressions & context',tag:'OBSERVE, DON’T MIND-READ',summary:'Treat expressions as clues, not proof of someone’s thoughts.',intro:'A face alone does not provide a reliable readout of someone’s inner state. Context, culture, voice, and individual differences influence how expressions are produced and understood.',ideas:[['Describe what you see','“Their eyebrows moved” is an observation; “they dislike me” is an interpretation.'],['Consider context','A smile, frown, or averted gaze can have more than one explanation.'],['Check respectfully','Ask rather than assuming an expression proves a feeling or dishonesty.']],example:'Someone frowns while you talk. They may be concentrating, confused, uncomfortable, or feeling something else.',practice:'Recall an ambiguous expression. Separate your observation from your guess, and write a neutral question you could ask.',question:'Someone crosses their arms and looks away. What can you conclude?',answers:['They are definitely lying.','The cues are ambiguous; context and a respectful question may help.','They definitely dislike you.'],correct:1,why:'Nonverbal behavior alone cannot establish another person’s thoughts or truthfulness.',hint:'Choose the answer that acknowledges uncertainty.',source:'https://www.apa.org/monitor/2020/10/behind-smile',sourceName:'APA · What’s behind that smile?'},
{id:'emotions',alt:'A woman pauses with her eyes closed beside a phone lying face down.',title:'Managing emotions',tag:'NOTICE · PAUSE · CHOOSE',summary:'Make room for feelings while choosing your next action.',intro:'Managing emotions does not require eliminating them. You can notice a feeling, allow it to be present, and choose an action that reflects what matters to you.',ideas:[['Notice','Name what you are experiencing without turning it into a judgment about yourself.'],['Reconnect','Feel your feet on the floor and notice what is around you.'],['Choose','Ask what small, useful action fits your values right now.']],example:'When an upsetting message arrives, you might pause before deciding whether and how to respond.',practice:'For a mild everyday frustration, note the feeling, your immediate urge, and one deliberate response. Stop if the exercise feels overwhelming.',question:'You feel angry after a message. Which response practices regulation?',answers:['The feeling means you must send your first reply.','You must erase the feeling before doing anything.','Pause, notice the feeling, and choose a response deliberately.'],correct:2,why:'A feeling can be present without determining your next action.',hint:'Focus on your response, not on forcing the feeling away.',source:'https://www.who.int/thailand/activities/doing-what-matters-in-times-of-stress',sourceName:'WHO · Doing What Matters in Times of Stress'},
{id:'thoughts',alt:'A passenger holding a phone looks out of a train window.',title:'Thoughts, feelings & perspective',tag:'CHECK THE STORY',summary:'Distinguish a thought from a fact and explore alternatives.',intro:'Thoughts, feelings, and behavior influence each other. An automatic thought may be understandable without being the only accurate interpretation.',ideas:[['Catch','Notice the thought that appeared.'],['Check','Ask what evidence supports it, what does not, and what else could explain the situation.'],['Reframe','Aim for a balanced or neutral interpretation, not a forced positive one.']],example:'“They have not replied, so they dislike me” could become “I do not know why they have not replied yet.”',practice:'Write an event, your first interpretation, the available evidence, and one balanced alternative.',question:'A friend has not replied. What is a balanced reframe?',answers:['“I do not know why yet; there may be several explanations.”','“They certainly hate me.”','“Everything will definitely be perfect.”'],correct:0,why:'A balanced thought respects uncertainty instead of replacing one unsupported certainty with another.',hint:'Look for the answer that fits the evidence you actually have.',source:'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/reframing-unhelpful-thoughts/',sourceName:'NHS · Reframing unhelpful thoughts'},
{id:'stress',alt:'A woman takes a tea break outside with her laptop closed.',title:'Stress, recovery & resilience',tag:'RECOVERY IS A SKILL',summary:'Recognize overload and make space for support and recovery.',intro:'Stress can affect attention, sleep, and relationships. Resilience involves coping and adapting, including using support; it does not mean being unaffected by difficulties.',ideas:[['Notice overload','Look for changes in how you feel or function.'],['Prioritize','Choose what needs attention now and what can wait.'],['Recover and connect','Make room for rest, supportive people, and activities that help you settle.']],example:'On a demanding day, completing the essential task and postponing a less urgent one may be more helpful than trying to do everything.',practice:'List one current demand, one thing that can wait, and one source of support or recovery.',question:'Which choice reflects resilience?',answers:['Never resting or asking for help.','Adjusting priorities and using support when needed.','Treating stress as a personal failure.'],correct:1,why:'Coping can include flexibility, rest, and connection rather than pushing through every demand.',hint:'Look for a sustainable response to difficulty.',source:'https://www.nih.gov/health-information/your-healthiest-self-wellness-toolkits/emotional-wellness-toolkit',sourceName:'NIH · Emotional Wellness Toolkit'},
{
  id:'smiling', alt:'A student at a campus desk smiles while greeting a visitor.',title:'Smiling with confidence', tag:'LET GO OF THE GUESSWORK',
  summary:'Share a smile when you want to, even if you feel a little self-conscious.',
  intro:'You’re about to say hello when a thought pops up. “What if my smile looks strange?” You can have that thought and still greet someone warmly. You get to choose when to smile.',
  ideas:[
    ['What a smile can do','A smile can welcome someone, show appreciation, or share a moment of joy. Smiling can also give your mood a small lift, though the effect varies. If someone is telling you something difficult, a calm face and attentive listening may fit better.'],
    ['Notice the spotlight effect','We often overestimate how closely other people notice our appearance or actions. When you catch yourself thinking “Everyone is judging my smile,” ask, “What did I actually see or hear?” A person looking away tells you where they looked. Their opinion is still unknown.'],
    ['Give yourself room to feel awkward','Try saying to yourself, “I can feel nervous and still be friendly.” Let your jaw relax. If a smile comes, let it be as small or as brief as feels comfortable. You can also nod or say hello.'],
    ['Put your attention back on the person','Listen for one detail in their reply and respond to it. If you start replaying the encounter later, ask, “Did I greet them the way I wanted to?” You can answer that even if they never smiled back.']
  ],
  example:'At the CareerHub desk, you smile and say, “Good morning. How can I help?” The visitor keeps a serious face and asks about an interview. You say, “Let’s find your appointment.” You’ve already done what you set out to do.',
  practice:'Choose one greeting to try. Beforehand, write down what you worry might happen. Afterward, record just what you observed and one thing you did that felt like you.',
  steps:[
    ['With a friend','Think of a shared joke or a moment you enjoyed together. Let yourself smile as you say hello, without checking how it looks.'],
    ['Around campus','Try a brief smile or nod as you pass a classmate. Keep walking at your usual pace. There’s no need to look back for a reaction.'],
    ['At the front desk','Say “Welcome” with a smile if it feels right. Shift your attention to the visitor’s first question. What do they need?']
  ],
  question:'You smile at a classmate. They glance at their phone and keep walking. What could you tell yourself?',
  answers:[
    '“They looked down, so I must have made them uncomfortable.”',
    '“I wanted to say hello, and I did. I don’t know what they were thinking.”',
    '“Next time I’ll hold my smile until I get one back.”'
  ],
  correct:1,
  why:'You know you offered a friendly greeting. Their reaction is ambiguous, and your choice can still feel right to you.',
  hint:'Which answer separates what happened from what you imagine they thought?',
  sourceName:'How smiles help us connect', source:'https://pubmed.ncbi.nlm.nih.gov/28964655/',
  moreSources:[
    ['Smiling and mood · Many Smiles Collaboration','https://www.nature.com/articles/s41562-022-01458-9'],
    ['Why the mood effect varies · Research review','https://pubmed.ncbi.nlm.nih.gov/30973236/'],
    ['The spotlight effect · Gilovich and colleagues','https://pubmed.ncbi.nlm.nih.gov/10707330/'],
    ['Small steps for social worries · NHS','https://www.nhs.uk/mental-health/conditions/social-anxiety/']
  ]
}
];
let psychologyCurrent=0,psychologyAnswered=false;
const psychologyNotes={};
function psychologyCompleted(id){return typeof ocState!=='undefined'&&ocState.logs.some(l=>l.questId==='psychology:'+id);}
function psychologyImage(lesson) {
  return 'psychology-art/'+lesson.id+'.webp';
}
function psychologySources(lesson) {
  return [[lesson.sourceName,lesson.source], ...(lesson.moreSources || [])];
}
function exportPsychology() {
  exportSets([{
    id:'deep-mind-psychology', title:'Psychology — Everyday Skills',
    description:'Wellbeing, confidence, empathy, expressions, emotions, thoughts, stress and smiling.',
    cards:psychologyLessons.map(l => ({
      front:l.question,
      back:[l.answers[l.correct], l.why, l.practice,
        ...(l.steps || []).map(([title,text])=>title+' — '+text),
        ...psychologySources(l).map(([name,url])=>name+' — '+url)].join('\n\n'),
      frontImage:psychologyImage(l), backImage:psychologyImage(l)
    }))
  }]);
}
function renderPsychology(){
  show('psychology');
  const count=psychologyLessons.filter(l=>psychologyCompleted(l.id)).length;
  const featured=psychologyLessons.findIndex(l=>l.id==='smiling');
  const smile=psychologyLessons[featured];
  $('#psychology').innerHTML=`
    <div class="heading-row"><div>
      <p class="eyebrow">OVERCLOCK / PSYCHOLOGY</p>
      <h1>Understand your inner world.</h1>
      <p class="subtitle">Learn about feelings, build perspective, and connect more thoughtfully.</p>
    </div><button class="secondary" id="psychExport">Export lesson cards CSV</button></div>
    <div class="psych-feature">
      <div><p class="eyebrow">FEATURED LESSON</p>
        <h2>${esc(smile.title)}</h2>
        <p>What if I smile and they don’t smile back? Practice a friendly greeting without trying to guess what the other person thinks.</p>
        <button class="primary" data-psych-lesson="${featured}">${psychologyCompleted(smile.id)?'Revisit':'Start'} lesson →</button>
      </div>
      <img src="${psychologyImage(smile)}" alt="${esc(smile.alt)}" decoding="async">
    </div>
    <div class="library-toolbar"><h2>Your learning path</h2><span class="max-progress">${count} / ${psychologyLessons.length} checks completed</span></div>
    <div class="psych-grid">${psychologyLessons.map((l,i)=>`
      <button class="math-topic psych-topic" data-psych-lesson="${i}">
        <img loading="lazy" src="${psychologyImage(l)}" alt="" decoding="async">
        <span class="topic-number">0${i+1} / ${esc(l.tag)}</span>
        <h3>${esc(l.title)}</h3><p>${esc(l.summary)}</p>
        <span class="topic-link">${psychologyCompleted(l.id)?'✓ Reviewed · revisit':'Start lesson ↗'}</span>
      </button>`).join('')}</div>
    <p class="psych-note">These lessons offer general education. If distress persists or disrupts daily life, a qualified mental health professional can offer individual support.</p>`;
  $('#psychExport').onclick=exportPsychology;
}
function openPsychologyLesson(index){
  if(!Number.isInteger(index)||!psychologyLessons[index])return;
  psychologyCurrent=index;
  psychologyAnswered=false;
  const l=psychologyLessons[index];
  show('psychology');
  $('#psychology').innerHTML=`
    <button class="back-button" id="psychBack">← Psychology learning path</button>
    <div class="study-top"><div><p class="eyebrow">PSYCHOLOGY / ${esc(l.tag)}</p>
      <h1>${esc(l.title)}</h1></div><span>${index+1} / ${psychologyLessons.length}</span>
    </div>
    <p class="max-intro">${esc(l.intro)}</p>
    <div class="psych-lesson-layout">
      <article class="problem-panel psych-lesson">
        <img class="psych-photo" src="${psychologyImage(l)}" alt="${esc(l.alt)}" decoding="async">
        <div class="psych-ideas">${l.ideas.map(([title,text],i)=>`
          <div><span>0${i+1}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></div>`).join('')}
        </div>
        <div class="psych-example"><span class="eyebrow">IN EVERYDAY LIFE</span><p>${esc(l.example)}</p></div>
        <div class="max-check"><p class="eyebrow">TRY THE SCENARIO</p><h3>${esc(l.question)}</h3>
          <div class="max-options">${l.answers.map((answer,i)=>`<button class="quiz-option" data-psych-answer="${i}">${esc(answer)}</button>`).join('')}</div>
          <details class="psych-hint"><summary>Give me a hint</summary><p>${esc(l.hint)}</p></details>
          <p id="psychFeedback" role="status" aria-live="polite"></p>
        </div>
        <div class="actions"><button class="primary" id="psychNext">${index===psychologyLessons.length-1?'Back to learning path':'Next lesson →'}</button></div>
        <p class="psych-xp-note">Correct answers earn 25 Psychology XP once per lesson per local day.</p>
        <div class="psych-sources"><p class="eyebrow">FURTHER READING</p>
          ${psychologySources(l).map(([name,url])=>`<a class="max-source" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`).join('')}
        </div>
      </article>
      <aside class="scratch-panel psych-practice">
        <p class="eyebrow">OPTIONAL / PUT IT INTO PRACTICE</p>
        <h3>${l.steps?'Pick a moment to try':'A moment to reflect.'}</h3>
        ${(l.steps||[]).map(([name,text],i)=>`<details class="psych-step"${i===0?' open':''}><summary>${esc(name)}</summary><p>${esc(text)}</p></details>`).join('')}
        <p>${esc(l.practice)}</p>
        <label for="psychReflection">Your notes</label>
        <textarea id="psychReflection" maxlength="5000" placeholder="Write a thought, or simply reflect without writing…">${esc(psychologyNotes[l.id]||'')}</textarea>
        <small>Notes stay only in this page session and clear on reload. They are not included in exports or Overclock logs.</small>
        <button class="text-button" id="psychClear">Clear notes</button>
        <p class="psych-practice-footer">You can skip the exercise. XP comes from the knowledge check.</p>
      </aside>
    </div>`;
  $('#psychBack').onclick=renderPsychology;
  $('#psychNext').onclick=()=>index===psychologyLessons.length-1?renderPsychology():openPsychologyLesson(index+1);
  $('#psychReflection').addEventListener('input',e=>{psychologyNotes[l.id]=e.target.value;});
  $('#psychClear').onclick=()=>{psychologyNotes[l.id]='';$('#psychReflection').value='';};
}
function answerPsychology(index,button){const l=psychologyLessons[psychologyCurrent];if(psychologyAnswered||!Number.isInteger(index)||!l.answers[index])return;const correct=index===l.correct;button.classList.add(correct?'correct':'wrong');if(!correct){button.disabled=true;$('#psychFeedback').textContent='Not quite. Review the key ideas or open the hint, then try again.';return;}psychologyAnswered=true;$('#psychology').querySelectorAll('[data-psych-answer]').forEach(b=>b.disabled=true);let message='Correct. '+l.why;if(typeof ocAwardLearning==='function'){const rewarded=ocAwardLearning('psychology:'+l.id,'Psychology: '+l.title,'psychology');message+=rewarded?' +25 Psychology XP.':ocState.logs.some(log=>log.questId==='psychology:'+l.id&&log.date===ocDay())?' This lesson’s reward has already been recorded today.':' Progress could not be saved; try again after checking browser storage.';}$('#psychFeedback').textContent=message;}
$('#psychologyNav').onclick=renderPsychology;
$('#psychology').addEventListener('click',e=>{const lesson=e.target.closest('[data-psych-lesson]');if(lesson)openPsychologyLesson(Number(lesson.dataset.psychLesson));const answer=e.target.closest('[data-psych-answer]');if(answer)answerPsychology(Number(answer.dataset.psychAnswer),answer);});
