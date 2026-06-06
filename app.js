// app.js – Interactive logic for Victoria's Study App

// ============================================================
// STATE
// ============================================================
let currentUnit = null;
let currentLesson = null;
let currentTab = 'learn';
let currentCardIndex = 0;
let cardFlipped = false;

// Quiz state
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizMode = 'lesson'; // 'lesson' or 'all'
let completedLessons = new Set(JSON.parse(localStorage.getItem('vicky_completed') || '[]'));

// ============================================================
// PROGRESS
// ============================================================
function saveProgress() {
  localStorage.setItem('vicky_completed', JSON.stringify([...completedLessons]));
  updateHomeProgress();
}

function updateHomeProgress() {
  const total = UNITS.reduce((sum, u) => sum + u.lessons.length, 0);
  const done = completedLessons.size;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const bar = document.getElementById('global-progress-bar');
  const txt = document.getElementById('global-progress-text');
  if (bar) bar.style.width = pct + '%';
  if (txt) txt.textContent = pct + '%';
}

// ============================================================
// SCREENS
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goHome() {
  showScreen('screen-home');
  updateHomeProgress();
}

// ============================================================
// HOME → UNIT
// ============================================================
function openUnit(unitId) {
  currentUnit = UNITS.find(u => u.id === unitId);
  document.getElementById('unit-header-title').textContent = currentUnit.emoji + ' ' + currentUnit.title;
  document.getElementById('unit-header').style.background = `linear-gradient(135deg, #1e1b4b, ${currentUnit.color})`;
  renderLessons();
  showScreen('screen-unit');
}

function renderLessons() {
  const list = document.getElementById('lessons-list');
  list.innerHTML = '';
  currentUnit.lessons.forEach((lesson, i) => {
    const done = completedLessons.has(lesson.id);
    const card = document.createElement('div');
    card.className = `lesson-card unit${currentUnit.id}${done ? ' completed' : ''}`;
    card.innerHTML = `
      <div class="lesson-emoji">${lesson.emoji}</div>
      <div class="lesson-info">
        <div class="lesson-number">Lección ${i + 1}</div>
        <div class="lesson-title">${lesson.title}</div>
        <div class="lesson-desc">${lesson.desc}</div>
      </div>
      <div class="lesson-badge">${done ? '✅' : '›'}</div>
    `;
    card.onclick = () => openLesson(lesson);
    list.appendChild(card);
  });
}

// ============================================================
// LESSON SCREEN
// ============================================================
function openLesson(lesson) {
  currentLesson = lesson;
  document.getElementById('lesson-header-title').textContent = lesson.emoji + ' ' + lesson.title;
  document.getElementById('lesson-back-btn').onclick = () => {
    renderLessons(); // refresh badges
    showScreen('screen-unit');
  };

  // Reset tabs
  switchTab('learn');
  renderLearnTab();
  renderCardsTab();
  renderQuizTab();

  showScreen('screen-lesson');
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.getElementById('tab-content-' + tab).classList.add('active');
}

// ---- LEARN TAB ----
function renderLearnTab() {
  const container = document.getElementById('learn-content');
  container.innerHTML = '';

  currentLesson.learn.forEach(section => {
    const card = document.createElement('div');
    card.className = 'concept-card';

    let bodyHTML = section.content || '';

    // Partes/items list
    if (section.partes) {
      bodyHTML += '<div style="display:flex;flex-direction:column;gap:0.7rem;margin-top:0.7rem;">';
      section.partes.forEach(p => {
        bodyHTML += `
          <div style="background:${p.color}18;border-left:4px solid ${p.color};border-radius:10px;padding:0.7rem 0.9rem;">
            <div style="font-weight:800;font-size:0.85rem;color:${p.color};margin-bottom:0.25rem;">${p.icon} ${p.name}</div>
            <div style="font-size:0.85rem;color:#374151;line-height:1.5;">${p.desc}</div>
          </div>`;
      });
      bodyHTML += '</div>';
    }

    // Tags
    if (section.tags) {
      bodyHTML += '<div class="tag-list" style="margin-top:0.7rem;">';
      section.tags.forEach(t => {
        bodyHTML += `<div style="margin-bottom:0.5rem;width:100%;background:#f9fafb;border-radius:10px;padding:0.6rem 0.9rem;border-left:4px solid var(--${t.type === 'purple' ? 'purple' : t.type === 'pink' ? 'pink' : t.type === 'teal' ? 'teal' : t.type === 'blue' ? 'blue' : 'amber'})">
          <div style="font-weight:800;font-size:0.85rem;color:var(--${t.type === 'purple' ? 'purple' : t.type === 'pink' ? 'pink' : t.type === 'teal' ? 'teal' : t.type === 'blue' ? 'blue' : 'amber'})">${t.label}</div>
          <div style="font-size:0.82rem;color:#6b7280">${t.desc}</div>
        </div>`;
      });
      bodyHTML += '</div>';
    }

    // Ejemplos de indigenismos
    if (section.ejemplos) {
      bodyHTML += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;margin-top:0.7rem;">';
      section.ejemplos.forEach(e => {
        bodyHTML += `
          <div style="background:#f5f3ff;border-radius:10px;padding:0.6rem 0.8rem;text-align:center;">
            <div style="font-size:1.6rem;">${e.emoji}</div>
            <div style="font-weight:900;font-size:0.9rem;color:#5b21b6;">${e.esp}</div>
            <div style="font-size:0.72rem;color:#7c3aed;margin-top:0.1rem;">${e.origen}</div>
          </div>`;
      });
      bodyHTML += '</div>';
    }

    // Acento Diacrítico table
    if (section.diacriticos) {
      bodyHTML += `<div style="margin-top:0.7rem;display:flex;flex-direction:column;gap:0.5rem;">`;
      section.diacriticos.forEach(d => {
        bodyHTML += `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
            <div style="background:#ede9fe;border-radius:10px;padding:0.6rem 0.8rem;text-align:center;">
              <div style="font-size:1.5rem;font-weight:900;color:#5b21b6;">${d.conTilde}</div>
              <div style="font-size:0.72rem;color:#7c3aed;font-weight:700;">${d.conDef}</div>
            </div>
            <div style="background:#f0fdf4;border-radius:10px;padding:0.6rem 0.8rem;text-align:center;">
              <div style="font-size:1.5rem;font-weight:900;color:#15803d;">${d.sinTilde}</div>
              <div style="font-size:0.72rem;color:#16a34a;font-weight:700;">${d.sinDef}</div>
            </div>
          </div>`;
      });
      bodyHTML += `</div>`;
    }

    // Info box
    if (section.infoBox) {
      bodyHTML += `<div class="info-box" style="margin-top:0.8rem;">${section.infoBox}</div>`;
    }

    // Extra note
    if (section.extra) {
      bodyHTML += `<div class="example-box" style="margin-top:0.8rem;"><strong>📌 Nota:</strong> ${section.extra}</div>`;
    }

    card.innerHTML = `
      <div class="concept-card-header" style="background:${section.color};">
        <span>${section.emoji}</span>
        <span>${section.title}</span>
      </div>
      <div class="concept-card-body">${bodyHTML}</div>
    `;
    container.appendChild(card);
  });
}

// ---- CARDS TAB ----
function renderCardsTab() {
  currentCardIndex = 0;
  cardFlipped = false;
  updateCard();
}

function updateCard() {
  const cards = currentLesson.cards;
  const counter = document.getElementById('card-counter');
  const front = document.getElementById('card-front');
  const back = document.getElementById('card-back');
  const inner = document.getElementById('flashcard-inner');

  counter.textContent = `Tarjeta ${currentCardIndex + 1} de ${cards.length}`;
  const card = cards[currentCardIndex];
  front.innerHTML = `<div class="card-label">❓ Pregunta</div><div class="card-q">${card.q}</div>`;
  back.innerHTML = `<div class="card-label">✅ Respuesta</div><div class="card-a">${card.a}</div>`;

  // Reset flip
  inner.classList.remove('flipped');
  cardFlipped = false;

  document.getElementById('card-prev').disabled = currentCardIndex === 0;
  document.getElementById('card-next').disabled = currentCardIndex === cards.length - 1;
}

function flipCard() {
  const inner = document.getElementById('flashcard-inner');
  cardFlipped = !cardFlipped;
  if (cardFlipped) inner.classList.add('flipped');
  else inner.classList.remove('flipped');
}

function nextCard() {
  if (currentCardIndex < currentLesson.cards.length - 1) {
    currentCardIndex++;
    updateCard();
  }
}

function prevCard() {
  if (currentCardIndex > 0) {
    currentCardIndex--;
    updateCard();
  }
}

// ---- QUIZ TAB (lesson) ----
function renderQuizTab() {
  quizMode = 'lesson';
  quizQuestions = shuffle([...currentLesson.quiz]);
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  renderQuizQuestion(document.getElementById('quiz-area'));
}

function renderQuizQuestion(container) {
  if (quizIndex >= quizQuestions.length) {
    if (quizMode === 'all') showAllResults();
    else showLessonResults(container);
    return;
  }
  const q = quizQuestions[quizIndex];
  const pct = Math.round((quizIndex / quizQuestions.length) * 100);
  const letters = ['A', 'B', 'C', 'D'];

  container.innerHTML = `
    <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <div class="quiz-q-num">Pregunta ${quizIndex + 1} de ${quizQuestions.length}</div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options" id="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-option" onclick="selectOption(${i})" id="opt-${i}">
          <span class="option-letter">${letters[i]}</span>
          ${opt}
        </button>
      `).join('')}
    </div>
    <div id="quiz-feedback"></div>
  `;
}

function selectOption(i) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q = quizQuestions[quizIndex];
  const options = document.querySelectorAll('.quiz-option');
  options.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) btn.classList.add('correct');
    else if (idx === i && i !== q.correct) btn.classList.add('wrong');
  });

  const correct = i === q.correct;
  if (correct) quizScore++;

  const feedback = document.getElementById('quiz-feedback');
  feedback.className = `quiz-feedback ${correct ? 'correct' : 'wrong'}`;
  feedback.innerHTML = `${correct ? '🎉 ¡Correcto!' : '❌ Incorrecto'} ${q.exp}`;

  // Next button
  feedback.innerHTML += `<button class="btn-next-q" onclick="nextQuestion()">
    ${quizIndex + 1 < quizQuestions.length ? 'Siguiente pregunta ▶' : '🏆 Ver resultados'}
  </button>`;
}

function nextQuestion() {
  quizIndex++;
  quizAnswered = false;
  if (quizMode === 'all') {
    const container = document.getElementById('quiz-all-area');
    if (quizIndex >= quizQuestions.length) {
      showAllResults();
      return;
    }
    renderQuizQuestion(container);
  } else {
    const container = document.getElementById('quiz-area');
    renderQuizQuestion(container);
  }
}

function showLessonResults(container) {
  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '😊' : '💪';
  const msg = pct >= 80
    ? '¡Excelente trabajo, Victoria! Estás lista para el examen. 🌟'
    : pct >= 60
    ? '¡Buen intento! Repasa un poco más y lo lograrás. 📚'
    : '¡No te rindas! Repasa las tarjetas y vuelve a intentarlo. 💖';

  if (pct >= 70) {
    completedLessons.add(currentLesson.id);
    saveProgress();
    if (pct === 100) launchConfetti();
  }

  container.innerHTML = `
    <div style="text-align:center;padding:1.5rem 0;">
      <div style="font-size:3.5rem;margin-bottom:0.5rem;">${emoji}</div>
      <div style="font-family:'Baloo 2',cursive;font-size:1.6rem;font-weight:800;color:#1e1b4b;margin-bottom:0.3rem;">
        ${quizScore} / ${quizQuestions.length} correctas
      </div>
      <div style="font-size:2rem;font-weight:900;color:${pct >= 70 ? '#16a34a' : '#dc2626'};margin-bottom:0.8rem;">${pct}%</div>
      <div style="background:#f3f4f6;border-radius:12px;padding:0.9rem;font-size:0.92rem;color:#374151;margin-bottom:1.2rem;">${msg}</div>
      <button class="btn-mega" style="background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;box-shadow:0 6px 20px rgba(124,58,237,0.4)" onclick="renderQuizTab()">🔄 Intentar de nuevo</button>
    </div>
  `;
}

// ============================================================
// ALL QUIZ (General)
// ============================================================
function startAllQuiz() {
  quizMode = 'all';
  quizQuestions = getAllQuizQuestions().slice(0, 20); // max 20 questions
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  renderQuizQuestion(document.getElementById('quiz-all-area'));
  showScreen('screen-quiz-all');
}


function showAllResults() {
  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '😊' : '💪';
  const msg = pct >= 80
    ? '¡Eres una campeona, Victoria! ¡El examen lo vas a pasar con 10! 🌟'
    : pct >= 60
    ? '¡Vas muy bien! Un poco más de repaso y lo dominas. 📚'
    : '¡Sigue practicando! Cada intento te hace más lista. 💖';

  if (pct >= 80) launchConfetti();

  document.getElementById('quiz-all-area').innerHTML = `
    <div style="text-align:center;padding:1.5rem 0;">
      <div style="font-size:3.5rem;margin-bottom:0.5rem;">${emoji}</div>
      <div style="font-family:'Baloo 2',cursive;font-size:1.6rem;font-weight:800;color:#1e1b4b;margin-bottom:0.3rem;">
        ${quizScore} / ${quizQuestions.length} correctas
      </div>
      <div style="font-size:2rem;font-weight:900;color:${pct >= 70 ? '#16a34a' : '#dc2626'};margin-bottom:0.8rem;">${pct}%</div>
      <div style="background:#f3f4f6;border-radius:12px;padding:0.9rem;font-size:0.92rem;color:#374151;margin-bottom:1.2rem;">${msg}</div>
      <div style="display:flex;flex-direction:column;gap:0.8rem;">
        <button class="btn-mega" onclick="startAllQuiz()">🔄 Intentar de nuevo</button>
        <button class="btn-mega" style="background:linear-gradient(135deg,#0d9488,#5eead4);color:#1e1b4b;box-shadow:0 6px 20px rgba(13,148,136,0.4);" onclick="goHome()">🏠 Inicio</button>
      </div>
    </div>
  `;
}

// ============================================================
// CONFETTI
// ============================================================
function launchConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';
  const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#16a34a', '#2563eb', '#fcd34d', '#5eead4'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${Math.random() * 10 + 6}px;
      height: ${Math.random() * 10 + 6}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation-duration: ${Math.random() * 2 + 2}s;
      animation-delay: ${Math.random() * 1}s;
    `;
    container.appendChild(piece);
  }
  setTimeout(() => container.innerHTML = '', 4000);
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  updateHomeProgress();
});
