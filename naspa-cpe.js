'use strict';
// Supplied NASPA-CPE-Modules-1-8.csv; preserve its module IDs, text, and order.
const naspaCpeSets = [
  {
    "id": "aa6b69c9-a1b0-4afe-af25-bd61ca513777",
    "title": "NASPA CPE Module 1 - Peer Education",
    "description": "Practice role boundaries, ethical choices and self-care.",
    "cards": [
      {
        "front": "Peer education",
        "back": "Students use shared experiences and training to help other students learn skills and make informed choices.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Why might students approach a peer first?",
        "back": "A shared experience can make it easier to bring up a sensitive question.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Role modeling",
        "back": "Demonstrating a skill through your own actions, such as asking permission before offering advice.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Peer autonomy",
        "back": "The student makes their own choices. Help them weigh options without pressuring them.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What is the rescuer trap?",
        "back": "Taking over someone’s problem can undermine their confidence and leave you responsible for decisions they should own.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "When does sharing your own story help?",
        "back": "Keep it brief, check that it serves the student’s needs and return the focus to them.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What does integrity look like when you are unsure of a fact?",
        "back": "Say what you need to verify, check a reliable source and follow up as promised.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "A friend asks who visited your table for support. What do you say?",
        "back": "“I keep those conversations private. I can tell you about the services we offer.”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "A student expects replies all night. How can you set a boundary?",
        "back": "Explain when you are available and help them identify after-hours support.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What can you do when peer work starts crowding out rest?",
        "back": "Review your workload with your advisor, arrange coverage and protect time to recharge.",
        "frontImage": "",
        "backImage": ""
      }
    ]
  },
  {
    "id": "47ce4a5a-ac60-46c6-bf6a-51525ad1db01",
    "title": "NASPA CPE Module 2 - Behavior Change",
    "description": "Recognize readiness for change and choose a supportive response.",
    "cards": [
      {
        "front": "Precontemplation",
        "back": "The person has no current intention to change. Ask permission before exploring concerns.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Contemplation",
        "back": "The person is weighing reasons for and against change. Ask what matters most to them.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Preparation",
        "back": "The person intends to act soon and is making a plan or taking initial steps.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Action",
        "back": "The person has recently changed the behavior. Ask what has helped so far.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Maintenance",
        "back": "The person is sustaining a change over time. Explore ways to handle likely obstacles.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "“I want to study earlier, but evenings are my only time with friends.” What do you hear?",
        "back": "Ambivalence. Reflect both needs and invite the student to explore the trade-off.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "“I booked a tutoring session for next week.” What stage fits starting tutoring?",
        "back": "Preparation. The student has made a concrete plan and has yet to attend.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Motivational interviewing",
        "back": "A collaborative conversation that draws out a person’s own reasons and confidence for changing.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Harm reduction",
        "back": "Reducing risks even when someone continues a behavior. Arranging a sober ride is one example.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Social norms approach",
        "back": "Use credible data about what peers actually do or approve of to correct mistaken perceptions.",
        "frontImage": "",
        "backImage": ""
      }
    ]
  },
  {
    "id": "307dfa6e-4b46-433c-9a2e-23b1863f4c27",
    "title": "NASPA CPE Module 3 - Active Listening",
    "description": "Practice questions, reflections and responses that invite students to talk.",
    "cards": [
      {
        "front": "Active listening",
        "back": "Give your full attention, reflect what you hear and check whether you understood.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What does OARS stand for?",
        "back": "Open questions, affirmations, reflective listening and summaries.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Open question",
        "back": "Invites a fuller answer. “What has the first week here been like for you?”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Closed question",
        "back": "Checks a specific fact. “Did you receive the appointment email?”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Affirmation",
        "back": "Recognizes a specific effort or strength. “You kept reaching out even after two offices were closed.”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Paraphrasing",
        "back": "Restate the main idea in your own words so the speaker can confirm or correct it.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "“I worked all week and still failed.” How could you reflect the feeling?",
        "back": "“You sound discouraged after putting in so much work. Is that right?”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What is the purpose of a pause after a difficult disclosure?",
        "back": "It gives the speaker time to think and decide whether to say more.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "How does a summary differ from a single reflection?",
        "back": "A summary brings together several points, often before moving to a decision.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "A peer says your interpretation is wrong. What next?",
        "back": "Thank them for correcting you and ask, “What did I miss?”",
        "frontImage": "",
        "backImage": ""
      }
    ]
  },
  {
    "id": "34c342fe-1bf3-4e61-8dd4-2607a8718803",
    "title": "NASPA CPE Module 4 - Crisis Response and Referrals",
    "description": "Decide when to listen, connect someone with a resource or seek urgent help.",
    "cards": [
      {
        "front": "What is the first priority in a possible crisis?",
        "back": "Check for immediate danger to yourself and others. Get emergency help if needed.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What should you explain before a sensitive disclosure?",
        "back": "Describe your role, what you can keep private and any reporting duties that apply to you.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "A student asks you to diagnose their symptoms. How do you respond?",
        "back": "Explain your limits and offer to connect them with a qualified clinician.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Warm referral",
        "back": "With permission, help the student make contact, such as calling the support office together.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What makes a referral practical?",
        "back": "Verify the service, eligibility, cost, hours and how the student can reach it.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "A student declines a referral and there is no immediate danger. What can you ask?",
        "back": "“What concerns you about that option?” Respect their choice and follow applicable reporting rules.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "A peer says they are in immediate physical danger in the U.S. What should you do?",
        "back": "Get to safety and call 911. Follow campus emergency procedures without delaying help.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "How can you validate a distressed student?",
        "back": "Acknowledge the experience. “That sounds frightening. I’m glad you told me.”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What if you are unsure whether a situation requires a report?",
        "back": "Consult your designated supervisor promptly and follow campus policy. Share only necessary details.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What is a useful follow-up after a referral?",
        "back": "If the student agreed to a check-in, ask whether they reached the service and need help with any barriers.",
        "frontImage": "",
        "backImage": ""
      }
    ]
  },
  {
    "id": "11c23e79-300e-4842-9a07-a20ff6bdb99a",
    "title": "NASPA CPE Module 5 - Bystander Intervention",
    "description": "Recognize barriers to helping and practice Right To Be’s five intervention options.",
    "cards": [
      {
        "front": "Active bystander",
        "back": "Someone who notices possible harm and takes a safe step to help.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Bystander effect",
        "back": "People may be less likely to help when other witnesses are present.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Diffusion of responsibility",
        "back": "Each witness assumes somebody else will act. Asking one specific person for help can break the pattern.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Pluralistic ignorance",
        "back": "Everyone privately feels concerned but reads everyone else’s silence as a sign that things are fine.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What are Right To Be’s 5 Ds?",
        "back": "Distract, Delegate, Document, Delay and Direct.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Distract",
        "back": "Interrupt indirectly. Ask the person being targeted for directions to give them a chance to disengage.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Delegate",
        "back": "Recruit someone who can help. “Could you get the event organizer while I check in?”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Document",
        "back": "If someone is already helping and it is safe, record relevant details. Ask the affected person before sharing anything.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Delay",
        "back": "Check in afterward. “I saw what happened. Would you like company or help finding support?”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "When is a direct response appropriate?",
        "back": "When speaking up seems safe and unlikely to escalate harm. Keep it brief, such as “Please stop commenting on their body.”",
        "frontImage": "",
        "backImage": ""
      }
    ]
  },
  {
    "id": "bc1a459a-17cd-4f5e-b44a-9c7afb95dfdc",
    "title": "NASPA CPE Module 6 - Identity and Inclusion",
    "description": "Explore how identity, assumptions and access shape peer support.",
    "cards": [
      {
        "front": "Social identity",
        "back": "A part of how people understand themselves in relation to groups, such as religion, race or nationality.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Identity salience",
        "back": "How prominent an identity feels in a particular moment or setting.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Intersectionality",
        "back": "How overlapping identities and systems of power shape experiences in ways that a single category can miss.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Social construction of identity",
        "back": "Societies shape the meanings attached to identity categories. Those meanings can change across cultures and time.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Implicit bias",
        "back": "Automatic associations that can influence judgments without conscious intent.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Cultural humility",
        "back": "Keep examining your assumptions and let others describe their own experiences.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Equality and equity",
        "back": "Equality offers the same resources to everyone. Equity addresses differences in barriers and needs.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "A commuter cannot attend evening workshops. What would improve access?",
        "back": "Ask about workable times and offer another session or an equivalent online option.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "You use the wrong pronoun and someone corrects you. What next?",
        "back": "Thank them briefly, use the correct pronoun and continue without asking them to reassure you.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Why avoid asking one student to explain their entire community?",
        "back": "Experiences vary within groups. Invite voluntary personal perspectives and avoid putting anyone on the spot.",
        "frontImage": "",
        "backImage": ""
      }
    ]
  },
  {
    "id": "0bd95655-c2d6-4428-935a-6c7f0c8ca5c8",
    "title": "NASPA CPE Module 7 - Programs and Presentations",
    "description": "Plan a workshop and check whether participants learned the intended skill.",
    "cards": [
      {
        "front": "Needs assessment",
        "back": "Gather information from the intended audience to identify a gap the program can address.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Program goal",
        "back": "A broad result the program aims to achieve, such as making it easier for students to seek support.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Learning outcome",
        "back": "A specific action participants should be able to perform after the session.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "How could you make “understand referrals” measurable?",
        "back": "“By the end of the workshop, students can name two campus resources and explain when to use each.”",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Which activity fits an outcome about reflective listening?",
        "back": "Have partners practice responding to a short story and give feedback on the reflection.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Facilitation",
        "back": "Guide participation through prompts, turn-taking and summaries so the group can learn together.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "How can you invite participation without forcing disclosure?",
        "back": "Use fictional scenarios, anonymous responses and an option to pass.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What should an event announcement tell students?",
        "back": "Who the session is for, what they will learn, when and where to join, and how to request access support.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Process evaluation",
        "back": "Checks how the program ran, including who attended and which activities took place.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Thirty students attended. How can you tell whether they learned the skill?",
        "back": "Ask them to demonstrate it in a new scenario and score the response against clear criteria.",
        "frontImage": "",
        "backImage": ""
      }
    ]
  },
  {
    "id": "6aa5ef31-5208-44b2-8d1c-18c67d870ca6",
    "title": "NASPA CPE Module 8 - Group Development",
    "description": "Recognize team stages and choose practical ways to work through conflict.",
    "cards": [
      {
        "front": "Mission statement",
        "back": "Explains what the team does now, whom it serves and why it exists.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Vision statement",
        "back": "Describes the future the group hopes its work will help create.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Group values",
        "back": "Shared principles that guide decisions. A team that values access might rotate meeting times.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "What are the five stages in Tuckman’s extended model?",
        "back": "Forming, storming, norming, performing and adjourning. Teams can revisit earlier stages.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Forming",
        "back": "Members are getting oriented. Clarify the purpose, roles and first task.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Storming",
        "back": "Differences over priorities or authority surface. Give members a way to discuss disagreements openly.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Norming",
        "back": "Members establish shared expectations, such as how to make decisions and communicate delays.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Performing",
        "back": "Members coordinate effectively and work toward shared goals with increasing independence.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Adjourning",
        "back": "The group wraps up its work, reflects on lessons and prepares a handoff.",
        "frontImage": "",
        "backImage": ""
      },
      {
        "front": "Two members both thought the other booked the room. What could prevent a repeat?",
        "back": "Assign one owner, agree on a deadline and record how the team will confirm completion.",
        "frontImage": "",
        "backImage": ""
      }
    ]
  }
];

async function addNaspaCpeSets() {
  // Commit the library and marker together so reloads preserve edits and deletions.
  const tx = db.transaction('library', 'readwrite');
  const store = tx.objectStore('library');
  const done = new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
  let next;
  const marker = store.get('seed:naspa-cpe-modules-1-8-v1');
  marker.onsuccess = () => {
    const saved = store.get('sets');
    saved.onsuccess = () => {
      const current = saved.result || [];
      next = current;
      if (!marker.result) {
        const existingIds = new Set(current.map(s => s.id));
        const additions = naspaCpeSets.filter(s => !existingIds.has(s.id))
          .map(s => ({...s, updatedAt: Date.now()}));
        next = [...current, ...additions];
        store.put(next, 'sets');
        store.put(true, 'seed:naspa-cpe-modules-1-8-v1');
      }
    };
  };
  await done;
  sets = next;
}
