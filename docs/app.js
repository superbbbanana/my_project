(function () {
  'use strict';

// 获取大题库和章节选择框
const bankSelect = document.getElementById('bank-select');
const chapterSelect = document.getElementById('chapter-select');

// 获取默认大题库
const initialBank = bankSelect.value;
const initialConfig = window.BANK_CONFIG[initialBank];

// 初始化章节选项
chapterSelect.innerHTML = '';

initialConfig.chapters.forEach(chapter => {
  const option = document.createElement('option');
  option.value = chapter.key;
  option.textContent = chapter.name;
  chapterSelect.appendChild(option);
});

// 当前选中的题库（实际题库 key）
let currentBank = chapterSelect.value;

// 当前题库的数据
let QUESTIONS = window.QUESTION_BANKS?.[currentBank] || [];

// 根据题库名称生成对应的存储 Key
function getStorageKey(bankName) {
  return bankName === 'express'
      ? 'networkSecurityQuiz.progress.v1'
      : `quiz.progress.${bankName}.v1`;
}

// 当前题库对应的进度存储 Key
let STORAGE_KEY = getStorageKey(currentBank);

  const $ = (id) => document.getElementById(id);
  const el = {
    total: $('total-count'), 
    current: $('current-count'),
    answered: $('answered-count'), 
    correct: $('correct-count'), 
    accuracy: $('accuracy-count'),
    submitMulti: $('submit-multi-button'),
    
    wrongCount: $('wrong-count'), 
    question: $('question-text'), 
    questionNote: $('question-note'), 
    options: $('options'), 

    shortAnswerArea: $('short-answer-area'),
    showAnswer: $('show-answer-button'),
    referenceAnswer: $('reference-answer'),

    feedback: $('feedback'),
    source: $('source-page'), mode: $('mode-label'), previous: $('previous-button'), next: $('next-button'), retry: $('retry-button'), removeWrong: $('remove-wrong-button'),
    random: $('random-toggle'), wrongBook: $('wrong-book-button'), reset: $('reset-button'), dialog: $('reset-dialog'), confirmReset: $('confirm-reset'),bank: $('bank-select'),
    chapter: $('chapter-select'),
  };

  function defaultState() { return { ...QuizCore.createInitialProgress(), currentId: QUESTIONS[0]?.id ?? null, mode: 'all', random: false, order: QUESTIONS.map((q) => q.id) }; }
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || typeof saved !== 'object') return defaultState();
      const validIds = new Set(QUESTIONS.map((q) => String(q.id)));
      const order = Array.isArray(saved.order) && saved.order.length === QUESTIONS.length && saved.order.every((id) => validIds.has(String(id))) ? saved.order : QUESTIONS.map((q) => q.id);
      return { ...defaultState(), ...saved, order, answers: saved.answers || {}, wrongIds: (saved.wrongIds || []).filter((id) => validIds.has(String(id))) };
    } catch (_) { return defaultState(); }
  }
  let state = loadState();
  //保存尚未提交的多选题答案
  let multiSelections={};
  // 简答题参考答案是否显示
  let answerVisible = false;

  // 记录上一次渲染的题目 ID
  let renderedQuestionId = null;

  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function shuffledIds() { return QUESTIONS.map((q) => q.id).sort(() => Math.random() - .5); }
  function activeQuestions() {
    if (state.mode === 'wrong') return QuizCore.buildReviewQueue(state, QUESTIONS);
    const byId = new Map(QUESTIONS.map((q) => [String(q.id), q]));
    return state.order.map((id) => byId.get(String(id))).filter(Boolean);
  }
  function currentQuestion() {
    const list = activeQuestions();
    return list.find((q) => String(q.id) === String(state.currentId)) || list[0] || null;
  }
  function setFeedback(record, question) {
    el.feedback.className = 'feedback';
    if (!record) { el.feedback.textContent = ''; return; }
    if (record.status === 'review') { el.feedback.classList.add('review'); el.feedback.textContent = question.type === 'multi' ? '多选题待确认，暂不计分。' : '该题待校对，暂不计分。'; return; }
    if (record.isCorrect) { el.feedback.classList.add('success'); el.feedback.textContent = '回答正确'; }
    else { el.feedback.classList.add('error'); el.feedback.textContent = `回答错误，正确答案是 ${question.answer.join('、')}`; }
  }
  function render() {
  const list = activeQuestions();
  const question = currentQuestion();

   // 切换题目时，自动隐藏上一题的参考答案
  const currentId = question ? String(question.id) : null;

  if (currentId !== renderedQuestionId) {
    answerVisible = false;
    renderedQuestionId = currentId;
  }

  const stats = QuizCore.calculateStats(state, QUESTIONS);

  // 更新统计信息
  el.total.textContent = QUESTIONS.length;
  el.answered.textContent = stats.answered;
  el.correct.textContent = stats.correct;
  el.accuracy.textContent = `${stats.accuracy}%`;
  el.wrongCount.textContent = state.wrongIds.length;

  // 更新糖果风学习进度条
const totalQuestions = QUESTIONS.length;
const answeredQuestions = stats.answered;

const progressPercent = totalQuestions > 0
  ? Math.round(answeredQuestions / totalQuestions * 100)
  : 0;

const progressFill = document.getElementById('progress-fill');
const progressPercentText = document.getElementById('progress-percent');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');

progressFill.style.width = `${progressPercent}%`;
progressPercentText.textContent = `${progressPercent}%`;

progressText.textContent =
  `已完成 ${answeredQuestions} / ${totalQuestions} 题`;

progressBar.setAttribute('aria-valuenow', progressPercent);

  el.current.textContent = question
    ? `${Math.max(1, list.findIndex(q => String(q.id) === String(question.id)) + 1)} / ${list.length}`
    : `0 / ${list.length}`;

  // 更新练习模式
  el.mode.textContent = state.mode === 'wrong'
    ? '错题本'
    : (state.random ? '随机练习' : '顺序练习');

  el.random.textContent = `随机顺序：${state.random ? '开' : '关'}`;
  el.random.setAttribute('aria-pressed', String(state.random));

  // 更新上一题、下一题按钮
  const index = list.findIndex(q => String(q.id) === String(question?.id));

  el.previous.disabled = !question || index <= 0;
  el.next.disabled = !question || index >= list.length - 1;

  // 没有题目时
  if (!question) {
    el.question.textContent = state.mode === 'wrong'
      ? '错题本目前是空的'
      : '题库未能载入';

    el.questionNote.hidden = true;
    el.source.textContent = '';
    el.options.replaceChildren();

    el.options.hidden = false;
    el.shortAnswerArea.hidden = true;
    el.referenceAnswer.hidden = true;

    el.feedback.textContent = '';
    el.retry.hidden = true;
    el.removeWrong.hidden = true;
    el.submitMulti.hidden = true;
    return;
  }

// 显示题目文字，并根据题型调整字体
el.question.textContent = question.question;

if (question.type === 'short') {
  el.question.classList.add('short-question');
} else {
  el.question.classList.remove('short-question');
}

// 显示题目图片
const oldImages = document.getElementById('question-images');

if (oldImages) {
    oldImages.remove();
}

if (Array.isArray(question.images) && question.images.length > 0) {

    const imageContainer = document.createElement('div');

    imageContainer.id = 'question-images';
    imageContainer.className = 'question-images';

    question.images.forEach(imagePath => {

        const img = document.createElement('img');

        img.src = imagePath;
        img.alt = '题目配图';
        img.loading = 'lazy';

        // 图片加载失败时显示提示
        img.onerror = () => {
            img.alt = '图片加载失败：' + imagePath;
            img.classList.add('image-error');
        };

        imageContainer.appendChild(img);

    });

    el.question.insertAdjacentElement('afterend', imageContainer);
}

  el.source.textContent = question.sourcePage
    ? `PDF 第 ${question.sourcePage} 页`
    : '';

  el.questionNote.hidden = !question.needsReview;

  el.questionNote.textContent = question.needsReview
    ? '此题答案或文本待校对，暂不计分。'
    : question.type === 'multi'
      ? '此题为多选题，请选择所有正确答案后提交。'
      : '';

  // 判断当前题型
const isMulti = question.type === 'multi';
const isShort = question.type === 'short';

// 简答题不读取答题记录，不参与答题反馈
const record = isShort ? null : state.answers[question.id];

// 正确答题时触发星星庆祝动画
const questionPanel = document.querySelector('.question-panel');

const isCorrectAnswer =
  record?.status === 'answered' && record?.isCorrect === true;

questionPanel.classList.toggle(
  'answer-celebration',
  isCorrectAnswer
);

// 简答题不显示选择题选项
el.options.hidden = isShort;

// 简答题专用区域
el.shortAnswerArea.hidden = !isShort;

if (isShort) {
  // 更新按钮文字
  el.showAnswer.textContent = answerVisible
    ? '隐藏答案'
    : '显示答案';

  // 控制参考答案的显示状态
  el.referenceAnswer.hidden = !answerVisible;

  // 显示转换器生成的参考答案
  el.referenceAnswer.textContent =
    question.referenceAnswer || '暂无参考答案';
} else {
  // 非简答题清空参考答案显示状态
  el.referenceAnswer.hidden = true;
}

  // 获取当前题目的临时选择
  const selectedKeys = multiSelections[question.id] || [];

  // 多选题显示提交按钮
  el.submitMulti.hidden = !isMulti || Boolean(record);
  el.submitMulti.disabled = selectedKeys.length === 0;

  // 渲染选项
  el.options.replaceChildren(
    ...question.options.map(option => {
      const button = document.createElement('button');

      button.type = 'button';
      button.className = 'option';
      button.dataset.key = option.key;
      button.disabled = Boolean(record);

      // 获取已经提交的答案
      const answeredKeys = record
        ? (record.selectedKeys || (record.selectedKey ? [record.selectedKey] : []))
        : [];

      if (isMulti) {
        // 多选题：显示临时选择
        if (!record && selectedKeys.includes(option.key)) {
          button.classList.add('selected');
        }

        // 提交后：显示用户选择的错误答案
        if (record?.status === 'answered') {
          if (answeredKeys.includes(option.key) && !question.answer.includes(option.key)) {
            button.classList.add('incorrect');
          }

          // 显示所有正确答案
          if (question.answer.includes(option.key)) {
            button.classList.add('correct');
          }
        }
      } else {
        // 单选题和判断题
        if (
          record?.status === 'answered' &&
          answeredKeys.includes(option.key) &&
          !record.isCorrect
        ) {
          button.classList.add('incorrect');
        }

        if (
          record?.status === 'answered' &&
          (
            (record.isCorrect && answeredKeys.includes(option.key)) ||
            (!record.isCorrect && question.answer.includes(option.key))
          )
        ) {
          button.classList.add('correct');
        }
      }

      button.innerHTML = `
        <span class="option-key">${option.key}</span>
        <span class="option-text"></span>
      `;

      button.querySelector('.option-text').textContent = option.text;

      // 根据题型决定点击行为
      button.addEventListener('click', () => {
        if (isMulti) {
          toggleMultiOption(option.key);
        } else {
          choose(option.key);
        }
      });

      return button;
    })
  );

  // 更新答题反馈
  setFeedback(record, question);

  // 更新错题本操作按钮
  const canRetry = state.mode === 'wrong' && record?.isCorrect === false;

  el.retry.hidden = !canRetry;

  el.removeWrong.hidden = !(
    state.mode === 'wrong' &&
    record?.isCorrect === true &&
    state.wrongIds.some(id => String(id) === String(question.id))
  );
}
function choose(selectedKeys) {
  const question = currentQuestion();

  if (
    !question ||
    question.type === 'short' ||
    state.answers[question.id]
  ) return;

  state = {
    ...state,
    ...QuizCore.answerQuestion(state, question, selectedKeys)
  };

  // 清除已经提交的临时选择
  delete multiSelections[question.id];

  save();
  render();

  if (state.answers[question.id]?.status === 'answered') {
    el.next.focus();
  }
}

function toggleMultiOption(key) {
  const question = currentQuestion();

  if (!question || question.type !== 'multi') return;
  if (state.answers[question.id]) return;

  const selected = multiSelections[question.id] || [];

  if (selected.includes(key)) {
    // 已选中：取消选择
    multiSelections[question.id] = selected.filter(
      item => item !== key
    );
  } else {
    // 未选中：添加选择
    multiSelections[question.id] = [...selected, key];
  }

  render();
}

  function move(delta) { const list = activeQuestions();
   const index = list.findIndex((q) => String(q.id) === String(state.currentId)); const target = list[index + delta]; if (target) { state.currentId = target.id; save(); render(); } }
  el.previous.addEventListener('click', () => move(-1)); 
  // 简答题：切换参考答案的显示状态
el.showAnswer.addEventListener('click', () => {
  const question = currentQuestion();

  if (!question || question.type !== 'short') return;

  answerVisible = !answerVisible;
  render();
});
// 切换实际题库
function switchBank(bankName) {

  const bank = window.QUESTION_BANKS?.[bankName];

  if (!Array.isArray(bank)) {
    console.error('题库不存在：', bankName);
    return;
  }

  currentBank = bankName;
  QUESTIONS = bank;

  STORAGE_KEY = getStorageKey(currentBank);

  state = loadState();

  multiSelections = {};

  answerVisible = false;
  renderedQuestionId = null;

  render();
}


// 监听大题库切换
el.bank.addEventListener('change', () => {

  const bankName = el.bank.value;
  const config = window.BANK_CONFIG[bankName];

  if (!config) {
    console.error('大题库配置不存在：', bankName);
    return;
  }

  el.chapter.innerHTML = '';

  config.chapters.forEach(chapter => {

    const option = document.createElement('option');

    option.value = chapter.key;
    option.textContent = chapter.name;

    el.chapter.appendChild(option);

  });

  // 自动加载第一个章节
  if (config.chapters.length > 0) {
    switchBank(config.chapters[0].key);
  }

});


// 监听章节切换
el.chapter.addEventListener('change', () => {

  switchBank(el.chapter.value);

});
  el.next.addEventListener('click', () => move(1));
  el.random.addEventListener('click', () => { state.random = !state.random; state.order = state.random ? shuffledIds() : QUESTIONS.map((q) => q.id); state.currentId = state.order[0] ?? null; state.mode = 'all'; save(); render(); });
  el.wrongBook.addEventListener('click', () => { state.mode = state.mode === 'wrong' ? 'all' : 'wrong'; state.currentId = activeQuestions()[0]?.id ?? null; save(); render(); });
  el.retry.addEventListener('click', () => { 
    const q = currentQuestion(); if (!q) return; 
    state = { ...state, ...QuizCore.startRetry(state, q.id) };
    delete multiSelections[q.id]; 
    save(); render(); });
  el.removeWrong.addEventListener('click', () => { const q = currentQuestion(); if (!q) return; state = { ...state, ...QuizCore.removeFromWrongBook(state, q.id) }; state.currentId = activeQuestions()[0]?.id ?? null; save(); render(); });
  el.reset.addEventListener('click', () => el.dialog.showModal()); el.dialog.addEventListener('close', () => { if (el.dialog.returnValue === 'confirm') { localStorage.removeItem(STORAGE_KEY); state = defaultState(); save(); render(); } });
  document.addEventListener('keydown', (event) => { if (event.ctrlKey || event.metaKey || event.altKey || el.dialog.open) return; const key = event.key.toUpperCase(); const map = { '1':'A', '2':'B', '3':'C', '4':'D', A:'A', B:'B', C:'C', D:'D' }; if (map[key]) { event.preventDefault(); choose(map[key]); } });
  el.submitMulti.addEventListener('click', () => {
    const question = currentQuestion();
  
    if (!question || question.type !== 'multi') return;
  
    const selected = multiSelections[question.id] || [];
  
    if (selected.length === 0) return;
  
    choose(selected);
  });
  
  render();
})();
