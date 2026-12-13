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
  { category: 'KLEINE VORLIEBEN', text: 'Welches Musikgenre läuft bei dir am ehesten?', options: ['Pop', 'Indie / Alternative', 'Hip-Hop', 'Rock', 'Elektronisch', 'Querbeet'] },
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
  { self: 'Ich würde mich als selbstlosen Menschen beschreiben.', peer: 'Wie selbstlos erlebst du {name} im Alltag?' },
  { self: 'Ich halte mich für einen besonders freundlichen und rücksichtsvollen Menschen.', peer: 'Wie freundlich und rücksichtsvoll erlebst du {name}?' },
  { self: 'Ich spreche respektvoll über andere, auch wenn ich enttäuscht oder wütend bin.', peer: 'Wie respektvoll spricht {name} über andere, besonders bei Ärger oder Enttäuschung?' },
  { self: 'Ich sage offen, was ich möchte, statt andere indirekt dazu zu bringen.', peer: 'Wie direkt sagt {name}, was gewünscht wird, statt andere indirekt zu beeinflussen?' },
  { self: 'Ich bin ehrlich zu den Menschen, die mir nahestehen.', peer: 'Wie ehrlich erlebst du {name} gegenüber nahestehenden Menschen?' },
  { self: 'Ich finde, dass ich andere meistens fair behandle.', peer: 'Wie fair behandelt {name} andere aus deiner Sicht?' },
  { self: 'Ich kann Kritik annehmen, ohne sie sofort als Angriff zu verstehen.', peer: 'Wie gut kann {name} Kritik annehmen, ohne sie sofort als Angriff zu verstehen?' },
  { self: 'Ich kann zugeben, wenn ich jemandem Unrecht getan habe.', peer: 'Wie gut kann {name} zugeben, anderen Unrecht getan zu haben?' },
  { self: 'Ich kann mich entschuldigen, ohne meine Verantwortung kleinzureden.', peer: 'Wie übernimmt {name} Verantwortung, wenn eine Entschuldigung angebracht ist?' },
  { self: 'Wenn ich Hilfe anbiete, erwarte ich dafür keine Gegenleistung.', peer: 'Wie sehr erwartet {name} für angebotene Hilfe eine Gegenleistung?' },
  { self: 'Ich nehme die Gefühle anderer ernst, auch wenn ich die Situation anders sehe.', peer: 'Wie ernst nimmt {name} die Gefühle anderer, auch bei anderer Meinung?' },
  { self: 'Ich freue mich ehrlich über die Erfolge anderer.', peer: 'Wie ehrlich freut {name} sich über die Erfolge anderer?' },
  { self: 'Wenn ich mich übergangen fühle, spreche ich das an, statt andere abzuwerten.', peer: 'Wie reagiert {name}, wenn die Person sich übergangen fühlt?' },
  { self: 'Ich lasse andere ausreden, bevor ich antworte.', peer: 'Wie gut lässt {name} andere ausreden, bevor die Person antwortet?' },
  { self: 'Ich respektiere die Grenzen anderer, auch wenn ich enttäuscht bin.', peer: 'Wie respektiert {name} die Grenzen anderer, wenn die Person enttäuscht ist?' },
  { self: 'Ich kann ein Nein akzeptieren, ohne Druck zu machen.', peer: 'Wie reagiert {name}, wenn jemand Nein sagt?' },
  { self: 'Ich spreche offen aus, was ich brauche, statt zu erwarten, dass andere es erraten.', peer: 'Wie offen spricht {name} eigene Bedürfnisse aus?' },
  { self: 'Ich kann Kompromisse eingehen, ohne mich selbst dabei zu übergehen.', peer: 'Wie gut kann {name} Kompromisse eingehen, ohne sich selbst dabei zu übergehen?' },
  { self: 'Ich übernehme Verantwortung für meinen Anteil an Konflikten.', peer: 'Wie sehr übernimmt {name} Verantwortung für den eigenen Anteil an Konflikten?' },
  { self: 'Ich respektiere die Privatsphäre anderer.', peer: 'Wie sehr respektiert {name} die Privatsphäre anderer?' },
  { self: 'Ich mache andere nicht kleiner, um selbst besser dazustehen.', peer: 'Wie spricht {name} über andere, wenn die Person selbst gut dastehen möchte?' },
  { self: 'Ich kann anerkennen, wenn andere etwas besser können als ich.', peer: 'Wie leicht kann {name} anerkennen, wenn andere etwas besser können?' },
  { self: 'Ich gebe Feedback freundlich und konkret.', peer: 'Wie freundlich und konkret gibt {name} Feedback?' },
  { self: 'Ich bleibe auch unter Stress geduldig mit anderen.', peer: 'Wie geduldig bleibt {name} mit anderen, wenn es stressig wird?' },
  { self: 'Ich sage Bescheid, wenn sich Pläne ändern.', peer: 'Wie zuverlässig sagt {name} Bescheid, wenn sich Pläne ändern?' },
  { self: 'Ich kann nach einem Streit wieder auf die andere Person zugehen.', peer: 'Wie gut kann {name} nach einem Streit wieder auf die andere Person zugehen?' },
  { self: 'Ich unterstütze die Ziele anderer, auch wenn sie anders sind als meine.', peer: 'Wie unterstützend ist {name} bei Zielen, die sich von den eigenen unterscheiden?' },
  { self: 'Ich kann sagen, wenn mich etwas verletzt, statt mich zurückzuziehen, um zu bestrafen.', peer: 'Wie spricht {name} an, wenn die Person verletzt ist?' },
  { self: 'Ich teile Verantwortung im Alltag fair.', peer: 'Wie fair teilt {name} Verantwortung im Alltag?' },
  { self: 'Ich kann mich über eigene Stärken freuen, ohne mich anderen überlegen zu fühlen.', peer: 'Wie geht {name} mit eigenen Stärken und den Stärken anderer um?' }
];
const reflectionOptions = ['Stimmt', 'Teils / teils', 'Stimmt eher nicht'];
const reflectionUnknown = 'Kann ich nicht einschätzen';

const people = ['mara', 'alex'];
const personNames = { mara: 'Mara', alex: 'Alex' };
const answers = Object.fromEntries(people.map(person => [person, {}]));
const quiz = { index: 0, phase: 'subject', subject: 'mara', selected: null, subjectAnswer: null, scores: { mara: 0, alex: 0 }, complete: false };
const reflectionState = Object.fromEntries(people.map(target => [target, {
  phase: 'self',
  selfAnswers: {},
  peerAnswers: {}
}]));
let reflectionTarget = 'mara';
let currentPerson = 'mara';
let toastTimeout;

const questionList = document.querySelector('#question-list');
const toast = document.querySelector('#toast');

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
  const combined = counts.mara + counts.alex;
  const percent = Math.round(combined / (total * 2) * 100);
  document.querySelector('#total-progress').textContent = `${percent}%`;
  document.querySelector('#total-progress-bar').style.width = `${percent}%`;
  document.querySelector('#answered-label').textContent = `${counts[currentPerson]} von ${total} beantwortet`;
  const compared = allQuestions.filter(question => answers.mara[question.id] && answers.alex[question.id]);
  const matches = compared.filter(question => answers.mara[question.id] === answers.alex[question.id]).length;
  document.querySelector('#match-count').textContent = compared.length ? `${matches}/${compared.length}` : '–';
  document.querySelector('#compare-button').textContent = compared.length ? 'Eure Antworten ansehen →' : 'Zum Vergleich →';
}

function selectPerson(person) {
  currentPerson = person;
  document.querySelector('#current-respondent').innerHTML = `${personNames[person]} <span class="chevron">⌄</span>`;
  document.querySelectorAll('.person-chip').forEach(button => {
    const selected = button.dataset.person === person;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderValueQuestions();
  updateProgress();
}

function showResults() {
  const compared = allQuestions.filter(question => answers.mara[question.id] && answers.alex[question.id]);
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
      const maraAnswer = document.createElement('span');
      maraAnswer.textContent = `Mara: ${answers.mara[question.id]}`;
      const alexAnswer = document.createElement('span');
      alexAnswer.textContent = `Alex: ${answers.alex[question.id]}`;
      if (answers.mara[question.id] === answers.alex[question.id]) {
        maraAnswer.classList.add('same');
        alexAnswer.classList.add('same');
      }
      responseRow.append(maraAnswer, alexAnswer);
      item.append(title, responseRow);
      resultsList.append(item);
    });
  }
  document.querySelector('#results-dialog').showModal();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2600);
}

function setMode(mode) {
  const views = {
    values: { element: document.querySelector('#values-view'), title: 'Werte-Check' },
    know: { element: document.querySelector('#know-view'), title: 'Wie gut kennst du mich?' },
    reflection: { element: document.querySelector('#reflection-view'), title: 'Eigen- & Fremdbild' }
  };
  Object.entries(views).forEach(([viewMode, view]) => {
    const active = viewMode === mode;
    view.element.classList.toggle('active', active);
    view.element.hidden = !active;
  });
  document.querySelector('#breadcrumb-current').textContent = views[mode].title;
  document.querySelectorAll('.nav-item').forEach(button => {
    const active = button.dataset.mode === mode;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
}

function renderReflection() {
  const state = reflectionState[reflectionTarget];
  const targetName = personNames[reflectionTarget];
  const reviewer = personNames[otherPerson(reflectionTarget)];
  const questions = document.querySelector('#reflection-questions');
  const isSelf = state.phase === 'self';
  const isDone = state.phase === 'done';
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
    ? 'Wie die Person sich selbst erlebt.'
    : isDone ? 'Seht euch an, was übereinstimmt und was nicht.'
      : `Dieselben Fragen – diesmal aus Sicht von ${reviewer}.`;
  document.querySelector('#reflection-progress-label').textContent = `${Object.keys(responseSet).length} / ${reflectionQuestions.length}`;
  document.querySelector('#reflection-footer-note').textContent = isSelf
    ? 'Beantwortet alle Fragen, bevor ihr zur Fremdeinschätzung wechselt.'
    : isDone ? 'Unterschiede sind Gesprächsanlässe, keine Urteile.'
      : 'Wenn ihr fertig seid, könnt ihr eure Antworten gemeinsam vergleichen.';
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
      button.disabled = isDone;
      button.addEventListener('click', () => {
        responseSet[index] = option;
        renderReflection();
      });
      options.append(button);
    });
    row.append(prompt, options);
    questions.append(row);
  });

  const complete = Object.keys(responseSet).length === reflectionQuestions.length;
  document.querySelector('#reflection-action').disabled = !complete;
}

function showReflectionResults() {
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
    ? `${excluded} ${excluded === 1 ? 'Frage wurde' : 'Fragen wurden'} übersprungen, weil sie nicht eingeschätzt werden konnten. Das Ergebnis ist keine Diagnose, sondern ein Gesprächsanstoß.`
    : 'Das Ergebnis ist keine Diagnose, sondern ein Gesprächsanstoß: Schaut gemeinsam, was übereinstimmt und was euch überrascht.';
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
  document.querySelector('#reflection-dialog').showModal();
}

function handleReflectionAction() {
  const state = reflectionState[reflectionTarget];
  if (state.phase === 'self') {
    state.phase = 'peer';
  } else if (state.phase === 'peer') {
    state.phase = 'done';
  }
  renderReflection();
  if (state.phase === 'done') showReflectionResults();
}

function renderQuiz() {
  const question = quizQuestions[quiz.index];
  if (quiz.complete) {
    document.querySelector('#quiz-round').textContent = 'GESCHAFFT!';
    document.querySelector('#quiz-category').textContent = 'EURE RUNDE';
    document.querySelector('#quiz-question').textContent = 'Danke, dass ihr euch noch besser kennenlernt.';
    document.querySelector('#quiz-instruction').textContent = 'ZEIT FÜR EINEN KLEINEN AUSTAUSCH';
    document.querySelector('#quiz-helper').textContent = 'Welche Antwort hat euch am meisten überrascht?';
    document.querySelector('#quiz-options').replaceChildren();
    document.querySelector('#quiz-step-label').textContent = `${quizQuestions.length} Fragen gespielt`;
    document.querySelector('#quiz-progress').style.width = '100%';
    document.querySelector('#quiz-action').disabled = false;
    document.querySelector('#quiz-action').innerHTML = 'Nochmal spielen <span aria-hidden="true">↻</span>';
    return;
  }

  document.querySelector('#quiz-round').textContent = `RUNDE ${String(quiz.index + 1).padStart(2, '0')}`;
  document.querySelector('#quiz-category').textContent = question.category;
  document.querySelector('#quiz-question').textContent = question.text;
  document.querySelector('#quiz-progress').style.width = `${quiz.index / quizQuestions.length * 100}%`;
  document.querySelector('#quiz-step-label').textContent = `Frage ${quiz.index + 1} von ${quizQuestions.length}`;
  const options = document.querySelector('#quiz-options');
  options.replaceChildren();

  if (quiz.phase === 'subject') {
    document.querySelector('#quiz-instruction').textContent = `${personNames[quiz.subject]}: WAS WÜRDEST DU SAGEN?`;
    document.querySelector('#quiz-helper').textContent = 'Wähle die Antwort, die am besten zu dir passt.';
    document.querySelector('#quiz-action').innerHTML = 'Antwort festhalten <span aria-hidden="true">→</span>';
  } else if (quiz.phase === 'guess') {
    const guesser = otherPerson(quiz.subject);
    document.querySelector('#quiz-instruction').textContent = `${personNames[guesser]}: WAS HAT ${personNames[quiz.subject].toUpperCase()} GEWÄHLT?`;
    document.querySelector('#quiz-helper').textContent = 'Tipp auf die Antwort, die du von der anderen Person erwartest.';
    document.querySelector('#quiz-action').innerHTML = 'Tipp abgeben <span aria-hidden="true">→</span>';
  } else {
    document.querySelector('#quiz-instruction').textContent = 'DAS HATTE SICH DIE ANDERE PERSON GEDACHT …';
    document.querySelector('#quiz-helper').textContent = quiz.selected === quiz.subjectAnswer
      ? 'Volltreffer! Ihr kennt euch richtig gut.'
      : `Die Antwort war: ${quiz.subjectAnswer}. Was denkt ihr über den Unterschied?`;
    document.querySelector('#quiz-action').innerHTML = 'Nächste Frage <span aria-hidden="true">→</span>';
  }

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
      if (quiz.phase === 'subject') quiz.subjectAnswer = option;
      quiz.selected = option;
      document.querySelectorAll('.quiz-option').forEach(choice => {
        choice.classList.toggle('selected', choice.textContent === option);
      });
      document.querySelector('#quiz-action').disabled = false;
    });
    options.append(button);
  });

  document.querySelector('#quiz-action').disabled = quiz.phase === 'reveal' ? false : quiz.selected === null;
}

function otherPerson(person) {
  return person === 'mara' ? 'alex' : 'mara';
}

function updateScores() {
  document.querySelector('#mara-score').textContent = quiz.scores.mara;
  document.querySelector('#alex-score').textContent = quiz.scores.alex;
}

function handleQuizAction() {
  if (quiz.complete) {
    resetQuiz();
  } else if (quiz.phase === 'subject') {
    quiz.subjectAnswer = quiz.selected;
    quiz.selected = null;
    quiz.phase = 'guess';
    renderQuiz();
  } else if (quiz.phase === 'guess') {
    quiz.phase = 'reveal';
    if (quiz.selected === quiz.subjectAnswer) quiz.scores[otherPerson(quiz.subject)] += 1;
    updateScores();
    renderQuiz();
  } else {
    quiz.index += 1;
    if (quiz.index >= quizQuestions.length) {
      quiz.complete = true;
    } else {
      quiz.subject = otherPerson(quiz.subject);
      quiz.phase = 'subject';
      quiz.selected = null;
      quiz.subjectAnswer = null;
    }
    renderQuiz();
  }
}

function resetQuiz() {
  quiz.index = 0;
  quiz.phase = 'subject';
  quiz.selected = null;
  quiz.subjectAnswer = null;
  quiz.scores.mara = 0;
  quiz.scores.alex = 0;
  quiz.complete = false;
  quiz.subject = 'mara';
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
document.querySelector('#reflection-dialog-done').addEventListener('click', () => document.querySelector('#reflection-dialog').close());
document.querySelector('#quiz-action').addEventListener('click', handleQuizAction);
document.querySelector('#quiz-reset').addEventListener('click', resetQuiz);
document.querySelector('#share-button').addEventListener('click', async () => {
  const shareData = { title: 'Zwischen uns', text: 'Lust auf ein kleines Spiel, um uns besser kennenzulernen?' };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== 'AbortError') showToast('Teilen war gerade nicht möglich.');
    }
  } else if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(`${shareData.text} ${window.location.href}`);
      showToast('Einladungslink wurde kopiert.');
    } catch {
      showToast('Der Einladungslink konnte nicht kopiert werden.');
    }
  } else {
    showToast('Teilen ist in diesem Browser nicht verfügbar.');
  }
});

renderValueQuestions();
updateProgress();
renderQuiz();
renderReflection();
