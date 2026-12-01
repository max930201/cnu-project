# PROGRESS（期末網頁引導手冊進度）

## 專案設定（步驟 0 問到的）
- 專案資料夾：就放在「資管實務專題期末網站」這個資料夾（舊網站檔案留在根目錄不動，新專案網頁檔放 `public/`）
- 繳交格式：HTML 檔，有後端時格式一樣（步驟 11 打包前再確認 `index.js`、`package.json` 要不要一起交）
- 截止日：2027/1/12
- 範圍：前後端都要，Express + SQLite，本機執行即可，不部署
- npm 套件名：`finalfile`（資料夾名稱是中文，不能當套件名）

## 完成步驟
| 步驟 | 日期 | 狀態 |
|---|---|---|
| 0 準備 | 2026-11-30 | ✅ `.gitignore`（`node_modules/`、`data.db`）、`package.json`、第一次 commit `5cb5fe1` |
| 1 Express 靜態網站 | 2026-12-01 | ✅ `index.js`（`express.static`、`path.join`、`app.listen`）、`public/index.html`、`npm start` 可啟動、瀏覽器看得到頁面；理解題三題皆過（靜態檔案＝固定現成檔案、路由＝程式現場決定內容） |

## 卡關點紀錄
- 步驟 0：`npm init -y` 因資料夾名稱含中文報 `Invalid name`；`--name=` 無效；改用不加 `-y` 的互動式 `npm init` 並手動輸入名稱成功
- 步驟 0：`.gitignore` 第一次把說明文字當成內容寫進去；`data.db/` 結尾多了 `/`（`/` 只用在資料夾）

- 步驟 1：`require express` 少括號和引號；`const app = express` 少括號；`app.use(require("path"))`、只寫 `path.join(...)` 都漏了層次；看到 `Cannot GET /` 不知道原因，經引導理解「沒告訴 Express 倉庫在哪」；`--name` 無效是我（引導者）給錯的提示

## 下一步
步驟 2：HTML 骨架與 CSS 版面（導覽列、首頁區、技術區、照片區、留言區；CSS 變數；375px 無水平捲軸；jQuery 與 main.js 皆用 `defer`，jQuery 在前）

## 提醒
- 每步完成後做一次 git commit
