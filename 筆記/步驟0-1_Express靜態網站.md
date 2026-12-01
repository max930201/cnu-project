# 步驟 0～1：準備專案與 Express 靜態網站

> 日期：2026/11/30 ～ 12/01
> 目標：用 Express 在自己的電腦上架一個伺服器，輸入 `http://localhost:3000` 就能看到網頁
> 用到的技術：`git init`、`.gitignore`、`npm init`、`npm install`、`require`、`express.static`、`path.join`、`app.listen`

---

## 目錄

1. [先搞懂：網站是怎麼運作的](#一先搞懂網站是怎麼運作的)
2. [名詞小辭典](#二名詞小辭典)
3. [專案資料夾長什麼樣子](#三專案資料夾長什麼樣子)
4. [一步一步怎麼做](#四一步一步怎麼做)
5. [逐行看懂 index.js](#五逐行看懂-indexjs)
6. [package.json 是做什麼的](#六packagejson-是做什麼的)
7. [public 和 index.html 的用意](#七public-和-indexhtml-的用意)
8. [踩過的坑](#八踩過的坑)
9. [理解題](#九理解題)
10. [目前進度](#十目前進度)

---

## 一、先搞懂：網站是怎麼運作的

打開網頁，其實是兩個角色在對話：

| 角色 | 在哪 | 做什麼 |
|---|---|---|
| **瀏覽器** | 你這邊 | 要東西 |
| **伺服器** | 網站那邊 | 給東西 |

像在餐廳點餐：

1. 瀏覽器說：「請給我首頁。」（**請求**）
2. 伺服器找到首頁檔案，送回去。（**回應**）
3. 瀏覽器把收到的檔案顯示成畫面。

之前做的網站是直接用瀏覽器開檔案，**沒有伺服器**。現在要在自己的電腦上做一個伺服器。

---

## 二、名詞小辭典

| 名詞 | 白話解釋 |
|---|---|
| **Node.js** | 讓 JavaScript 可以在「瀏覽器外面」執行的工具。有了它才能用 JS 寫伺服器 |
| **Express** | 別人寫好的工具包，把「架伺服器」變簡單。就像 jQuery 之於原生 JS |
| **npm** | Node.js 附的「套件商店」，用來下載 Express 這類工具包 |
| **套件** | 別人寫好、可以拿來用的程式 |
| **localhost** | 「我自己這台電腦」的意思 |
| **埠號（port）** | 像大樓的門牌，`localhost:3000` 的 3000 就是 |
| **靜態檔案** | 檔案內容固定、放在哪就給哪的檔案，例如 html、css、圖片 |
| **GET** | 瀏覽器的請求方式之一，意思是「給我這個東西」 |
| **路徑 `/`** | 網站首頁 |

---

## 三、專案資料夾長什麼樣子

```
資管實務專題期末網站/
├─ package.json     ← 說明書：要哪些套件、快捷指令
├─ .gitignore       ← 告訴 git 哪些東西不要追蹤
├─ index.js         ← 伺服器本體
├─ node_modules/    ← 套件實際下載的地方（不進 git）
└─ public/          ← 倉庫：要給瀏覽器的檔案
   └─ index.html    ← 首頁
```

**一句話串起來**：`package.json` 說「需要 express」；`index.js` 用 express 蓋店，指定 `public` 是倉庫；瀏覽器來要東西，就從倉庫的 `index.html` 拿。

---

## 四、一步一步怎麼做

### 步驟 0：準備

1. 確認 Node.js 版本：`node -v`（要 18 以上）
2. `git init`：把這個資料夾變成 git 儲存庫
3. `npm init`：產生 `package.json`
   - **不要加 `-y`**：資料夾名稱是中文，npm 的套件名只能是小寫英文，加 `-y` 會報 `Invalid name`
   - 互動式問你 `package name:` 時，自己輸入英文名字（我用 `finalfile`），其他題按 Enter，最後輸入 `yes`
4. 建立 `.gitignore`，寫入兩行：
   - 資料夾：名稱後面加 `/`
   - 檔案：直接寫檔名
   - 要忽略的是 `node_modules/` 和 `data.db`
5. 第一次 commit：`git add .`、`git commit -m "訊息"`

### 步驟 1：Express 靜態網站

1. **安裝 express**：`npm install express`
   - 做了兩件事：下載到 `node_modules/`，並在 `package.json` 新增 `dependencies` 記錄它
2. **建立 `public/index.html`**：放一個最小的頁面（一個 `<h1>` 就好）
3. **建立 `index.js`**：蓋店、指定倉庫、開門營業（下一節逐行說明）
4. **啟動伺服器**：終端機執行 `node index.js`
   - 終端機會「停在那裡」不結束，這是正常的，代表伺服器正在跑
   - 想停止：按 **Ctrl + C**
5. **打開瀏覽器**：`http://localhost:3000`
6. **改了 index.js 之後**：要先 Ctrl + C 停掉，再重新執行，伺服器程式不會自動更新

---

## 五、逐行看懂 index.js

```js
const path = require("path")
const express = require("express");
const app = express();
app.use(express.static(path.join(__dirname,"public")))
app.listen(3000,function(){
    console.log("開始執行express");
})
```

| 程式 | 白話 |
|---|---|
| `require("path")` | 借來 Node.js 內建的「路徑工具」。`require` 的意思就是「借來用」 |
| `require("express")` | 借來剛剛安裝的 Express 工具包 |
| `const app = express();` | 用工具包**蓋出一間店**，叫 `app`。之後所有設定都是在設定這間店 |
| `app.use(...)` | 把一個功能「裝進」店裡 |
| `express.static(位置)` | 功能：「把這個資料夾當成靜態檔案提供出去」 |
| `path.join(__dirname,"public")` | 算出 `public` 資料夾的完整位置 |
| `__dirname` | Node.js 提供的變數：**這個檔案所在資料夾的完整路徑** |
| `app.listen(3000, 函式)` | **開店營業**，在 3000 號窗口等客人；營業成功後執行後面的函式 |

### 那一行最重要的，由內往外看三層

```
app.use( express.static( path.join(__dirname,"public") ) )
   ③          ②                    ①
```

1. `path.join(...)`：算出倉庫位置
2. `express.static(...)`：用位置建立「提供檔案」的功能
3. `app.use(...)`：把功能裝到店裡

> 比喻：店員（Express）不知道倉庫在哪。這一行是告訴他：「客人來要東西，就去這個倉庫找。」

### 為什麼 `app.use` 要寫在 `app.listen` 之前？

先設定好店員怎麼做事，才開門營業。順序反過來，客人進門時店員還沒學會怎麼做事。

### 新語法重點

| 語法 | 重點 |
|---|---|
| `require("套件名")` | 括號要有，套件名是**字串要加引號**；回傳的東西要存進變數 |
| `express()` | 要加括號，才是「執行」。少了括號只是拿到函式本身 |
| `app.listen(埠號, 函式)` | 第二個參數是「啟動後才會執行」的函式 |
| `__dirname` | 是變數，**不加引號** |
| `"public"` | 是資料夾名稱字串，**要加引號** |

---

## 六、package.json 是做什麼的

它是專案的**身分證和購物清單**，有兩個主要用途：

**1. 記錄專案需要哪些套件**

```json
"dependencies": { "express": "^5.3.0" }
```

意思是「這個專案需要 express，版本 5.3.0 以上」。別人拿到你的專案，只要執行 `npm install`（不加套件名），npm 就會照這份清單把套件全部下載回來。

**所以 `node_modules/` 不用存進 git**：
- `package.json` 是**清單**，只有幾行字
- `node_modules/` 是**照清單下載的結果**，動輒好幾千個檔案，隨時可以重新產生

**2. 記錄快捷指令**

`"scripts"` 欄位可以幫長指令取簡短的名字。下一個任務會把 `node index.js` 取名為 `start`，之後打 `npm start` 就能啟動。

JSON 的規則：
- 名稱和值都用**雙引號**
- 項目之間用**逗號**分隔
- **最後一項後面不加逗號**

---

## 七、public 和 index.html 的用意

**`public/`＝倉庫**，專門放「要給瀏覽器的東西」：網頁、CSS、圖片、前端 JS。

為什麼要特地用一個資料夾？因為**資料夾外面的檔案不會被送出去**。

專案根目錄有 `index.js`、`package.json`，之後還有 `data.db`，這些是伺服器自己用的，不能讓人用瀏覽器直接拿走。要公開的放進 `public/`，其他的留在外面，就有了一道隔離。

**`public/index.html`＝倉庫裡的首頁**。只輸入 `http://localhost:3000`、沒指定檔名時，Express 會自動找 `index.html`，這是網頁世界的慣例。

> 注意：根目錄還有舊網站的 `index.html`，和 `public/index.html` 是**兩個不同的檔案**。Express 只提供 `public/` 裡面的，不會碰到舊的。

---

## 八、踩過的坑

| # | 症狀 | 原因 | 解法 |
|---|---|---|---|
| 1 | `npm init -y` 報 `Invalid name: "資管實務專題期末網站"` | npm 預設用資料夾名稱當套件名，中文不合法 | 不加 `-y`，互動式輸入英文名稱 |
| 2 | `npm init -y --name=xxx` 一樣報錯 | `--name` 對 `-y` 沒有作用，npm 還是去讀資料夾名稱 | 同上，改用互動式 |
| 3 | `.gitignore` 內容變成說明文字 | 把教學說明整行複製進去，git 把每一行都當成要忽略的檔名 | 檔案裡只寫「要忽略的名稱」，每行一個 |
| 4 | `data.db/` 沒有擋到 `data.db` 檔案 | 結尾的 `/` 代表「資料夾」，但 `data.db` 是檔案 | 檔案不加 `/` |
| 5 | `.gitignore` 的行尾註解失效 | 註解只能單獨一行，`data.db # 說明` 會被當成檔名 | `#` 放在行首，單獨一行 |
| 6 | `require express` 報錯 | `require` 是函式要加括號，套件名是字串要加引號 | `require("express")` |
| 7 | `const app = express` 之後 app 不能用 | 少了括號，`app` 只是函式本身 | `express()` |
| 8 | 瀏覽器顯示 `Cannot GET /` | 只開了店，沒告訴 Express 倉庫在哪 | 加 `app.use(express.static(...))` |
| 9 | `app.use(require("path"))` 報錯 | `app.use` 裡要放「功能」，放了工具箱 | 用 `express.static(...)` 包起來 |
| 10 | 只寫 `path.join(...)` 還是 `Cannot GET /` | 算出路徑後丟掉了，沒人使用 | 外面包上 `express.static` 和 `app.use` |
| 11 | 改了 index.js 但畫面沒變 | 伺服器還在跑舊版本 | Ctrl + C 停掉，重新 `node index.js` |

### `.gitignore` 規則整理

```
# 套件資料夾（資料夾加 /）
node_modules/
# 資料庫檔案（檔案直接寫檔名）
data.db
```

- `#` 在行首＝註解
- 空行會被忽略
- 檢查規則有沒有生效：`git check-ignore -v 路徑`

### 看到 `\345\267\262...` 這種亂碼不用怕

`git status` 預設會把中文檔名顯示成這種跳脫格式，檔案本身沒壞。

---

## 九、理解題

1. `node_modules/` 這麼大，為什麼可以不放進 git？別人拿到專案後怎麼補回來？
   - 答：`package.json` 是清單，`node_modules/` 是照清單下載的結果；別人執行 `npm install` 就能補回來。
2. `Cannot GET /` 是什麼意思？（用餐廳比喻想想）
   - 提示：店開了、窗口也開了，但店員不知道倉庫在哪，客人來要東西會怎樣？
3. 靜態檔案和路由有什麼不同？
   - 提示：想想 `Cannot GET /`，以及用了 `express.static` 之後瀏覽器看到的是什麼。
4. 為什麼 `app.use(express.static(...))` 要寫在 `app.listen` 之前？

---

## 十、目前進度

| 項目 | 狀態 |
|---|---|
| 步驟 0：`.gitignore`、`package.json`、第一次 commit | ✅ |
| 步驟 1：安裝 express | ✅ |
| 步驟 1：`public/index.html` | ✅ |
| 步驟 1：`index.js`（`express.static`、`app.listen`） | ✅，瀏覽器看得到頁面 |
| 步驟 1：`package.json` 加 `start` 指令，用 `npm start` 啟動 | ⬜ |
| 步驟 1：理解題 2～4 | ⬜ |
| 步驟 1 結束後 git commit | ⬜ |

下一步：步驟 2 HTML 骨架與 CSS 版面（導覽列、首頁區、技術區、照片區、留言區；CSS 變數；手機寬度不破版）。
