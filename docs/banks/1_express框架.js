window.QUESTION_BANKS = window.QUESTION_BANKS || {};

window.QUESTION_BANKS['express'] = [
  {
    "id": 1,
    "type": "single",
    "question": "Express 框架中路由处理函数的参数不包括?",
    "options": [
      {
        "key": "A",
        "text": "res"
      },
      {
        "key": "B",
        "text": "err"
      },
      {
        "key": "C",
        "text": "req"
      },
      {
        "key": "D",
        "text": "next"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 2,
    "type": "single",
    "question": "以下哪个代码可以在 Express 框架中正确解析 application/json 格式的请求体?",
    "options": [
      {
        "key": "A",
        "text": "app.use (express.json ())"
      },
      {
        "key": "B",
        "text": "app.use (bodyParser.text ())"
      },
      {
        "key": "C",
        "text": "app.use (express.urlencoded ({ extended: true }))"
      },
      {
        "key": "D",
        "text": "app.use (express.raw ())"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 3,
    "type": "single",
    "question": "Express 框架中 express.static 中间件的作用是?",
    "options": [
      {
        "key": "A",
        "text": "解析 JSON 格式请求体"
      },
      {
        "key": "B",
        "text": "处理静态资源(HTML、CSS 等)"
      },
      {
        "key": "C",
        "text": "解析表单 URL-encoded 格式数据"
      },
      {
        "key": "D",
        "text": "解决跨域问题"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 4,
    "type": "single",
    "question": "在 Express 框架中使用 CORS 中间件时，若要指定允许的 HTTP 方法，应配置哪个选项?",
    "options": [
      {
        "key": "A",
        "text": "methods"
      },
      {
        "key": "B",
        "text": "origin"
      },
      {
        "key": "C",
        "text": "allowedHeaders"
      },
      {
        "key": "D",
        "text": "exposedHeaders"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 5,
    "type": "single",
    "question": "以下哪个命令用于安装 Express 框架?",
    "options": [
      {
        "key": "A",
        "text": "npm install express"
      },
      {
        "key": "B",
        "text": "npm install body-parser"
      },
      {
        "key": "C",
        "text": "npm install node"
      },
      {
        "key": "D",
        "text": "npm install cors"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 6,
    "type": "single",
    "question": "Express 框架中错误类型中间件应定义在什么位置?",
    "options": [
      {
        "key": "A",
        "text": "局部中间件之后"
      },
      {
        "key": "B",
        "text": "所有路由之后"
      },
      {
        "key": "C",
        "text": "全局中间件之前"
      },
      {
        "key": "D",
        "text": "所有路由之前"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 7,
    "type": "single",
    "question": "在 Express 框架中，以下哪个代码可以在中间件中向 req 对象添加共享数据?",
    "options": [
      {
        "key": "A",
        "text": "req.data = { name: ' 张三 ' }"
      },
      {
        "key": "B",
        "text": "next.data = { name: ' 张三 ' }"
      },
      {
        "key": "C",
        "text": "res.data = { name: ' 张三 ' }"
      },
      {
        "key": "D",
        "text": "app.data = { name: ' 张三 ' }"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 8,
    "type": "single",
    "question": "在 Express 框架中，以下哪个对象用于获取 URL 中的查询参数(?key=value 形式)?",
    "options": [
      {
        "key": "A",
        "text": "req.url"
      },
      {
        "key": "B",
        "text": "req.params"
      },
      {
        "key": "C",
        "text": "req.body"
      },
      {
        "key": "D",
        "text": "req.query"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 9,
    "type": "single",
    "question": "Express 框架中路由的组成不包括以下哪项?",
    "options": [
      {
        "key": "A",
        "text": "请求方法"
      },
      {
        "key": "B",
        "text": "路径"
      },
      {
        "key": "C",
        "text": "回调函数"
      },
      {
        "key": "D",
        "text": "响应状态码"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 10,
    "type": "single",
    "question": "Express 框架中内置中间件 express.text 的作用是?",
    "options": [
      {
        "key": "A",
        "text": "解析文本格式请求体(text/plain)"
      },
      {
        "key": "B",
        "text": "处理静态文本文件"
      },
      {
        "key": "C",
        "text": "解析 JSON 格式请求体"
      },
      {
        "key": "D",
        "text": "解析 URL-encoded 格式请求体"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 11,
    "type": "single",
    "question": "Express 框架中中间件函数的参数顺序是?",
    "options": [
      {
        "key": "A",
        "text": "next, req, res"
      },
      {
        "key": "B",
        "text": "res, req, next"
      },
      {
        "key": "C",
        "text": "req, res, next"
      },
      {
        "key": "D",
        "text": "req, next, res"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 12,
    "type": "single",
    "question": "在 Express 框架中，以下哪个不是 req 对象的属性或方法?",
    "options": [
      {
        "key": "A",
        "text": "req.body"
      },
      {
        "key": "B",
        "text": "req.query"
      },
      {
        "key": "C",
        "text": "req.send ()"
      },
      {
        "key": "D",
        "text": "req.params"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 13,
    "type": "single",
    "question": "Express 框架中错误类型中间件的第一个形参是?",
    "options": [
      {
        "key": "A",
        "text": "res"
      },
      {
        "key": "B",
        "text": "err"
      },
      {
        "key": "C",
        "text": "next"
      },
      {
        "key": "D",
        "text": "req"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 14,
    "type": "single",
    "question": "以下哪个不是 Express 框架中间件的功能?",
    "options": [
      {
        "key": "A",
        "text": "修改请求和响应对象"
      },
      {
        "key": "B",
        "text": "直接创建服务器"
      },
      {
        "key": "C",
        "text": "执行任何代码"
      },
      {
        "key": "D",
        "text": "调用下一个中间件"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 15,
    "type": "single",
    "question": "Express 框架中路由级中间件绑定到哪个对象上?",
    "options": [
      {
        "key": "A",
        "text": "express.Router () 实例"
      },
      {
        "key": "B",
        "text": "express 模块"
      },
      {
        "key": "C",
        "text": "req 对象"
      },
      {
        "key": "D",
        "text": "app 实例"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 16,
    "type": "single",
    "question": "以下哪个代码可以在 Express 框架中正确创建一个 Express 应用实例?",
    "options": [
      {
        "key": "A",
        "text": "const app = require ('express')"
      },
      {
        "key": "B",
        "text": "const app = new express ()"
      },
      {
        "key": "C",
        "text": "const app = express.create ()"
      },
      {
        "key": "D",
        "text": "const app = express ()"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 17,
    "type": "single",
    "question": "在 Express 框架中，若通过 app.use ('/static', express.static ('public')) 设置静态资源，访问 public 目录下的 index.html 的 URL 是?",
    "options": [
      {
        "key": "A",
        "text": "http://localhost/index.html"
      },
      {
        "key": "B",
        "text": "http://localhost/static/public/index.html"
      },
      {
        "key": "C",
        "text": "http://localhost/public/index.html"
      },
      {
        "key": "D",
        "text": "http://localhost/static/index.html"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 18,
    "type": "single",
    "question": "在 Express 框架中，以下哪种方式可以为一个路由绑定多个局部中间件?",
    "options": [
      {
        "key": "A",
        "text": "多次调用 app.use ()"
      },
      {
        "key": "B",
        "text": "仅能绑定一个局部中间件"
      },
      {
        "key": "C",
        "text": "以逗号分隔多个中间件函数"
      },
      {
        "key": "D",
        "text": "放在数组中作为第二个参数"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 19,
    "type": "single",
    "question": "在 Express 框架的错误处理中间件中，若错误对象没有 status 属性，通常默认的状态码是?",
    "options": [
      {
        "key": "A",
        "text": "200"
      },
      {
        "key": "B",
        "text": "500"
      },
      {
        "key": "C",
        "text": "403"
      },
      {
        "key": "D",
        "text": "404"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 20,
    "type": "single",
    "question": "在 Express 框架的错误处理中间件中，设置响应状态码的方法是?",
    "options": [
      {
        "key": "A",
        "text": "res.setCode ()"
      },
      {
        "key": "B",
        "text": "res.status ()"
      },
      {
        "key": "C",
        "text": "res.statusCode ()"
      },
      {
        "key": "D",
        "text": "res.code ()"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 21,
    "type": "single",
    "question": "Express 框架中全局中间件与局部中间件的执行顺序是?",
    "options": [
      {
        "key": "A",
        "text": "同时执行"
      },
      {
        "key": "B",
        "text": "局部中间件先执行"
      },
      {
        "key": "C",
        "text": "全局中间件先执行"
      },
      {
        "key": "D",
        "text": "随机执行"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 22,
    "type": "single",
    "question": "Express 框架中路由级中间件的作用范围是?",
    "options": [
      {
        "key": "A",
        "text": "特定路由及其子路由"
      },
      {
        "key": "B",
        "text": "整个应用"
      },
      {
        "key": "C",
        "text": "仅根路由"
      },
      {
        "key": "D",
        "text": "仅 POST 请求"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 23,
    "type": "single",
    "question": "在 Express 框架中，若中间件中不调用 next ()，会导致什么结果?",
    "options": [
      {
        "key": "A",
        "text": "客户端一直等待响应"
      },
      {
        "key": "B",
        "text": "直接结束程序"
      },
      {
        "key": "C",
        "text": "自动调用下一个中间件"
      },
      {
        "key": "D",
        "text": "程序报错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 24,
    "type": "single",
    "question": "Express 框架中 express.json ({ limit: '10kb' }) 的作用是?",
    "options": [
      {
        "key": "A",
        "text": "将 JSON 数据限制为 10kb 输出"
      },
      {
        "key": "B",
        "text": "仅解析 10kb 以内的 JSON 数据"
      },
      {
        "key": "C",
        "text": "仅解析大于 10kb 的 JSON 数据"
      },
      {
        "key": "D",
        "text": "禁止解析 JSON 数据"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 25,
    "type": "single",
    "question": "以下哪个中间件可以替代 body-parser 的 urlencoded 功能(Express 框架内置)?",
    "options": [
      {
        "key": "A",
        "text": "express.static"
      },
      {
        "key": "B",
        "text": "express.text"
      },
      {
        "key": "C",
        "text": "express.json"
      },
      {
        "key": "D",
        "text": "express.urlencoded"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 26,
    "type": "single",
    "question": "在 Express 框架中，若要让中间件仅对以 /users 开头的路由生效，路由级中间件应如何注册?",
    "options": [
      {
        "key": "A",
        "text": "app.use ( middleware )"
      },
      {
        "key": "B",
        "text": "app.use ('/users', middleware )"
      },
      {
        "key": "C",
        "text": "router.use ('/users', middleware )"
      },
      {
        "key": "D",
        "text": "router.use ( middleware )"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 27,
    "type": "single",
    "question": "在 Express 框架的模块化路由中，路由对象通过什么方式向外共享?",
    "options": [
      {
        "key": "A",
        "text": "module.exports = router"
      },
      {
        "key": "B",
        "text": "return router"
      },
      {
        "key": "C",
        "text": "exports = router"
      },
      {
        "key": "D",
        "text": "export default router"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 28,
    "type": "single",
    "question": "在 Express 框架中，以下哪个代码可以正确响应状态码为 404 的错误信息?",
    "options": [
      {
        "key": "A",
        "text": "res.status (404).send ('Not Found')"
      },
      {
        "key": "B",
        "text": "res.send (404, 'Not Found')"
      },
      {
        "key": "C",
        "text": "res.code (404).send ('Not Found')"
      },
      {
        "key": "D",
        "text": "res.error (404, 'Not Found')"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 29,
    "type": "single",
    "question": "在 Express 框架处理跨域问题时，以下哪个不是同源策略的条件?",
    "options": [
      {
        "key": "A",
        "text": "协议相同"
      },
      {
        "key": "B",
        "text": "路径相同"
      },
      {
        "key": "C",
        "text": "端口相同"
      },
      {
        "key": "D",
        "text": "域名相同"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 30,
    "type": "single",
    "question": "Express 框架中路由级中间件与应用级中间件的主要区别是?",
    "options": [
      {
        "key": "A",
        "text": "路由级中间件绑定到 router 实例，应用级绑定到 app 实例"
      },
      {
        "key": "B",
        "text": "路由级中间件功能更强大"
      },
      {
        "key": "C",
        "text": "应用级中间件只对特定路由生效"
      },
      {
        "key": "D",
        "text": "路由级中间件无需注册"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 31,
    "type": "single",
    "question": "在 Express 框架中，以下哪种中间件属于终结性中间件?",
    "options": [
      {
        "key": "A",
        "text": "路由级中间件"
      },
      {
        "key": "B",
        "text": "调用 next () 的中间件"
      },
      {
        "key": "C",
        "text": "不调用 next () 且直接响应请求的中间件"
      },
      {
        "key": "D",
        "text": "错误处理中间件"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 32,
    "type": "single",
    "question": "在 Express 框架中使用 cors 中间件时，若要允许指定源访问，应配置哪个选项?",
    "options": [
      {
        "key": "A",
        "text": "origin"
      },
      {
        "key": "B",
        "text": "allowedHeaders"
      },
      {
        "key": "C",
        "text": "methods"
      },
      {
        "key": "D",
        "text": "credentials"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 33,
    "type": "single",
    "question": "在 Express 框架中使用 CORS 中间件时，若要允许客户端携带凭据(如 cookie)，应配置哪个选项?",
    "options": [
      {
        "key": "A",
        "text": "credentials: true"
      },
      {
        "key": "B",
        "text": "methods: ['GET', 'POST']"
      },
      {
        "key": "C",
        "text": "allowedHeaders: ['Content-Type']"
      },
      {
        "key": "D",
        "text": "origin: true"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 34,
    "type": "single",
    "question": "以下关于 Express 框架中间件的说法错误的是?",
    "options": [
      {
        "key": "A",
        "text": "中间件可以修改 req 和 res 对象"
      },
      {
        "key": "B",
        "text": "错误处理中间件必须有 4 个参数"
      },
      {
        "key": "C",
        "text": "所有中间件都必须调用 next ()"
      },
      {
        "key": "D",
        "text": "中间件可以串联使用"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 35,
    "type": "single",
    "question": "在 Express 框架中，以下哪个方法用于启动 Express 服务器监听端口?",
    "options": [
      {
        "key": "A",
        "text": "app.open ()"
      },
      {
        "key": "B",
        "text": "app.listen ()"
      },
      {
        "key": "C",
        "text": "app.run ()"
      },
      {
        "key": "D",
        "text": "app.start ()"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 36,
    "type": "single",
    "question": "在 Express 框架的模块化路由中，若路由模块文件为 user.js，在 app.js 中注册的正确代码是?",
    "options": [
      {
        "key": "A",
        "text": "const userRouter = require ('./user.js'); app.get (userRouter)"
      },
      {
        "key": "B",
        "text": "const userRouter = require ('./user.js'); app.use (userRouter)"
      },
      {
        "key": "C",
        "text": "require ('./user.js'); app.use ()"
      },
      {
        "key": "D",
        "text": "const userRouter = require ('./user.js'); router.use (userRouter)"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 37,
    "type": "single",
    "question": "在 Express 框架中使用第三方中间件的步骤不包括?",
    "options": [
      {
        "key": "A",
        "text": "通过 app.use () 注册"
      },
      {
        "key": "B",
        "text": "安装中间件"
      },
      {
        "key": "C",
        "text": "手动编写中间件代码"
      },
      {
        "key": "D",
        "text": "导入中间件"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 38,
    "type": "single",
    "question": "Express 框架中多个中间件之间共享数据的载体是?",
    "options": [
      {
        "key": "A",
        "text": "req 对象"
      },
      {
        "key": "B",
        "text": "app 实例"
      },
      {
        "key": "C",
        "text": "res 对象"
      },
      {
        "key": "D",
        "text": "next 函数"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 39,
    "type": "single",
    "question": "Express 框架中间件中的 next () 函数的作用是?",
    "options": [
      {
        "key": "A",
        "text": "结束响应"
      },
      {
        "key": "B",
        "text": "将请求传递给下一个中间件或路由处理函数"
      },
      {
        "key": "C",
        "text": "抛出错误"
      },
      {
        "key": "D",
        "text": "重定向请求"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 40,
    "type": "single",
    "question": "在 Express 框架中，以下哪个中间件用于处理文件上传?",
    "options": [
      {
        "key": "A",
        "text": "body-parser"
      },
      {
        "key": "B",
        "text": "cors"
      },
      {
        "key": "C",
        "text": "multer"
      },
      {
        "key": "D",
        "text": "express.static"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 41,
    "type": "single",
    "question": "在 Express 框架中，以下哪个场景适合使用 express.raw 中间件?",
    "options": [
      {
        "key": "A",
        "text": "解析表单数据"
      },
      {
        "key": "B",
        "text": "解析 JSON 数据"
      },
      {
        "key": "C",
        "text": "处理静态资源"
      },
      {
        "key": "D",
        "text": "解析原始 Buffer 格式数据"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 42,
    "type": "single",
    "question": "在 Express 框架处理跨域请求时，浏览器会先发送哪种请求进行预检?",
    "options": [
      {
        "key": "A",
        "text": "POST"
      },
      {
        "key": "B",
        "text": "OPTIONS"
      },
      {
        "key": "C",
        "text": "GET"
      },
      {
        "key": "D",
        "text": "HEAD"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 43,
    "type": "single",
    "question": "Express 框架中应用类型中间件是通过哪种方式绑定的?",
    "options": [
      {
        "key": "A",
        "text": "第三方库导入"
      },
      {
        "key": "B",
        "text": "无需绑定自动生效"
      },
      {
        "key": "C",
        "text": "express.Router ()"
      },
      {
        "key": "D",
        "text": "app.use () 或 app.method ()"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 44,
    "type": "single",
    "question": "以下哪个中间件在 Express 框架中需要通过 npm 安装后才能使用?",
    "options": [
      {
        "key": "A",
        "text": "cors"
      },
      {
        "key": "B",
        "text": "express.json"
      },
      {
        "key": "C",
        "text": "express.static"
      },
      {
        "key": "D",
        "text": "express.urlencoded"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 45,
    "type": "single",
    "question": "在 Express 框架中，以下哪个方法可以向客户端发送响应并自动结束响应流程?",
    "options": [
      {
        "key": "A",
        "text": "res.send ()"
      },
      {
        "key": "B",
        "text": "res.write ()"
      },
      {
        "key": "C",
        "text": "res.end ()"
      },
      {
        "key": "D",
        "text": "res.json ()"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 46,
    "type": "single",
    "question": "在 Express 框架中，以下哪个方法用于监听客户端的 GET 请求?",
    "options": [
      {
        "key": "A",
        "text": "app.post ()"
      },
      {
        "key": "B",
        "text": "app.delete ()"
      },
      {
        "key": "C",
        "text": "app.get ()"
      },
      {
        "key": "D",
        "text": "app.put ()"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 47,
    "type": "single",
    "question": "在 Express 框架中，以下哪个中间件是用于解析表单提交的 URL-encoded 格式数据?",
    "options": [
      {
        "key": "A",
        "text": "express.json"
      },
      {
        "key": "B",
        "text": "express.text"
      },
      {
        "key": "C",
        "text": "express.raw"
      },
      {
        "key": "D",
        "text": "express.urlencoded"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 48,
    "type": "single",
    "question": "在 Express 框架中注册路由模块的方法是?",
    "options": [
      {
        "key": "A",
        "text": "router.use ()"
      },
      {
        "key": "B",
        "text": "app.use ()"
      },
      {
        "key": "C",
        "text": "app.post ()"
      },
      {
        "key": "D",
        "text": "app.get ()"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 49,
    "type": "single",
    "question": "以下哪个代码可以在 Express 框架中正确定义一个局部中间件，并应用于 /login 路由?",
    "options": [
      {
        "key": "A",
        "text": "const auth = (req,res,next) => { ... }; app.post (auth, '/login', (req,res) => { ... })"
      },
      {
        "key": "B",
        "text": "const auth = (req,res,next) => { ... }; app.use ('/login', auth)"
      },
      {
        "key": "C",
        "text": "const auth = (req,res,next) => { ... }; app.get ('/login', auth, (req,res) => { ... })"
      },
      {
        "key": "D",
        "text": "const auth = (req,res,next) => { ... }; router.use ('/login', auth)"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 50,
    "type": "single",
    "question": "Express 框架中多个全局中间件的执行顺序是?",
    "options": [
      {
        "key": "A",
        "text": "随机执行"
      },
      {
        "key": "B",
        "text": "按注册顺序依次执行"
      },
      {
        "key": "C",
        "text": "按函数名首字母顺序执行"
      },
      {
        "key": "D",
        "text": "反向注册顺序执行"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 51,
    "type": "single",
    "question": "在 Express 框架中，若要在多个静态目录中查找文件，Express 的查找顺序是?",
    "options": [
      {
        "key": "A",
        "text": "只查找第一个目录"
      },
      {
        "key": "B",
        "text": "随机查找"
      },
      {
        "key": "C",
        "text": "按目录名称排序查找"
      },
      {
        "key": "D",
        "text": "按注册 express.static 的顺序查找"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 52,
    "type": "single",
    "question": "Express 框架中错误类型中间件的处理函数有几个形参?",
    "options": [
      {
        "key": "A",
        "text": "2 个"
      },
      {
        "key": "B",
        "text": "3 个"
      },
      {
        "key": "C",
        "text": "4 个"
      },
      {
        "key": "D",
        "text": "5 个"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 53,
    "type": "single",
    "question": "Express 框架中 express.urlencoded 中间件解析的数据存放在哪个对象中?",
    "options": [
      {
        "key": "A",
        "text": "req.data"
      },
      {
        "key": "B",
        "text": "req.params"
      },
      {
        "key": "C",
        "text": "req.body"
      },
      {
        "key": "D",
        "text": "req.query"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 54,
    "type": "single",
    "question": "在 Express 框架中，若中间件中抛出错误(throw err)，错误会被哪个中间件捕获?",
    "options": [
      {
        "key": "A",
        "text": "下一个非错误中间件"
      },
      {
        "key": "B",
        "text": "全局中间件"
      },
      {
        "key": "C",
        "text": "错误处理中间件"
      },
      {
        "key": "D",
        "text": "路由处理函数"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 55,
    "type": "single",
    "question": "Express 框架中 express.urlencoded ({ extended: true }) 的含义是?",
    "options": [
      {
        "key": "A",
        "text": "限制请求体大小"
      },
      {
        "key": "B",
        "text": "不支持嵌套对象"
      },
      {
        "key": "C",
        "text": "支持嵌套对象"
      },
      {
        "key": "D",
        "text": "仅解析 JSON 格式"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 56,
    "type": "single",
    "question": "在 Express 框架开发中，若客户端从http://a.com请求http://b.com的接口，属于跨域的原因是?",
    "options": [
      {
        "key": "A",
        "text": "路径不同"
      },
      {
        "key": "B",
        "text": "协议不同"
      },
      {
        "key": "C",
        "text": "端口不同"
      },
      {
        "key": "D",
        "text": "域名不同"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 57,
    "type": "single",
    "question": "在 Express 框架的模块化路由中，创建路由对象的方法是?",
    "options": [
      {
        "key": "A",
        "text": "app.Router ()"
      },
      {
        "key": "B",
        "text": "express.Router ()"
      },
      {
        "key": "C",
        "text": "express ()"
      },
      {
        "key": "D",
        "text": "new Router ()"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 58,
    "type": "single",
    "question": "以下哪个不是 Express 框架的特点?",
    "options": [
      {
        "key": "A",
        "text": "提供中间件机制"
      },
      {
        "key": "B",
        "text": "内置模板引擎"
      },
      {
        "key": "C",
        "text": "基于 Node.js 的 http 模块封装"
      },
      {
        "key": "D",
        "text": "简化路由处理"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 59,
    "type": "single",
    "question": "Express 框架中 res.send () 方法不能响应哪种数据类型?",
    "options": [
      {
        "key": "A",
        "text": "JSON 对象"
      },
      {
        "key": "B",
        "text": "文本"
      },
      {
        "key": "C",
        "text": "二进制文件流(需特殊处理)"
      },
      {
        "key": "D",
        "text": "HTML 代码"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 60,
    "type": "single",
    "question": "在 Express 框架开发中，以下哪个场景需要使用错误处理中间件?",
    "options": [
      {
        "key": "A",
        "text": "提供静态资源"
      },
      {
        "key": "B",
        "text": "解决跨域"
      },
      {
        "key": "C",
        "text": "处理路由不存在的情况"
      },
      {
        "key": "D",
        "text": "解析请求数据"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 61,
    "type": "single",
    "question": "在 Express 框架中，若客户端请求的 URL 没有匹配的路由，Express 默认返回的状态码是?",
    "options": [
      {
        "key": "A",
        "text": "200"
      },
      {
        "key": "B",
        "text": "404"
      },
      {
        "key": "C",
        "text": "302"
      },
      {
        "key": "D",
        "text": "500"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 62,
    "type": "single",
    "question": "Express 框架中 express.urlencoded 中间件默认解析的 Content-Type 是?",
    "options": [
      {
        "key": "A",
        "text": "multipart/form-data"
      },
      {
        "key": "B",
        "text": "application/json"
      },
      {
        "key": "C",
        "text": "text/plain"
      },
      {
        "key": "D",
        "text": "application/x-www-form-urlencoded"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 63,
    "type": "single",
    "question": "以下哪个中间件是 Express 框架 4.x 版本之后内置的?",
    "options": [
      {
        "key": "A",
        "text": "body-parser"
      },
      {
        "key": "B",
        "text": "cors"
      },
      {
        "key": "C",
        "text": "morgan"
      },
      {
        "key": "D",
        "text": "express.urlencoded"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 64,
    "type": "single",
    "question": "以下哪个代码可以在 Express 框架中正确注册一个处理跨域的中间件，允许所有源访问?",
    "options": [
      {
        "key": "A",
        "text": "app.use (cors ({ allowAll: true }))"
      },
      {
        "key": "B",
        "text": "app.use (cors ({ origin: true }))"
      },
      {
        "key": "C",
        "text": "app.use (cors ())"
      },
      {
        "key": "D",
        "text": "app.use (cors ({ origin: '*' }))"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 65,
    "type": "single",
    "question": "Express 框架中多个局部中间件的执行顺序是?",
    "options": [
      {
        "key": "A",
        "text": "按函数名排序执行"
      },
      {
        "key": "B",
        "text": "随机执行"
      },
      {
        "key": "C",
        "text": "按绑定顺序执行"
      },
      {
        "key": "D",
        "text": "反向绑定顺序执行"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 66,
    "type": "single",
    "question": "在 Express 框架开发中，以下哪个场景适合使用 POST 请求?",
    "options": [
      {
        "key": "A",
        "text": "提交用户登录信息"
      },
      {
        "key": "B",
        "text": "搜索商品"
      },
      {
        "key": "C",
        "text": "获取首页数据"
      },
      {
        "key": "D",
        "text": "查看商品详情"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 67,
    "type": "single",
    "question": "在 Express 框架中，以下哪个不是 res 对象的方法?",
    "options": [
      {
        "key": "A",
        "text": "res.status ()"
      },
      {
        "key": "B",
        "text": "res.json ()"
      },
      {
        "key": "C",
        "text": "res.send ()"
      },
      {
        "key": "D",
        "text": "res.query ()"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 68,
    "type": "single",
    "question": "以下哪个是用于解决 Express 框架跨域问题的第三方中间件?",
    "options": [
      {
        "key": "A",
        "text": "cors"
      },
      {
        "key": "B",
        "text": "multer"
      },
      {
        "key": "C",
        "text": "morgan"
      },
      {
        "key": "D",
        "text": "body-parser"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 69,
    "type": "single",
    "question": "Express 框架中局部中间件的特点是?",
    "options": [
      {
        "key": "A",
        "text": "优先级高于全局中间件"
      },
      {
        "key": "B",
        "text": "必须通过 app.use () 注册"
      },
      {
        "key": "C",
        "text": "只应用于特定路由或一组路由"
      },
      {
        "key": "D",
        "text": "对所有路由生效"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 70,
    "type": "single",
    "question": "在 Express 框架中，用于解析 JSON 格式请求体的内置中间件是?",
    "options": [
      {
        "key": "A",
        "text": "express.raw"
      },
      {
        "key": "B",
        "text": "express.json"
      },
      {
        "key": "C",
        "text": "express.urlencoded"
      },
      {
        "key": "D",
        "text": "express.text"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 71,
    "type": "single",
    "question": "使用 Express 框架创建 Web 服务器的正确步骤是?",
    "options": [
      {
        "key": "A",
        "text": "调用 express () 创建服务器 → 导入 express → 监听端口"
      },
      {
        "key": "B",
        "text": "导入 express → 调用 express () 创建服务器 → 监听端口"
      },
      {
        "key": "C",
        "text": "导入 express → 监听端口 → 调用 express () 创建服务器"
      },
      {
        "key": "D",
        "text": "监听端口 → 导入 express → 调用 express () 创建服务器"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 72,
    "type": "single",
    "question": "在 Express 框架中，以下哪个代码可以正确响应 JSON 数据?",
    "options": [
      {
        "key": "A",
        "text": "res.text ({ name: \"张三\" })"
      },
      {
        "key": "B",
        "text": "res.send ('{ \"name\": \"张三\" }')"
      },
      {
        "key": "C",
        "text": "res.write ({ name: \"张三\" }); res.end ()"
      },
      {
        "key": "D",
        "text": "res.json ({ name: \"张三\" })"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 73,
    "type": "single",
    "question": "Express 框架中中间件的核心作用是?",
    "options": [
      {
        "key": "A",
        "text": "仅用于解析请求数据"
      },
      {
        "key": "B",
        "text": "作为业务流程的中间处理环节，预处理请求"
      },
      {
        "key": "C",
        "text": "仅用于处理跨域问题"
      },
      {
        "key": "D",
        "text": "直接处理路由请求"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 74,
    "type": "single",
    "question": "Express 框架中全局中间件的注册方式是?",
    "options": [
      {
        "key": "A",
        "text": "通过 app.method () 绑定"
      },
      {
        "key": "B",
        "text": "通过 app.use () 绑定"
      },
      {
        "key": "C",
        "text": "通过 router.use () 绑定"
      },
      {
        "key": "D",
        "text": "直接定义函数即可"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 75,
    "type": "single",
    "question": "以下哪个代码可以在 Express 框架中正确注册一个全局日志中间件?",
    "options": [
      {
        "key": "A",
        "text": "app.use ( (req,res,next) => { console.log (req.url); next () } )"
      },
      {
        "key": "B",
        "text": "router.use ( (req,res,next) => { console.log (req.url); next () } )"
      },
      {
        "key": "C",
        "text": "app.get ( (req,res,next) => { console.log (req.url); next () } )"
      },
      {
        "key": "D",
        "text": "app.post ( (req,res,next) => { console.log (req.url); next () } )"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 76,
    "type": "single",
    "question": "以下哪个不是 Express 框架中间件的分类?",
    "options": [
      {
        "key": "A",
        "text": "应用类型中间件"
      },
      {
        "key": "B",
        "text": "错误类型中间件"
      },
      {
        "key": "C",
        "text": "数据库中间件"
      },
      {
        "key": "D",
        "text": "路由级中间件"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 77,
    "type": "single",
    "question": "以下哪个是 Express 框架的内置中间件?",
    "options": [
      {
        "key": "A",
        "text": "body-parser"
      },
      {
        "key": "B",
        "text": "morgan"
      },
      {
        "key": "C",
        "text": "express.static"
      },
      {
        "key": "D",
        "text": "cors"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 78,
    "type": "single",
    "question": "在 Express 框架中使用 express.static 中间件时，若存在多个静态目录，查找文件时会?",
    "options": [
      {
        "key": "A",
        "text": "报错"
      },
      {
        "key": "B",
        "text": "合并所有目录的文件"
      },
      {
        "key": "C",
        "text": "只查找第一个目录"
      },
      {
        "key": "D",
        "text": "查找所有目录，返回第一个找到的文件"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 79,
    "type": "single",
    "question": "在 Express 框架的路由级中间件中，router.use (middleware) 的作用是?",
    "options": [
      {
        "key": "A",
        "text": "仅对 POST 请求生效"
      },
      {
        "key": "B",
        "text": "不生效"
      },
      {
        "key": "C",
        "text": "仅对根路由生效"
      },
      {
        "key": "D",
        "text": "对所有路由生效"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 80,
    "type": "single",
    "question": "在 Express 框架中，要获取动态路由中的参数(如 /goods/:id)，应使用哪个对象?",
    "options": [
      {
        "key": "A",
        "text": "req.path"
      },
      {
        "key": "B",
        "text": "req.query"
      },
      {
        "key": "C",
        "text": "req.params"
      },
      {
        "key": "D",
        "text": "req.body"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 81,
    "type": "judge",
    "question": "Express 框架中错误处理中间件应定义在所有路由之前。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 82,
    "type": "judge",
    "question": "Express 框架中全局中间件对所有路由都生效。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 83,
    "type": "judge",
    "question": "Express 框架中 express.json () 中间件解析的是 URL-encoded 格式的请求体。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 84,
    "type": "judge",
    "question": "express.static 是 Express 框架中处理静态资源的内置中间件。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 85,
    "type": "judge",
    "question": "Express 框架的模块化路由通过 express.Router () 创建路由对象。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 86,
    "type": "judge",
    "question": "在 Express 框架处理跨域问题时，同源策略要求两个 URL 的协议、域名、端口必须完全相同。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 87,
    "type": "judge",
    "question": "在 Express 框架中，多个中间件之间可以通过 req 对象共享数据。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 88,
    "type": "judge",
    "question": "在 Express 框架中，req.query 可以获取动态路由中的参数(如 /goods/:id)。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 89,
    "type": "judge",
    "question": "Express 框架中中间件的执行顺序与注册顺序一致。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 90,
    "type": "judge",
    "question": "在 Express 框架中，中间件中如果已经调用了 res.send ()，仍需要调用 next ()。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 91,
    "type": "judge",
    "question": "在 Express 框架开发中，POST 请求的数据在 URL 中可见，适合传递敏感信息。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 92,
    "type": "judge",
    "question": "Express 框架中局部中间件必须通过 app.use () 注册。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 93,
    "type": "judge",
    "question": "在 Express 框架中，CORS 中间件可以解决跨域问题，默认允许所有 HTTP 方法。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 94,
    "type": "judge",
    "question": "Express 框架是基于 Node.js 的 http 模块封装的。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 95,
    "type": "judge",
    "question": "Express 框架中路由级中间件只对绑定的路由及其子路由生效。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 96,
    "type": "judge",
    "question": "Express 框架中错误处理中间件的第一个参数是 err。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 97,
    "type": "judge",
    "question": "在 Express 框架中，app.listen () 方法用于创建 Express 应用实例。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 98,
    "type": "judge",
    "question": "在 Express 框架中使用第三方中间件，需要先通过 npm 安装才能使用。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 99,
    "type": "judge",
    "question": "Express 框架中 res.send () 方法在发送响应后会自动调用 res.end ()。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 100,
    "type": "judge",
    "question": "在 Express 框架处理跨域请求时，浏览器一定会发送预检请求(OPTIONS)。",
    "options": [
      {
        "key": "A",
        "text": "对"
      },
      {
        "key": "B",
        "text": "错作业详情"
      }
    ],
    "answer": [
      "B"
    ]
  }
];
