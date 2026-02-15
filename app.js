// מצב לימוד: he-to-ar או ar-to-he
let currentMode = 'he-to-ar';
let currentCategory = 'greetings';
let currentWords = [];
let currentIndex = 0;
let correctCount = 0;
let answered = false;

// אלמנטים
const modeSelection = document.getElementById('modeSelection');
const gameContainer = document.getElementById('gameContainer');
const categoryButtons = document.getElementById('categoryButtons');
const startBtn = document.getElementById('startBtn');
const wordDisplay = document.getElementById('wordDisplay');
const wordEmoji = document.getElementById('wordEmoji');
const sourceWord = document.getElementById('sourceWord');
const speakBtn = document.getElementById('speakBtn');
const optionsGrid = document.getElementById('optionsGrid');
const feedback = document.getElementById('feedback');
const feedbackText = document.getElementById('feedbackText');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const scoreDisplay = document.getElementById('scoreDisplay');
const correctCountEl = document.getElementById('correctCount');
const totalCountEl = document.getElementById('totalCount');
const restartBtn = document.getElementById('restartBtn');

// אתחול קטגוריות
function initCategories() {
  categoryButtons.innerHTML = '';
  for (const [key, cat] of Object.entries(VOCABULARY)) {
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    btn.textContent = cat.name;
    btn.dataset.category = key;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = key;
    });
    categoryButtons.appendChild(btn);
  }
  categoryButtons.querySelector('.category-btn').classList.add('active');
}

// בחירת מצב
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMode = btn.dataset.mode;
  });
});

// התחל משחק
startBtn.addEventListener('click', startGame);

const QUESTIONS_PER_SESSION = 10;

function startGame() {
  const cat = VOCABULARY[currentCategory];
  const allCategoryWords = [...cat.words];
  const shuffled = allCategoryWords.sort(() => Math.random() - 0.5);
  currentWords = shuffled.slice(0, QUESTIONS_PER_SESSION);
  currentIndex = 0;
  correctCount = 0;
  answered = false;

  modeSelection.classList.add('hidden');
  gameContainer.classList.remove('hidden');
  scoreDisplay.classList.add('hidden');
  feedback.classList.add('hidden');
  document.querySelector('.card-container').style.display = 'block';

  showQuestion();
}

function showQuestion() {
  if (currentIndex >= currentWords.length) {
    showScore();
    return;
  }

  const word = currentWords[currentIndex];
  const isHeToAr = currentMode === 'he-to-ar';

  // הצגת תמונה/אימוג'י ליד המילה
  wordEmoji.textContent = word.emoji || '📝';
  sourceWord.textContent = isHeToAr ? word.he : word.ar;
  sourceWord.className = 'word ' + (isHeToAr ? 'hebrew' : 'arabic');
  sourceWord.lang = isHeToAr ? 'he' : 'ar';
  sourceWord.dir = isHeToAr ? 'rtl' : 'rtl';

  // כפתור השמעה - משמיע את המילה בערבית (תמיד רלוונטי)
  speakBtn.style.visibility = 'visible';
  speakBtn.onclick = () => speakArabic(word.ar);

  // יצירת אפשרויות (לפחות 3 אפשרויות שגויות - מהקטגוריה המלאה)
  const correctAnswer = isHeToAr ? word.ar : word.he;
  const allCategoryWords = VOCABULARY[currentCategory].words;
  const wrongCandidates = allCategoryWords
    .filter(w => (isHeToAr ? w.ar : w.he) !== correctAnswer)
    .map(w => (isHeToAr ? w.ar : w.he));
  const uniqueWrong = [...new Set(wrongCandidates)];
  const wrongOptions = uniqueWrong
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const options = [correctAnswer, ...wrongOptions].sort(() => Math.random() - 0.5);

  // מפה של טקסט->אימוג'י (להצגה באפשרויות)
  const textToEmoji = {};
  allCategoryWords.forEach(w => {
    textToEmoji[isHeToAr ? w.ar : w.he] = w.emoji || '📝';
  });

  optionsGrid.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    const emoji = textToEmoji[opt];
    btn.innerHTML = emoji ? `<span class="option-emoji">${emoji}</span><span class="option-text">${opt}</span>` : opt;
    btn.lang = isHeToAr ? 'ar' : 'he';
    btn.dir = 'rtl';
    btn.dataset.value = opt;
    btn.addEventListener('click', () => handleAnswer(opt, correctAnswer, btn));
    optionsGrid.appendChild(btn);
  });

  // עדכון התקדמות
  const progress = ((currentIndex) / currentWords.length) * 100;
  progressFill.style.width = progress + '%';
  progressText.textContent = `${currentIndex + 1} / ${currentWords.length}`;

  answered = false;
}

function handleAnswer(selected, correct, btnEl) {
  if (answered) return;
  answered = true;

  const isCorrect = selected === correct;
  if (isCorrect) correctCount++;

  // הדגשת התשובה
  document.querySelectorAll('.option-btn').forEach(b => {
    b.disabled = true;
    const btnValue = b.dataset.value || b.textContent.trim();
    if (btnValue === correct) {
      b.classList.add('correct');
    }
    if (b === btnEl && !isCorrect) {
      b.classList.add('wrong');
    }
  });

  feedback.classList.remove('hidden');
  feedbackText.textContent = isCorrect ? '✓ מעולה!' : `✗ התשובה הנכונה: ${correct}`;
  feedback.className = 'feedback ' + (isCorrect ? 'correct' : 'wrong');
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  showQuestion();
});

function showScore() {
  document.querySelector('.card-container').style.display = 'none';
  scoreDisplay.classList.remove('hidden');
  correctCountEl.textContent = correctCount;
  totalCountEl.textContent = currentWords.length;
}

restartBtn.addEventListener('click', () => {
  scoreDisplay.classList.add('hidden');
  document.querySelector('.card-container').style.display = 'block';
  gameContainer.classList.add('hidden');
  modeSelection.classList.remove('hidden');
});

// טקסט לדיבור בערבית
function speakArabic(arabicText) {
  if (!('speechSynthesis' in window)) {
    alert('הדפדפן שלך לא תומך בהקראה');
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(arabicText);
  utterance.lang = 'ar-SA';
  utterance.rate = 0.9;
  utterance.pitch = 1;

  const voices = speechSynthesis.getVoices().filter(v => v.lang.startsWith('ar'));
  if (voices.length > 0) {
    utterance.voice = voices[0];
  }

  speechSynthesis.speak(utterance);
}

// טעינת קולות בערבית (נדרש בחלק מהדפדפנים)
if ('speechSynthesis' in window) {
  speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
}

initCategories();
