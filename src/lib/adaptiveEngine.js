// Adaptive testing engine — mirrors i-Ready's adaptive logic
// - Start 1 grade below student's enrolled grade
// - 3 consecutive correct → move up 1 grade (max 3 above enrolled)
// - 3 consecutive incorrect → move down 1 grade (min Kindergarten)
// - Scale score 100–800 derived from the "settled" difficulty level + accuracy

export function createAdaptiveState(gradeLevel, totalQuestions) {
  return {
    currentGrade: gradeLevel,   // start AT enrolled grade
    gradeLevel,          // enrolled grade (0 = K)
    totalQuestions,
    questionsAnswered: 0,
    correctStreak: 0,
    incorrectStreak: 0,
    totalCorrect: 0,
    totalIncorrect: 0,
    responses: [],        // { grade (number), correct, domain }
    usedQuestions: {},    // gradeKey -> Set of indices used
    difficultyHistory: [],// numeric grade after each question
  };
}

export function selectQuestion(state, questionBank) {
  const grade = state.currentGrade;
  const gradeKey = grade === 0 ? 'K' : String(grade);

  // Fallback: find nearest available grade key
  let resolvedKey = gradeKey;
  if (!questionBank[resolvedKey]) {
    const available = Object.keys(questionBank).map(k => k === 'K' ? 0 : parseInt(k));
    const nearest = available.reduce((prev, cur) =>
      Math.abs(cur - grade) < Math.abs(prev - grade) ? cur : prev, available[0]);
    resolvedKey = nearest === 0 ? 'K' : String(nearest);
  }

  const questions = questionBank[resolvedKey];
  if (!state.usedQuestions[resolvedKey]) state.usedQuestions[resolvedKey] = new Set();

  const used = state.usedQuestions[resolvedKey];
  let available = questions.map((_, i) => i).filter(i => !used.has(i));

  if (available.length === 0) {
    // Recycle questions
    state.usedQuestions[resolvedKey] = new Set();
    available = questions.map((_, i) => i);
  }

  const idx = available[Math.floor(Math.random() * available.length)];
  state.usedQuestions[resolvedKey].add(idx);
  return { question: questions[idx], gradeKey: resolvedKey, index: idx };
}

export function processAnswer(state, isCorrect, gradeKey, domain) {
  const gradeNum = gradeKey === 'K' ? 0 : parseInt(gradeKey);
  const newState = {
    ...state,
    questionsAnswered: state.questionsAnswered + 1,
    responses: [...state.responses, { grade: gradeNum, correct: isCorrect, domain }],
    difficultyHistory: [...state.difficultyHistory, state.currentGrade],
    totalCorrect: isCorrect ? state.totalCorrect + 1 : state.totalCorrect,
    totalIncorrect: isCorrect ? state.totalIncorrect : state.totalIncorrect + 1,
    correctStreak: isCorrect ? state.correctStreak + 1 : 0,
    incorrectStreak: isCorrect ? 0 : state.incorrectStreak + 1,
  };

  // Determine next difficulty
  let nextGrade = newState.currentGrade;
  if (newState.correctStreak >= 3) {
    nextGrade = Math.min(8, newState.currentGrade + 1);
    newState.correctStreak = 0;
    newState.incorrectStreak = 0;
  } else if (newState.incorrectStreak >= 3) {
    nextGrade = Math.max(newState.gradeLevel, newState.currentGrade - 1);
    newState.correctStreak = 0;
    newState.incorrectStreak = 0;
  }

  newState.currentGrade = nextGrade;
  return newState;
}

// ─── i-Ready scale score (100–800) ──────────────────────────────────────────
// The real diagnostic converges to a "settled" difficulty level where the student
// gets ~50% correct.  We replicate that by looking at the last 40% of responses
// (the "settled" zone), computing weighted accuracy and the grade level the test
// settled at, then mapping to the published scale bands.
//
// Grade-band midpoints from i-Ready placement tables (mid-year, on-grade):
//   K≈410  1≈450  2≈475  3≈500  4≈525  5≈548  6≈565  7≈580  8≈595
// Width of each band ≈ 25–30 points.

const GRADE_MIDPOINTS = [410, 450, 475, 500, 525, 548, 565, 580, 595];
const BAND_HALF = 22; // ± points around midpoint for the settled band

export function calculateScaleScore(state) {
  const { responses, gradeLevel } = state;
  if (responses.length === 0) return 400;

  // ── 1. Find settled grade (mode of the last 40% of difficulty history) ──
  const tailLen = Math.max(4, Math.floor(state.difficultyHistory.length * 0.4));
  const tail = state.difficultyHistory.slice(-tailLen);
  const freq = {};
  tail.forEach(g => { freq[g] = (freq[g] || 0) + 1; });
  const settledGrade = Number(Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0]);

  // ── 2. Accuracy on questions AT the settled grade ──
  const settledResponses = responses.filter(r => r.grade === settledGrade);
  const settledAcc = settledResponses.length > 0
    ? settledResponses.filter(r => r.correct).length / settledResponses.length
    : 0.5;

  // ── 3. Overall accuracy as a secondary signal ──
  const overallAcc = responses.filter(r => r.correct).length / responses.length;

  // ── 4. Blended accuracy (70% settled, 30% overall) ──
  const blendedAcc = 0.7 * settledAcc + 0.3 * overallAcc;

  // ── 5. Base score from settled grade midpoint ──
  const clampedGrade = Math.max(0, Math.min(8, settledGrade));
  const baseMid = GRADE_MIDPOINTS[clampedGrade];

  // ── 6. Shift score within the band based on accuracy ──
  //   accuracy 0.5  → midpoint (the "expected" level)
  //   accuracy 1.0  → +BAND_HALF (top of band / pushing into next band)
  //   accuracy 0.0  → -BAND_HALF (bottom of band)
  const shift = (blendedAcc - 0.5) * 2 * BAND_HALF;
  let score = baseMid + shift;

  // ── 7. Bonus/penalty for being above/below enrolled grade ──
  const gradeDelta = settledGrade - gradeLevel;
  score += gradeDelta * 8; // small nudge per grade level above/below

  return Math.round(Math.max(100, Math.min(800, score)));
}