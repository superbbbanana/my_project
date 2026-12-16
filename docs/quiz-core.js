//题目判断逻辑
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.QuizCore = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  function createInitialProgress() {
    return { answers: {}, wrongIds: [] };
  }

  function answerQuestion(progress, question, selectedKeys) {
    if (progress.answers[question.id]) return progress;
    //统一将答案转换为数组
    if(!Array.isArray(selectedKeys)){
      selectedKeys=[selectedKeys];
    }
    //判断题目是否可以得分
    const isScorable = Array.isArray(question.answer) && 
    !question.needsReview&&(
    (question.type==='single'&&question.answer.length===1)||
    (question.type==='judge'&&question.answer.length===1)||
    (question.type==='multi'&&question.answer.length>=1)
    );
    //比较用户答案和正确答案
    const selected=[...new Set(selectedKeys)].sort();
    const correct=Array.isArray(question.answer)
    ?[...new Set(question.answer)].sort()
    :[];
    const isCorrect=
      selected.length===correct.length&&
      selected.every((key,index)=> key=== correct[index]);
    //创建答题记录
    const record = isScorable
    ? {
      selectedKey: selected[0] || null,
      selectedKeys: selected,
      isCorrect,
      status: 'answered'
    }
  : {
      selectedKey: selected[0] || null,
      selectedKeys: selected,
      isCorrect: null,
      status: 'review'
    };
    //更新错题本
    const wrongIds = record.isCorrect === false && 
    !progress.wrongIds.some(id => String(id) === String(question.id))
      ? [...progress.wrongIds, question.id]
      : progress.wrongIds;

      return {
        answers: {
          ...progress.answers,
          [question.id]: record
        },
        wrongIds
      };
  }

  function calculateStats(progress, questions) {
    // 找出所有可以计分的题目
    const usableIds = new Set(
      questions
        .filter((q) => {
          return (
            !q.needsReview &&
            Array.isArray(q.answer) &&
            (
              ((q.type === 'single' || q.type === 'judge') && q.answer.length === 1) ||
              (q.type === 'multi' && q.answer.length >= 1)
            )
          );
        })
        .map((q) => String(q.id))
    );
  
    // 统计已经完成的有效答题记录
    const scored = Object.entries(progress.answers).filter(
      ([id, answer]) =>
        usableIds.has(String(id)) &&
        answer.status === 'answered'
    );
  
    // 统计正确数量
    const correct = scored.filter(
      ([, answer]) => answer.isCorrect
    ).length;
  
    return {
      answered: scored.length,
      correct,
      accuracy: scored.length
        ? Math.round((correct / scored.length) * 100)
        : 0
    };
  }

  function buildReviewQueue(progress, questions) {
    const wrong = new Set(progress.wrongIds.map(String));
    return questions.filter((question) => wrong.has(String(question.id)));
  }

  function startRetry(progress, questionId) {
    const answers = { ...progress.answers };
    delete answers[questionId];
    return { ...progress, answers };
  }

  function removeFromWrongBook(progress, questionId) {
    return { ...progress, wrongIds: progress.wrongIds.filter((id) => String(id) !== String(questionId)) };
  }

  return { createInitialProgress, answerQuestion, calculateStats, buildReviewQueue, startRetry, removeFromWrongBook };
});
