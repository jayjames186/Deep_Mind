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
  id:'smiling', alt:'A person at a welcome table smiles while greeting a visitor.',title:'Smiling with confidence', tag:'LET GO OF THE GUESSWORK',
  summary:'Share a smile when you want to, even if you feel a little self-conscious.',
  intro:'You’re about to say hello when a thought pops up. “What if my smile looks strange?” You can have that thought and still greet someone warmly. You get to choose when to smile.',
  ideas:[
    ['What a smile can do','A smile can welcome someone, show appreciation, or share a moment of joy. Smiling can also give your mood a small lift, though the effect varies. If someone is telling you something difficult, a calm face and attentive listening may fit better.'],
    ['Notice the spotlight effect','We often overestimate how closely other people notice our appearance or actions. When you catch yourself thinking “Everyone is judging my smile,” ask, “What did I actually see or hear?” A person looking away tells you where they looked. Their opinion is still unknown.'],
    ['Give yourself room to feel awkward','Try saying to yourself, “I can feel nervous and still be friendly.” Let your jaw relax. If a smile comes, let it be as small or as brief as feels comfortable. You can also nod or say hello.'],
    ['Put your attention back on the person','Listen for one detail in their reply and respond to it. If you start replaying the encounter later, ask, “Did I greet them the way I wanted to?” You can answer that even if they never smiled back.']
  ],
  example:'At a community event, you smile and say, “Good morning. Can I help?” The visitor keeps a serious face and asks where to sign in. You point them to the right table. You’ve done what you set out to do.',
  practice:'Choose one greeting to try. Beforehand, write down what you worry might happen. Afterward, record just what you observed and one thing you did that felt like you.',
  steps:[
    ['With a friend','Think of a shared joke or a moment you enjoyed together. Let yourself smile as you say hello, without checking how it looks.'],
    ['On a walk','Try a brief smile or nod as you pass a neighbor. Keep walking at your usual pace. There’s no need to look back for a reaction.'],
    ['At a gathering','Say “Welcome” with a smile if it feels right. Shift your attention to the visitor’s first question. What do they need?']
  ],
  question:'You smile at a neighbor. They glance at their phone and keep walking. What could you tell yourself?',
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
},
{
  id:'judgment', title:'Overcoming the fear of judgment', tag:'TEST A PREDICTION',
  alt:'A pottery maker shows a handmade bowl to others in a workshop.',
  summary:'Take one small social risk and check what actually happens.',
  intro:'You’re holding a bowl you made. One side is higher than the other. You’d like to show it to the group, but you imagine everyone laughing. How much say should that prediction have in what you do next?',
  ideas:[
    ['Make the worry specific','“They’ll judge me” is hard to check. “Someone will laugh when I show my bowl” is a prediction you can compare with what happens. You can leave other people’s private opinions unknown.'],
    ['Choose a step you can manage','Try showing one person first. You can feel nervous and still ask a question. If the situation feels unsafe or someone is treating you badly, you can step away.'],
    ['Look for useful information','Listen to the words people actually use. If someone says, “The rim is uneven,” you can decide whether that detail matters to you. A comment about a bowl says very little about your ability to learn.'],
    ['Give yourself a stopping point','Afterward, describe what happened in one sentence. Ask what you want to try next. If you catch yourself replaying every glance, turn your attention to the activity in front of you.']
  ],
  example:'You show the bowl to one person. They ask how you made the blue glaze. You still feel shy, but you get to talk about the part you enjoyed most.',
  practice:'Write one prediction, one small action and one observable result. What did you learn, even if someone disagreed with you?',
  steps:[
    ['Start small','Tell a friend which movie you liked, even if their favorite is different.'],
    ['Ask a question','At a gathering, ask someone to explain something you missed. Listen to their answer.'],
    ['Share something unfinished','Show a rough draft to someone you trust. Ask for feedback on one detail you can change.']
  ],
  question:'You share an idea and someone frowns. What would help you check your prediction that they disliked it?',
  answers:['Ask which parts they think would work and listen to their reply.','Apologize for the idea before they respond.','Replay their expression until you feel sure what it meant.'],
  correct:0,
  why:'A specific question gives you information you can use. A facial expression alone leaves room for several explanations.',
  hint:'Which choice would give you new evidence?',
  sourceName:'NHS · Small steps for social worries',source:'https://www.nhs.uk/mental-health/conditions/social-anxiety/',
  moreSources:[['Gilovich and colleagues · The spotlight effect','https://pubmed.ncbi.nlm.nih.gov/10707330/']]
},
{
  id:'conversation', title:'Social confidence & conversation skills', tag:'START AND FOLLOW UP',
  alt:'Two people talking beside a bookstore display.',
  summary:'Open a conversation, follow a detail and handle a quiet moment.',
  intro:'A conversation can start with something you both notice. Once you’ve said hello, the other person’s answer can help you decide what to say next.',
  ideas:[
    ['Start with something you share','At a book swap, try “I’m looking for a mystery. Have you read any good ones lately?” A question about the setting gives the other person an easy way in.'],
    ['Follow one detail','If they mention a detective who works alone, ask “What did you like about that character?” Then share a little of your own experience so the exchange feels mutual.'],
    ['Leave room for a pause','Give the other person a moment to think. You might return to something they said, share a related thought or let the conversation end.'],
    ['Notice when to wrap up','If someone says they need to go or keeps giving brief replies, try “Good talking with you. Enjoy the rest of your day.” They may simply have somewhere to be.']
  ],
  example:'“I just finished a story set on a train.” “What did you like about it?” “Everyone was a suspect.” “I love those. I always guess wrong.”',
  practice:'Recall a detail from a recent conversation. Write a follow-up question and a short related thought you could share.',
  steps:[
    ['Open','Try “What brought you here today?” at a public event.'],
    ['Continue','Listen for an activity or interest. Ask “How did you get into that?”'],
    ['Finish','Try “Thanks for the recommendation. I’m going to look for that book.”']
  ],
  question:'Someone says, “I started growing herbs on my balcony.” Which reply invites them to share more about that interest?',
  answers:['“I think everyone should have a garden.”','“Do you own your apartment?”','“What have you enjoyed growing so far?”'],
  correct:2,
  why:'The reply follows a detail they offered and gives them room to choose what to share.',
  hint:'Listen for the activity they chose to tell you about.',
  sourceName:'CDC · Starting a conversation and listening',source:'https://www.cdc.gov/emotional-well-being/conversations-matter/'
},
{
  id:'presence', title:'Body language & personal presence', tag:'FIND A COMFORTABLE STANCE',
  alt:'Two men sitting at an angle to each other in a garden, talking at a comfortable distance.',
  summary:'Experiment with posture, gestures, eye contact and personal space.',
  intro:'Think about talking on a walk. You can listen closely while both looking ahead. Presence can look different depending on the person, the activity and the setting.',
  ideas:[
    ['Find a position you can sustain','Sit or stand in a way that feels supported. If your shoulders are creeping upward, let them settle. Give your hands a comfortable place to rest or let them move as you speak.'],
    ['Let your gaze move','Eye contact preferences vary across people and cultures. Look toward the speaker if that feels comfortable. A brief nod, a spoken acknowledgment or a relevant question can also show attention.'],
    ['Leave space for choice','If someone moves back, give them space. When the setup matters, ask “Would you like to sit here or walk while we talk?”'],
    ['Check the message','If you worry you looked distracted, respond to what the person said. “You mentioned the trip changed. What happened?” gives them a chance to continue.']
  ],
  example:'You’re sitting side by side in a garden. A friend talks about moving. You look at the plants together and ask, “What will you miss most about this place?”',
  practice:'During a short conversation, try one adjustment that makes listening easier. Afterward, recall one detail you heard.',
  steps:[
    ['Posture','Notice where your weight rests. Adjust your position if you feel tense or uncomfortable.'],
    ['Gesture','Use a natural hand movement to show the size or direction of something you describe.'],
    ['Attention','Try a brief “I’m listening” when you need to look away.']
  ],
  question:'A friend looks down while listening, then summarizes your point accurately. What is a fair conclusion?',
  answers:['They need a reminder to maintain eye contact.','Their reply shows they followed your point.','Looking down means they disagree.'],
  correct:1,
  why:'The summary is direct evidence of understanding. Gaze alone tells you little about what someone thinks.',
  hint:'Which observation tells you what they understood?',
  sourceName:'ASHA · Cultural differences in communication',source:'https://www.asha.org/practice-portal/professional-issues/cultural-responsiveness/'
},
{
  id:'selftalk', title:'Overcoming negative self-talk', tag:'FIND FAIRER WORDS',
  alt:'A woman looks over a pencil sketch of a pear at a table by a window.',
  summary:'Turn a harsh label into a fair description and a useful next step.',
  intro:'A drawing goes wrong and your first thought is “I’m terrible at this.” Listen for the moment when one frustrating detail turns into a verdict about you.',
  ideas:[
    ['Catch the exact words','Write down the thought as it came to you. Words such as “always,” “never” and “everything” are worth checking. What moment triggered that conclusion?'],
    ['Check the whole picture','Name one thing that supports your concern and one detail it leaves out. The shadow might look flat while the outline captures the shape well. Both can be true.'],
    ['Use a voice you would trust','Imagine a friend asking for honest feedback. Try “The shading needs work, and I can practice that.” Choose wording you actually believe.'],
    ['Make the next action small','Pick a specific part to try again. For example, spend five minutes drawing just the shadow. You can also take a break and return later.']
  ],
  example:'“I ruin every drawing” becomes “I pressed too hard with the pencil this time. I’ll try a lighter line on scrap paper.”',
  practice:'Write one harsh thought from today. Underline the broadest claim, then rewrite it with one concrete observation and one possible next step.',
  steps:[
    ['After a mistake','Replace “I’m careless” with the specific step you missed.'],
    ['After a comparison','Name one skill you admire in someone else and one way to practice it.'],
    ['After a setback','Ask what you would say to a friend who had the same difficult day.']
  ],
  question:'You forget one line during a talk and think, “I always mess everything up.” Which response is both accurate and useful?',
  answers:['“I missed a line and finished the talk. I can mark that spot in my notes.”','“It went perfectly and everyone loved it.”','“I should avoid speaking until I can guarantee a flawless talk.”'],
  correct:0,
  why:'You acknowledge the mistake, include what went well and identify something you can change.',
  hint:'Look for a statement that accounts for both the missed line and the rest of the talk.',
  sourceName:'NHS Every Mind Matters · Reframing unhelpful thoughts',source:'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/reframing-unhelpful-thoughts/'
},
{
  id:'boundaries', title:'Assertiveness & setting boundaries', tag:'SPEAK CLEARLY',
  alt:'Two roommates talking in their kitchen, one gesturing with an open hand.',
  summary:'State a preference, say no respectfully and respond to pushback.',
  intro:'You can care about someone and still decline a request. Assertiveness gives both people room to have different needs.',
  ideas:[
    ['Pause before agreeing','If you tend to say yes immediately, give yourself time. Try “Let me check my plans. I’ll tell you this afternoon.” Then follow up.'],
    ['Say what you can do','Use plain words about your own time or actions. “I can help until six” gives a clear limit. Offer an alternative only if you genuinely want to.'],
    ['Separate a request from a boundary','“Could you lower the music?” asks someone to change something. “If it’s loud, I’ll move to the other room to read” describes an action you can take yourself.'],
    ['Stay steady if someone pushes','Acknowledge the other person’s concern and repeat your limit briefly. If speaking up feels unsafe, prioritize getting support and finding a safer setting.']
  ],
  example:'A roommate asks you to do their dishes again. “I know you’ve had a long day. I’m washing my own dishes tonight. Can we work out a schedule tomorrow?”',
  practice:'Choose a low-pressure request. Write a short answer that gives a clear yes, no or limit. Read it aloud and remove any promise you don’t mean.',
  steps:[
    ['Voice an opinion','Try “I see it differently. I’d prefer a quieter place.”'],
    ['Decline an invitation','Try “Thanks for inviting me. I’m staying home tonight.”'],
    ['Handle pushback','Try “I hear that you need help. I’m still unavailable tonight.”']
  ],
  question:'A friend asks you to help all day. You’re willing to help for one hour. Which answer communicates that limit clearly?',
  answers:['“I’ll see what I can do.”','“You always expect too much from me.”','“I can help from ten to eleven. I’ll leave at eleven.”'],
  correct:2,
  why:'The time window lets your friend plan and gives you a specific limit you can follow through on.',
  hint:'Which answer tells your friend exactly what to expect?',
  sourceName:'Centre for Clinical Interventions · Assertiveness',source:'https://www.cci.health.wa.gov.au/resources/looking-after-yourself/assertiveness'
},
{
  id:'listening', title:'How to stop interrupting', tag:'TAKING TURNS',
  alt:'A man listens as his friend speaks across a café table.',
  summary:'Catch yourself jumping in, give the other person the floor and still get your turn.',
  intro:'You can be introverted and still jump in mid-sentence. Maybe you finally know what to say and worry you’ll lose the thought. Try listening for the end of their idea before you decide how to share yours.',
  ideas:[
    ['Catch the urge to jump in','Notice the moment you start rehearsing your reply. Hold on to one word from your idea, like “bus,” then listen for the rest of their sentence. You can come back to that word later.'],
    ['Leave a little space','When they pause, take a quiet breath. They might be looking for a word. If you’re unsure, try “Was there more you wanted to say?”'],
    ['Give the turn back','If you both start talking and they stop, pause right there. Say “Sorry, I cut you off. Go ahead.” Then wait. A short apology leaves them room to pick up the story.'],
    ['Make room for your own voice','Once they finish, check what you heard. Then ask “Can I share an idea?” If you need quiet time, say when you can return to the conversation.']
  ],
  example:'“I missed the bus and my boss…” You start explaining a faster route, then stop. “Sorry, go on. What did your boss say?” Your friend finishes, “She offered me a ride. I’m wondering whether to accept.” Now you know what they wanted to talk about.',
  steps:[
    ['In a one-on-one chat','Ask a friend how their day went. Listen for one detail you didn’t expect. Ask about it before telling your own story.'],
    ['When a group moves fast','Wait for a break, then say “Can I go back to what Sam said about the schedule?” You can bring your thought back even after the topic shifts.'],
    ['When you need time alone','If you want to stay connected, try “I’m out of energy tonight. Can I text you tomorrow?” Pick a time you can keep. If you’ve gone quiet, reopen with “I’ve been away a while. How did your interview go?”']
  ],
  practice:'Think of a time two voices overlapped. What were you afraid you’d forget? Pick one word to hold that thought and write the sentence you’ll use to give the turn back.',
  question:'You start telling a similar story while your friend is still speaking. They go quiet. What gives them the best chance to finish?',
  answers:['“Sorry, I jumped in. You were saying something about your sister?” Then wait.','“I know exactly how you feel.” Finish your story quickly.','“Sorry, I do this all the time.” Explain why you interrupt.'],
  correct:0, why:'The brief apology and the detail about their sister give your friend a place to restart. Waiting gives them time to do it.',
  hint:'Who gets to speak next after each reply?',
  sourceName:'University of Iowa · Pointers for active listening',source:'https://conflictmanagement.org.uiowa.edu/pointers-active-listening',
  moreSources:[['CDC · Listening and staying in touch','https://www.cdc.gov/emotional-well-being/conversations-matter/']]
},
{
  id:'voice', title:'Speaking up when your voice is quiet', tag:'BEING HEARD',
  alt:'A student in a plum shirt speaks to a small group at a table.',
  summary:'Find a comfortable volume and keep the last words of your sentence clear.',
  intro:'When someone says “What?” it can feel like a comment on you. Treat it as information about what reached them. Distance, background noise and where you’re facing all make a difference.',
  ideas:[
    ['Get their attention first','Say their name or wait until they turn toward you. Turn toward them too. If a fan or a crowd is competing with your voice, try a quieter spot.'],
    ['Try one comfortable increase','Let your shoulders settle. Take an easy breath and say one short phrase a little louder than usual. Keep it comfortable. If you feel strain or your voice is sore, stop and rest.'],
    ['Finish the important words','If you run out of breath at the end, split a long thought in two. Try “Let’s meet upstairs.” Pause. “Room fourteen.” Give the room number as much attention as the first word.'],
    ['Ask for specific feedback','Try “Could you hear the room number from there?” If a group still struggles to hear, reduce the distance or use a microphone when available.']
  ],
  example:'At a study table, you look down at your notebook as you say the meeting time. Someone asks you to repeat it. You turn toward the group and say, “We start at three.” A classmate replies, “Three works for me.”',
  steps:[
    ['Alone','Say “I’d like to add one thing” at an easy volume. Pause, then say it again with a little more sound on “one thing.”'],
    ['With someone you trust','Sit across a table. Say a short sentence with a different time or place each round. Ask which words were easy to hear.'],
    ['In a group','Prepare one sentence before a meeting. When there’s a pause, turn toward the group, take a breath and share it.']
  ],
  practice:'Write a sentence you often have to repeat. Which word matters most? Try it once in a quieter spot and notice what changes.',
  question:'A friend misses your last few words beside a noisy coffee grinder. What would you try first?',
  answers:['Repeat the whole sentence faster in one breath.','Raise your voice over the grinder until they nod.','Wait for the grinder to stop, face them and repeat the key words comfortably.'],
  correct:2, why:'A quieter moment and a short repeat make the words easier to hear without forcing your voice.',
  hint:'Which option changes the listening conditions?',
  sourceName:'NIDCD · Taking care of your voice',source:'https://www.nidcd.nih.gov/health/taking-care-your-voice'
},
{
  id:'starting', title:'Procrastination & getting started', tag:'THE FIRST FIVE MINUTES',
  alt:'A pencil touches a blank sketchbook beside a timer and a phone turned face down.',
  summary:'Turn a task you keep putting off into something you can start in five minutes.',
  intro:'You sit down to sketch and suddenly your inbox looks interesting. Checking it offers a few minutes of relief from facing a blank page. Spotting that relief can help you choose what to do next.',
  ideas:[
    ['Name the part you’re avoiding','Finish “I keep putting this off because…” If you’re unsure what the assignment means, your first step might be to ask a question. If you’re worried the work will look bad, start with a rough version.'],
    ['Choose a visible action','“Work on my portfolio” leaves you with another decision. “Draw three tiny layouts on scrap paper” tells you exactly where to put your pencil.'],
    ['Tie it to a moment','Try “When I put my lunch plate away, I’ll set a five-minute timer and sketch at the table.” Put the paper out beforehand and move the phone out of reach.'],
    ['Decide again when the timer rings','You can keep going or stop. If you stop, circle the most promising sketch and choose when you’ll work on it again.']
  ],
  example:'You’ve been waiting for a quiet afternoon to write an essay. After lunch you open the document and type one question the essay should answer. Underneath, you write a messy first answer. Now you have something to edit.',
  steps:[
    ['If it feels too big','Shrink “study all eight modules” to “answer the first card in Module 1.”'],
    ['If you’re afraid of getting it wrong','Write a first attempt that only you will see. Leave polishing for another pass.'],
    ['If you missed your start time','Use the next available opening. Try one minute after dinner instead of waiting for Monday.']
  ],
  practice:'Fill in “After ___, I’ll spend five minutes doing ___.” What will be on the page, screen or table when you finish?',
  question:'Your presentation is due Friday. You have five minutes and keep browsing slide designs because you’re unsure what to say. What moves the talk forward?',
  answers:['Save three more templates to compare tonight.','Write one sentence you want the audience to remember and a rough example.','Plan a longer work session after you feel more confident.'],
  correct:1, why:'The sentence and example tackle the part you were avoiding. You can build a slide around them later.',
  hint:'Which choice leaves you with part of the talk itself?',
  sourceName:'Centre for Clinical Interventions · Overcoming procrastination',source:'https://www.cci.health.wa.gov.au/resources/looking-after-yourself/procrastination'
},
{
  id:'tidying', title:'Keeping your space tidy', tag:'ONE SMALL AREA',
  alt:'A woman puts a folded sweater into a basket beside a chair.',
  summary:'Clear one spot you use every day and make it easier to put things back.',
  intro:'If clothes always land on the same chair, that chair tells you something useful. It’s a convenient place to drop things. What could you put there to make tidying just as easy?',
  ideas:[
    ['Pick one job for the space','Choose a result you can see. “I can sit in the chair” or “My notebook lies flat on the desk” gives you a clear place to stop.'],
    ['Start with one kind of item','Take cups to the sink, put dirty laundry in the hamper or gather loose papers in one tray. Finish one category before opening another drawer.'],
    ['Put storage where you use it','If keys get lost near the door, put a bowl there. If you wear a sweater again before washing it, give it a hook beside the chair. Use what you already have.'],
    ['Attach a quick tidy to something familiar','When you shut down your laptop, spend two minutes putting things back. If the same pile returns, try moving the container closer.']
  ],
  example:'At bedtime your desk is covered with mail, cups and pens. You carry the cups out, stack the mail in one tray and put the pens in a mug. There’s room to study in the morning. You set aside Saturday to sort the mail.',
  steps:[
    ['At the door','Pick a place for keys and headphones. Try putting both there the next time you come in.'],
    ['At your desk','Clear a space the size of an open notebook. Leave the tools you need within reach.'],
    ['Before bed','Pick up just the clothes on one chair. Separate laundry from things you’ll wear again.']
  ],
  practice:'Where does a pile keep coming back? Name the object, its easiest home and the moment you’ll put it away. Check tomorrow whether the spot works.',
  question:'Every morning you move yesterday’s clothes from the chair to the bed. At night they go back on the chair. What could break the loop?',
  answers:['Stack everything more neatly on the bed.','Wait until you have time to reorganize the whole closet.','Place a hamper and a hook near the chair, then sort clothes as you change.'],
  correct:2, why:'Clean and dirty items now have easy destinations at the moment you take them off.',
  hint:'Which option changes what happens when you get changed?',
  sourceName:'Stanford · Organizing your physical workspace',source:'https://ctl.stanford.edu/students/organizing-your-physical-workspace'
},
{
  id:'sleep', title:'Finding a regular sleep schedule', tag:'WINDING DOWN',
  alt:'A reading lamp lights a closed book beside a bed at dusk.',
  summary:'Choose a realistic wake-up time and build an evening routine that leaves room for sleep.',
  intro:'You finally get the house to yourself at night. One more episode turns into three, and the alarm still goes off early. How could you keep some of that quiet time and still get the sleep you need?',
  ideas:[
    ['Start with your morning','Pick a wake-up time that fits your commitments on most days. Work backward to allow enough sleep for your age and needs, plus time to fall asleep. Your schedule may look different from a friend’s.'],
    ['Make room for time alone','Schedule a little uninterrupted time earlier in the evening. Decide in advance which episode or activity will be your last. Turn off autoplay if it keeps you watching.'],
    ['Give the evening a stopping point','Try a reminder to put screens away at least 30 minutes before bedtime. Dim the lights, get ready for tomorrow and read a few pages. Keep the bedroom quiet, dark and comfortably cool.'],
    ['Look for a pattern','Aim for similar bedtimes and wake-up times each day. For a few days, note when you went to bed, when you got up and how rested you felt. If sleep problems keep happening, talk to a healthcare professional.']
  ],
  example:'You want to get up at 7 a.m. and have chosen 10:30 p.m. for bed. You move your show to 9, put your phone on its charger at 10 and read until you feel sleepy. Those times are an example. Choose yours around the sleep you need.',
  steps:[
    ['In the morning','Write tomorrow’s wake-up time and decide when you want to be in bed tonight.'],
    ['After dinner','Pick one thing you enjoy doing alone. Give it a place in the evening before you start winding down.'],
    ['When the reminder rings','Save your place, set your alarm and put the screen away. Choose a quiet activity you enjoy.']
  ],
  practice:'Write down your wake-up time, intended bedtime and screen-off time. Which part of your evening usually runs long? Pick one change to try tonight.',
  question:'You want to be in bed at 11 p.m. A new episode usually starts automatically at 10:45. Which plan protects your wind-down time?',
  answers:['Move the show earlier, disable autoplay and close the screen by 10:30.','Start the episode at 10:45 and watch it in bed.','Keep watching until you feel tired and move the alarm each morning.'],
  correct:0, why:'Ending the show earlier gives you a predictable stretch of quiet time before bed while keeping an activity you enjoy.',
  hint:'Which plan leaves at least half an hour away from screens before bed?',
  sourceName:'CDC · Sleep needs by age and healthy sleep habits',source:'https://www.cdc.gov/sleep/about/index.html'
},
{
  id:'effort', title:'Working hard & following through', tag:'FOCUSED PRACTICE',
  alt:'A woodworker checks how closely the corners of a wooden frame fit together.',
  summary:'Practice the hard part of a task, check your progress and come back to finish.',
  intro:'You’ve put in an hour on a picture frame and the same corner still has a gap. You could keep sanding every edge. Or you could check which joint is off and spend your next round of effort there.',
  ideas:[
    ['Define a finish line','Pick one result you can check by the end of this work period. “Explain three terms without looking” gives you a way to find out what you’ve learned.'],
    ['Give the hard part your attention','Choose a stretch of time you can protect, such as 20 minutes. Close unrelated tabs. If a different task pops into your head, write it down for later and return to the work.'],
    ['Use mistakes as feedback','Compare your attempt with an example or ask someone to check one detail. Find the first place you went off track. Try that part again with one change.'],
    ['Make it easy to return','Take a break, then look at what you finished. If work remains, leave yourself the next action and a time to do it. Protect your sleep so you can return rested.']
  ],
  example:'You get seven of ten flashcards right. You put the seven aside, explain each missed answer in your own words and check it. After a break, you try those three without looking. One still trips you up, so it goes first tomorrow.',
  steps:[
    ['Before work','Complete “By the end of this session I’ll be able to show ___.” Pick a stopping time.'],
    ['When you get stuck','Point to the exact step you can’t explain. Try a worked example or ask one specific question.'],
    ['At the end','Put the work away for a short break. Check one thing you improved and leave a note about where to resume.']
  ],
  practice:'Choose a skill you care about. What part do you usually avoid practicing? Set a goal for one focused session and decide how you’ll check your work.',
  question:'You’ve rehearsed a talk twice. The opening is smooth, but you lose your place at the same transition. How would you spend the next ten minutes?',
  answers:['Start from the beginning each time and hope the transition improves.','Practice the sentences on either side of the transition, then try them without notes.','Keep polishing the opening because you can hear it getting better.'],
  correct:1, why:'You spend the time on the point where you get stuck and test whether you can now make the transition on your own.',
  hint:'Which choice gives you repeated attempts at the difficult part and a way to check it?',
  sourceName:'Caltech · Focused study sessions',source:'https://ctlo.caltech.edu/aboutctlo/whoweserve/undergraduates/learning-resources/learning/study-sessions'
},
{
  id:'checkin', title:'Checking in without a long conversation', tag:'STAYING IN TOUCH',
  alt:'Two classmates take a moment to talk at an art table.',
  summary:'Show someone you remembered what matters to them, even when calls and texts feel like work.',
  intro:'You might want someone to know you’re thinking of them and still dread a ringing phone, a long text thread or another plan for Saturday. Start with one person you’d like to keep in your life. What kind of contact would you actually enjoy, or at least feel willing to offer?',
  ideas:[
    ['Find the part you dread','Is it starting, getting stuck in a long conversation, or feeling responsible for fixing a problem? If it’s the length, try talking during a walk you already take together. If it’s the pressure to help, decide what you can offer before you ask.'],
    ['Remember one small detail','Listen for something they care about, like a job interview or a new puppy. The next time you see them, ask “How did the interview go?” or “Did the puppy let you sleep?” If you rarely see each other, a short note works too. “Thinking of you on your first day. No need to reply.”'],
    ['Let them choose how much to share','Give them time to answer. If they say “I’d rather leave it,” let it go. If they’ve had a hard day, try “That sounds rough. I’ve got a few minutes if you want to talk.” Only offer time you have.'],
    ['Choose a rhythm you can keep','Tie a check-in to something that already happens, like seeing each other before class on Tuesdays. If you forget, start again the next time you meet. Ask what works for them, too.']
  ],
  example:'A classmate invited you out last week. You wanted a quiet evening and declined. Today you sit beside them and ask, “How was the concert? Did they play your favorite song?” They tell you about the encore. Class starts, and you’ve caught up without making another plan.',
  steps:[
    ['When calls and texts feel draining','Next time you see someone, try “I’m easier to catch in person. Want to walk to the bus stop together?” A familiar route gives the conversation a natural ending.'],
    ['When you have little to give','Choose a small gesture you mean. Save someone a seat, share the notes they missed, or say “Good luck today” as you pass. You can do something kind even when you don’t feel especially warm.'],
    ['When it’s been a while','Try “It’s good to see you. How’s the new job going?” If you missed a promise, acknowledge it briefly. “I said I’d check back and I forgot. I’m sorry. How did it go?”']
  ],
  practice:'Pick one person you want to stay connected with. Finish “Next time I see them at ___, I’ll ask about ___.” Add a closing line that sounds like you. Try it once and notice what felt manageable.',
  question:'Your friend had a driving test yesterday. You want to hear how it went, but you only have the walk from class to the bus. What fits both needs?',
  answers:['“How did the test go? I’ve got until the bus comes and I’d love to hear.”','“I’ll call tonight and we can talk for as long as you want,” even though you need the evening alone.','Wait until you have a whole afternoon free so the check-in feels worthwhile.'],
  correct:0, why:'You remembered a detail and named the time you have. Your friend can share a little, say more later or pass.',
  hint:'Which choice makes room for their answer and your own plans?',
  sourceName:'CDC · How to listen and support someone',source:'https://www.cdc.gov/emotional-well-being/conversations-matter/',
  moreSources:[['NHS · Checking in and setting boundaries','https://www.nhs.uk/every-mind-matters/lifes-challenges/maintaining-healthy-relationships-and-mental-wellbeing/']]
},
{
  id:'greetings', title:'Why am I always the first to say hello?', tag:'MUTUAL EFFORT',
  alt:'One student raises a hand in greeting while another looks down at a folder in a hallway.',
  summary:'Make sense of a missed hello and decide how much effort feels right when you usually start things.',
  intro:'It can sting to walk into a room and wonder whether anyone would speak to you if you stayed quiet. Wanting someone to notice you first makes sense, even if you prefer short conversations. A greeting can mean “I’m glad you’re here” without turning into a long chat.',
  ideas:[
    ['Separate two different experiences','“They rarely say hi first” and “They rarely respond when I say hi” describe different patterns. Think about what usually happens after you start. Do they turn toward you, ask a question or make room for you?'],
    ['Leave their reasons open','They might be distracted, unsure whether you saw them, shy about starting, or trying to give you space. They might also prefer less contact. One quiet moment won’t tell you which explanation fits. You can leave the question open.'],
    ['Notice effort beyond the first word','Over several encounters, look for ways they reach toward you. Do they save you a seat, remember something you mentioned or invite you along? Those gestures count. You can appreciate them and still wish they’d greet you first sometimes.'],
    ['Ask for what you miss','With someone you trust, try “I like talking with you. I usually start our chats, and it would feel good if you came over and said hi sometimes.” Give them room to answer. If you keep getting little back, it’s okay to step back and spend time where interest feels mutual.']
  ],
  example:'You usually greet Lee first, but Lee brings an extra pencil for you and asks how your project went. With Pat, you usually get a short reply before Pat turns away. You might tell Lee that a wave would mean a lot and keep things brief with Pat. You can make both choices without knowing exactly what either person thinks.',
  steps:[
    ['After one missed hello','Describe what you saw or heard. “I waved. They walked past looking at a folder.” Add one possibility besides rejection. If they keep walking, let the moment pass.'],
    ['With a familiar face','If you’d welcome a hello even on a quiet day, say so. “I’m usually quiet before class, but I’m always happy when you wave.”'],
    ['When you’re tired of initiating','You can nod and go about your day, or simply take a break. You don’t have to keep score while you wait for someone to notice. Put your energy toward someone whose company you enjoy.']
  ],
  practice:'Think of one person. What usually happens before you say hello? What happens afterward? Write one sign of mutual interest you’ve noticed or one you wish were there. Choose whether to greet them, ask for more effort or give yourself some space.',
  question:'A classmate rarely greets you first. When you say hello, they ask about your weekend and often invite you to sit with them. What does that pattern tell you?',
  answers:['They’re definitely shy, so I’ll always have to start.','They show interest in other ways. I can still tell them I’d enjoy a hello first sometimes.','If I stop greeting them tomorrow, their reaction will tell me exactly how they feel.'],
  correct:1, why:'You have evidence that they make an effort once you connect. Their reasons for waiting are still unclear, and your wish to be greeted matters too.',
  hint:'Which answer uses what you’ve seen and leaves room for what you don’t know?',
  sourceName:'NHS · Checking the evidence for a thought',source:'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/reframing-unhelpful-thoughts/',
  moreSources:[['NHS · Open conversations and healthy relationships','https://www.nhs.uk/every-mind-matters/lifes-challenges/maintaining-healthy-relationships-and-mental-wellbeing/']]
},
{
  id:'enthusiasm', title:'Speaking with more enthusiasm', tag:'VOCAL VARIETY',
  alt:'A man in a blue shirt reacts to a friend’s news at a photography exhibit.',
  summary:'Try a change in pitch, a slower word or a short pause to let someone hear what excites you.',
  intro:'A friend tells you their photo made it into a show. You’re excited for them, but “That’s great” comes out sounding like a routine reply. You can keep your usual volume and put a little more feeling into the part you mean most.',
  ideas:[
    ['Pick one word that matters','Say “They picked your photo!” twice. First, stretch “picked” a little to celebrate the win. Then give “your” that extra time. Notice how the second version brings the focus back to your friend. Which sounds more like you?'],
    ['Let your pitch move a little','Pitch is how high or low your voice sounds. Try “That’s amazing!” Let your voice rise slightly on the middle syllable of “amazing” and settle at the end. Stay in a comfortable range. If it feels forced, try slowing that word instead.'],
    ['Give the good news a beat','Try “You did it!” Pause for a moment. Then add “I know how long you worked on that.” Leaving space between the two thoughts gives the first one time to land. If your friend starts talking, let them take the turn.'],
    ['Match the moment','Listen to how the other person feels. If they’re thrilled, share some of that energy. If they sound nervous, a quieter “I’m glad you told me. How are you feeling about it?” may fit better.']
  ],
  example:'Your friend says, “Remember the picture we took at sunrise? The gallery picked it.” You say, “The sunrise one?” with a little lift on “sunrise.” After their nod, you add, “I love that shot. When can I see it on the wall?”',
  steps:[
    ['Try a greeting','Say “Good to see you” the way you usually do. Try it again, taking a little more time on “good.” Keep the version that feels welcoming and natural.'],
    ['Celebrate a win','Imagine someone passed a tough exam. Try “You passed!” at your regular volume. Let the pitch lift a little on “passed,” then pause before asking how they found out.'],
    ['Share your own interest','Finish “My favorite part was…” with one detail. Say it once at an even pace and once with a pause before that detail. Which version makes your favorite part easier to hear?']
  ],
  practice:'Pick a line you say often. Write it down and underline one word on paper or put it in capitals in your notes. Say it twice at the same volume. Change only the timing or pitch of that word. Which version sounds like you on a good day?',
  question:'A friend says, “I got the part!” You want your excitement to come through without raising your volume. What could you try?',
  answers:['Give “got” a little lift in “You got it!” Pause, then ask which scene they’re most excited about.','Say “That’s great, tell me everything” as fast as you can in one even tone.','Keep every word at the same pitch and make the whole sentence louder.'],
  correct:0, why:'A small pitch change highlights the win. The pause leaves room for a reply, and the question shows what you’re excited to hear about.',
  hint:'Which response changes the sound of one word while keeping your voice comfortable?',
  sourceName:'University of Tennessee · Vocal delivery',source:'https://cci.utk.edu/tops/resources-for-students/delivery-skills/vocal-delivery/',
  moreSources:[['Stanford · Vocal variety and emphasis','https://oralcommprogram.stanford.edu/presentation-and-delivery/delivery']]
},
{
  id:'engagement', title:'Showing you’re listening and you care', tag:'VISIBLE ATTENTION',
  alt:'A woman follows along as a friend shows her the roof of a wooden model.',
  summary:'Use a small gesture, a specific reply and a follow-up to show someone you’re paying attention.',
  intro:'You can be listening closely while your face stays quiet. The other person can’t always tell. A small sign of attention can help, especially when you don’t have much to say.',
  ideas:[
    ['Make your attention visible','Pause what you’re doing, set the phone aside or turn a little toward the speaker. If they’re showing you something, look at it together. You can follow the conversation without holding eye contact.'],
    ['Let them know you’re following','At a natural pause, try a nod, “I’m with you” or “What happened next?” Pick one that fits. If you need a moment to think, say “I’m taking that in.” You can stay quiet while they finish.'],
    ['Respond to a detail','Listen for what mattered to them. If a friend says they rebuilt a model three times, try “Three tries! What finally worked?” If they sound discouraged, try “That sounds frustrating. Did I get that right?” Then listen to the answer.'],
    ['Check what would help','When someone shares a problem, ask “Would you like ideas, or do you want me to listen?” If you offer help, choose something you can follow through on. Next time you see them, ask about the part they cared about.']
  ],
  example:'Your friend points to a model house. “I finally got the roof to stay on.” You put down your pencil, look at the joint and ask, “Was that the corner that kept slipping?” They show you how they fixed it. You’ve shown you remember what they were working on.',
  steps:[
    ['When you’re quiet','If someone asks “Are you listening?” try “Yes, I’m thinking about what you said about the interview. What happened after they called?” Use a detail you actually heard.'],
    ['When your attention drifted','Put the distraction away. Try “I missed the last part. You were talking about the new schedule. What changed?” Give them time to answer.'],
    ['When you have limited energy','Try “I have a few minutes before class, and I’d like to hear how it went.” If you have to go, acknowledge what they shared before you leave.']
  ],
  practice:'Think of one conversation coming up. Choose a comfortable way to show attention. Afterward, write down one detail you remember and one question you could ask when you next see them.',
  question:'A friend says, “I spent all weekend on that model, and the roof fell off again.” You’re unsure whether they want help. Which reply shows you heard them and gives them a choice?',
  answers:['“I know what glue you should use.” Start looking it up on your phone.','“At least the rest looks good!” Smile and move to a lighter topic.','“After a whole weekend? That sounds frustrating. Want to talk about it or figure it out together?”'],
  correct:2, why:'You picked up on the time they invested and acknowledged how it might feel. Asking what they want gives them room to choose the kind of support that fits.',
  hint:'Which reply mentions a detail from their story and lets them decide what comes next?',
  sourceName:'CDC · How to listen and support someone',source:'https://www.cdc.gov/emotional-well-being/conversations-matter/',
  moreSources:[['University of Iowa · Pointers for active listening','https://conflictmanagement.org.uiowa.edu/pointers-active-listening']]
}
];
const psychologyGroups = [
  {id:'social', title:'Social skills', lessons:['listening','voice','enthusiasm','engagement','conversation','smiling','presence'],
    future:['Joining a group conversation','Speaking in front of others']},
  {id:'habits', title:'Daily habits', lessons:['starting','tidying','sleep','effort'],
    future:['Planning a busy week','Getting back on track after a setback']},
  {id:'wellbeing', title:'Wellbeing', lessons:['happiness','emotions','stress'],
    future:['Making time for hobbies','Recovering after a difficult week']},
  {id:'confidence', title:'Self-confidence', lessons:['confidence','judgment','thoughts','selftalk'],
    future:['Handling criticism','Letting go of perfectionism']},
  {id:'relationships', title:'Relationships', lessons:['checkin','greetings','understanding','expressions','boundaries'],
    future:['Repairing a misunderstanding','Building trust over time']}
];
const psychologyPath=psychologyGroups.flatMap(group=>
  group.lessons.map(id=>psychologyLessons.findIndex(l=>l.id===id))
);
let psychologyOrder=psychologyPath;
function startPsychologyShuffle(previous) {
  psychologyOrder=shuffled(psychologyPath);
  // A new round should never begin with the lesson that just ended.
  if(psychologyOrder[0]===previous && psychologyOrder.length>1){
    [psychologyOrder[0],psychologyOrder[1]]=[psychologyOrder[1],psychologyOrder[0]];
  }
  openPsychologyLesson(psychologyOrder[0],psychologyOrder);
}
function movePsychology(direction){
  const position=psychologyOrder.indexOf(psychologyCurrent)+direction;
  if(position===psychologyOrder.length && psychologyOrder!==psychologyPath){
    return startPsychologyShuffle(psychologyCurrent);
  }
  const next=(position+psychologyOrder.length)%psychologyOrder.length;
  openPsychologyLesson(psychologyOrder[next],psychologyOrder);
}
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
    description:psychologyGroups.map(group=>group.title).join(' · '),
    cards:psychologyPath.map(i=>psychologyLessons[i]).map(l => ({
      front:l.question,
      back:[l.answers[l.correct], l.why, l.practice,
        ...(l.steps || []).map(([title,text])=>title+' — '+text),
        ...psychologySources(l).map(([name,url])=>name+' — '+url)].join('\n\n'),
      frontImage:psychologyImage(l), backImage:psychologyImage(l)
    }))
  }]);
}
function psychologyGroupSection(group) {
  const completed=group.lessons.filter(psychologyCompleted).length;
  return `<section class="psych-group" aria-labelledby="psych-${group.id}">
    <div class="psych-group-title">
      <h2 id="psych-${group.id}" tabindex="-1">${esc(group.title)}</h2>
      <span class="psych-reviewed">${completed} / ${group.lessons.length} reviewed</span>
      <div class="psych-pager" hidden>
        <span aria-live="polite" aria-atomic="true"></span>
        <button type="button" aria-controls="psych-row-${group.id}" aria-label="Previous ${esc(group.title)} lessons">←</button>
        <button type="button" aria-controls="psych-row-${group.id}" aria-label="Next ${esc(group.title)} lessons">→</button>
      </div>
    </div>
    <div class="psych-grid" id="psych-row-${group.id}">${group.lessons.map(id=>{
      const index=psychologyLessons.findIndex(l=>l.id===id);
      const lesson=psychologyLessons[index];
      const number=String(psychologyPath.indexOf(index)+1).padStart(2,'0');
      return `<button class="math-topic psych-topic" data-psych-lesson="${index}">
        <img loading="lazy" src="${psychologyImage(lesson)}" alt="" decoding="async">
        <span class="topic-number">${number} / ${esc(lesson.tag)}</span>
        <h3>${esc(lesson.title)}</h3><p>${esc(lesson.summary)}</p>
        <span class="topic-link">${psychologyCompleted(id)?'✓ Reviewed · revisit':'Start lesson ↗'}</span>
      </button>`;
    }).join('')}</div>
  </section>`;
}
let psychologyRowObserver;
function setupPsychologyRow(row){
  const pager=row.parentElement.querySelector('.psych-pager');
  const [prev,next]=pager.querySelectorAll('button');
  const range=pager.querySelector('span');
  const cards=Array.from(row.children);
  let first=0,visible=cards.length,width=0;
  function update(){
    if(pager.hidden||!row.clientWidth)return;
    const stride=cards[1].offsetLeft-cards[0].offsetLeft;
    first=Math.min(cards.length-visible,Math.max(0,Math.round(row.scrollLeft/stride)));
    prev.disabled=first===0;
    next.disabled=first+visible===cards.length;
    const label=(visible===1?String(first+1):`${first+1}–${first+visible}`)+` of ${cards.length}`;
    if(range.textContent!==label)range.textContent=label;
  }
  function resize(){
    if(!row.clientWidth||row.clientWidth===width)return;
    width=row.clientWidth;
    const gap=parseFloat(getComputedStyle(row).columnGap);
    const minCardWidth=230;
    const count=Math.max(1,Math.floor((width+gap)/(minCardWidth+gap)));
    visible=Math.min(count,cards.length);
    first=Math.min(first,cards.length-visible);
    row.style.gridAutoColumns=`calc((100% - ${gap*(visible-1)}px) / ${visible})`;
    pager.hidden=visible===cards.length;
    row.scrollLeft=cards[first].offsetLeft-cards[0].offsetLeft;
    update();
  }
  function move(direction){
    const target=Math.max(0,Math.min(first+direction*visible,cards.length-visible));
    row.scrollTo({left:cards[target].offsetLeft-cards[0].offsetLeft,
      behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  prev.onclick=()=>move(-1);
  next.onclick=()=>move(1);
  row.addEventListener('scroll',update,{passive:true});
  row.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    e.preventDefault();
    const target=cards.indexOf(e.target)+(e.key==='ArrowLeft'?-1:1);
    cards[target]?.focus();
  });
  resize();
  return resize;
}
function renderPsychology(){
  psychologyRowObserver?.disconnect();
  show('psychology');
  const count=psychologyLessons.filter(l=>psychologyCompleted(l.id)).length;
  const featured=psychologyLessons.findIndex(l=>l.id==='enthusiasm');
  const lesson=psychologyLessons[featured];
  $('#psychology').innerHTML=`
    <div class="heading-row"><div>
      <p class="eyebrow">OVERCLOCK / PSYCHOLOGY</p>
      <h1>Understand your inner world.</h1>
      <p class="subtitle">${count} / ${psychologyLessons.length} checks completed across ${psychologyGroups.length} groups</p>
    </div><button class="secondary" id="psychExport">Export lesson cards CSV</button></div>
    <div class="psych-feature">
      <div><p class="eyebrow">FEATURED LESSON</p>
        <h2>${esc(lesson.title)}</h2>
        <p>${esc(lesson.summary)}</p>
        <button class="primary" data-psych-lesson="${featured}">${psychologyCompleted(lesson.id)?'Revisit':'Start'} lesson →</button>
      </div>
      <img src="${psychologyImage(lesson)}" alt="${esc(lesson.alt)}" decoding="async">
    </div>
    <div class="psych-browse">
      <nav aria-label="Go to a lesson group">${psychologyGroups.map(g=>`<button class="secondary" data-psych-group="${g.id}">${esc(g.title)}</button>`).join('')}</nav>
      <button class="primary" id="psychShuffle"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3m4-6c2-2 3-3 5-3h2m-3-3 3 3-3 3"/></svg>Shuffle all ${psychologyLessons.length} lessons</button>
    </div>
    ${psychologyGroups.map(psychologyGroupSection).join('')}
    <details class="psych-future"><summary>Ideas for future lessons</summary>
      <div>${psychologyGroups.map(g=>`<div><h3>${esc(g.title)}</h3><ul>${g.future.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>
    </details>
    <p class="psych-note">These lessons offer general education. If distress persists or disrupts daily life, a qualified mental health professional can offer individual support.</p>`;
  $('#psychExport').onclick=exportPsychology;
  $('#psychShuffle').onclick=()=>startPsychologyShuffle();
  const resizeRows=Array.from($('#psychology').querySelectorAll('.psych-grid'),setupPsychologyRow);
  if(typeof ResizeObserver!=='undefined'){
    psychologyRowObserver=new ResizeObserver(()=>resizeRows.forEach(resize=>resize()));
    psychologyRowObserver.observe($('#psychology'));
  }
  $('#psychology').querySelectorAll('[data-psych-group]').forEach(button=>{
    button.onclick=()=>{
      const heading=$('#psych-'+button.dataset.psychGroup);
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    };
  });
}
function openPsychologyLesson(index,order=psychologyPath){
  if(!Number.isInteger(index)||!psychologyLessons[index])return;
  psychologyRowObserver?.disconnect();
  psychologyOrder=order;
  psychologyCurrent=index;
  psychologyAnswered=false;
  const l=psychologyLessons[index];
  const group=psychologyGroups.find(g=>g.lessons.includes(l.id));
  const position=order.indexOf(index);
  const mixed=order!==psychologyPath;
  const nextLabel=mixed && position===order.length-1?'Shuffle again':'Next lesson';
  show('psychology');
  $('#psychology').innerHTML=`
    <div class="psych-controls">
      <button class="back-button" id="psychBack">← All lessons</button>
      <div class="actions">
        <button class="secondary" id="psychPrevious" ${mixed && position===0?'disabled':''}>← Previous</button>
        <button class="primary" id="psychAdvance">${nextLabel} →</button>
      </div>
    </div>
    <div class="study-top"><div><p class="eyebrow">${esc(group.title.toUpperCase())} / ${esc(l.tag)}</p>
      <h1 tabindex="-1" id="psychTitle">${esc(l.title)}</h1></div><span>${mixed?'Shuffle · ':''}${position+1} / ${order.length}</span>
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
        <div class="actions"><button class="primary" id="psychNext">${nextLabel} →</button></div>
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
  $('#psychBack').onclick=()=>{
    renderPsychology();
    const card=$(`.psych-grid [data-psych-lesson="${index}"]`);
    card.focus({preventScroll:true});
    card.scrollIntoView({block:'center',inline:'nearest'});
  };
  $('#psychPrevious').onclick=()=>movePsychology(-1);
  $('#psychNext').onclick=$('#psychAdvance').onclick=()=>movePsychology(1);
  $('#psychTitle').focus({preventScroll:true});
  $('#psychReflection').addEventListener('input',e=>{psychologyNotes[l.id]=e.target.value;});
  $('#psychClear').onclick=()=>{psychologyNotes[l.id]='';$('#psychReflection').value='';};
}
function answerPsychology(index,button){const l=psychologyLessons[psychologyCurrent];if(psychologyAnswered||!Number.isInteger(index)||!l.answers[index])return;const correct=index===l.correct;button.classList.add(correct?'correct':'wrong');if(!correct){button.disabled=true;$('#psychFeedback').textContent='Not quite. Review the key ideas or open the hint, then try again.';return;}psychologyAnswered=true;$('#psychology').querySelectorAll('[data-psych-answer]').forEach(b=>b.disabled=true);let message='Correct. '+l.why;if(typeof ocAwardLearning==='function'){const rewarded=ocAwardLearning('psychology:'+l.id,'Psychology: '+l.title,'psychology');message+=rewarded?' +25 Psychology XP.':ocState.logs.some(log=>log.questId==='psychology:'+l.id&&log.date===ocDay())?' This lesson’s reward has already been recorded today.':' Progress could not be saved; try again after checking browser storage.';}$('#psychFeedback').textContent=message;}
$('#psychologyNav').onclick=renderPsychology;
$('#psychology').addEventListener('click',e=>{const lesson=e.target.closest('[data-psych-lesson]');if(lesson)openPsychologyLesson(Number(lesson.dataset.psychLesson));const answer=e.target.closest('[data-psych-answer]');if(answer)answerPsychology(Number(answer.dataset.psychAnswer),answer);});
