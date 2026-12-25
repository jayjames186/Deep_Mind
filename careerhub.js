'use strict';

// English prompts first, with the Spanish response on the back.
const careerHubSet = {
  id: 'deep-mind-careerhub-spanish-v1',
  title: 'Spanish for the MATC CareerHub Front Desk',
  group: 'Spanish',
  description: 'Practice helping visitors at the front desk. Say each phrase in Spanish before you flip the card. The answers use polite, everyday Spanish for speaking to one person.',
  cards: [
    // Welcoming visitors
    ["Good morning. How can I help you?","Buenos días. ¿En qué le puedo ayudar?"],
    ["Welcome to CareerHub.","Le damos la bienvenida a CareerHub."],
    ["Would you prefer to speak in English or Spanish?","¿Prefiere hablar en inglés o en español?"],
    ["Is this your first time here?","¿Es la primera vez que viene aquí?"],
    ["Are you currently studying at MATC?","¿Estudia en MATC actualmente?"],
    ["What program are you enrolled in?","¿Qué programa está cursando?"],
    ["Are you here for an appointment or just for information?","¿Viene a una cita o solo busca información?"],
    ["The front desk","La recepción"],

    // Checking someone in
    ["An appointment","Una cita"],
    ["Do you have an appointment today?","¿Tiene cita para hoy?"],
    ["Who is your appointment with?","¿Con quién tiene la cita?"],
    ["What time is your appointment?","¿A qué hora es su cita?"],
    ["May I have your first and last name?","¿Me puede decir su nombre y apellido?"],
    ["Could you spell your last name for me?","¿Me puede deletrear su apellido?"],
    ["Please sign in here.","Por favor, registre su llegada aquí."],
    ["I’ll let them know you’re here.","Voy a avisarles que ya llegó."],

    // Scheduling a visit
    ["Without an appointment","Sin cita previa"],
    ["Let me see if someone can help you now.","Déjeme ver si alguien le puede ayudar ahora."],
    ["Would you like to make an appointment?","¿Le gustaría hacer una cita?"],
    ["What day works best for you?","¿Qué día le conviene más?"],
    ["Is morning or afternoon better for you?","¿Le conviene más por la mañana o por la tarde?"],
    ["Would you prefer to meet in person, by phone or by video?","¿Prefiere una cita en persona, por teléfono o por videollamada?"],
    ["Would you like to reschedule your appointment?","¿Le gustaría reprogramar su cita?"],
    ["Does Tuesday at two in the afternoon work for you?","¿Le viene bien el martes a las dos de la tarde?"],

    // Finding the right service
    ["Career guidance","La orientación profesional"],
    ["Would you like to speak with a career counselor?","¿Le gustaría hablar con alguien de orientación profesional?"],
    ["Are you looking for a job or an internship?","¿Busca trabajo o prácticas profesionales?"],
    ["Are you interested in working on campus?","¿Le interesa trabajar en el campus?"],
    ["Are you asking about the work-study program?","¿Quiere información sobre el programa de trabajo y estudio?"],
    ["Do you have questions about transferring credits?","¿Tiene preguntas sobre la transferencia de créditos?"],
    ["Would you like to find out if you can get credit for work experience?","¿Le gustaría saber si puede recibir créditos por su experiencia laboral?"],
    ["Let me find out who can help you with that.","Déjeme averiguar quién le puede ayudar con eso."],

    // Résumés and job searches
    ["A résumé","Un currículum"],
    ["A cover letter","Una carta de presentación"],
    ["Would you like us to review your résumé?","¿Le gustaría que revisáramos su currículum?"],
    ["Do you have a copy with you?","¿Trae una copia?"],
    ["Would you like to practice for a job interview?","¿Le gustaría practicar para una entrevista de trabajo?"],
    ["Do you already have a Handshake account?","¿Ya tiene una cuenta en Handshake?"],
    ["I can show you how to search for jobs on Handshake.","Le puedo mostrar cómo buscar empleo en Handshake."],
    ["Are you here for the job and internship fair?","¿Viene a la feria de empleo y prácticas profesionales?"],

    // Forms and directions
    ["Your student ID number","Su número de estudiante"],
    ["A form","Un formulario"],
    ["Please fill out this form.","Por favor, complete este formulario."],
    ["Please enter your student ID number here.","Por favor, escriba aquí su número de estudiante."],
    ["You can scan this code with your phone.","Puede escanear este código con su teléfono."],
    ["Please have a seat while you wait.","Tome asiento mientras espera, por favor."],
    ["Go straight down the hall and turn right.","Siga por el pasillo y doble a la derecha."],
    ["The elevators are on your left.","Los ascensores están a su izquierda."],

    // Helping at the computer
    ["A link","Un enlace"],
    ["Please sign in with your student email address.","Por favor, inicie sesión con su correo electrónico de estudiante."],
    ["Would you like help creating your profile?","¿Le gustaría que le ayudara a crear su perfil?"],
    ["Click here to upload your résumé.","Haga clic aquí para subir su currículum."],
    ["Do you see the confirmation email?","¿Ve el correo de confirmación?"],
    ["Please check your spam folder.","Por favor, revise la carpeta de correo no deseado."],
    ["Would you like me to email you the link?","¿Quiere que le envíe el enlace por correo electrónico?"],
    ["I can write down the steps for you.","Le puedo anotar los pasos."],

    // When you need clarification
    ["An interpreter","Un intérprete"],
    ["I’m still learning Spanish.","Todavía estoy aprendiendo español."],
    ["Could you speak a little more slowly, please?","¿Podría hablar un poco más despacio, por favor?"],
    ["Sorry, could you repeat the last part?","Disculpe, ¿podría repetir la última parte?"],
    ["Could you write it down for me?","¿Me lo podría escribir?"],
    ["I want to make sure I understood you correctly.","Quiero asegurarme de haber entendido bien."],
    ["Would you like me to find someone who speaks Spanish?","¿Quiere que busque a alguien que hable español?"],
    ["Let me check if an interpreter is available.","Déjeme ver si hay un intérprete disponible."],

    // Phone calls and farewells
    ["Thank you for calling CareerHub. How can I help you?","Gracias por llamar a CareerHub. ¿En qué le puedo ayudar?"],
    ["Could you hold for a moment?","¿Puede esperar un momento en la línea?"],
    ["I’ll transfer your call.","Voy a transferir su llamada."],
    ["Would you like to leave a message?","¿Le gustaría dejar un mensaje?"],
    ["What’s the best number to call you back?","¿A qué número le podemos devolver la llamada?"],
    ["Could you confirm your email address?","¿Me puede confirmar su correo electrónico?"],
    ["Is there anything else I can help you with?","¿Le puedo ayudar en algo más?"],
    ["Thank you for coming in. Have a great day!","Gracias por venir. ¡Que tenga un excelente día!"],
  ].map(([front, back], index) => {
    const image = 'careerhub-art/' + String(index+1).padStart(2,'0') + '.webp';
    return {front, back, frontImage: image, backImage: image};
  })
};

function addCareerHubImages(set, alreadyIllustrated = false) {
  if (set.id !== careerHubSet.id && set.title !== careerHubSet.title) return set;
  const originals = new Map(careerHubSet.cards.map(card => [card.front, card.frontImage]));
  let changed = false;
  const cards = set.cards.map(card => {
    // Don't restore a question image that someone removed after the original rollout.
    const frontImage = card.frontImage || (!alreadyIllustrated && originals.get(card.front.trim()));
    if (!frontImage || (card.frontImage && card.backImage)) return card;
    changed = true;
    return {...card, frontImage, backImage: card.backImage || frontImage};
  });
  return changed ? {...set, cards} : set;
}

async function addCareerHubSet() {
  // A single transaction keeps simultaneous tabs and later deletions from duplicating the deck.
  const tx = db.transaction('library', 'readwrite');
  const store = tx.objectStore('library');
  const key = 'seed:' + careerHubSet.id;
  const done = new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
  let next = sets;
  const marker = store.get(key);
  const originalImages = store.get(key + ':images-v1');
  const imageKey = key + ':images-v2';
  const images = store.get(imageKey);
  images.onsuccess = () => {
    if (marker.result && images.result) return;
    const saved = store.get('sets');
    saved.onsuccess = () => {
      const current = saved.result || [];
      next = images.result ? current : current.map(set => addCareerHubImages(set, !!originalImages.result));
      const exists = next.some(s => s.id === careerHubSet.id ||
        (s.title === careerHubSet.title && setGroup(s) === careerHubSet.group));
      if (!marker.result && !exists) {
        next = [...next, {...careerHubSet, updatedAt: Date.now()}];
      }
      if (next.some((set,i) => set !== current[i])) store.put(next, 'sets');
      if (!marker.result) store.put(true, key);
      if (!images.result) store.put(true, imageKey);
    };
  };
  await done;
  sets = next;
  groups = libraryGroups(sets, groups);
}
