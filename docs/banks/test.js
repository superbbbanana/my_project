window.QUESTION_BANKS = window.QUESTION_BANKS || {};

window.QUESTION_BANKS['test'] = [
    {
      id: 1,
      type: "single",
      question: "Node.js 使用什么语言？",
      options: [
        { key: "A", text: "JavaScript" },
        { key: "B", text: "Python" }
      ],
      answer: ["A"],
      needsReview: false
    },
    {
      id: 2,
      type: "judge",
      question: "Node.js 可以运行 JavaScript。",
      options: [
        { key: "A", text: "正确" },
        { key: "B", text: "错误" }
      ],
      answer: ["A"],
      needsReview: false
    },
    {
      id: 3,
      type: "multi",
      question: "以下哪些是 HTTP 请求方法？",
      options: [
        { key: "A", text: "GET" },
        { key: "B", text: "POST" },
        { key: "C", text: "HTML" },
        { key: "D", text: "PUT" }
      ],
      answer: ["A", "B", "D"],
      needsReview: false
    }
  ];