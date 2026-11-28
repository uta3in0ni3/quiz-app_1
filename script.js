// 問題データ（answer は choices の正解インデックス。0始まり）
const questions = [
  {
    question: "日本で一番高い山はどれ？",
    choices: ["北岳", "富士山", "奥穂高岳", "槍ヶ岳"],
    answer: 1,
    explanation: "富士山の標高は3,776mで、日本一高い山です。"
  },
  {
    question: "太陽系で一番大きい惑星はどれ？",
    choices: ["土星", "地球", "木星", "海王星"],
    answer: 2,
    explanation: "木星は太陽系最大の惑星で、直径は地球の約11倍あります。"
  },
  {
    question: "光の三原色に含まれない色はどれ？",
    choices: ["赤", "緑", "青", "黄"],
    answer: 3,
    explanation: "光の三原色は赤・緑・青（RGB）です。黄は色の三原色（シアン・マゼンタ・イエロー）に含まれます。"
  },
  {
    question: "エジプトの首都はどこ？",
    choices: ["カイロ", "アレクサンドリア", "ルクソール", "ギザ"],
    answer: 0,
    explanation: "エジプトの首都はカイロです。ギザのピラミッドはカイロ近郊にあります。"
  },
  {
    question: "「1ダース」は何個？",
    choices: ["10個", "12個", "20個", "24個"],
    answer: 1,
    explanation: "1ダースは12個です。12ダース（144個）は「1グロス」と呼ばれます。"
  },
  {
    question: "日本の都道府県はいくつある？",
    choices: ["43", "45", "47", "50"],
    answer: 2,
    explanation: "日本の都道府県は1都1道2府43県で、合計47です。"
  },
  {
    question: "水を化学式で表すとどれ？",
    choices: ["CO2", "H2O", "O2", "NaCl"],
    answer: 1,
    explanation: "水は水素原子2個と酸素原子1個からできているのでH2Oです。CO2は二酸化炭素、NaClは塩化ナトリウム（食塩）です。"
  }
];

// 画面要素
const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const startBtn = document.querySelector("#start-btn");
const nextBtn = document.querySelector("#next-btn");
const retryBtn = document.querySelector("#retry-btn");
const progressText = document.querySelector("#progress-text");
const progressFill = document.querySelector("#progress-fill");
const questionText = document.querySelector("#question-text");
const choicesEl = document.querySelector("#choices");
const feedbackEl = document.querySelector("#feedback");
const feedbackResult = document.querySelector("#feedback-result");
const feedbackExplanation = document.querySelector("#feedback-explanation");
const scoreText = document.querySelector("#score-text");
const scoreMessage = document.querySelector("#score-message");

// ゲームの状態
const state = {
  order: [],   // 出題順（questions のインデックス）
  current: 0,  // 何問目か（0始まり）
  score: 0     // 正解数
};

// 配列をシャッフルした新しい配列を返す
function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// 指定した画面だけを表示する
function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((el) => {
    el.classList.toggle("hidden", el !== screen);
  });
}

// クイズを開始する
function startQuiz() {
  state.order = shuffle(questions.map((_, index) => index));
  state.current = 0;
  state.score = 0;
  showScreen(quizScreen);
  renderQuestion();
}

// 現在の問題を表示する
function renderQuestion() {
  const q = questions[state.order[state.current]];
  const total = questions.length;

  progressText.textContent = `第${state.current + 1}問 / ${total}問`;
  progressFill.style.width = `${(state.current / total) * 100}%`;
  questionText.textContent = q.question;

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => selectAnswer(index));
    choicesEl.appendChild(btn);
  });

  feedbackEl.classList.add("hidden");
  nextBtn.classList.add("hidden");
}

// 回答を判定してフィードバックを表示する
function selectAnswer(selected) {
  const q = questions[state.order[state.current]];
  const buttons = choicesEl.querySelectorAll(".choice-btn");
  const isCorrect = selected === q.answer;

  // 回答後は選択できないようにし、正解と誤答に色を付ける
  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.answer) {
      btn.classList.add("correct");
    } else if (index === selected) {
      btn.classList.add("wrong");
    }
  });

  if (isCorrect) {
    state.score++;
    feedbackResult.textContent = "⭕ 正解！";
  } else {
    feedbackResult.textContent = `❌ 不正解… 正解は「${q.choices[q.answer]}」`;
  }
  feedbackResult.className = `feedback-result ${isCorrect ? "correct" : "wrong"}`;
  feedbackExplanation.textContent = q.explanation;
  feedbackEl.classList.remove("hidden");

  const isLast = state.current === questions.length - 1;
  nextBtn.textContent = isLast ? "結果を見る" : "次の問題へ";
  nextBtn.classList.remove("hidden");
  progressFill.style.width = `${((state.current + 1) / questions.length) * 100}%`;
}

// 次の問題へ進む（最後なら結果画面へ）
function goNext() {
  state.current++;
  if (state.current < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

// 結果を表示する
function showResult() {
  const total = questions.length;
  scoreText.textContent = `${total}問中 ${state.score}問正解`;

  let message;
  if (state.score === total) {
    message = "全問正解！素晴らしい！";
  } else if (state.score >= total - 2) {
    message = "よくできました！あと少しで満点です。";
  } else {
    message = "もう一度挑戦してみましょう！";
  }
  scoreMessage.textContent = message;

  showScreen(resultScreen);
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", goNext);
retryBtn.addEventListener("click", startQuiz);
