# 團購統計頁示範

「富麗皇嘉 | AI 實戰從零開始」EP006 示範：手搖飲／便當團訂統計。

架構：Cloudflare Workers（免費）+ Neon PostgreSQL（免費）
- 公開頁：誰訂什麼、總份數、總金額一覽
- 管理員後台：單一密碼，新增/修改訂單
- 資料存 Neon，不怕 Workers 重啟遺失

部署：`wrangler deploy`，環境變數 DATABASE_URL（Neon 連線字串）、ADMIN_PASSWORD。
