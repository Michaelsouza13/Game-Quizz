// ─────────────────────────────────────────────────────────────────────────
//  HOST LOGIC  –  host.js
//  Features: config, question editor, JSON export/import, QR code,
//            music tracks, hide-answers, game flow, avatars, scoring
// ─────────────────────────────────────────────────────────────────────────

// ── Avatar Helper ─────────────────────────────────────────────────────────
function getAvatarHTML(avatar) {
  if (!avatar) return '🙂';
  if (avatar.toLowerCase().match(/\.(png|jpe?g|gif|webp)$/)) {
    return `<img src="${avatar}" alt="avatar" class="img-avatar" onerror="this.outerHTML='👤';">`;
  }
  return avatar;
}

// ── Default questions ─────────────────────────────────────────────────────
const ALL_QUESTIONS = [
  { text: "Qual é a capital da França?", options: { A: "Londres", B: "Berlim", C: "Paris", D: "Madrid" }, correct: "C" },
  { text: "Quem é o elfo doméstico que Harry Potter liberta?", options: { A: "Dobby", B: "Monstro", C: "Winky", D: "Hokey" }, correct: "A" },
  { text: "Em 'O Rei Leão', qual é o nome do pai de Simba?", options: { A: "Scar", B: "Mufasa", C: "Rafiki", D: "Pumba" }, correct: "B" },
  { text: "Quantos planetas existem no sistema solar?", options: { A: "7", B: "8", C: "9", D: "10" }, correct: "B" },
  { text: "Qual é a casa de Harry Potter em Hogwarts?", options: { A: "Sonserina", B: "Corvinal", C: "Lufa-Lufa", D: "Grifinória" }, correct: "D" },
  { text: "Quem pintou a 'Mona Lisa'?", options: { A: "Van Gogh", B: "Picasso", C: "Da Vinci", D: "Dalí" }, correct: "C" },
  { text: "Qual princesa da Disney tem o cabelo muito longo e mágico?", options: { A: "Bela", B: "Rapunzel", C: "Ariel", D: "Tiana" }, correct: "B" },
  { text: "Qual é o maior oceano do mundo?", options: { A: "Atlântico", B: "Índico", C: "Ártico", D: "Pacífico" }, correct: "D" },
  { text: "Como se chama o mapa que mostra onde todos estão em Hogwarts?", options: { A: "Mapa do Tesouro", B: "Mapa do Maroto", C: "Mapa de Albus", D: "Mapa de Argus" }, correct: "B" },
  { text: "Qual animal representa o herói de 'Ratatouille'?", options: { A: "Rato", B: "Esquilo", C: "Hamster", D: "Guaxinim" }, correct: "A" },
  { text: "Qual é o metal cujo símbolo químico é Au?", options: { A: "Prata", B: "Cobre", C: "Ouro", D: "Alumínio" }, correct: "C" },
  { text: "Quem é o vilão principal de Harry Potter?", options: { A: "Grindelwald", B: "Snape", C: "Voldemort", D: "Malfoi" }, correct: "C" },
  { text: "Qual é a cor da pele do Gênio de 'Aladdin'?", options: { A: "Verde", B: "Azul", C: "Roxo", D: "Amarelo" }, correct: "B" },
  { text: "Qual é o país mais populoso do mundo?", options: { A: "Índia", B: "China", C: "EUA", D: "Brasil" }, correct: "A" },
  { text: "Qual é o feitiço usado para desarmar um oponente?", options: { A: "Lumos", B: "Alohomora", C: "Expelliarmus", D: "Accio" }, correct: "C" },
  { text: "Em 'Toy Story', qual é o nome do dono dos brinquedos?", options: { A: "Sid", B: "Andy", C: "Buzz", D: "Woody" }, correct: "B" },
  { text: "Quantos continentes existem na Terra?", options: { A: "5", B: "6", C: "7", D: "4" }, correct: "B" },
  { text: "Quem é o padrinho de Harry Potter?", options: { A: "Remo Lupin", B: "Sirius Black", C: "Alvo Dumbledore", D: "Rúbeo Hagrid" }, correct: "B" },
  { text: "Qual peixe é o protagonista de 'Procurando Nemo'?", options: { A: "Peixe-palhaço", B: "Tubarão", C: "Peixe-lanterna", D: "Dourado" }, correct: "A" },
  { text: "Qual é o rio mais longo do mundo?", options: { A: "Nilo", B: "Amazonas", C: "Mississipi", D: "Ganges" }, correct: "B" },
  { text: "Qual é o nome da escola de magia de Harry Potter?", options: { A: "Beauxbatons", B: "Durmstrang", C: "Ilvermorny", D: "Hogwarts" }, correct: "D" },
  { text: "Qual princesa perde o sapatinho de cristal?", options: { A: "Branca de Neve", B: "Cinderela", C: "Aurora", D: "Moana" }, correct: "B" },
  { text: "Qual é o gás que os humanos respiram para sobreviver?", options: { A: "Nitrogênio", B: "Gás Carbônico", C: "Oxigênio", D: "Hélio" }, correct: "C" },
  { text: "Qual é a posição de Harry Potter no time de Quadribol?", options: { A: "Batedor", B: "Artilheiro", C: "Goleiro", D: "Apanhador" }, correct: "D" },
  { text: "Em 'Frozen', qual o nome do boneco de neve que gosta de abraços quentes?", options: { A: "Sven", B: "Kristoff", C: "Olaf", D: "Hans" }, correct: "C" },
  { text: "Qual é o maior mamífero do mundo?", options: { A: "Elefante", B: "Baleia Azul", C: "Girafa", D: "Rinoceronte" }, correct: "B" },
  { text: "Qual é o nome do animal de estimação de Hermione?", options: { A: "Perebas", B: "Edviges", C: "Bichento", D: "Canino" }, correct: "C" },
  { text: "Quem é o relâmpago em 'Carros'?", options: { A: "McQueen", B: "Mater", C: "Hudson", D: "Chick Hicks" }, correct: "A" },
  { text: "Qual é a montanha mais alta do mundo?", options: { A: "K2", B: "Monte Everest", C: "Aconcágua", D: "Mont Blanc" }, correct: "B" },
  { text: "Como Harry Potter conseguiu a cicatriz na testa?", options: { A: "Queda de vassoura", B: "Maldição de Voldemort", C: "Acidente de carro", D: "Luta com Draco" }, correct: "B" },
  { text: "Qual é a principal comida do Ursinho Pooh?", options: { A: "Maçã", B: "Mel", C: "Peixe", D: "Biscoito" }, correct: "B" },
  { text: "Quem escreveu 'Romeu e Julieta'?", options: { A: "Machado de Assis", B: "William Shakespeare", C: "Dante Alighieri", D: "Cervantes" }, correct: "B" },
  { text: "Qual é o objeto que Harry usa para ficar invisível?", options: { A: "Capa da Invisibilidade", B: "Anel Mágico", C: "Poção", D: "Chapéu" }, correct: "A" },
  { text: "Qual é o nome da cidade onde vivem 'Os Incríveis'?", options: { A: "Metrópolis", B: "Gotham", C: "Metroville", D: "Radiator Springs" }, correct: "C" },
  { text: "Quantos minutos tem uma hora?", options: { A: "50", B: "60", C: "100", D: "120" }, correct: "B" },
  { text: "Qual é o núcleo da varinha de Harry Potter?", options: { A: "Pelo de unicórnio", B: "Fibra de coração de dragão", C: "Pena de fênix", D: "Cabelo de veela" }, correct: "C" },
  { text: "Em 'Monstros S.A.', qual é a cor do Sullivan?", options: { A: "Verde", B: "Azul e Roxo", C: "Rosa", D: "Laranja" }, correct: "B" },
  { text: "Qual é a estrela mais próxima da Terra?", options: { A: "Sirius", B: "Sol", C: "Alfa Centauri", D: "Betelgeuse" }, correct: "B" },
  { text: "Qual é o nome do hipogrifo de Hagrid?", options: { A: "Bicuço", B: "Norberto", C: "Aragogue", D: "Fofucho" }, correct: "A" },
  { text: "Qual princesa da Disney vive no fundo do mar?", options: { A: "Moana", B: "Ariel", C: "Mulan", D: "Pocahontas" }, correct: "B" },
  { text: "Qual é o deserto mais seco do mundo?", options: { A: "Saara", B: "Gobi", C: "Atacama", D: "Kalahari" }, correct: "C" },
  { text: "Quem é o diretor de Hogwarts na maior parte da série?", options: { A: "Snape", B: "Lockhart", C: "Dumbledore", D: "Slughorn" }, correct: "C" },
  { text: "Quem é a vilã de 'A Pequena Sereia'?", options: { A: "Malévola", B: "Cruella", C: "Úrsula", D: "Gothel" }, correct: "C" },
  { text: "Qual país inventou o Pixel?", options: { A: "EUA", B: "Japão", C: "Alemanha", D: "Brasil" }, correct: "A" },
  { text: "Qual é a plataforma do trem para Hogwarts?", options: { A: "9", B: "10", C: "9 3/4", D: "7 1/2" }, correct: "C" },
  { text: "Quem é o melhor amigo de Mickey Mouse?", options: { A: "Donald", B: "Pateta", C: "Pluto", D: "Bafo" }, correct: "B" },
  { text: "Qual é o elemento mais abundante no universo?", options: { A: "Oxigênio", B: "Hélio", C: "Hidrogênio", D: "Carbono" }, correct: "C" },
  { text: "Qual é o nome da rua onde Harry morava com os tios?", options: { A: "Rua dos Alfeneiros", B: "Beco Diagonal", C: "Largo Grimmauld", D: "Hogsmeade" }, correct: "A" },
  { text: "Qual o nome do dragão de 'Mulan'?", options: { A: "Mushu", B: "Banguela", C: "Spyro", D: "Sisu" }, correct: "A" },
  { text: "Qual é a fórmula química da água?", options: { A: "CO2", B: "NaCl", C: "H2O", D: "O2" }, correct: "C" }
];

// ── Music tracks  (add MP3 files to the game folder with these names) ─────
// Free music: https://pixabay.com/music/search/quiz/  |  https://mixkit.co/free-stock-music/
const MUSIC_TRACKS = [
  { name: "⚡ Energia", file: "music1.mp3" },
  { name: "🌊 Aventura", file: "music2.mp3" },
  { name: "🕵️ Suspense", file: "music3.mp3" },
  { name: "🏆 Vitória", file: "music4.mp3" },
  { name: "🌙 Relaxante", file: "music5.mp3" },
];

// ── Editable questions (copy of defaults, overrideable) ───────────────────
let editableQuestions = [];
try {
  const saved = localStorage.getItem('quiz_questions');
  if (saved) {
    editableQuestions = JSON.parse(saved);
  } else {
    editableQuestions = ALL_QUESTIONS.map(q => ({ ...q, options: { ...q.options } }));
  }
} catch (e) {
  editableQuestions = ALL_QUESTIONS.map(q => ({ ...q, options: { ...q.options } }));
}

function saveQuestions() {
  localStorage.setItem('quiz_questions', JSON.stringify(editableQuestions));
}

// ── Runtime config ────────────────────────────────────────────────────────
let QUESTION_TIME = 20;
let POINTS_PER_CORRECT = 100;
let HIDE_ANSWERS = false;
let QUESTIONS = [];

// ── Game state ────────────────────────────────────────────────────────────
let gamePin = null;
let gameRef = null;
let currentQ = 0;
let timerInterval = null;
let timerLeft = QUESTION_TIME;
let players = {};
let answerListener = null;

// ══════════════════════════════════════════════════════════════════════════
//  MUSIC
// ══════════════════════════════════════════════════════════════════════════
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('btn-music');
const trackSel = document.getElementById('music-track-select');
let musicOn = false;

// Populate track selector
MUSIC_TRACKS.forEach((t, i) => {
  const opt = document.createElement('option');
  opt.value = i;
  opt.textContent = t.name;
  trackSel.appendChild(opt);
});

function loadTrack(idx) {
  bgMusic.src = MUSIC_TRACKS[idx].file;
  bgMusic.load();
  if (musicOn) bgMusic.play().catch(() => { });
}

trackSel.addEventListener('change', () => loadTrack(parseInt(trackSel.value)));

musicBtn.addEventListener('click', () => {
  musicOn = !musicOn;
  if (musicOn) {
    if (!bgMusic.src || bgMusic.src === location.href) loadTrack(parseInt(trackSel.value));
    bgMusic.play().catch(() => { });
    musicBtn.textContent = '🔇';
  } else {
    bgMusic.pause();
    musicBtn.textContent = '🎵';
  }
});

// ══════════════════════════════════════════════════════════════════════════
//  QUESTION EDITOR
// ══════════════════════════════════════════════════════════════════════════
const editorHeader = document.getElementById('editor-header');
const editorPanel = document.getElementById('editor-panel');
const editorChevron = document.getElementById('editor-chevron');

editorHeader.addEventListener('click', () => {
  const open = editorPanel.classList.toggle('open');
  editorChevron.classList.toggle('open', open);
  if (open) renderQuestionEditor();
});

function renderQuestionEditor() {
  const container = document.getElementById('questions-container');
  container.innerHTML = '';
  editableQuestions.forEach((q, i) => {
    const card = document.createElement('div');
    card.className = 'q-card';
    card.dataset.index = i;
    card.innerHTML = `
      <div class="q-card-header">
        <span class="q-card-label">Pergunta ${i + 1}</span>
        <button class="btn-del-q" data-idx="${i}">🗑️ Remover</button>
      </div>
      <input type="text" class="q-text-input" placeholder="Texto da pergunta" value="${escHtml(q.text)}" />
      <span class="opt-label" style="margin-top:0.4rem;">Opções</span>
      <div class="opt-grid">
        <input type="text" class="opt-input" data-letter="A" placeholder="Opção A" value="${escHtml(q.options.A)}" />
        <input type="text" class="opt-input" data-letter="B" placeholder="Opção B" value="${escHtml(q.options.B)}" />
        <input type="text" class="opt-input" data-letter="C" placeholder="Opção C" value="${escHtml(q.options.C)}" />
        <input type="text" class="opt-input" data-letter="D" placeholder="Opção D" value="${escHtml(q.options.D)}" />
      </div>
      <div class="correct-row">
        <label>✅ Resposta correta:</label>
        <select class="correct-select" style="width:auto; padding:0.4rem 0.7rem;">
          ${['A', 'B', 'C', 'D'].map(l => `<option value="${l}" ${q.correct === l ? 'selected' : ''}>${l}</option>`).join('')}
        </select>
      </div>
      <input type="text" class="q-explanation-input" style="margin-top:0.4rem; font-size:0.85rem;" placeholder="Explicação da resposta (opcional)..." value="${escHtml(q.explanation || '')}" />
    `;
    container.appendChild(card);
  });
  updateQCount();
}

function escHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function updateQCount() {
  document.getElementById('q-edit-count').textContent = editableQuestions.length;
}

// Sync DOM → editableQuestions
function syncFromEditor() {
  const cards = document.querySelectorAll('.q-card');
  editableQuestions = Array.from(cards).map(card => ({
    text: card.querySelector('.q-text-input').value.trim(),
    options: {
      A: card.querySelector('[data-letter="A"]').value.trim(),
      B: card.querySelector('[data-letter="B"]').value.trim(),
      C: card.querySelector('[data-letter="C"]').value.trim(),
      D: card.querySelector('[data-letter="D"]').value.trim(),
    },
    correct: card.querySelector('.correct-select').value,
    explanation: (card.querySelector('.q-explanation-input')?.value || '').trim()
  }));
  saveQuestions();
}

// Delete question (event delegation)
document.getElementById('questions-container').addEventListener('click', e => {
  const btn = e.target.closest('.btn-del-q');
  if (!btn) return;
  syncFromEditor();
  const idx = parseInt(btn.dataset.idx);
  if (editableQuestions.length <= 1) { alert('O quiz precisa ter ao menos 1 pergunta.'); return; }
  editableQuestions.splice(idx, 1);
  renderQuestionEditor();
});

// Add question
document.getElementById('btn-add-q').addEventListener('click', () => {
  syncFromEditor();
  editableQuestions.push({ text: '', options: { A: '', B: '', C: '', D: '' }, correct: 'A' });
  if (!editorPanel.classList.contains('open')) {
    editorPanel.classList.add('open');
    editorChevron.classList.add('open');
  }
  renderQuestionEditor();
  // scroll to bottom of editor
  setTimeout(() => editorPanel.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
});

// Export JSON
document.getElementById('btn-export-json').addEventListener('click', () => {
  syncFromEditor();
  const json = JSON.stringify(editableQuestions, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'perguntas_quiz.json';
  a.click();
  URL.revokeObjectURL(url);
});

// Import JSON
document.getElementById('import-json-input').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (!Array.isArray(data) || !data[0]?.text || !data[0]?.options || !data[0]?.correct) {
        alert('Formato inválido. Importe um arquivo exportado pelo Quiz Game.');
        return;
      }
      editableQuestions = data;
      saveQuestions();
      renderQuestionEditor();
      if (!editorPanel.classList.contains('open')) {
        editorPanel.classList.add('open');
        editorChevron.classList.add('open');
      }
    } catch { alert('Erro ao ler o arquivo JSON.'); }
  };
  reader.readAsText(file);
  e.target.value = ''; // allow re-import same file
});

// Init editor count on load
updateQCount();

// ══════════════════════════════════════════════════════════════════════════
//  CONFIG → CREATE ROOM
// ══════════════════════════════════════════════════════════════════════════
function decodeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

document.getElementById('btn-go-lobby').addEventListener('click', async () => {
  // Sync questions if editor was open
  if (editorPanel.classList.contains('open')) syncFromEditor();

  QUESTION_TIME = parseInt(document.getElementById('cfg-time').value) || 20;
  POINTS_PER_CORRECT = parseInt(document.getElementById('cfg-points').value) || 100;
  HIDE_ANSWERS = document.getElementById('cfg-hide-answers').value === 'hide';

  const theme = document.getElementById('cfg-theme').value;
  const difficulty = document.getElementById('cfg-difficulty').value;
  const shuffle = document.getElementById('cfg-shuffle').value === 'yes';
  const qcount = document.getElementById('cfg-qcount').value;

  let pool = editableQuestions.filter(q => q.text.trim()); // skip empty questions
  if (shuffle) pool = pool.sort(() => Math.random() - 0.5);
  const n = qcount === 'all' ? pool.length : parseInt(qcount);

  if (theme.startsWith('api_')) {
    const catId = theme.replace('api_', '');
    let url = `https://tryvia.ptr.red/api.php?amount=${n}&type=multiple${catId !== 'any' ? '&category=' + catId : ''}`;
    if (difficulty && difficulty !== 'any') {
      url += `&difficulty=${difficulty}`;
    }
    const btnGo = document.getElementById('btn-go-lobby');
    const oldText = btnGo.textContent;
    btnGo.textContent = "Carregando...";
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        QUESTIONS = data.results.map(q => {
          const opts = [q.correct_answer, ...q.incorrect_answers].sort(() => Math.random() - 0.5);
          const correctLetter = ['A', 'B', 'C', 'D'][opts.indexOf(q.correct_answer)];
          return {
            text: decodeHtml(q.question),
            options: { A: decodeHtml(opts[0]), B: decodeHtml(opts[1]), C: decodeHtml(opts[2]), D: decodeHtml(opts[3]) },
            correct: correctLetter
          };
        });
      } else {
        alert("Não foi possível carregar perguntas da API (Tryvia API).");
        btnGo.textContent = oldText;
        return;
      }
    } catch(e) {
      alert("Erro de conexão com a Tryvia API.");
      btnGo.textContent = oldText;
      return;
    }
    btnGo.textContent = oldText;
  } else {
    QUESTIONS = pool.slice(0, Math.min(n, pool.length));
    if (QUESTIONS.length === 0) { alert('Adicione ao menos uma pergunta válida.'); return; }
  }

  timerLeft = QUESTION_TIME;
  initGame();
});

// ══════════════════════════════════════════════════════════════════════════
//  GAME INIT
// ══════════════════════════════════════════════════════════════════════════
function generatePIN() { return String(Math.floor(1000 + Math.random() * 9000)); }

async function initGame() {
  gamePin = generatePIN();
  document.getElementById('pin-display').textContent = gamePin;

  // QR code via api.qrserver.com
  const playerUrl = `${location.href.replace('host.html', 'index.html')}?pin=${gamePin}`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(playerUrl)}`;
  document.getElementById('qr-wrap').innerHTML =
    `<img src="${qrSrc}" width="120" height="120" alt="QR Code" style="display:block;border-radius:4px;cursor:zoom-in;" id="qr-img-mini" />`;

  // Lightbox
  const qrLightbox = document.getElementById('qr-lightbox');
  const qrLightboxImg = document.getElementById('qr-lightbox-img');
  document.getElementById('qr-img-mini').addEventListener('click', () => {
    qrLightboxImg.src = qrSrc;
    qrLightbox.classList.add('open');
  });
  qrLightbox.addEventListener('click', () => qrLightbox.classList.remove('open'));

  gameRef = database.ref(`games/${gamePin}`);
  await gameRef.remove();
  await gameRef.set({
    status: 'waiting',
    currentQuestion: 0,
    questionTime: QUESTION_TIME,
    pointsPerCorrect: POINTS_PER_CORRECT,
    hideAnswers: HIDE_ANSWERS,
    questions: QUESTIONS,
    players: {}
  });

  showScreen('lobby');
  listenForPlayers();
  listenForReactions();
}

function listenForReactions() {
  gameRef.child('reactions').on('child_added', snap => {
    const emoji = snap.val();
    const el = document.createElement('div');
    el.textContent = emoji;
    el.className = 'floating-emoji';
    el.style.left = (10 + Math.random() * 80) + 'vw';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
    snap.ref.remove(); // Cleanup DB to avoid bloating
  });
}

// ══════════════════════════════════════════════════════════════════════════
//  SCREEN HELPERS
// ══════════════════════════════════════════════════════════════════════════
const allScreenEls = document.querySelectorAll('.screen');
function showScreen(id) {
  allScreenEls.forEach(s => {
    s.classList.remove('active');
    s.style.opacity = '0';
  });
  const el = document.getElementById(`screen-${id}`);
  if (el) {
    el.classList.add('active');
    setTimeout(() => {
      el.style.transition = 'opacity 0.4s ease';
      el.style.opacity = '1';
    }, 20);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ══════════════════════════════════════════════════════════════════════════
//  PLAYER LIST
// ══════════════════════════════════════════════════════════════════════════
let isInitialLoad = true;
function listenForPlayers() {
  isInitialLoad = true;
  gameRef.child('players').on('value', snap => {
    const newPlayers = snap.val() || {};
    const entries = Object.entries(newPlayers);

    if (!isInitialLoad && entries.length > Object.keys(players).length) {
      if (window.playSFX) window.playSFX.join();
    }
    isInitialLoad = false;
    players = newPlayers;

    document.getElementById('player-count').textContent = entries.length;
    document.getElementById('btn-start').disabled = entries.length === 0;

    const list = document.getElementById('player-list');
    list.innerHTML = '';
    entries.forEach(([pid, p]) => {
      const li = document.createElement('li');
      li.innerHTML = `<span class="p-avatar">${getAvatarHTML(p.avatar)}</span> ${p.name}
                      <button class="btn-kick" data-pid="${pid}" title="Expulsar">❌</button>`;
      list.appendChild(li);
    });
  });
}

document.getElementById('player-list').addEventListener('click', e => {
  const btn = e.target.closest('.btn-kick');
  if (btn) {
    const pid = btn.dataset.pid;
    gameRef.child(`players/${pid}`).remove();
  }
});

// ══════════════════════════════════════════════════════════════════════════
//  GAME FLOW
// ══════════════════════════════════════════════════════════════════════════
document.getElementById('btn-start').addEventListener('click', async () => {
  currentQ = 0;
  await gameRef.update({ status: 'question', currentQuestion: 0 });
  showQuestion();
});

async function showQuestion() {
  const q = QUESTIONS[currentQ];
  showScreen('question');

  const resetUpdates = {};
  Object.keys(players).forEach(pid => { resetUpdates[`players/${pid}/answer`] = null; });
  await gameRef.update({ status: 'question', currentQuestion: currentQ, ...resetUpdates });

  document.getElementById('q-counter').textContent = `Pergunta ${currentQ + 1} / ${QUESTIONS.length}`;
  document.getElementById('q-text').textContent = q.text;

  // Build unified answer cards (no green on correct during question)
  const grid = document.getElementById('host-ans-grid');
  grid.innerHTML = '';
  ['A', 'B', 'C', 'D'].forEach(letter => {
    const card = document.createElement('div');
    card.className = 'host-ans-card';
    card.dataset.letter = letter;
    card.id = `hansc-${letter}`;
    card.innerHTML = `
      <div class="host-ans-bar" id="hansbar-${letter}"></div>
      <span class="host-ans-letter">${letter}</span>
      <span class="host-ans-text">${escHtml(q.options[letter])}</span>
      <span class="host-ans-count" id="hanscnt-${letter}">0</span>`;
    grid.appendChild(card);
  });

  // Botão Pular/Encerrar Tempo
  const btnNext = document.getElementById('btn-next');
  const newBtn = btnNext.cloneNode(true);
  btnNext.parentNode.replaceChild(newBtn, btnNext);
  newBtn.textContent = '⏭ Encerrar Tempo / Revelar';
  newBtn.disabled = false;
  newBtn.addEventListener('click', endQuestion);

  listenForAnswers();
  startTimer();
}

// ── Timer ─────────────────────────────────────────────────────────────────
function startTimer() {
  clearInterval(timerInterval);
  timerLeft = QUESTION_TIME;
  updateTimerUI();
  timerInterval = setInterval(() => {
    timerLeft--;
    updateTimerUI();
    if (timerLeft <= 0) { clearInterval(timerInterval); endQuestion(); }
  }, 1000);
}
function updateTimerUI() {
  document.getElementById('timer-label').textContent = `⏱ ${timerLeft}s`;
  document.getElementById('timer-bar').style.width = `${(timerLeft / QUESTION_TIME) * 100}%`;
}

// ── Answer counts (live) ─────────────────────────────────────────────────
function listenForAnswers() {
  if (answerListener) gameRef.child('players').off('value', answerListener);
  answerListener = gameRef.child('players').on('value', snap => {
    const data = snap.val() || {};
    let totalAnswers = 0;
    Object.values(data).forEach(p => {
      if (p.answer) totalAnswers++;
    });
    const counterEl = document.getElementById('q-counter');
    if (counterEl) {
      counterEl.textContent = `Pergunta ${currentQ + 1} / ${QUESTIONS.length} (${totalAnswers} respostas)`;
    }
  });
}

// ── Score on end ──────────────────────────────────────────────────────────
async function endQuestion() {
  clearInterval(timerInterval);
  if (answerListener) gameRef.child('players').off('value', answerListener);

  const q = QUESTIONS[currentQ];
  const snap = await gameRef.child('players').get();
  const data = snap.val() || {};
  const updates = {};
  Object.entries(data).forEach(([pid, p]) => {
    let finalBonus = 0;
    if (p.answer === q.correct) {
      const tr = p.timeRemaining !== undefined ? p.timeRemaining : QUESTION_TIME;
      const ratio = Math.max(0, tr / QUESTION_TIME);
      // 50% for correct + up to 50% speed bonus
      const multiplier = 0.5 + (0.5 * ratio);
      let bonus = Math.floor(POINTS_PER_CORRECT * multiplier);
      if (p.doublePoints) {
        bonus *= 2;
        updates[`players/${pid}/doublePoints`] = null; // consume in db
      }
      const currentStreak = (p.streak || 0) + 1;
      finalBonus = bonus;
      if (currentStreak >= 3) {
        finalBonus += 50; // Streak bonus!
      }
      updates[`players/${pid}/streak`] = currentStreak;
      updates[`players/${pid}/lastEarned`] = finalBonus;
    } else {
      updates[`players/${pid}/streak`] = 0;
      updates[`players/${pid}/lastEarned`] = 0;
    }
    updates[`players/${pid}/score`] = (p.score || 0) + finalBonus;
  });
  await gameRef.update(updates);
  players = (await gameRef.child('players').get()).val() || {};
  
  // ── Revelar na tela do host ──
  const correctCard = document.getElementById(`hansc-${q.correct}`);
  if (correctCard) correctCard.classList.add('is-answer-reveal');

  const totalAnswers = Object.values(data).filter(p => p.answer).length;
  const answersCount = {};
  Object.values(data).forEach(p => {
    if (p.answer) answersCount[p.answer] = (answersCount[p.answer] || 0) + 1;
  });

  ['A', 'B', 'C', 'D'].forEach(letter => {
    const el = document.getElementById(`hanscnt-${letter}`);
    const bar = document.getElementById(`hansbar-${letter}`);
    if (el) {
      el.textContent = String(answersCount[letter] || 0);
      el.classList.add('bump');
    }
    if (bar) {
      const pct = totalAnswers > 0 ? ((answersCount[letter] || 0) / totalAnswers) * 100 : 0;
      bar.style.width = `${pct}%`;
    }

    if (letter !== q.correct) {
      const card = document.getElementById(`hansc-${letter}`);
      if (card) {
        card.style.transition = 'opacity 0.5s';
        card.style.opacity = '0.3';
      }
    }
  });

  await gameRef.update({ status: 'results' }); // Libera o celular dos jogadores para verem se acertaram

  // Transforma o botão em "Ver Placar"
  const btnNext = document.getElementById('btn-next');
  const newBtn = btnNext.cloneNode(true);
  btnNext.parentNode.replaceChild(newBtn, btnNext);
  newBtn.textContent = 'Ver Placar 🏆';
  newBtn.disabled = false;
  newBtn.addEventListener('click', showResults);
}

// ── Results & Final ───────────────────────────────────────────────────────
function showResults() {
  showScreen('results');

  renderScoreboard('scoreboard');
  const isLast = currentQ >= QUESTIONS.length - 1;
  document.getElementById('btn-continue').style.display = isLast ? 'none' : '';
  document.getElementById('btn-end-game').textContent = isLast ? '🏁 Ver Placar Final' : '⏹ Encerrar Jogo';
}

function renderScoreboard(id) {
  const sorted = Object.values(players).sort((a, b) => (b.score || 0) - (a.score || 0));
  const ul = document.getElementById(id);
  ul.innerHTML = '';
  ['🥇', '🥈', '🥉'].concat(Array.from({ length: 97 }, (_, i) => `${i + 4}.`)).slice(0, sorted.length).forEach((medal, i) => {
    const li = document.createElement('li');
    const streakHtml = sorted[i].streak >= 3 ? `<span class="streak-icon" title="${sorted[i].streak} seguidas">🔥</span>` : '';
    li.innerHTML = `<span class="rank">${medal} ${getAvatarHTML(sorted[i].avatar)}</span><span>${sorted[i].name || 'Anônimo'} ${streakHtml}</span><span class="score-badge">${sorted[i].score || 0} pts</span>`;
    ul.appendChild(li);
  });
}

function showFinal() {
  gameRef.update({ status: 'ended' });
  showScreen('final');

  if (window.playSFX) window.playSFX.drumroll();

  const sorted = Object.values(players).sort((a, b) => (b.score || 0) - (a.score || 0));
  const top3 = sorted.slice(0, 3);
  const others = sorted.slice(3);

  // Podium (Top 3) - order: 2nd, 1st, 3rd for visual structure
  const podiumWrap = document.getElementById('podium-wrap');
  podiumWrap.innerHTML = '';

  const placeOrder = [1, 0, 2]; // Index in top3: [2nd, 1st, 3rd place]
  placeOrder.forEach(idx => {
    const p = top3[idx];
    const rank = idx + 1;
    const step = document.createElement('div');
    
    let delayClass = rank === 3 ? 'delay-first' : rank === 2 ? 'delay-second' : 'delay-last';
    step.className = `podium-step p${rank} ${delayClass}`;
    
    if (rank === 1) step.classList.add('spotlight');

    if (p) {
      step.innerHTML = `
        <div class="podium-avatar">${getAvatarHTML(p.avatar)}</div>
        <div class="podium-name" title="${p.name || 'Anônimo'}">${p.name || 'Anônimo'}</div>
        <div class="podium-score">${p.score || 0} pts</div>
        <div class="podium-rank">${rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}</div>
      `;
    } else {
      step.innerHTML = `
        <div class="podium-avatar" style="opacity:0.3">👤</div>
        <div class="podium-name" style="opacity:0.5">---</div>
        <div class="podium-score" style="opacity:0.5">- pts</div>
        <div class="podium-rank">${rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}</div>
      `;
    }
    podiumWrap.appendChild(step);
  });

  setTimeout(() => {
    if (window.playSFX) window.playSFX.tada();
    if (typeof fireConfetti === 'function') fireConfetti();
  }, 2500);

  // Others list
  const ul = document.getElementById('final-scoreboard-others');
  ul.innerHTML = '';
  others.forEach((p, i) => {
    const li = document.createElement('li');
    const streakHtml = p.streak >= 3 ? `<span class="streak-icon" title="${p.streak} seguidas">🔥</span>` : '';
    li.innerHTML = `<span class="rank">${i + 4}. ${getAvatarHTML(p.avatar)}</span><span>${p.name || 'Anônimo'} ${streakHtml}</span><span class="score-badge">${p.score || 0} pts</span>`;
    ul.appendChild(li);
  });

  if (window.confetti) {
    confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
  }
}

document.getElementById('btn-continue').addEventListener('click', () => { currentQ++; showQuestion(); });
document.getElementById('btn-end-game').addEventListener('click', async () => { await gameRef.update({ status: 'ended' }); showFinal(); });
document.getElementById('btn-new-game').addEventListener('click', () => location.reload());
