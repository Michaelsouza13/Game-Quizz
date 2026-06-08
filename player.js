// ─────────────────────────────────────────────────────────────────────────
//  PLAYER LOGIC  –  player.js
//  Features: avatar, music tracks, secret host button, hide-answers,
//            join validation, game flow, results
// ─────────────────────────────────────────────────────────────────────────

// ── Avatar Helper ─────────────────────────────────────────────────────────
function getAvatarHTML(avatar) {
  if (!avatar) return '🙂';
  if (avatar.toLowerCase().match(/\.(png|jpe?g|gif|webp)$/)) {
    return `<img src="${avatar}" alt="avatar" class="img-avatar" onerror="if(this.parentElement.classList.contains('avatar-opt')){this.parentElement.style.display='none';}else{this.outerHTML='👤';}">`;
  }
  return avatar;
}

// ── Avatars ───────────────────────────────────────────────────────────────
const avatarImages = [];
for (let i = 1; i <= 30; i++) {
  avatarImages.push(`avatar${i}.png`);
}

const AVATARS = [
  '🦊', '🐼', '🐸', '🐯', '🦁', '🐙', '🦄', '🐲', '🐳', '🦋',
  '🐧', '🦝', '🦩', '🐬', '🦀', '🦜', '🐮', '🐺', '🦖', '🐨',
  '🐶', '🐱', '🐭', '🐹', '🐰', '🐻', '🐷', '🐵', '🐔', '🐧',
  ...avatarImages
];
let selectedAvatar = AVATARS[0];

// ── Music tracks ──────────────────────────────────────────────────────────
const MUSIC_TRACKS = [
  { name: "⚡ Energia", file: "music1.mp3" },
  { name: "🌊 Aventura", file: "music2.mp3" },
  { name: "🕵️ Suspense", file: "music3.mp3" },
  { name: "🏆 Vitória", file: "music4.mp3" },
  { name: "🌙 Relaxante", file: "music5.mp3" },
];
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('btn-music');
const trackSel = document.getElementById('music-track-select');
let musicOn = false;

MUSIC_TRACKS.forEach((t, i) => {
  const opt = document.createElement('option');
  opt.value = i; opt.textContent = t.name;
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

// ── Avatar grid ───────────────────────────────────────────────────────────
const avatarGrid = document.getElementById('avatar-grid');
AVATARS.forEach((emoji, i) => {
  const btn = document.createElement('button');
  btn.className = 'avatar-opt' + (i === 0 ? ' selected' : '');
  btn.innerHTML = getAvatarHTML(emoji);
  btn.type = 'button';
  btn.addEventListener('click', () => {
    document.querySelectorAll('.avatar-opt').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedAvatar = emoji;
  });
  avatarGrid.appendChild(btn);
});

// ── Secret host button ─────────────────────────────────────────────────────
const secretZone = document.getElementById('secret-zone');
const secretModal = document.getElementById('secret-modal');
const secretInput = document.getElementById('secret-input');
const secretError = document.getElementById('secret-error');
const secretConfirm = document.getElementById('secret-confirm');
const secretCancel = document.getElementById('secret-cancel');

secretZone.addEventListener('click', () => {
  secretInput.value = '';
  secretError.textContent = '';
  secretModal.classList.add('open');
  setTimeout(() => secretInput.focus(), 100);
});

function checkSecret() {
  if (secretInput.value === '123') {
    location.href = 'host.html';
  } else {
    secretError.textContent = '❌ Senha incorreta.';
    secretInput.value = '';
    secretInput.focus();
  }
}
secretConfirm.addEventListener('click', checkSecret);
secretInput.addEventListener('keydown', e => { if (e.key === 'Enter') checkSecret(); });
secretCancel.addEventListener('click', () => secretModal.classList.remove('open'));

// ── Auto-fill PIN from URL (?pin=XXXX) ───────────────────────────────────
const urlPin = new URLSearchParams(location.search).get('pin');
if (urlPin) document.getElementById('input-pin').value = urlPin;

// ── State ─────────────────────────────────────────────────────────────────
let pin = null;
let playerId = null;
let playerRef = null;
let gameRef = null;
let timerInterval = null;
let timerLeft = 20;
let questionTime = 20;
let currentQIndex = -1;
let hasAnswered = false;
let hideAnswers = false;  // read from Firebase game config

// ── Screen helper ─────────────────────────────────────────────────────────
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(`screen-${name}`);
  if (el) el.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function uniqueId() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }

// ── Join ──────────────────────────────────────────────────────────────────
document.getElementById('btn-join').addEventListener('click', joinGame);
document.getElementById('input-name').addEventListener('keydown', e => { if (e.key === 'Enter') joinGame(); });

async function joinGame() {
  const pinInput = document.getElementById('input-pin').value.trim();
  const nameInput = document.getElementById('input-name').value.trim();
  const errEl = document.getElementById('join-error');
  errEl.textContent = '';

  // Validate PIN
  if (pinInput.length !== 4 || !/^\d{4}$/.test(pinInput)) {
    errEl.textContent = '⚠️ O PIN deve ter exatamente 4 dígitos.';
    return;
  }
  // Validate name (required)
  if (!nameInput) {
    errEl.textContent = '⚠️ O nome é obrigatório.';
    document.getElementById('input-name').focus();
    return;
  }

  const snap = await database.ref(`games/${pinInput}`).get();
  if (!snap.exists()) { errEl.textContent = '❌ PIN inválido. Verifique com o host.'; return; }

  const gameData = snap.val();
  if (gameData.status !== 'waiting') { errEl.textContent = '⏱ O jogo já começou. Aguarde o próximo.'; return; }

  // Prevent duplicate names
  const existingPlayers = gameData.players || {};
  if (Object.values(existingPlayers).some(p => p.name.toLowerCase() === nameInput.toLowerCase())) {
    errEl.textContent = '❌ Esse nome já está em uso na sala. Escolha outro.';
    return;
  }

  // Read host config
  questionTime = gameData.questionTime || 20;
  hideAnswers = gameData.hideAnswers || false;
  timerLeft = questionTime;

  pin = pinInput;
  playerId = uniqueId();
  gameRef = database.ref(`games/${pin}`);
  playerRef = gameRef.child(`players/${playerId}`);

  await playerRef.set({ name: nameInput, avatar: selectedAvatar, score: 0, answer: null, streak: 0, lastEarned: 0 });

  localStorage.setItem('quiz_pin', pin);
  localStorage.setItem('quiz_pid', playerId);
  localStorage.setItem('quiz_name', nameInput);
  localStorage.setItem('quiz_avatar', selectedAvatar);

  document.getElementById('waiting-avatar').innerHTML = getAvatarHTML(selectedAvatar);
  document.getElementById('waiting-name').textContent = `Olá, ${nameInput}! 👋`;
  showScreen('waiting');
  listenForGameState();
}

async function attemptReconnect() {
  const sPin = localStorage.getItem('quiz_pin');
  const sPid = localStorage.getItem('quiz_pid');
  const sName = localStorage.getItem('quiz_name');
  if (!sPin || !sPid || !sName) return;

  const snap = await database.ref(`games/${sPin}`).get();
  if (snap.exists() && snap.val().status !== 'ended') {
    pin = sPin;
    playerId = sPid;
    selectedAvatar = localStorage.getItem('quiz_avatar') || '🙂';
    gameRef = database.ref(`games/${pin}`);
    playerRef = gameRef.child(`players/${playerId}`);

    const pSnap = await playerRef.get();
    if (!pSnap.exists()) {
      await playerRef.set({ name: sName, avatar: selectedAvatar, score: 0, answer: null, streak: 0, lastEarned: 0 });
    }
    
    document.getElementById('input-pin').value = pin;
    document.getElementById('input-name').value = sName;
    document.getElementById('waiting-avatar').innerHTML = getAvatarHTML(selectedAvatar);
    document.getElementById('waiting-name').textContent = `Olá, ${sName}! 👋`;
    showScreen('waiting'); // ✅ FIX: garante que a tela de espera é exibida antes de ouvir o estado
    listenForGameState();
  }
}
attemptReconnect();

// ── Game state listener ───────────────────────────────────────────────────
function listenForGameState() {
  gameRef.on('value', snap => {
    if (!snap.exists()) return;
    const data = snap.val();
    questionTime = data.questionTime || questionTime;
    hideAnswers = data.hideAnswers || false;

    switch (data.status) {
      case 'waiting': showScreen('waiting'); break;
      case 'question':
        if (data.currentQuestion !== currentQIndex) {
          currentQIndex = data.currentQuestion;
          hasAnswered = false;
          window.playerLastAnswer = null;
          window.currentQuestionData = data.questions[currentQIndex];

          const powerContainer = document.getElementById('powerups-container');
          if (powerContainer) powerContainer.style.display = 'flex';

          if (!window.usedFiftyFifty) document.getElementById('btn-powerup-5050').disabled = false;
          if (!window.usedDoublePoints) document.getElementById('btn-powerup-2x').disabled = false;

          showQuestion(data.questions[currentQIndex]);
        }
        break;
      case 'results':
        clearInterval(timerInterval);
        const pc = document.getElementById('powerups-container');
        if (pc) pc.style.display = 'none';

        // Correct answer reveal animation
        if (data.questions && data.currentQuestion !== undefined) {
          const q = data.questions[data.currentQuestion];
          if (q && q.correct) {
            const correctBtn = document.getElementById(`btn-${q.correct.toLowerCase()}`);
            if (correctBtn) correctBtn.classList.add('is-answer-reveal');

            // SFX and Vibration
            if (window.playerLastAnswer) {
              if (window.playerLastAnswer === q.correct) {
                if (window.playSFX) window.playSFX.correct();
                if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
              } else {
                if (window.playSFX) window.playSFX.wrong();
                if (navigator.vibrate) navigator.vibrate([200]);
              }
              window.playerLastAnswer = null;
            }
          }

          const explBox = document.getElementById('p-explanation-box');
          if (explBox) {
            if (q.explanation && q.explanation.trim() !== '') {
              document.getElementById('p-explanation-text').textContent = q.explanation;
              explBox.style.display = 'block';
            } else {
              explBox.style.display = 'none';
            }
          }

          const me = data.players[playerId];
          if (me && me.lastEarned > 0) {
            showEarnedAnimation(me.lastEarned);
          }
        }
        showResultsScreen(data.players);
        break;
      case 'ended':
        clearInterval(timerInterval);
        showFinalScreen(data.players);
        break;
    }
  });
}

// ── Show Question ─────────────────────────────────────────────────────────
function showQuestion(q) {
  showScreen('question');
  document.getElementById('p-q-text').textContent = q.text;

  // Respect hideAnswers flag
  ['A', 'B', 'C', 'D'].forEach(letter => {
    document.getElementById(`opt-${letter.toLowerCase()}-text`).textContent =
      hideAnswers ? '' : q.options[letter];
  });

  document.querySelectorAll('.ans-btn').forEach(btn => {
    btn.disabled = false;
    btn.style.opacity = '1';
    btn.classList.remove('selected', 'is-answer-reveal');
  });
  startTimer();
}

// ── Timer ─────────────────────────────────────────────────────────────────
function startTimer() {
  clearInterval(timerInterval);
  timerLeft = questionTime;
  updateTimerUI();
  timerInterval = setInterval(() => {
    timerLeft--;
    updateTimerUI();
    if (timerLeft <= 0) { clearInterval(timerInterval); if (!hasAnswered) lockButtons(); }
  }, 1000);
}
function updateTimerUI() {
  document.getElementById('p-timer-label').textContent = `⏱ ${timerLeft}s`;
  document.getElementById('p-timer-bar').style.width = `${(timerLeft / questionTime) * 100}%`;
}

// ── Answer ────────────────────────────────────────────────────────────────
document.querySelectorAll('.ans-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (hasAnswered) return;
    const choice = btn.dataset.ans;
    hasAnswered = true;
    window.playerLastAnswer = choice;
    document.querySelectorAll('.ans-btn').forEach(b => b.disabled = true);
    btn.classList.add('selected');

    const pc = document.getElementById('powerups-container');
    if (pc) pc.style.display = 'none';

    // payload
    const payload = { answer: choice, timeRemaining: timerLeft };
    if (window.doubleNextRound) {
      payload.doublePoints = true;
      window.doubleNextRound = false; // consume it
      const dpBtn = document.getElementById('btn-powerup-2x');
      if (dpBtn) dpBtn.disabled = true;
    }

    playerRef.update(payload);
    clearInterval(timerInterval);
    document.getElementById('feedback-icon').textContent = '✅';
    document.getElementById('feedback-text').textContent = `Você respondeu: ${choice}`;
    showScreen('answered');
  });
});
function lockButtons() {
  document.querySelectorAll('.ans-btn').forEach(b => b.disabled = true);
  const pc = document.getElementById('powerups-container');
  if (pc) pc.style.display = 'none';
}

// ── Power-ups ─────────────────────────────────────────────────────────────
window.usedFiftyFifty = false;
window.usedDoublePoints = false;
window.doubleNextRound = false;

document.getElementById('btn-powerup-5050').addEventListener('click', () => {
  if (window.usedFiftyFifty || hasAnswered || !window.currentQuestionData) return;
  window.usedFiftyFifty = true;
  document.getElementById('btn-powerup-5050').disabled = true;

  const correct = window.currentQuestionData.correct;
  const letters = ['A', 'B', 'C', 'D'];
  const wrongLetters = letters.filter(l => l !== correct);

  wrongLetters.sort(() => Math.random() - 0.5);
  const toHide = wrongLetters.slice(0, 2);

  toHide.forEach(l => {
    const btn = document.getElementById(`btn-${l.toLowerCase()}`);
    if (btn) {
      btn.disabled = true;
      btn.style.opacity = '0.2';
    }
  });
});

document.getElementById('btn-powerup-2x').addEventListener('click', () => {
  if (window.usedDoublePoints || hasAnswered) return;
  window.usedDoublePoints = true;
  window.doubleNextRound = true;
  const btn = document.getElementById('btn-powerup-2x');
  btn.disabled = true;
  btn.style.border = '2px solid #fbbf24';
});

// ── Results ───────────────────────────────────────────────────────────────
function showResultsScreen(players) {
  const myData = players && players[playerId];
  const myScore = myData ? (myData.score || 0) : 0;
  const sorted = Object.values(players || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
  const rank = sorted.findIndex(p => p.score === myScore) + 1;
  document.getElementById('p-score').textContent = myScore;
  document.getElementById('p-rank-text').textContent = `Você está em ${rank}º lugar entre ${sorted.length} jogadores`;
  showScreen('results');
}

// ── Final ─────────────────────────────────────────────────────────────────
function showFinalScreen(players) {
  const myData = players && players[playerId];
  const myScore = myData ? (myData.score || 0) : 0;
  document.getElementById('p-final-score').textContent = myScore;

  const sorted = Object.values(players || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
  const ul = document.getElementById('p-final-scoreboard');
  ul.innerHTML = '';
  const medals = ['🥇', '🥈', '🥉'];
  sorted.forEach((p, i) => {
    const li = document.createElement('li');
    const isMe = myData && p.name === myData.name;
    li.innerHTML = `
      <span class="rank">${medals[i] || (i + 1) + '.'} ${getAvatarHTML(p.avatar)}</span>
      <span>${p.name}${isMe ? ' <strong>(Você)</strong>' : ''}</span>
      <span class="score-badge">${p.score || 0} pts</span>`;
    ul.appendChild(li);
  });
  showScreen('final');
}

function showEarnedAnimation(points) {
  const el = document.createElement('div');
  el.className = 'points-anim';
  el.textContent = `+${points} pts!`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

document.querySelectorAll('.btn-react').forEach(btn => {
  btn.addEventListener('click', () => {
    if (gameRef) {
      gameRef.child('reactions').push(btn.dataset.emoji);
    }
  });
});