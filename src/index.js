// 簡化示範：公開統計頁 + 管理員新增訂單（完整版見文章說明）
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api/orders') {
      // 用 Neon HTTP driver 查詢（正式版）
      return Response.json({ orders: [], note: '接上 DATABASE_URL 後回傳真實訂單' });
    }
    return new Response(`<!doctype html><meta charset="utf-8">
      <title>團購統計頁</title>
      <h1>團購統計頁</h1><p>手搖飲／便當團訂：誰訂什麼、總份數、總金額一覽。</p>`,
      { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
};
