window.QUESTION_BANKS = window.QUESTION_BANKS || {};

window.QUESTION_BANKS['nodejs-basic'] = [
  {
    "id": 1,
    "type": "short",
    "question": "Express 中间件是什么，中间件的三个参数 req,res,next 分别含义？",
    "options": [],
    "answer": [],
    "referenceAnswer": "中间件是访问路由时，在请求和响应之间执行的函数，可以共享 req、res 对象。req：request 请求对象，保存客户端请求信息；res：response 响应对象，用来给客户端返回数据；next：函数，调用 next() 转交控制权给下一个中间件。"
  },
  {
    "id": 2,
    "type": "short",
    "question": "简述 Node.js 事件循环的作用，浏览器事件循环和 Node 事件循环最主要的区别。",
    "options": [],
    "answer": [],
    "referenceAnswer": "事件循环：实现 Node 单线程非阻塞 IO 的核心机制，不断轮询任务队列，执行待处理任务。区别：浏览器是一个宏任务执行完，清空所有微任务；Node 事件循环是分 6 个阶段，完成一个阶段全部宏任务后，再清空微任务队列。"
  },
  {
    "id": 3,
    "type": "short",
    "question": "简述 package.json 与 package-lock.json 的区别与各自作用，并说明 dependencies 与 devDependencies 的区别。",
    "options": [],
    "answer": [],
    "referenceAnswer": "package.json：项目描述文件，记录项目名称、版本、脚本、依赖声明，记录依赖版本范围。package-lock.json：锁定文件，记录精确安装版本和依赖树，保证不同环境安装依赖版本完全一致。dependencies：项目生产运行需要的依赖，上线也要打包；devDependencies：仅开发阶段使用的依赖（如 babel、测试工具），上线打包不会携带。"
  },
  {
    "id": 4,
    "type": "short",
    "question": "简述 Node.js 中回调函数、Promise 与 async/await 三种异步写法的区别，说明什么是“回调地狱”，以及在 async/await 中应当如何处理异步错误。",
    "options": [],
    "answer": [],
    "referenceAnswer": "区别：回调函数：异步完成后调用传入回调，嵌套多层时代码横向拉长；Promise：链式调用.then()，把异步结果封装成对象，解决多层嵌套；async/await：Promise 语法糖，用同步写法书写异步代码，可读性最高。回调地狱：多层异步回调嵌套，代码向右层层缩进，可读性差、难以维护。async/await 错误处理：使用 try/catch 捕获异常；也可以给 await 后的 Promise 添加.catch()。"
  },
  {
    "id": 5,
    "type": "short",
    "question": "简述 GET 和 POST 请求的区别。",
    "options": [],
    "answer": [],
    "referenceAnswer": "GET：参数拼在 URL 地址栏，有长度限制，一般用于查询数据，可缓存；POST：数据放在请求体 body，无固定长度限制，用于提交新增/修改数据，不默认缓存。"
  },
  {
    "id": 6,
    "type": "short",
    "question": "简述 fs 模块中同步方法与异步方法的区别，并说明实际开发中为什么优先使用异步方法。",
    "options": [],
    "answer": [],
    "referenceAnswer": "区别：同步 fs 方法：代码会阻塞主线程，执行完成后才继续向下执行，方法带 Sync 后缀，通过返回值拿到结果；异步 fs 方法：不阻塞主线程，文件操作交给底层，完成后通过回调/Promise 返回结果。开发优先异步原因：Node 是单线程，同步方法会阻塞整个服务，服务器无法处理其他请求；异步不阻塞，并发性能更好。"
  },
  {
    "id": 7,
    "type": "short",
    "question": "什么是数据库连接池，使用连接池相比每次新建连接有哪些优势？",
    "options": [],
    "answer": [],
    "referenceAnswer": "数据库连接池是预先创建好一批数据库连接，放在池中复用的管理工具。优势：避免频繁创建/销毁连接带来的性能开销；复用连接，提升数据库访问速度；控制最大连接数量，防止数据库连接被耗尽，保护数据库。"
  },
  {
    "id": 8,
    "type": "short",
    "question": "简述 Node.js 中 CommonJS 模块化的实现方式，并说明 module.exports 与 exports 的区别，以及为什么不能直接写 exports={}。",
    "options": [],
    "answer": [],
    "referenceAnswer": "CommonJS：Node 默认模块化规范。通过 require() 导入模块，module.exports 导出模块，每个 js 文件是独立模块，拥有独立作用域。module.exports：真正的导出对象；exports：只是 module.exports 的引用别名，初始指向同一个对象。不能直接写 exports={}：这会切断 exports 对 module.exports 的引用，仅仅修改 exports 变量，不会修改真正导出的 module.exports，导出内容失效。"
  },
  {
    "id": 9,
    "type": "short",
    "question": "简述 Express 中 express.static() 托管静态资源的作用，并说明设置多个静态目录时的查找顺序，以及它与自定义路由的先后关系。",
    "options": [],
    "answer": [],
    "referenceAnswer": "作用：快速托管静态资源（图片、css、js、html），访问对应路径自动返回文件，不用手写大量文件读取路由。多个静态目录：按 app.use 书写顺序依次查找，找到匹配文件就直接返回，不再继续查找后续目录。优先级：代码顺序决定先后，写在前面的中间件先执行；静态资源中间件和自定义路由谁写在前，谁先匹配。一般静态托管写在自定义路由之前。"
  },
  {
    "id": 10,
    "type": "short",
    "question": "简述 HTTP 状态码 200、301、404、500 各自的含义，并说明在 Express 中设置响应状态码的两种写法。",
    "options": [],
    "answer": [],
    "referenceAnswer": "200 OK：请求成功；301 Moved Permanently：永久重定向；404 Not Found：资源不存在；500 Internal Server Error：服务器内部错误。Express 设置状态码写法：① res.status(200).send('ok') ② res.statusCode=200; res.send('ok')"
  },
  {
    "id": 11,
    "type": "short",
    "question": "什么是跨域，Node 后端解决跨域的两种常用方案？",
    "options": [],
    "answer": [],
    "referenceAnswer": "跨域：浏览器同源策略，协议、域名、端口任一不同，前端 AJAX 请求被浏览器拦截。后端方案：① CORS 跨域资源共享（设置响应头）；② 使用代理服务器（http-proxy-middleware）。"
  },
  {
    "id": 12,
    "type": "short",
    "question": "简述 Express 中 express.Router() 的作用，并说明把一个路由模块挂载到主应用上的完整步骤。",
    "options": [],
    "answer": [],
    "referenceAnswer": "作用：创建独立路由实例，实现路由模块化拆分，把不同业务路由抽离成单独文件，代码解耦。挂载步骤：在路由模块：const router=express.Router()，编写 router.get/post 路由；路由模块末尾导出：module.exports=router；主 app 文件：const 路由变量=require('./路由文件')；使用 app.use('/前缀', 路由变量) 完成挂载。"
  },
  {
    "id": 13,
    "type": "short",
    "question": "什么是流（Stream），Node 中 4 种基础流分别是什么，流的好处？",
    "options": [],
    "answer": [],
    "referenceAnswer": "流是处理大文件的方式，分块读取/写入数据，不需要一次性把整个文件载入内存。四类流：Readable 可读流、Writable 可写流、Duplex 双工流、Transform 转换流。优点：节省内存，适合超大文件，边读边处理，降低内存占用。"
  },
  {
    "id": 14,
    "type": "short",
    "question": "简述 Node 单线程的优缺点。",
    "options": [],
    "answer": [],
    "referenceAnswer": "优点：没有多线程锁竞争，编程简单，内存开销小，IO 密集场景并发能力强。缺点：CPU 密集运算会阻塞主线程；一旦抛出未捕获异常，整个服务崩溃。解决方案：使用子进程 cluster 集群。"
  },
  {
    "id": 15,
    "type": "short",
    "question": "简述 Koa 中间件的“洋葱模型”执行顺序，并说明 async/await 在其中的作用。",
    "options": [],
    "answer": [],
    "referenceAnswer": "洋葱模型：先进先入，后进先出。请求从外到内依次进入中间件，遇到 next() 进入下一个中间件；所有内层中间件执行完毕后，从内向外回溯执行 next 之后的代码，像洋葱一样。async/await 作用：支持在中间件中等待异步操作，让异步代码按顺序执行，优雅处理异步逻辑，保证洋葱模型异步场景下顺序正确。"
  },
  {
    "id": 16,
    "type": "short",
    "question": "简述使用 Node.js 内置 http 模块创建 Web 服务器并返回一个 HTML 页面的完整步骤，并说明 Content-Type 响应头的作用。",
    "options": [],
    "answer": [],
    "referenceAnswer": "步骤：引入内置 http 模块 const http=require('http')；创建服务器实例 const server=http.createServer((req,res)=>{})；在回调内设置响应头、状态码，写入 html 内容；调用 res.end() 结束响应；调用 server.listen(端口，回调) 启动服务器监听端口。Content-Type：告诉浏览器返回数据的 MIME 类型，浏览器按对应格式解析内容；返回 html 时设置 text/html，浏览器才会渲染页面，而不是当成纯文本。"
  },
  {
    "id": 17,
    "type": "short",
    "question": "简述什么是 Buffer，Buffer 和字符串的关系？",
    "options": [],
    "answer": [],
    "referenceAnswer": "Buffer 是 Node 内置类，代表二进制缓冲区，用来处理二进制数据（图片、文件、网络字节）。字符串是字符，Buffer 是底层字节；字符串和 Buffer 可以互相转换（toString / Buffer.from）。"
  },
  {
    "id": 18,
    "type": "short",
    "question": "简述 require 的模块查找规则。",
    "options": [],
    "answer": [],
    "referenceAnswer": "如果路径以./、../或/开头，按文件路径查找 js/json/node 文件；不带路径，当作第三方包，查找当前目录 node_modules；向上逐级递归查找父目录 node_modules；找到包后读取 package.json 的 main 字段作为入口文件。"
  },
  {
    "id": 19,
    "type": "short",
    "question": "简述 Node 中进程 process 对象作用，process.env 作用。",
    "options": [],
    "answer": [],
    "referenceAnswer": "process 代表当前 Node 进程，提供进程信息、控制进程。process.env：保存系统环境变量，可以区分开发/生产环境，配置数据库地址、端口等。"
  },
  {
    "id": 20,
    "type": "short",
    "question": "什么是 RESTful API，简述它设计思想。",
    "options": [],
    "answer": [],
    "referenceAnswer": "RESTful 是一套 API 设计规范。思想：把后端资源作为核心，用 HTTP 方法表达动作：GET 查、POST 新增、PUT 修改、DELETE 删除；使用统一资源路径，用状态码表达结果。"
  }
];
