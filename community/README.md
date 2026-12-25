# 廟外的更新清單

`updates.json` 是「審過的新東西」唯一的紀錄。加一筆並併進 `main`，隔天清晨五點多會發到 Discord。

```json
[
  {
    "id": "skill-swap",
    "name": "技能交換欄",
    "by": "筆名",
    "url": "https://mindtemple.dazepool.com/",
    "date": "2027-01-10"
  }
]
```

- 只能有這五欄，網址只能是本站。廟裡的任何動靜都不寫進來：誰來過、寫了什麼、有沒有看到求助視窗。
- 同一個 `id` 只公告一次。改名稱不會再發，刪掉也不會通知。
- 檢查格式：`node tools/announce.mjs --check`
- 跑測試：`node --test tools/announce.test.mjs`

webhook 網址等於發文的鑰匙，只放在 GitHub 的 Actions secrets（`DISCORD_WEBHOOK_URL`），不要寫進檔案。外洩了就在 Discord 刪掉那個 webhook，重建一個再換上。

倉庫連續 60 天沒有任何更新時，GitHub 會停掉排程，要到 Actions 頁面重新啟用。
