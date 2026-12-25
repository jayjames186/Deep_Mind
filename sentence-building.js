'use strict';

// Each scene has ten patterns. Both languages use the same order for the two examples.
const sentenceBuildingSet = {
  id: 'deep-mind-spanish-sentence-building-v1',
  title: 'Spanish Sentence Building — 100 Essential Patterns',
  group: 'Spanish',
  description: 'Practice 100 patterns in 10 everyday scenes. Say both examples aloud, then change one detail to make a third sentence of your own. Listen for informal tú with friends and formal usted in service encounters.',
  cards: [
    ['cafe', [
      ['I want to try the cake.', 'Quiero probar el pastel.', 'I want to sit outside.', 'Quiero sentarme afuera.'],
      ['I’d like a coffee.', 'Me gustaría un café.', 'I’d like to see the menu.', 'Me gustaría ver el menú.'],
      ['For me, a tea, please.', 'Para mí, un té, por favor.', 'For me, just water.', 'Para mí, solo agua.'],
      ['Do you have oat milk?', '¿Tiene leche de avena?', 'Do you have anything without sugar?', '¿Tiene algo sin azúcar?'],
      ['Could you give me a spoon?', '¿Me podría dar una cuchara?', 'Could you give me another cup?', '¿Me podría dar otra taza?'],
      ['I prefer cold coffee.', 'Prefiero el café frío.', 'I prefer to eat here.', 'Prefiero comer aquí.'],
      ['I like chocolate.', 'Me gusta el chocolate.', 'I like to read here.', 'Me gusta leer aquí.'],
      ['I don’t like this tea.', 'No me gusta este té.', 'I don’t like to eat in a hurry.', 'No me gusta comer con prisa.'],
      ['Can I pay by card?', '¿Puedo pagar con tarjeta?', 'Can I sit here?', '¿Puedo sentarme aquí?'],
      ['What do you recommend for breakfast?', '¿Qué me recomienda para desayunar?', 'What do you recommend for dessert?', '¿Qué me recomienda de postre?']
    ]],
    ['kitchen', [
      ['I need to wash the tomatoes.', 'Necesito lavar los tomates.', 'I need to buy bread.', 'Necesito comprar pan.'],
      ['I have to make breakfast.', 'Tengo que preparar el desayuno.', 'I have to wash the dishes.', 'Tengo que lavar los platos.'],
      ['We have to leave soon.', 'Tenemos que salir pronto.', 'We have to clean the kitchen.', 'Tenemos que limpiar la cocina.'],
      ['We need to heat the pan.', 'Hay que calentar la sartén.', 'We need to add salt.', 'Hay que agregar sal.'],
      ['There is bread on the table.', 'Hay pan en la mesa.', 'There are eggs in the fridge.', 'Hay huevos en el refrigerador.'],
      ['There isn’t any milk.', 'No hay leche.', 'There isn’t any more butter.', 'No hay más mantequilla.'],
      ['We only have one tomato left.', 'Solo nos queda un tomate.', 'We only have a little oil left.', 'Solo nos queda un poco de aceite.'],
      ['We ran out of coffee.', 'Se nos acabó el café.', 'We ran out of flour.', 'Se nos acabó la harina.'],
      ['I’m cutting the bread right now.', 'Estoy cortando el pan ahora.', 'I’m making eggs right now.', 'Estoy preparando huevos ahora.'],
      ['I just turned off the stove.', 'Acabo de apagar la estufa.', 'I just finished eating.', 'Acabo de terminar de comer.']
    ]],
    ['market', [
      ['How much does a kilo of apples cost?', '¿Cuánto cuesta un kilo de manzanas?', 'How much does this melon cost?', '¿Cuánto cuesta este melón?'],
      ['How much are the oranges?', '¿Cuánto cuestan las naranjas?', 'How much are these strawberries?', '¿Cuánto cuestan estas fresas?'],
      ['How many apples do you want?', '¿Cuántas manzanas quieres?', 'How many bags do you want?', '¿Cuántas bolsas quieres?'],
      ['I’m looking for ripe bananas.', 'Busco plátanos maduros.', 'I’m looking for something sweet.', 'Busco algo dulce.'],
      ['I’ll take these two.', 'Me llevo estos dos.', 'I’ll take half a kilo.', 'Me llevo medio kilo.'],
      ['Can you put the fruit in this bag?', '¿Puede poner la fruta en esta bolsa?', 'Can you put the apples on the scale?', '¿Puede poner las manzanas en la báscula?'],
      ['I love strawberries.', 'Me encantan las fresas.', 'I love green apples.', 'Me encantan las manzanas verdes.'],
      ['It’s sweeter than a lemon.', 'Es más dulce que un limón.', 'It’s more expensive than yesterday.', 'Es más caro que ayer.'],
      ['It’s just as sweet as honey.', 'Es tan dulce como la miel.', 'It’s just as big as a melon.', 'Es tan grande como un melón.'],
      ['That’s enough for four people.', 'Eso alcanza para cuatro personas.', 'That’s enough for the whole week.', 'Eso alcanza para toda la semana.']
    ]],
    ['bus', [
      ['Where is the bus stop?', '¿Dónde está la parada del autobús?', 'Where is the nearest station?', '¿Dónde está la estación más cercana?'],
      ['How do I get to the center of town?', '¿Cómo llego al centro?', 'How do I get to the library?', '¿Cómo llego a la biblioteca?'],
      ['Which bus goes to the park?', '¿Qué autobús va al parque?', 'Which bus goes to the university?', '¿Qué autobús va a la universidad?'],
      ['What time does the next bus leave?', '¿A qué hora sale el próximo autobús?', 'What time does the last train leave?', '¿A qué hora sale el último tren?'],
      ['How long does it take to get there?', '¿Cuánto se tarda en llegar?', 'How long does it take to cross the bridge?', '¿Cuánto se tarda en cruzar el puente?'],
      ['Do I have to change buses?', '¿Tengo que cambiar de autobús?', 'Do I have to pay now?', '¿Tengo que pagar ahora?'],
      ['Where can I buy a ticket?', '¿Dónde puedo comprar un boleto?', 'Where can I get off?', '¿Dónde puedo bajarme?'],
      ['Go straight until you reach the traffic light.', 'Siga derecho hasta el semáforo.', 'Go straight until you reach the river.', 'Siga derecho hasta llegar al río.'],
      ['Turn left at the corner.', 'Gire a la izquierda en la esquina.', 'Turn right after the bridge.', 'Gire a la derecha después del puente.'],
      ['It’s five minutes away on foot.', 'Está a cinco minutos a pie.', 'It’s ten minutes away by bus.', 'Está a diez minutos en autobús.']
    ]],
    ['home', [
      ['I can’t find my keys.', 'No encuentro mis llaves.', 'I can’t find my phone.', 'No encuentro mi teléfono.'],
      ['Have you seen my bag?', '¿Has visto mi bolsa?', 'Have you seen the cat?', '¿Has visto al gato?'],
      ['I left my jacket on the sofa.', 'Dejé mi chaqueta en el sofá.', 'I left my book here.', 'Dejé mi libro aquí.'],
      ['It’s under the table.', 'Está debajo de la mesa.', 'It’s under the book.', 'Está debajo del libro.'],
      ['They’re next to the backpack.', 'Están al lado de la mochila.', 'They’re next to the sofa.', 'Están al lado del sofá.'],
      ['There’s something behind the door.', 'Hay algo detrás de la puerta.', 'There’s something between the cushions.', 'Hay algo entre los cojines.'],
      ['It must be in the bedroom.', 'Debe de estar en el dormitorio.', 'It must be inside the bag.', 'Debe de estar dentro de la bolsa.'],
      ['I think I saw them.', 'Creo que las vi.', 'I think the cat is asleep.', 'Creo que el gato está dormido.'],
      ['I don’t remember where I put them.', 'No recuerdo dónde las puse.', 'I don’t remember when I got home.', 'No recuerdo cuándo llegué a casa.'],
      ['Can you help me look for them?', '¿Me ayudas a buscarlas?', 'Can you help me move the sofa?', '¿Me ayudas a mover el sofá?']
    ]],
    ['park', [
      ['Do you want to come with us?', '¿Quieres venir con nosotros?', 'Do you want to ride a bike?', '¿Quieres andar en bicicleta?'],
      ['Would you like to eat outside?', '¿Te gustaría comer afuera?', 'Would you like to meet my friends?', '¿Te gustaría conocer a mis amigos?'],
      ['How about we meet at six?', '¿Qué tal si nos vemos a las seis?', 'How about we bring a guitar?', '¿Qué tal si llevamos una guitarra?'],
      ['Why don’t we sit here?', '¿Por qué no nos sentamos aquí?', 'Why don’t we invite Luis?', '¿Por qué no invitamos a Luis?'],
      ['Let’s go for a walk.', 'Vamos a dar un paseo.', 'Let’s share a sandwich.', 'Vamos a compartir un sándwich.'],
      ['We could play soccer.', 'Podríamos jugar al fútbol.', 'We could stay a little longer.', 'Podríamos quedarnos un rato más.'],
      ['I feel like singing.', 'Tengo ganas de cantar.', 'I feel like going out tonight.', 'Tengo ganas de salir esta noche.'],
      ['I’d love to go, but I have to work.', 'Me encantaría ir, pero tengo que trabajar.', 'I’d love to stay, but it’s late.', 'Me encantaría quedarme, pero es tarde.'],
      ['If it rains, we can go home.', 'Si llueve, podemos volver a casa.', 'If you want, we can walk.', 'Si quieres, podemos caminar.'],
      ['Let me know if you’re coming.', 'Avísame si vas a venir.', 'Let me know if you need anything.', 'Avísame si necesitas algo.']
    ]],
    ['library', [
      ['I’m trying to learn Spanish.', 'Estoy tratando de aprender español.', 'I’m trying to understand the question.', 'Estoy tratando de entender la pregunta.'],
      ['I know how to read this.', 'Sé leer esto.', 'I know how to use the computer.', 'Sé usar la computadora.'],
      ['I don’t know how to say it.', 'No sé cómo decirlo.', 'I don’t know how to start.', 'No sé cómo empezar.'],
      ['What does this word mean?', '¿Qué significa esta palabra?', 'What does that sign mean?', '¿Qué significa ese letrero?'],
      ['How do you say this in Spanish?', '¿Cómo se dice esto en español?', 'How do you say that in English?', '¿Cómo se dice eso en inglés?'],
      ['Could you repeat the question?', '¿Podrías repetir la pregunta?', 'Could you repeat the last part?', '¿Podrías repetir la última parte?'],
      ['Can you explain the difference to me?', '¿Me puedes explicar la diferencia?', 'Can you explain the rule to me?', '¿Me puedes explicar la regla?'],
      ['It’s hard for me to pronounce this word.', 'Me cuesta pronunciar esta palabra.', 'It’s hard for me to remember names.', 'Me cuesta recordar nombres.'],
      ['I usually study at night.', 'Suelo estudiar por la noche.', 'I usually listen to music.', 'Suelo escuchar música.'],
      ['I’ve been reading for an hour.', 'Llevo una hora leyendo.', 'I’ve been studying Spanish for two months.', 'Llevo dos meses estudiando español.']
    ]],
    ['beach', [
      ['Yesterday I went to the beach.', 'Ayer fui a la playa.', 'Yesterday I went to the pier.', 'Ayer fui al muelle.'],
      ['We got there early.', 'Llegamos temprano.', 'We got there before sunset.', 'Llegamos antes del atardecer.'],
      ['It was hot.', 'Hacía calor.', 'It was very windy.', 'Hacía mucho viento.'],
      ['There was a dog on the beach.', 'Había un perro en la playa.', 'There were lots of boats.', 'Había muchos barcos.'],
      ['I used to swim here.', 'Antes nadaba aquí.', 'I used to come every summer.', 'Antes venía todos los veranos.'],
      ['While I was walking, I saw a boat.', 'Mientras caminaba, vi un barco.', 'While we were eating, it started to rain.', 'Mientras comíamos, empezó a llover.'],
      ['I was about to leave when you called.', 'Estaba a punto de irme cuando llamaste.', 'I was about to swim when it started to rain.', 'Estaba a punto de nadar cuando empezó a llover.'],
      ['I couldn’t swim because it was cold.', 'No pude nadar porque hacía frío.', 'I couldn’t call because I had no signal.', 'No pude llamar porque no tenía señal.'],
      ['The best part was the sunset.', 'Lo mejor fue el atardecer.', 'The best part was seeing you.', 'Lo mejor fue verte.'],
      ['It was the first time I’d seen the ocean.', 'Era la primera vez que veía el mar.', 'It was the first time we’d traveled together.', 'Era la primera vez que viajábamos juntos.']
    ]],
    ['phone', [
      ['I’m calling to confirm my appointment.', 'Llamo para confirmar mi cita.', 'I’m calling to ask a question.', 'Llamo para hacer una pregunta.'],
      ['May I speak with Ana?', '¿Podría hablar con Ana?', 'May I speak with the manager?', '¿Podría hablar con el gerente?'],
      ['I’m available after two.', 'Estoy disponible después de las dos.', 'I’m available all morning.', 'Estoy disponible toda la mañana.'],
      ['Does Monday work for you?', '¿Le viene bien el lunes?', 'Does tomorrow afternoon work for you?', '¿Le viene bien mañana por la tarde?'],
      ['I can’t talk until noon.', 'No puedo hablar hasta el mediodía.', 'I can’t go until Friday.', 'No puedo ir hasta el viernes.'],
      ['Could we change the date?', '¿Podríamos cambiar la fecha?', 'Could we change the meeting time?', '¿Podríamos cambiar la hora de la reunión?'],
      ['Could you send me the address?', '¿Me podría enviar la dirección?', 'Could you send me the link?', '¿Me podría enviar el enlace?'],
      ['I’ll call you in ten minutes.', 'Le llamo en diez minutos.', 'I’ll call you tomorrow morning.', 'Le llamo mañana por la mañana.'],
      ['As soon as I get home, I’ll call you.', 'En cuanto llegue a casa, le llamo.', 'As soon as I can, I’ll send it to you.', 'En cuanto pueda, se lo envío.'],
      ['Thank you for waiting.', 'Gracias por esperar.', 'Thank you for calling me back.', 'Gracias por devolverme la llamada.']
    ]],
    ['travel', [
      ['I’m going to pack my suitcase.', 'Voy a hacer la maleta.', 'I’m going to book a room.', 'Voy a reservar una habitación.'],
      ['We’re planning to leave early.', 'Pensamos salir temprano.', 'We’re planning to travel by train.', 'Pensamos viajar en tren.'],
      ['I’d rather walk than drive.', 'Prefiero caminar a manejar.', 'I’d rather travel light than pay extra.', 'Prefiero viajar con poco equipaje a pagar más.'],
      ['Before leaving, I check my passport.', 'Antes de salir, reviso mi pasaporte.', 'Before packing, I make a list.', 'Antes de hacer la maleta, hago una lista.'],
      ['After landing, we’ll take a taxi.', 'Después de aterrizar, tomaremos un taxi.', 'After eating, we’ll visit the museum.', 'Después de comer, visitaremos el museo.'],
      ['Don’t forget to bring your jacket.', 'No olvides llevar tu chaqueta.', 'Don’t forget to charge your phone.', 'No olvides cargar tu teléfono.'],
      ['In case it rains, I’m bringing an umbrella.', 'Por si llueve, llevo un paraguas.', 'In case it gets cold, I’m bringing a sweater.', 'Por si hace frío, llevo un suéter.'],
      ['I hope the flight leaves on time.', 'Espero que el vuelo salga a tiempo.', 'I hope we have good weather.', 'Espero que haga buen tiempo.'],
      ['When we get there, we’ll rest.', 'Cuando lleguemos, descansaremos.', 'When we get there, I’ll send you a photo.', 'Cuando lleguemos, te mandaré una foto.'],
      ['If I could choose, I’d go to Mexico.', 'Si pudiera elegir, iría a México.', 'If I could stay, I’d spend another week here.', 'Si pudiera quedarme, pasaría otra semana aquí.']
    ]]
  ].flatMap(([scene,patterns]) => {
    const image = 'sentence-art/' + scene + '.webp';
    return patterns.map(([en1,es1,en2,es2]) => ({
      front: [en1,en2].join('\n'),
      back: [es1,es2].join('\n'),
      frontImage: image, backImage: image
    }));
  })
};

function removeSentenceHeadings(set) {
  if (set.id !== sentenceBuildingSet.id && set.title !== sentenceBuildingSet.title) return set;
  // Match the original example pairs independently of card order or reading direction.
  const examples = new Set(sentenceBuildingSet.cards.flatMap(c => [c.front,c.back]));
  function withoutHeading(text) {
    const [heading,...lines] = text.split(/\r?\n/);
    const pair = lines.join('\n');
    return heading.includes('…') && examples.has(pair) ? pair : text;
  }
  const cards = set.cards.map(card => {
    const front = withoutHeading(card.front), back = withoutHeading(card.back);
    return front === card.front && back === card.back ? card : {...card,front,back};
  });
  return cards.some((card,i) => card !== set.cards[i]) ? {...set,cards} : set;
}

async function addSentenceBuildingSet() {
  const tx = db.transaction('library','readwrite');
  const store = tx.objectStore('library');
  const key = 'seed:' + sentenceBuildingSet.id;
  const done = new Promise((resolve,reject) => {
    tx.oncomplete = resolve;
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
  // Check and mark the seed in the same transaction so other tabs and future deletes are safe.
  let next = sets;
  const marker = store.get(key);
  const cleanKey = key + ':examples-only';
  const cleaned = store.get(cleanKey);
  cleaned.onsuccess = () => {
    if (marker.result && cleaned.result) return;
    const saved = store.get('sets');
    saved.onsuccess = () => {
      const current = saved.result || [];
      next = cleaned.result ? current : current.map(removeSentenceHeadings);
      const exists = next.some(s => s.id === sentenceBuildingSet.id ||
        (s.title === sentenceBuildingSet.title && setGroup(s) === sentenceBuildingSet.group));
      if (!marker.result && !exists) {
        next = [...next, {...sentenceBuildingSet, updatedAt: Date.now()}];
      }
      if (next.some((s,i) => s !== current[i])) store.put(next,'sets');
      if (!marker.result) store.put(true,key);
      if (!cleaned.result) store.put(true,cleanKey);
    };
  };
  await done;
  sets = next;
  groups = libraryGroups(sets,groups);
}
