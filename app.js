const valueSections = [
  {
    title: 'KOMMUNIKATION & WERTE',
    questions: [
      { text: 'Ich rede wertschätzend über meine Familie.', options: ['Ja', 'Nein'] },
      { text: 'Ich kann mein eigenes Fehlverhalten in ehemaligen Beziehungen eingestehen.', options: ['Ja', 'Nein'] },
      { text: 'Ich schätze die Werte anderer.', options: ['Ja', 'Nein'] },
      { text: 'Ich bin kritikfähig.', options: ['Ja', 'Nein'] },
      { text: 'Ich gehe mit gutem Beispiel voran.', options: ['Ja', 'Nein'] },
      { text: 'Ich behandle meinen Partner respektvoll.', options: ['Ja', 'Nein'] },
      { text: 'Sind kleine Notlügen in Ordnung?', options: ['Ja', 'Nein'] },
      { text: 'Wie wichtig ist offene Kommunikation für dich?', options: ['Sehr wichtig', 'Wichtig', 'Nicht so wichtig'] }
    ]
  },
  {
    title: 'GLAUBEN & WELTBILD',
    questions: [
      { text: 'Ich glaube an Gott.', options: ['Ja', 'Nein'] },
      { text: 'Ich mache mich nicht über den Glauben anderer lustig.', options: ['Ja', 'Nein'] },
      { text: 'Wie wichtig ist dir politische Korrektheit?', options: ['Wichtig', 'Übertrieben', 'Keine Meinung'] }
    ]
  },
  {
    title: 'LEBENSSTIL & UMWELT',
    questions: [
      { text: 'Was mache ich mit Dingen, die beim Umzug nicht mitkommen?', options: ['Verschenken', 'Verkaufen'] },
      { text: 'Ich kaufe Biolebensmittel.', options: ['Ja', 'Nein'] },
      { text: 'Ich fliege gerne.', options: ['Ja', 'Nein'] },
      { text: 'Hast du beim Fliegen ein schlechtes Gewissen?', options: ['Ja', 'Nein'] },
      { text: 'Wie wichtig ist dir Umweltschutz?', options: ['Sehr wichtig', 'Wichtig', 'Nicht so wichtig'] }
    ]
  },
  {
    title: 'HILFE & UNTERSTÜTZUNG',
    questions: [
      { text: 'Ich biete anderen gerne meine Hilfe an.', options: ['Ja', 'Nein'] },
      { text: 'Anderen zu helfen macht mir Freude.', options: ['Ja', 'Nein'] },
      { text: 'Wie wichtig ist dir die Unterstützung deiner Freunde und Familie?', options: ['Sehr wichtig', 'Wichtig', 'Nicht so wichtig'] },
      { text: 'Wie wichtig ist dir die Unterstützung deines Partners?', options: ['Sehr wichtig', 'Wichtig', 'Nicht so wichtig'] }
    ]
  },
  {
    title: 'KONFLIKTE & ALLTAG',
    questions: [
      { text: 'Wie gehst du mit Konflikten in Beziehungen um?', options: ['Konflikte vermeiden', 'Direkt ansprechen', 'Kompromisse suchen'] },
      { text: 'Wie wichtig ist dir Work-Life-Balance?', options: ['Sehr wichtig', 'Wichtig', 'Nicht so wichtig'] },
      { text: 'Würdest du für einen guten Job in eine andere Stadt ziehen – auch ohne Partner?', options: ['Ja', 'Nein'] },
      { text: 'Wenn ich verletzt bin, brauche ich meistens erst einmal …', options: ['Zeit für mich', 'Ein Gespräch', 'Eine Umarmung'] }
    ]
  },
  {
    title: 'GEMEINSAME ZUKUNFT',
    questions: [
      { text: 'Wie viel Zeit für dich allein brauchst du?', options: ['Viel', 'Manchmal', 'Wenig'] },
      { text: 'Wie wichtig ist es dir, gemeinsame Pläne zu machen?', options: ['Sehr wichtig', 'Wichtig', 'Nicht so wichtig'] },
      { text: 'Was bedeutet ein gelungenes Wochenende für dich?', options: ['Abenteuer erleben', 'Zeit zu Hause', 'Freunde treffen'] },
      { text: 'Wie wichtig ist dir finanzielle Planung?', options: ['Sehr wichtig', 'Wichtig', 'Nicht so wichtig'] }
    ]
  }
];

const quizQuestions = [
  { category: 'KLEINE VORLIEBEN', text: 'Welches Musikgenre läuft bei dir am ehesten?', options: ['Pop', 'Indie / Alternative', 'Hip-Hop', 'Rock', 'Country', 'Elektronisch', 'Querbeet'] },
  { category: 'ZUHAUSE', text: 'Welches Haustier passt am besten zu dir?', options: ['Hund', 'Katze', 'Beide', 'Lieber keins'] },
  { category: 'GUTER MORGEN', text: 'Was wäre dein perfektes Frühstück?', options: ['Kaffee & Croissant', 'Porridge oder Müsli', 'Herzhaftes Frühstück', 'Nur ein Kaffee'] },
  { category: 'REISELUST', text: 'Wie sieht dein Traumurlaub aus?', options: ['Strand & Sonne', 'Städtereise', 'Natur & Wandern', 'Abenteuerreise', 'Gemütlich daheim'] },
  { category: 'FEIERABEND', text: 'Wie tankst du am liebsten Energie?', options: ['Allein entspannen', 'Mit Freunden reden', 'Draußen sein', 'Etwas Kreatives machen'] },
  { category: 'KULINARISCHES', text: 'Was ist dein Wohlfühlessen?', options: ['Pasta', 'Pizza', 'Suppe', 'Etwas Süßes', 'Das Essen von zuhause'] },
  { category: 'FREIE ZEIT', text: 'Welcher freie Samstag klingt am besten?', options: ['Spontaner Ausflug', 'Buch & Sofa', 'Brunch mit Freunden', 'Hobbys und Erledigungen'] },
  { category: 'KLEINE GLÜCKSMOMENTE', text: 'Was macht dir im Alltag am ehesten gute Laune?', options: ['Lieblingsmusik', 'Eine nette Nachricht', 'Gutes Essen', 'Zeit in der Natur', 'Etwas geschafft haben'] },
  { category: 'FILMABEND', text: 'Was schaust du am liebsten?', options: ['Komödie', 'Krimi oder Thriller', 'Doku', 'Fantasy / Sci-Fi', 'Liebesfilm'] },
  { category: 'GROSSE TRÄUME', text: 'Was würdest du mit einem freien Monat machen?', options: ['Reisen', 'Ein Herzensprojekt starten', 'Mit Lieblingsmenschen verbringen', 'Einfach schauen, was passiert'] }
];

const reflectionQuestions = [
  { self: 'Ich würde mich als selbstlosen Menschen beschreiben.', peer: 'Du erlebst {name} im Alltag als selbstlosen Menschen.' },
  { self: 'Ich halte mich für einen besonders freundlichen und rücksichtsvollen Menschen.', peer: 'Du erlebst {name} als besonders freundlich und rücksichtsvoll.' },
  { self: 'Ich spreche respektvoll über andere, auch wenn ich enttäuscht oder wütend bin.', peer: 'Du erlebst, dass {name} respektvoll über andere spricht, auch bei Ärger oder Enttäuschung.' },
  { self: 'Ich sage offen, was ich möchte, statt andere indirekt dazu zu bringen.', peer: 'Du erlebst, dass {name} offen sagt, was die Person möchte, statt andere indirekt dazu zu bringen.' },
  { self: 'Ich bin ehrlich zu den Menschen, die mir nahestehen.', peer: 'Du erlebst {name} als ehrlich gegenüber nahestehenden Menschen.' },
  { self: 'Ich finde, dass ich andere meistens fair behandle.', peer: 'Du findest, dass {name} andere meistens fair behandelt.' },
  { self: 'Ich kann Kritik annehmen, ohne sie sofort als Angriff zu verstehen.', peer: 'Du erlebst, dass {name} Kritik annehmen kann, ohne sie sofort als Angriff zu verstehen.' },
  { self: 'Ich kann zugeben, wenn ich jemandem Unrecht getan habe.', peer: 'Du erlebst, dass {name} zugeben kann, anderen Unrecht getan zu haben.' },
  { self: 'Ich kann mich entschuldigen, ohne meine Verantwortung kleinzureden.', peer: 'Du erlebst, dass {name} sich entschuldigen kann, ohne die eigene Verantwortung kleinzureden.' },
  { self: 'Wenn ich Hilfe anbiete, erwarte ich dafür keine Gegenleistung.', peer: 'Du erlebst, dass {name} Hilfe anbietet, ohne eine Gegenleistung zu erwarten.' },
  { self: 'Ich nehme die Gefühle anderer ernst, auch wenn ich die Situation anders sehe.', peer: 'Du erlebst, dass {name} die Gefühle anderer ernst nimmt, auch bei anderer Meinung.' },
  { self: 'Ich freue mich ehrlich über die Erfolge anderer.', peer: 'Du erlebst, dass {name} sich ehrlich über die Erfolge anderer freut.' },
  { self: 'Wenn ich mich übergangen fühle, spreche ich das an, statt andere abzuwerten.', peer: 'Du erlebst, dass {name} anspricht, wenn die Person sich übergangen fühlt, statt andere abzuwerten.' },
  { self: 'Ich lasse andere ausreden, bevor ich antworte.', peer: 'Du erlebst, dass {name} andere ausreden lässt, bevor die Person antwortet.' },
  { self: 'Ich respektiere die Grenzen anderer, auch wenn ich enttäuscht bin.', peer: 'Du erlebst, dass {name} die Grenzen anderer respektiert, auch wenn die Person enttäuscht ist.' },
  { self: 'Ich kann ein Nein akzeptieren, ohne Druck zu machen.', peer: 'Du erlebst, dass {name} ein Nein akzeptiert, ohne Druck zu machen.' },
  { self: 'Ich spreche offen aus, was ich brauche, statt zu erwarten, dass andere es erraten.', peer: 'Du erlebst, dass {name} offen ausspricht, was die Person braucht, statt zu erwarten, dass andere es erraten.' },
  { self: 'Ich kann Kompromisse eingehen, ohne mich selbst dabei zu übergehen.', peer: 'Du erlebst, dass {name} Kompromisse eingehen kann, ohne sich selbst dabei zu übergehen.' },
  { self: 'Ich übernehme Verantwortung für meinen Anteil an Konflikten.', peer: 'Du erlebst, dass {name} Verantwortung für den eigenen Anteil an Konflikten übernimmt.' },
  { self: 'Ich respektiere die Privatsphäre anderer.', peer: 'Du erlebst, dass {name} die Privatsphäre anderer respektiert.' },
  { self: 'Ich mache andere nicht kleiner, um selbst besser dazustehen.', peer: 'Du erlebst, dass {name} andere nicht kleiner macht, um selbst besser dazustehen.' },
  { self: 'Ich kann anerkennen, wenn andere etwas besser können als ich.', peer: 'Du erlebst, dass {name} anerkennen kann, wenn andere etwas besser können.' },
  { self: 'Ich gebe Feedback freundlich und konkret.', peer: 'Du erlebst, dass {name} Feedback freundlich und konkret gibt.' },
  { self: 'Ich bleibe auch unter Stress geduldig mit anderen.', peer: 'Du erlebst, dass {name} auch unter Stress geduldig mit anderen bleibt.' },
  { self: 'Ich sage Bescheid, wenn sich Pläne ändern.', peer: 'Du erlebst, dass {name} Bescheid sagt, wenn sich Pläne ändern.' },
  { self: 'Ich kann nach einem Streit wieder auf die andere Person zugehen.', peer: 'Du erlebst, dass {name} nach einem Streit wieder auf die andere Person zugehen kann.' },
  { self: 'Ich unterstütze die Ziele anderer, auch wenn sie anders sind als meine.', peer: 'Du erlebst, dass {name} die Ziele anderer unterstützt, auch wenn sie anders sind als die eigenen.' },
  { self: 'Ich kann sagen, wenn mich etwas verletzt, statt mich zurückzuziehen, um zu bestrafen.', peer: 'Du erlebst, dass {name} anspricht, wenn die Person verletzt ist, statt sich zum Bestrafen zurückzuziehen.' },
  { self: 'Ich teile Verantwortung im Alltag fair.', peer: 'Du erlebst, dass {name} Verantwortung im Alltag fair teilt.' },
  { self: 'Ich kann mich über eigene Stärken freuen, ohne mich anderen überlegen zu fühlen.', peer: 'Du erlebst, dass {name} sich über eigene Stärken freuen kann, ohne sich anderen überlegen zu fühlen.' }
];
const reflectionOptions = ['Stimmt', 'Teils / teils', 'Stimmt eher nicht'];
const reflectionUnknown = 'Kann ich nicht einschätzen';

const people = ['first', 'second'];
const personNames = { first: 'Person 1', second: 'Person 2' };
const answers = Object.fromEntries(people.map(person => [person, {}]));
const quiz = { index: 0, phase: 'subject', subject: 'first', gameId: 'initial', selected: null, subjectAnswer: null, scores: { first: 0, second: 0 }, scoredRounds: new Set(), complete: false };
const reflectionState = Object.fromEntries(people.map(target => [target, {
  phase: 'self',
  selfAnswers: {},
  peerAnswers: {}
}]));
let reflectionTarget = 'first';
let currentPerson = 'first';
let toastTimeout;

const questionList = document.querySelector('#question-list');
const toast = document.querySelector('#toast');
const webxdcApi = window.webxdc && typeof window.webxdc.sendUpdate === 'function' && typeof window.webxdc.setUpdateListener === 'function'
  ? window.webxdc
  : null;
const sentUpdateIds = new Set();
const privateQuizData = { answers: {}, revealed: [] };
const participantAddresses = { first: null, second: null };
let valueResultsPosted = false;

function getSelfName() {
  try {
    if (typeof webxdcApi?.selfName === 'function') {
      const name = webxdcApi.selfName();
      if (typeof name === 'string' && name.trim()) return name.trim();
    }
    if (typeof webxdcApi?.selfName === 'string' && webxdcApi.selfName.trim()) return webxdcApi.selfName.trim();
  } catch {}
  return 'Du';
}

function getPersonInitial(person) {
  const name = personNames[person] || '';
  return Array.from(name)[0]?.toUpperCase() || '?';
}

function getSelfAddress() {
  try {
    if (typeof webxdcApi?.selfAddr === 'function') return webxdcApi.selfAddr();
    if (typeof webxdcApi?.selfAddr === 'string' && webxdcApi.selfAddr.trim()) return webxdcApi.selfAddr.trim();
  } catch {}
  return null;
}

function getLocalPerson() {
  if (!webxdcApi) return null;
  const selfAddress = getSelfAddress();
  const personByAddress = selfAddress
    ? people.find(person => participantAddresses[person] === selfAddress)
    : null;
  if (personByAddress) return personByAddress;
  return people.find(person => personNames[person] === getSelfName()) || null;
}

function identifySender(update) {
  const data = update?.payload;
  const address = data?.senderAddress || update?.authorAddr || update?.author?.addr || null;
  const name = data?.senderName || update?.authorName || update?.author?.name || null;
  const selfAddress = getSelfAddress();

  let person = address && address === participantAddresses.first ? 'first'
    : address && address === participantAddresses.second ? 'second'
      : !address && name === personNames.first ? 'first'
        : !address && name === personNames.second ? 'second'
          : null;

  if (!person && name && participantAddresses.second === null) {
    participantAddresses.second = address;
    personNames.second = name;
    person = 'second';
    if (selfAddress && address && address < selfAddress) {
      swapParticipantSlots();
      person = 'first';
    } else if (!selfAddress && personNames.second.toLowerCase() < personNames.first.toLowerCase()) {
      swapParticipantSlots();
      person = 'first';
    }
  }

  if (person && name) personNames[person] = name;
  return person;
}

function swapParticipantSlots() {
  [personNames.first, personNames.second] = [personNames.second, personNames.first];
  [participantAddresses.first, participantAddresses.second] = [participantAddresses.second, participantAddresses.first];
  [answers.first, answers.second] = [answers.second, answers.first];
  [reflectionState.first, reflectionState.second] = [reflectionState.second, reflectionState.first];
  [quiz.scores.first, quiz.scores.second] = [quiz.scores.second, quiz.scores.first];
  quiz.subject = otherPerson(quiz.subject);
  currentPerson = otherPerson(currentPerson);
  reflectionTarget = otherPerson(reflectionTarget);
}

function initializeParticipants() {
  personNames.first = getSelfName();
  participantAddresses.first = getSelfAddress();
  const participantNames = document.querySelector('#participant-names');
  const participantCount = document.querySelector('#participant-count');
  if (participantNames) participantNames.textContent = personNames.first;
  if (participantCount) participantCount.textContent = 'Delta Chat';
  updateParticipantUI();
}

function updateParticipantUI() {
  document.querySelectorAll('[data-person-name]').forEach(element => {
    const person = element.dataset.personName;
    if (personNames[person]) element.textContent = personNames[person];
  });
  document.querySelectorAll('[data-score-name]').forEach(element => {
    const person = element.dataset.scoreName;
    if (personNames[person]) element.textContent = personNames[person];
  });
  const currentRespondent = document.querySelector('#current-respondent');
  if (currentRespondent) {
    currentRespondent.replaceChildren(document.createTextNode(personNames[currentPerson]), Object.assign(document.createElement('span'), { className: 'chevron', textContent: '⌄' }));
  }
  document.querySelectorAll('[data-person], [data-target]').forEach(button => {
    const person = button.dataset.person || button.dataset.target;
    if (person && personNames[person]) {
      const avatar = button.querySelector('.avatar');
      if (avatar) avatar.textContent = getPersonInitial(person);
      const textNode = [...button.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
      if (textNode) textNode.textContent = ` ${personNames[person]}`;
      else if (!avatar) button.textContent = personNames[person];
    }
  });

  const avatars = document.querySelector('#participant-avatars');
  if (avatars) {
    avatars.replaceChildren();
    people.forEach((person, index) => {
      if (index === 1 && personNames.second === 'Person 2') return;
      const avatar = document.createElement('span');
      avatar.className = `avatar ${index === 0 ? 'avatar-peach' : 'avatar-blue'}`;
      avatar.textContent = getPersonInitial(person);
      avatars.append(avatar);
    });
  }

  const names = people
    .map(person => personNames[person])
    .filter(name => name && name !== 'Person 2');
  const participantNames = document.querySelector('#participant-names');
  if (participantNames) participantNames.textContent = names.join(' & ');

  const profile = document.querySelector('#sidebar-profile');
  if (profile) {
    profile.replaceChildren();
    const avatar = document.createElement('span');
    avatar.className = 'avatar avatar-peach';
    avatar.textContent = getPersonInitial('first');
    const copy = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = personNames.first;
    const label = document.createElement('small');
    label.textContent = 'Dein Delta-Chat-Profil';
    copy.append(name, label);
    profile.append(avatar, copy);
  }
}

function getQuestions() {
  return valueSections.flatMap((section, sectionIndex) =>
    section.questions.map((question, questionIndex) => ({
      ...question,
      section: section.title,
      sectionIndex,
      id: `${sectionIndex}-${questionIndex}`
    }))
  );
}

const allQuestions = getQuestions();

function persistLocalProgress() {
  if (webxdcApi) return;
  try {
    window.localStorage.setItem('zwischen-uns.progress.v1', JSON.stringify({ answers, reflectionState }));
  } catch {
    showToast('Deine Antworten konnten auf diesem Gerät nicht gespeichert werden.');
  }
}

function loadLocalProgress() {
  if (webxdcApi) return;
  try {
    const saved = JSON.parse(window.localStorage.getItem('zwischen-uns.progress.v1') || '{}');
    for (const person of people) {
      const savedAnswers = saved.answers?.[person];
      if (savedAnswers && typeof savedAnswers === 'object') {
        for (const question of allQuestions) {
          const answer = savedAnswers[question.id];
          if (question.options.includes(answer)) answers[person][question.id] = answer;
        }
      }
      const savedReflection = saved.reflectionState?.[person];
      if (savedReflection && typeof savedReflection === 'object') {
        const state = reflectionState[person];
        if (['self', 'peer', 'done'].includes(savedReflection.phase)) state.phase = savedReflection.phase;
        for (const [key, answer] of Object.entries(savedReflection.selfAnswers || {})) {
          const index = Number(key);
          if (Number.isInteger(index) && index >= 0 && index < reflectionQuestions.length && reflectionOptions.includes(answer)) {
            state.selfAnswers[index] = answer;
          }
        }
        for (const [key, answer] of Object.entries(savedReflection.peerAnswers || {})) {
          const index = Number(key);
          if (Number.isInteger(index) && index >= 0 && index < reflectionQuestions.length && (reflectionOptions.includes(answer) || answer === reflectionUnknown)) {
            state.peerAnswers[index] = answer;
          }
        }
      }
    }
  } catch {
    showToast('Gespeicherte Antworten konnten nicht geladen werden.');
  }
}

function renderValueQuestions() {
  questionList.replaceChildren();
  let currentSection = -1;

  allQuestions.forEach(question => {
    if (question.sectionIndex !== currentSection) {
      currentSection = question.sectionIndex;
      const heading = document.createElement('h3');
      heading.className = 'question-group-title';
      heading.textContent = question.section;
      questionList.append(heading);
    }

    const row = document.createElement('div');
    row.className = 'question-row';
    const copy = document.createElement('div');
    copy.className = 'question-copy';
    copy.textContent = question.text;
    const options = document.createElement('div');
    options.className = 'question-options';
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', question.text);

    question.options.forEach(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-button';
      button.textContent = option;
      button.setAttribute('aria-pressed', String(answers[currentPerson][question.id] === option));
      if (answers[currentPerson][question.id] === option) button.classList.add('selected');
      if (option === 'Nein' && answers[currentPerson][question.id] === option) button.classList.add('disagree');
      button.addEventListener('click', () => {
        answers[currentPerson][question.id] = option;
        sendSharedUpdate({
          type: 'value-answer',
          person: currentPerson,
          questionId: question.id,
          answer: option
        }, 'Eine Antwort im Werte-Check wurde geteilt.');
        renderValueQuestions();
        updateProgress();
      });
      options.append(button);
    });

    row.append(copy, options);
    questionList.append(row);
  });
  const activeSection = allQuestions.find(question => question.id === allQuestions.find(q => !answers[currentPerson][q.id])?.id)?.sectionIndex ?? 5;
  document.querySelector('#section-count').textContent = `${String(activeSection + 1).padStart(2, '0')} / ${String(valueSections.length).padStart(2, '0')}`;
}

function updateProgress() {
  const total = allQuestions.length;
  const counts = Object.fromEntries(people.map(person => [person, Object.keys(answers[person]).length]));
  for (const person of people) {
    const count = counts[person];
    document.querySelector(`#${person}-progress-text`).textContent = `${count} von ${total} beantwortet`;
    document.querySelector(`#${person}-progress`).style.width = `${count / total * 100}%`;
  }
  const combined = counts.first + counts.second;
  const percent = Math.round(combined / (total * 2) * 100);
  document.querySelector('#total-progress').textContent = `${percent}%`;
  document.querySelector('#total-progress-bar').style.width = `${percent}%`;
  document.querySelector('#answered-label').textContent = `${counts[currentPerson]} von ${total} beantwortet`;
  const compared = allQuestions.filter(question => answers.first[question.id] && answers.second[question.id]);
  const matches = compared.filter(question => answers.first[question.id] === answers.second[question.id]).length;
  document.querySelector('#match-count').textContent = compared.length ? `${matches}/${compared.length}` : '–';
  document.querySelector('#compare-button').textContent = compared.length ? 'Eure Antworten ansehen →' : 'Zum Vergleich →';
  if (webxdcApi && counts.first === total && counts.second === total && !valueResultsPosted) {
    valueResultsPosted = true;
    sendSharedUpdate({
      type: 'value-results',
      compared: total,
      matches,
      firstName: personNames.first,
      secondName: personNames.second
    }, `Werte-Check abgeschlossen: ${personNames.first} und ${personNames.second} stimmen bei ${matches} von ${total} Fragen überein.`);
  }
}

function selectPerson(person) {
  currentPerson = person;
  document.querySelector('#current-respondent').replaceChildren(document.createTextNode(personNames[person]), Object.assign(document.createElement('span'), { className: 'chevron', textContent: '⌄' }));
  document.querySelectorAll('.person-chip').forEach(button => {
    const selected = button.dataset.person === person;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderValueQuestions();
  updateProgress();
}

function showResults() {
  const compared = allQuestions.filter(question => answers.first[question.id] && answers.second[question.id]);
  const resultsList = document.querySelector('#results-list');
  resultsList.replaceChildren();
  if (!compared.length) {
    const empty = document.createElement('p');
    empty.className = 'result-empty';
    empty.textContent = 'Sobald ihr beide ein paar Fragen beantwortet habt, seht ihr hier eure Gemeinsamkeiten und unterschiedlichen Perspektiven.';
    resultsList.append(empty);
  } else {
    compared.forEach(question => {
      const item = document.createElement('div');
      item.className = 'result-item';
      const title = document.createElement('strong');
      title.textContent = question.text;
      const responseRow = document.createElement('div');
      responseRow.className = 'result-answers';
      const firstAnswer = document.createElement('span');
      firstAnswer.textContent = `${personNames.first}: ${answers.first[question.id]}`;
      const secondAnswer = document.createElement('span');
      secondAnswer.textContent = `${personNames.second}: ${answers.second[question.id]}`;
      if (answers.first[question.id] === answers.second[question.id]) {
        firstAnswer.classList.add('same');
        secondAnswer.classList.add('same');
      }
      responseRow.append(firstAnswer, secondAnswer);
      item.append(title, responseRow);
      resultsList.append(item);
    });
  }
  const matches = compared.filter(question => answers.first[question.id] === answers.second[question.id]).length;
  sendSharedUpdate({
    type: 'value-results',
    compared: compared.length,
    matches,
    firstName: personNames.first,
    secondName: personNames.second
  }, `Werte-Check-Ergebnis: ${personNames.first} und ${personNames.second} stimmen bei ${matches} von ${compared.length} verglichenen Fragen überein.`);
  document.querySelector('#results-dialog').showModal();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2600);
}

function makeUniqueId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function sendSharedUpdate(data, description) {
  persistLocalProgress();
  if (!webxdcApi) return;
  const eventId = makeUniqueId();
  sentUpdateIds.add(eventId);
  try {
    const result = webxdcApi.sendUpdate({
      payload: {
        app: 'zwischen-uns',
        version: 1,
        eventId,
        senderName: getSelfName(),
        senderAddress: getSelfAddress(),
        ...data
      },
      info: description
    });
    if (result && typeof result.catch === 'function') {
      result.catch(() => {
        sentUpdateIds.delete(eventId);
        showToast('Die Antwort konnte nicht mit dem Chat geteilt werden.');
      });
    }
  } catch {
    sentUpdateIds.delete(eventId);
    showToast('Die Antwort konnte nicht mit dem Chat geteilt werden.');
  }
}

function persistPrivateQuizData() {
  if (!webxdcApi) return;
  try {
    window.localStorage.setItem('zwischen-uns.quiz-private.v1', JSON.stringify(privateQuizData));
  } catch {
    showToast('Die private Quiz-Antwort konnte auf diesem Gerät nicht gespeichert werden.');
  }
}

function loadPrivateQuizData() {
  if (!webxdcApi) return;
  try {
    const saved = JSON.parse(window.localStorage.getItem('zwischen-uns.quiz-private.v1') || '{}');
    privateQuizData.answers = saved.answers && typeof saved.answers === 'object' ? saved.answers : {};
    privateQuizData.revealed = Array.isArray(saved.revealed) ? saved.revealed : [];
  } catch {
    showToast('Die lokale Quiz-Antwort konnte nicht gelesen werden.');
  }
}

function getPrivateQuizAnswer(index, subject, gameId = quiz.gameId) {
  return privateQuizData.answers[`${gameId}:${index}:${subject}`] ?? null;
}

function applyQuizReveal(data) {
  if (data.gameId !== quiz.gameId || data.index !== quiz.index || data.subject !== quiz.subject) return;
  quiz.subjectAnswer = data.answer;
  quiz.selected = data.guess;
  quiz.phase = 'reveal';
  const roundId = `${data.gameId}:${data.index}:${data.subject}`;
  if (!quiz.scoredRounds.has(roundId)) {
    if (data.guess === data.answer) quiz.scores[otherPerson(data.subject)] += 1;
    quiz.scoredRounds.add(roundId);
  }
  updateScores();
  renderQuiz();
}

function sendQuizReveal(data) {
  const roundId = `${data.gameId}:${data.index}:${data.subject}`;
  if (privateQuizData.revealed.includes(roundId)) return;
  privateQuizData.revealed.push(roundId);
  persistPrivateQuizData();
  sendSharedUpdate({ type: 'quiz-reveal', ...data }, 'Die Quiz-Antwort wurde aufgelöst.');
  applyQuizReveal(data);
}

function receiveSharedUpdate(update) {
  const data = update?.payload;
  if (!data || data.app !== 'zwischen-uns' || data.version !== 1) return;
  if (data.eventId && sentUpdateIds.has(data.eventId)) {
    sentUpdateIds.delete(data.eventId);
    return;
  }
  const previousNames = { ...personNames };
  const previousAddresses = { ...participantAddresses };
  const sender = identifySender(update);
  const participantOrderChanged = previousAddresses.first !== participantAddresses.first
    || previousAddresses.second !== participantAddresses.second;
  updateParticipantUI();
  if (participantOrderChanged) {
    selectPerson(currentPerson);
    updateScores();
  }
  if (participantOrderChanged || personNames.first !== previousNames.first || personNames.second !== previousNames.second) {
    renderQuiz();
    renderReflection();
  }

  if (data.type === 'value-answer') {
    const questionExists = allQuestions.some(question => question.id === data.questionId);
    const question = allQuestions.find(item => item.id === data.questionId);
    if (!people.includes(sender) || !questionExists || !question.options.includes(data.answer)) return;
    answers[sender][data.questionId] = data.answer;
    renderValueQuestions();
    updateProgress();
  } else if (data.type === 'reflection-answer') {
    const target = getReflectionTarget(data);
    const state = target && reflectionState[target];
    if (!state || !people.includes(sender)) return;
    const answerPhase = sender === target ? 'self'
      : sender === otherPerson(target) ? 'peer' : null;
    if (!answerPhase || state.phase !== answerPhase) return;
    const isSelf = answerPhase === 'self';
    const validAnswer = reflectionOptions.includes(data.answer) || (!isSelf && data.answer === reflectionUnknown);
    if (!Number.isInteger(data.index) || data.index < 0 || data.index >= reflectionQuestions.length || !validAnswer) return;
    (isSelf ? state.selfAnswers : state.peerAnswers)[data.index] = data.answer;
    renderReflection();
  } else if (data.type === 'reflection-reset') {
    clearReflectionProgress();
    showToast('Eigen- & Fremdbild für beide Personen zurückgesetzt.');
  } else if (data.type === 'reflection-phase') {
    const target = getReflectionTarget(data);
    const state = target && reflectionState[target];
    const expectedSender = data.phase === 'peer' ? target
      : data.phase === 'done' ? otherPerson(target) : null;
    const previousPhase = data.phase === 'peer' ? 'self' : data.phase === 'done' ? 'peer' : null;
    if (!state || !expectedSender || sender !== expectedSender || state.phase !== previousPhase) return;
    state.phase = data.phase;
    if (data.phase === 'done') reflectionTarget = target;
    renderReflection();
    if (data.phase === 'done') showReflectionResults();
  } else if (data.type === 'reflection-results') {
    const target = getReflectionTarget(data);
    if (!target) return;
    reflectionTarget = target;
    renderReflection();
    showReflectionResults(false);
  } else if (data.type === 'quiz-stage') {
    if (typeof data.gameId !== 'string' || !Number.isInteger(data.index) || data.index < 0 || data.index >= quizQuestions.length || !people.includes(data.subject)) return;
    quiz.gameId = data.gameId;
    quiz.subjectAnswer = getPrivateQuizAnswer(data.index, data.subject, data.gameId);
    quiz.index = data.index;
    quiz.subject = data.subject;
    quiz.selected = null;
    quiz.phase = 'guess';
    quiz.complete = false;
    renderQuiz();
  } else if (data.type === 'quiz-guess') {
    const question = quizQuestions[data.index];
    if (!question || data.gameId !== quiz.gameId || quiz.index !== data.index || quiz.subject !== data.subject || !question.options.includes(data.guess)) return;
    if (quiz.subjectAnswer !== null && quiz.phase === 'guess') {
      sendQuizReveal({ gameId: data.gameId, index: data.index, subject: data.subject, answer: quiz.subjectAnswer, guess: data.guess });
    } else if (quiz.phase === 'guess') {
      quiz.selected = data.guess;
      quiz.phase = 'waiting';
      renderQuiz();
    }
  } else if (data.type === 'quiz-reveal') {
    const question = quizQuestions[data.index];
    if (!question || typeof data.gameId !== 'string' || !question.options.includes(data.answer) || !question.options.includes(data.guess)) return;
    applyQuizReveal(data);
  } else if (data.type === 'quiz-next') {
    if (typeof data.gameId !== 'string' || !people.includes(data.subject) || !Number.isInteger(data.index) || data.index < 0 || data.index > quizQuestions.length) return;
    quiz.gameId = data.gameId;
    quiz.index = data.index;
    quiz.subject = data.subject;
    quiz.subjectAnswer = data.complete ? null : getPrivateQuizAnswer(data.index, data.subject, data.gameId);
    quiz.selected = null;
    quiz.complete = Boolean(data.complete);
    quiz.phase = 'subject';
    if (quiz.complete) quiz.phase = 'complete';
    renderQuiz();
  } else if (data.type === 'quiz-reset') {
    if (typeof data.gameId === 'string') resetQuiz(false, data.gameId);
  }
  persistLocalProgress();
}

function setMode(mode) {
  const views = {
    values: { element: document.querySelector('#values-view'), title: 'Werte-Check' },
    know: { element: document.querySelector('#know-view'), title: 'Wie gut kennst du mich?' },
    reflection: { element: document.querySelector('#reflection-view'), title: 'Eigen- & Fremdbild' }
  };
  if (!views[mode]) return;

  Object.entries(views).forEach(([viewMode, view]) => {
    const active = viewMode === mode;
    view.element.classList.toggle('active', active);
    view.element.hidden = !active;
  });
  document.querySelectorAll('.nav-item').forEach(button => {
    const active = button.dataset.mode === mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  try {
    window.scrollTo({ top: 0, behavior: 'auto' });
  } catch {}
}

function renderReflection() {
  const state = reflectionState[reflectionTarget];
  const targetName = personNames[reflectionTarget];
  const reviewer = personNames[otherPerson(reflectionTarget)];
  const questions = document.querySelector('#reflection-questions');
  const isSelf = state.phase === 'self';
  const isDone = state.phase === 'done';
  const respondingPerson = isSelf ? reflectionTarget : otherPerson(reflectionTarget);
  const isWaiting = webxdcApi && !isDone && getLocalPerson() !== respondingPerson;
  const responseSet = isSelf ? state.selfAnswers : state.peerAnswers;

  document.querySelectorAll('.person-chip[data-target]').forEach(button => {
    const selected = button.dataset.target === reflectionTarget;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('#reflection-step-number').textContent = isSelf ? '1' : isDone ? '3' : '2';
  document.querySelector('#reflection-step-title').textContent = isSelf
    ? `${targetName} schätzt sich selbst ein`
    : isDone ? 'Eure Einschätzungen im Vergleich' : `${reviewer} schätzt ${targetName} ein`;
  document.querySelector('#reflection-step-description').textContent = isSelf
    ? isWaiting
      ? `Warte, bis ${targetName} das Selbstbild ausgefüllt hat.`
      : 'Wie die Person sich selbst erlebt.'
    : isDone ? 'Seht euch an, was übereinstimmt und was nicht.'
      : isWaiting
        ? `Warte, bis ${reviewer} ${targetName} eingeschätzt hat.`
        : `Jetzt schätzt ${reviewer} ${targetName} ein.`;
  document.querySelector('#reflection-progress-label').textContent = `${Object.keys(responseSet).length} / ${reflectionQuestions.length}`;
  document.querySelector('#reflection-action').innerHTML = isSelf
    ? 'Selbstbild abschließen <span aria-hidden="true">→</span>'
    : isDone ? 'Auswertung ansehen <span aria-hidden="true">→</span>'
      : 'Fremdbild auswerten <span aria-hidden="true">→</span>';

  questions.replaceChildren();
  reflectionQuestions.forEach((question, index) => {
    const row = document.createElement('div');
    row.className = 'reflection-question';
    const prompt = document.createElement('div');
    prompt.className = 'reflection-prompt';
    prompt.innerHTML = `<span class="reflection-question-number">${String(index + 1).padStart(2, '0')}</span>`;
    const text = document.createElement('span');
    text.textContent = isSelf ? question.self : question.peer.replaceAll('{name}', targetName);
    prompt.append(text);

    const options = document.createElement('div');
    options.className = 'reflection-options';
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', text.textContent);
    const availableOptions = isSelf ? reflectionOptions : [...reflectionOptions, reflectionUnknown];
    availableOptions.forEach(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-button';
      button.textContent = option;
      const selected = responseSet[index] === option;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
      button.disabled = isDone || isWaiting;
      button.addEventListener('click', () => {
        responseSet[index] = option;
        sendSharedUpdate({
          type: 'reflection-answer',
          target: reflectionTarget,
          targetAddress: participantAddresses[reflectionTarget],
          phase: isSelf ? 'self' : 'peer',
          index,
          answer: option
        }, 'Eine Einschätzung im Eigen- und Fremdbild wurde geteilt.');
        renderReflection();
      });
      options.append(button);
    });
    row.append(prompt, options);
    questions.append(row);
  });

  const complete = Object.keys(responseSet).length === reflectionQuestions.length;
  document.querySelector('#reflection-action').disabled = !complete || isWaiting;
}

function showReflectionResults(broadcast = true) {
  const state = reflectionState[reflectionTarget];
  const targetName = personNames[reflectionTarget];
  const resultRows = document.querySelector('#reflection-results-list');
  const compared = reflectionQuestions
    .map((question, index) => ({
      question,
      selfAnswer: state.selfAnswers[index],
      peerAnswer: state.peerAnswers[index]
    }))
    .filter(result => result.peerAnswer !== reflectionUnknown);
  const matches = compared.filter(result => result.selfAnswer === result.peerAnswer).length;
  const excluded = reflectionQuestions.length - compared.length;

  document.querySelector('#reflection-result-title').textContent = `So sehen ${targetName} & ${personNames[otherPerson(reflectionTarget)]} es.`;
  document.querySelector('#reflection-result-intro').textContent = excluded
    ? `${excluded} ${excluded === 1 ? 'Frage wurde' : 'Fragen wurden'} übersprungen, weil sie nicht eingeschätzt werden konnten. Die Zahl zeigt Übereinstimmung, nicht ob eine Einschätzung positiv ist. Das Ergebnis ist keine Diagnose, sondern ein Gesprächsanstoß.`
    : 'Die Zahl zeigt Übereinstimmung, nicht ob eine Einschätzung positiv ist. Das Ergebnis ist keine Diagnose, sondern ein Gesprächsanstoß: Schaut gemeinsam, was übereinstimmt und was euch überrascht.';
  document.querySelector('#reflection-score').innerHTML = `<strong>${matches} / ${compared.length}</strong><span>übereinstimmende Einschätzungen</span>`;
  resultRows.replaceChildren();
  reflectionQuestions.forEach((question, index) => {
    const peerAnswer = state.peerAnswers[index];
    const item = document.createElement('div');
    item.className = 'result-item reflection-result-item';
    const title = document.createElement('strong');
    title.textContent = question.self;
    const responseRow = document.createElement('div');
    responseRow.className = 'result-answers';
    const self = document.createElement('span');
    self.textContent = `${targetName} über sich: ${state.selfAnswers[index]}`;
    const peer = document.createElement('span');
    peer.textContent = peerAnswer === reflectionUnknown
      ? `${personNames[otherPerson(reflectionTarget)]}: nicht eingeschätzt`
      : `${personNames[otherPerson(reflectionTarget)]} über ${targetName}: ${peerAnswer}`;
    if (peerAnswer !== reflectionUnknown && state.selfAnswers[index] === peerAnswer) {
      self.classList.add('same');
      peer.classList.add('same');
    }
    responseRow.append(self, peer);
    item.append(title, responseRow);
    resultRows.append(item);
  });
  if (broadcast) {
    sendSharedUpdate({
      type: 'reflection-results',
      target: reflectionTarget,
      targetAddress: participantAddresses[reflectionTarget],
      matches,
      compared: compared.length,
      targetName,
      reviewerName: personNames[otherPerson(reflectionTarget)]
    }, `Eigen- & Fremdbild abgeschlossen: ${targetName} und ${personNames[otherPerson(reflectionTarget)]} stimmen bei ${matches} von ${compared.length} Einschätzungen überein.`);
  }
  const dialog = document.querySelector('#reflection-dialog');
  if (!dialog.open) dialog.showModal();
}

function handleReflectionAction() {
  const state = reflectionState[reflectionTarget];
  const respondingPerson = state.phase === 'self'
    ? reflectionTarget
    : state.phase === 'peer' ? otherPerson(reflectionTarget) : null;
  const responseSet = state.phase === 'self' ? state.selfAnswers : state.peerAnswers;
  if (!respondingPerson || Object.keys(responseSet).length !== reflectionQuestions.length) return;
  if (webxdcApi && getLocalPerson() !== respondingPerson) return;

  if (state.phase === 'self') {
    state.phase = 'peer';
  } else if (state.phase === 'peer') {
    state.phase = 'done';
  }
  sendSharedUpdate({
    type: 'reflection-phase',
    target: reflectionTarget,
    targetAddress: participantAddresses[reflectionTarget],
    phase: state.phase
  }, state.phase === 'done' ? 'Die Fremdeinschätzung ist abgeschlossen.' : 'Das Selbstbild ist abgeschlossen.');
  renderReflection();
  if (state.phase === 'done') showReflectionResults();
}

function clearReflectionProgress() {
  for (const target of people) {
    reflectionState[target].phase = 'self';
    reflectionState[target].selfAnswers = {};
    reflectionState[target].peerAnswers = {};
  }
  const dialog = document.querySelector('#reflection-dialog');
  if (dialog.open) dialog.close();
  renderReflection();
}

function handleReflectionReset() {
  if (!window.confirm('Alle Eigen- und Fremdeinschätzungen für beide Personen löschen und neu starten?')) return;
  clearReflectionProgress();
  sendSharedUpdate(
    { type: 'reflection-reset' },
    'Die Eigen- und Fremdeinschätzungen für beide Personen wurden zurückgesetzt.'
  );
  showToast('Eigen- & Fremdbild für beide Personen zurückgesetzt.');
}

function renderQuiz() {
  const questionList = document.querySelector('#quiz-question-list');
  const currentQuestion = quizQuestions[quiz.index];
  const waitingForGuess = webxdcApi && quiz.phase === 'guess' && quiz.subjectAnswer !== null;

  if (quiz.complete) {
    document.querySelector('#quiz-round').textContent = 'GESCHAFFT!';
    document.querySelector('#quiz-category').textContent = 'EURE RUNDE';
    document.querySelector('#quiz-step-label').textContent = `${quizQuestions.length} Fragen gespielt`;
    document.querySelector('#quiz-progress').style.width = '100%';
    document.querySelector('#quiz-action').disabled = false;
    document.querySelector('#quiz-action').innerHTML = 'Nochmal spielen <span aria-hidden="true">↻</span>';
  } else {
    document.querySelector('#quiz-round').textContent = `RUNDE ${String(quiz.index + 1).padStart(2, '0')}`;
    document.querySelector('#quiz-category').textContent = currentQuestion.category;
    document.querySelector('#quiz-progress').style.width = `${quiz.index / quizQuestions.length * 100}%`;
    document.querySelector('#quiz-step-label').textContent = `Frage ${quiz.index + 1} von ${quizQuestions.length}`;
  }

  if (quiz.phase === 'subject') {
    document.querySelector('#quiz-action').innerHTML = 'Antwort festhalten <span aria-hidden="true">→</span>';
  } else if (waitingForGuess) {
    document.querySelector('#quiz-action').innerHTML = 'Warte auf den Tipp …';
  } else if (quiz.phase === 'guess') {
    document.querySelector('#quiz-action').innerHTML = 'Tipp abgeben <span aria-hidden="true">→</span>';
  } else if (quiz.phase === 'waiting') {
    document.querySelector('#quiz-action').innerHTML = 'Warte auf Auflösung …';
  } else if (quiz.phase === 'reveal') {
    document.querySelector('#quiz-action').innerHTML = 'Nächste Frage <span aria-hidden="true">→</span>';
  } else if (!quiz.complete) {
    document.querySelector('#quiz-action').innerHTML = 'Antwort wählen <span aria-hidden="true">→</span>';
  }

  questionList.replaceChildren();
  quizQuestions.forEach((question, index) => {
    const active = !quiz.complete && index === quiz.index;
    const card = document.createElement('article');
    card.className = `quiz-question-item${active ? ' active' : ''}${quiz.complete || index < quiz.index ? ' finished' : ''}`;

    const heading = document.createElement('div');
    heading.className = 'quiz-question-heading';
    const number = document.createElement('span');
    number.className = 'quiz-question-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const category = document.createElement('span');
    category.className = 'quiz-question-category';
    category.textContent = question.category;
    const status = document.createElement('span');
    status.className = 'quiz-question-status';
    status.textContent = quiz.complete || index < quiz.index ? 'Erledigt' : active ? 'Aktuelle Frage' : 'Kommt danach';
    heading.append(number, category, status);

    const title = document.createElement('h2');
    title.className = 'quiz-question-title';
    title.textContent = question.text;
    card.append(heading, title);

    if (active) {
      const instruction = document.createElement('p');
      instruction.className = 'quiz-question-instruction';
      if (quiz.phase === 'subject' || waitingForGuess) {
        instruction.textContent = quiz.phase === 'subject'
          ? `${personNames[quiz.subject]}: Wähle deine Antwort.`
          : `Deine Antwort ist gespeichert. Warte auf ${personNames[otherPerson(quiz.subject)]}.`;
      } else if (quiz.phase === 'guess') {
        instruction.textContent = `${personNames[otherPerson(quiz.subject)]}: Was hat ${personNames[quiz.subject]} gewählt?`;
      } else if (quiz.phase === 'waiting') {
        instruction.textContent = `Dein Tipp ist abgegeben. Warte auf ${personNames[quiz.subject]} zur Auflösung.`;
      } else {
        instruction.textContent = quiz.selected === quiz.subjectAnswer
          ? 'Volltreffer! Ihr kennt euch richtig gut.'
          : `Die Antwort war: ${quiz.subjectAnswer}. Was denkt ihr über den Unterschied?`;
      }
      card.append(instruction);

      const options = document.createElement('div');
      options.className = 'quiz-options';
      if (!waitingForGuess && quiz.phase !== 'waiting' && !quiz.complete) {
        question.options.forEach(option => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'quiz-option';
          button.textContent = option;
          if (quiz.phase === 'guess' && quiz.selected === option) button.classList.add('selected');
          if (quiz.phase === 'reveal' && option === quiz.subjectAnswer) button.classList.add('correct');
          if (quiz.phase === 'reveal' && option === quiz.selected && quiz.selected !== quiz.subjectAnswer) button.classList.add('incorrect');
          button.disabled = quiz.phase === 'reveal';
          button.addEventListener('click', () => {
            if (quiz.phase === 'subject') {
              quiz.subjectAnswer = option;
              if (webxdcApi) {
                privateQuizData.answers[`${quiz.gameId}:${quiz.index}:${quiz.subject}`] = option;
                persistPrivateQuizData();
              }
            }
            quiz.selected = option;
            renderQuiz();
          });
          options.append(button);
        });
      }
      if (options.children.length) card.append(options);
    }

    questionList.append(card);
  });

  if (quiz.complete) {
    document.querySelector('#quiz-action').disabled = false;
  } else {
    document.querySelector('#quiz-action').disabled = waitingForGuess || quiz.phase === 'waiting' || (quiz.phase !== 'reveal' && quiz.selected === null);
  }
}

function otherPerson(person) {
  return person === 'first' ? 'second' : 'first';
}

function getReflectionTarget(data) {
  if (typeof data.targetAddress === 'string') {
    return people.find(person => participantAddresses[person] === data.targetAddress) || null;
  }
  return people.includes(data.target) ? data.target : null;
}

function updateScores() {
  document.querySelector('#first-score').textContent = quiz.scores.first;
  document.querySelector('#second-score').textContent = quiz.scores.second;
  document.querySelector('[data-score-name="first"]').textContent = personNames.first;
  document.querySelector('[data-score-name="second"]').textContent = personNames.second;
}

function handleQuizAction() {
  if (quiz.complete) {
    resetQuiz();
  } else if (quiz.phase === 'subject') {
    if (quiz.selected === null) return;
    quiz.subjectAnswer = quiz.selected;
    quiz.selected = null;
    quiz.phase = 'guess';
    sendSharedUpdate({
      type: 'quiz-stage',
      gameId: quiz.gameId,
      index: quiz.index,
      subject: quiz.subject
    }, 'Eine Quizfrage wartet auf den Tipp der anderen Person.');
    renderQuiz();
  } else if (quiz.phase === 'guess') {
    if (quiz.selected === null) return;
    if (webxdcApi) {
      const guess = quiz.selected;
      quiz.phase = 'waiting';
      sendSharedUpdate({
        type: 'quiz-guess',
        gameId: quiz.gameId,
        index: quiz.index,
        subject: quiz.subject,
        guess
      }, 'Ein Tipp für die Quizfrage wurde abgegeben.');
      renderQuiz();
      return;
    }
    quiz.phase = 'reveal';
    if (quiz.selected === quiz.subjectAnswer) quiz.scores[otherPerson(quiz.subject)] += 1;
    updateScores();
    renderQuiz();
  } else {
    quiz.index += 1;
    if (quiz.index >= quizQuestions.length) {
      quiz.complete = true;
      sendSharedUpdate({
        type: 'quiz-complete',
        scores: { ...quiz.scores }
      }, `Wie gut kennt ihr euch? Punkte: ${personNames.first} ${quiz.scores.first} : ${quiz.scores.second} ${personNames.second}.`);
    } else {
      quiz.subject = otherPerson(quiz.subject);
      quiz.phase = 'subject';
      quiz.selected = null;
      quiz.subjectAnswer = null;
    }
    sendSharedUpdate({
      type: 'quiz-next',
      gameId: quiz.gameId,
      index: quiz.index,
      subject: quiz.complete ? otherPerson(quiz.subject) : quiz.subject,
      complete: quiz.complete
    }, quiz.complete ? 'Die Quizrunde ist beendet.' : 'Die nächste Quizfrage ist bereit.');
    renderQuiz();
  }
}

function resetQuiz(broadcast = true, gameId = makeUniqueId()) {
  quiz.index = 0;
  quiz.phase = 'subject';
  quiz.selected = null;
  quiz.subjectAnswer = null;
  quiz.scores.first = 0;
  quiz.scores.second = 0;
  quiz.scoredRounds.clear();
  quiz.complete = false;
  quiz.subject = 'first';
  quiz.gameId = gameId;
  privateQuizData.answers = {};
  persistPrivateQuizData();
  if (broadcast) sendSharedUpdate({ type: 'quiz-reset', gameId }, 'Die Quizrunde wurde neu gestartet.');
  updateScores();
  renderQuiz();
}

document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));
document.querySelectorAll('.person-chip[data-person]').forEach(button => button.addEventListener('click', () => selectPerson(button.dataset.person)));
document.querySelectorAll('.person-chip[data-target]').forEach(button => button.addEventListener('click', () => {
  reflectionTarget = button.dataset.target;
  renderReflection();
}));
document.querySelector('#compare-button').addEventListener('click', showResults);
document.querySelector('#dialog-done').addEventListener('click', () => document.querySelector('#results-dialog').close());
document.querySelector('#reflection-action').addEventListener('click', handleReflectionAction);
document.querySelector('#reflection-reset').addEventListener('click', handleReflectionReset);
document.querySelector('#reflection-dialog-done').addEventListener('click', () => document.querySelector('#reflection-dialog').close());
document.querySelector('#quiz-action').addEventListener('click', handleQuizAction);
document.querySelector('#quiz-reset').addEventListener('click', resetQuiz);

loadLocalProgress();
initializeParticipants();
renderValueQuestions();
updateProgress();
renderQuiz();
updateScores();
renderReflection();

if (webxdcApi) {
  document.querySelector('#connection-status').textContent = 'Mit dem Gruppenchat verbunden';
  loadPrivateQuizData();
  try {
    webxdcApi.setUpdateListener(receiveSharedUpdate, 0);
    sendSharedUpdate({ type: 'participant-name' }, 'Zwischen uns ist bereit.');
  } catch {
    showToast('Chat-Updates konnten nicht geladen werden.');
  }
}
