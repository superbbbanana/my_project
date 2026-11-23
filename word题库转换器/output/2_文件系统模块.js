window.QUESTIONS = [
  {
    "id": 1,
    "type": "single",
    "question": "若要强制删除不存在的路径且不报错，fs.rm (        ) 需要设置哪个选项?",
    "options": [
      {
        "key": "A",
        "text": "force: true"
      },
      {
        "key": "B",
        "text": "ignore: true"
      },
      {
        "key": "C",
        "text": "skip: true"
      },
      {
        "key": "D",
        "text": "silent: true"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 2,
    "type": "single",
    "question": "若要向文件末尾追加内容，应使用哪个方法?",
    "options": [
      {
        "key": "A",
        "text": "fs.writeFile (        )"
      },
      {
        "key": "B",
        "text": "fs.addFile (        )"
      },
      {
        "key": "C",
        "text": "fs.appendFile (        )"
      },
      {
        "key": "D",
        "text": "fs.updateFile (        )"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 3,
    "type": "single",
    "question": "使用 fs 模块前，正确的导入方式是?",
    "options": [
      {
        "key": "A",
        "text": "import fs from 'fs'"
      },
      {
        "key": "B",
        "text": "require ('fs') as fs"
      },
      {
        "key": "C",
        "text": "include 'fs'"
      },
      {
        "key": "D",
        "text": "const fs = require ('fs')"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 4,
    "type": "single",
    "question": "以下哪个方法的同步版本是 fs.readFileSync (        )?",
    "options": [
      {
        "key": "A",
        "text": "fs.readdir (        )"
      },
      {
        "key": "B",
        "text": "fs.read (        )"
      },
      {
        "key": "C",
        "text": "fs.readFile (        )"
      },
      {
        "key": "D",
        "text": "fs.readDir (        )"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 5,
    "type": "single",
    "question": "以下哪个命令用于在 Windows 系统中查看目录内容?",
    "options": [
      {
        "key": "A",
        "text": "dir"
      },
      {
        "key": "B",
        "text": "pwd"
      },
      {
        "key": "C",
        "text": "ls"
      },
      {
        "key": "D",
        "text": "cd"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 6,
    "type": "single",
    "question": "使用 fs.writeFile (        ) 时，若文件不存在会怎样?",
    "options": [
      {
        "key": "A",
        "text": "抛出异常"
      },
      {
        "key": "B",
        "text": "自动创建文件并写入"
      },
      {
        "key": "C",
        "text": "报错"
      },
      {
        "key": "D",
        "text": "忽略操作"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 7,
    "type": "single",
    "question": "fs.rmdir (        ) 默认只能删除哪种目录?",
    "options": [
      {
        "key": "A",
        "text": "系统目录"
      },
      {
        "key": "B",
        "text": "多级目录"
      },
      {
        "key": "C",
        "text": "非空目录"
      },
      {
        "key": "D",
        "text": "空目录"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 8,
    "type": "single",
    "question": "以下哪个是 Node.js 中与文件系统交互的内置模块?",
    "options": [
      {
        "key": "A",
        "text": "fs"
      },
      {
        "key": "B",
        "text": "http"
      },
      {
        "key": "C",
        "text": "path"
      },
      {
        "key": "D",
        "text": "url"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 9,
    "type": "single",
    "question": "以下哪种路径方式可以避免路径动态拼接错误?",
    "options": [
      {
        "key": "A",
        "text": "相对路径(./ 开头)"
      },
      {
        "key": "B",
        "text": "绝对路径(如 C:/test/)"
      },
      {
        "key": "C",
        "text": "以上都不对"
      },
      {
        "key": "D",
        "text": "相对路径(../ 开头)"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 10,
    "type": "single",
    "question": "以下哪个方法用于创建目录，且支持递归创建多级目录?",
    "options": [
      {
        "key": "A",
        "text": "fs.createDirectory (        )"
      },
      {
        "key": "B",
        "text": "fs.makeDirectory (        )"
      },
      {
        "key": "C",
        "text": "fs.mkdir (        )"
      },
      {
        "key": "D",
        "text": "fs.createDir (        )"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 11,
    "type": "single",
    "question": "以下哪个方法用于向文件中写入内容，且会覆盖文件原有内容?",
    "options": [
      {
        "key": "A",
        "text": "fs.writeFile (        )"
      },
      {
        "key": "B",
        "text": "fs.addFile (        )"
      },
      {
        "key": "C",
        "text": "fs.appendFile (        )"
      },
      {
        "key": "D",
        "text": "fs.insertFile (        )"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 12,
    "type": "single",
    "question": "异步操作中，回调函数的第一个参数通常是?",
    "options": [
      {
        "key": "A",
        "text": "路径信息"
      },
      {
        "key": "B",
        "text": "错误信息(err)"
      },
      {
        "key": "C",
        "text": "状态码"
      },
      {
        "key": "D",
        "text": "结果数据"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 13,
    "type": "single",
    "question": "以下哪个方法用于删除文件?",
    "options": [
      {
        "key": "A",
        "text": "fs.delete (        )"
      },
      {
        "key": "B",
        "text": "fs.unlink (        )"
      },
      {
        "key": "C",
        "text": "fs.remove (        )"
      },
      {
        "key": "D",
        "text": "fs.rmFile (        )"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 14,
    "type": "single",
    "question": "以下哪个方法用于同步判断路径是否存在?",
    "options": [
      {
        "key": "A",
        "text": "fs.exists (        )"
      },
      {
        "key": "B",
        "text": "fs.existsSync (        )"
      },
      {
        "key": "C",
        "text": "fs.hasPath (        )"
      },
      {
        "key": "D",
        "text": "fs.pathExists (        )"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 15,
    "type": "single",
    "question": "Node.js 的 fs 模块基于哪个引擎?",
    "options": [
      {
        "key": "A",
        "text": "SpiderMonkey"
      },
      {
        "key": "B",
        "text": "V8"
      },
      {
        "key": "C",
        "text": "Chakra"
      },
      {
        "key": "D",
        "text": "JavaScriptCore"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 16,
    "type": "single",
    "question": "fs.read (        ) 方法中，用于指定从文件哪个位置开始写入的参数是?",
    "options": [
      {
        "key": "A",
        "text": "length"
      },
      {
        "key": "B",
        "text": "offset"
      },
      {
        "key": "C",
        "text": "position"
      },
      {
        "key": "D",
        "text": "start"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 17,
    "type": "single",
    "question": "使用 fs.rm (        ) 删除非空目录时，必须设置的选项是?",
    "options": [
      {
        "key": "A",
        "text": "all: true"
      },
      {
        "key": "B",
        "text": "deep: true"
      },
      {
        "key": "C",
        "text": "force: true"
      },
      {
        "key": "D",
        "text": "recursive: true"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 18,
    "type": "single",
    "question": "以下哪个方法用于读取目录下的文件和子目录信息?",
    "options": [
      {
        "key": "A",
        "text": "fs.readdir (        )"
      },
      {
        "key": "B",
        "text": "fs.readDirectory (        )"
      },
      {
        "key": "C",
        "text": "fs.getDir (        )"
      },
      {
        "key": "D",
        "text": "fs.listDir (        )"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 19,
    "type": "single",
    "question": "若要读取指定文件的内容，且希望程序等待读取完成后再执行后续代码，应使用哪个方法?",
    "options": [
      {
        "key": "A",
        "text": "fs.readFile (        )"
      },
      {
        "key": "B",
        "text": "fs.read (        )"
      },
      {
        "key": "C",
        "text": "fs.open (        )"
      },
      {
        "key": "D",
        "text": "fs.readFileSync (        )"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 20,
    "type": "single",
    "question": "以下哪个不是 fs.open (        ) 方法的 flags 参数值?",
    "options": [
      {
        "key": "A",
        "text": "'w'"
      },
      {
        "key": "B",
        "text": "'r'"
      },
      {
        "key": "C",
        "text": "'c'"
      },
      {
        "key": "D",
        "text": "'a'"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 21,
    "type": "single",
    "question": "以下哪个方法用于随机读写文件时打开文件?",
    "options": [
      {
        "key": "A",
        "text": "fs.openFile (        )"
      },
      {
        "key": "B",
        "text": "fs.randomOpen (        )"
      },
      {
        "key": "C",
        "text": "fs.readWrite (        )"
      },
      {
        "key": "D",
        "text": "fs.open (        )"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 22,
    "type": "single",
    "question": "使用 fs.mkdir (        ) 创建多级目录(如 a/b/c)时，需要设置哪个选项?",
    "options": [
      {
        "key": "A",
        "text": "recursive: true"
      },
      {
        "key": "B",
        "text": "deep: true"
      },
      {
        "key": "C",
        "text": "multi: true"
      },
      {
        "key": "D",
        "text": "level: 3"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 23,
    "type": "single",
    "question": "同步方法与异步方法的主要区别是?",
    "options": [
      {
        "key": "A",
        "text": "同步方法会阻塞后续代码执行，异步方法不会"
      },
      {
        "key": "B",
        "text": "同步方法只能操作文件，异步方法只能操作目录"
      },
      {
        "key": "C",
        "text": "异步方法需要回调函数，同步方法不需要"
      },
      {
        "key": "D",
        "text": "同步方法速度更快"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 24,
    "type": "single",
    "question": "以下哪个是 fs.readFile (        ) 的异步回调函数的正确参数格式?",
    "options": [
      {
        "key": "A",
        "text": "(path, data) => {        }"
      },
      {
        "key": "B",
        "text": "(err, data) => {        }"
      },
      {
        "key": "C",
        "text": "(status, data) => {        }"
      },
      {
        "key": "D",
        "text": "(data, err) => {        }"
      }
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": 25,
    "type": "single",
    "question": "要判断一个路径是否为文件，可使用 fs.stat (        ) 返回的 stats 对象的哪个方法?",
    "options": [
      {
        "key": "A",
        "text": "isDocument (        )"
      },
      {
        "key": "B",
        "text": "isFiletype (        )"
      },
      {
        "key": "C",
        "text": "isFile (        )"
      },
      {
        "key": "D",
        "text": "isFilepath (        )"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 26,
    "type": "single",
    "question": "fs.open (        ) 方法中，'a' 标志表示什么模式?",
    "options": [
      {
        "key": "A",
        "text": "写入模式(覆盖原有内容)"
      },
      {
        "key": "B",
        "text": "只读模式"
      },
      {
        "key": "C",
        "text": "读写模式"
      },
      {
        "key": "D",
        "text": "追加模式(在文件末尾写入)"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 27,
    "type": "single",
    "question": "__dirname 的作用是?",
    "options": [
      {
        "key": "A",
        "text": "获取系统根目录"
      },
      {
        "key": "B",
        "text": "获取项目根目录"
      },
      {
        "key": "C",
        "text": "获取当前运行的 JS 文件所在的目录"
      },
      {
        "key": "D",
        "text": "获取当前执行 node 命令的目录"
      }
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": 28,
    "type": "single",
    "question": "相对路径的基准是?",
    "options": [
      {
        "key": "A",
        "text": "当前 JS 文件所在目录"
      },
      {
        "key": "B",
        "text": "项目根目录"
      },
      {
        "key": "C",
        "text": "系统根目录"
      },
      {
        "key": "D",
        "text": "执行 node 命令时的目录"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 29,
    "type": "single",
    "question": "以下哪个方法可以获取文件的元信息(如大小、创建时间等)?",
    "options": [
      {
        "key": "A",
        "text": "fs.meta (        )"
      },
      {
        "key": "B",
        "text": "fs.fileInfo (        )"
      },
      {
        "key": "C",
        "text": "fs.getInfo (        )"
      },
      {
        "key": "D",
        "text": "fs.stat (        )"
      }
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": 30,
    "type": "single",
    "question": "若要在读取目录时区分文件和目录类型，需要在 fs.readdir (        ) 的 options 中设置哪个属性?",
    "options": [
      {
        "key": "A",
        "text": "withFileTypes: true"
      },
      {
        "key": "B",
        "text": "fileType: true"
      },
      {
        "key": "C",
        "text": "distinguish: true"
      },
      {
        "key": "D",
        "text": "type: true"
      }
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": 31,
    "type": "judge",
    "question": "fs.open (        ) 的 'w' 标志表示写入模式，若文件不存在则创建，存在则清空。",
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
    "id": 32,
    "type": "judge",
    "question": "fs.rm (        ) 删除非空目录时，必须设置 recursive: true。",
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
    "id": 33,
    "type": "judge",
    "question": "____dirname 可以获取当前执行 node 命令的目录。",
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
    "id": 34,
    "type": "judge",
    "question": "异步操作的回调函数中，若操作成功，err 参数的值为 null。",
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
    "id": 35,
    "type": "judge",
    "question": "fs.unlink ____ 既可以删除文件，也可以删除目录。",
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
    "id": 36,
    "type": "judge",
    "question": "fs.readdir (        ) 的 withFileTypes 选项设为 true 时，返回的是 fs.Dirent 对象。",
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
    "id": 37,
    "type": "judge",
    "question": "使用绝对路径可以避免路径动态拼接错误的问题。",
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
    "id": 38,
    "type": "judge",
    "question": "相对路径以./ 或../ 开头，其基准是当前 JS 文件所在目录。",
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
    "id": 39,
    "type": "judge",
    "question": "同步方法会阻塞后续代码执行，适合处理耗时操作。",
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
    "id": 40,
    "type": "judge",
    "question": "fs 模块是 Node.js 的内置模块，使用前需要先通过 npm 安装。",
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
    "id": 41,
    "type": "judge",
    "question": "fs.mkdir ____ 默认可以直接创建多级目录(如 a/b/c)。",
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
    "id": 42,
    "type": "judge",
    "question": "fs.existsSync ____ 是异步方法，需要通过回调函数获取结果。",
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
    "id": 43,
    "type": "judge",
    "question": "fs.writeFile (        ) 向文件写入内容时，会覆盖文件原有的内容。",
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
    "id": 44,
    "type": "judge",
    "question": "fs.appendFile (        ) 用于向文件中追加内容，不会覆盖原有内容。",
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
    "id": 45,
    "type": "judge",
    "question": "fs.stat (        ) 可以获取文件的大小、创建时间等元信息。",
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
      "A"
    ]
  }
];
