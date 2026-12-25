# 廟外的後端

一個 Postgres 結構（`schema.sql`）加一個無狀態的 API（`api.mjs`）。同一份 API 可以在 Supabase Edge Function、Node 或自己的主機上跑。

## 規則

- 沒有帳號。每台裝置自己做一把鑰匙，送出的每一樣都簽名，伺服器只存公開的那一半。
- 寫字的東西和島都先等人看，看過才公開。寫字預設關著，由顧廟的人打開。
- 網站用的角色 `temple_api` 看不到任何表格，只能呼叫列出來的函式。
- 不存 IP。用當天的鹽算成代碼擋灌水，隔天連鹽一起刪掉。
- 開放、撤下、結算都記在公開帳本 `/api/ledger`，每一筆包著上一筆的雜湊，任何人都能重算。
- 任何人都能從 `/api/isle/<id>` 拿到作者的簽章，自己驗證。

## 測試

```
node server/test.mjs postgres://postgres@127.0.0.1:5432/test          # 會清空 temple 結構
node tools/serve.mjs dist-debug 8110 postgres://postgres@127.0.0.1:5432/play
node tools/town.e2e.mjs 8110 postgres://postgres@127.0.0.1:5432/play  # 三個人用瀏覽器走一遍
```

## 上線

1. 在資料庫跑 `schema.sql`。可以重複跑。
2. `node server/bundle.mjs`，把 `server/out/temple.js` 部署成名叫 `temple` 的 Edge Function，關掉 `verify_jwt`（簽章由我們自己驗）。
3. `vercel.json` 加一條轉送，網站的 CSP 不用改：
   `"rewrites": [{ "source": "/api/:path*", "destination": "https://<專案>.supabase.co/functions/v1/temple/:path*" }]`
4. 第一位顧廟的人：在網站送出任何一樣東西，再到資料庫把他的 `temple.person.keeper` 改成 `true`。
5. 專業人員看過危機流程之後，顧廟的人才在「等人看的」裡打開「讓人寫字」。

退回：拿掉那條轉送，網站就回到單機模式，照常能走、能蓋。資料庫 `drop schema temple cascade` 就清乾淨。

## 已知的限制

- 直接打 Edge Function 的人可以假造來源位址，所以每日次數擋不住有心人。後面還有三道：每條路每天的上限、等著看的總量上限、先審後放。
