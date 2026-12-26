const orders=[
 {name:'小明',item:'珍珠奶茶',note:'半糖少冰',qty:1,price:65},
 {name:'小華',item:'四季春青茶',note:'無糖去冰',qty:1,price:40},
 {name:'阿哲',item:'珍珠奶茶',note:'全糖正常冰',qty:2,price:130},
 {name:'小美',item:'冬瓜檸檬',note:'微糖少冰',qty:1,price:55},
 {name:'大雄',item:'紅茶拿鐵',note:'半糖去冰',qty:1,price:60}];
export default { async fetch(){
 const total=orders.reduce((s,o)=>s+o.price,0), cups=orders.reduce((s,o)=>s+o.qty,0);
 const rows=orders.map(o=>`<tr><td>${o.name}</td><td>${o.item}</td><td>${o.note}</td><td>${o.qty}</td><td>${o.price}</td></tr>`).join('');
 return new Response(`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>團購統計頁（示範）</title><style>body{font-family:sans-serif;background:#F7F2E7;color:#211A10;margin:0;padding:24px}main{max-width:860px;margin:auto}h1{font-size:32px}table{width:100%;border-collapse:collapse;background:#FFFDF7;border-radius:14px;overflow:hidden}th{background:#211A10;color:#F7F2E7;text-align:left}th,td{padding:14px 16px;font-size:18px;border-bottom:1px solid #E3D8C2}.sum{font-size:22px;color:#B97E10;font-weight:700;margin-top:18px}.note{color:#777}</style>
 <main><h1>團購統計頁 — 手搖飲團訂</h1><p class="note">唯讀示範頁（假名假資料）</p>
 <table><tr><th>訂購人</th><th>品項</th><th>甜度冰塊</th><th>杯數</th><th>金額</th></tr>${rows}</table>
 <p class="sum">總杯數 ${cups}　總金額 ${total} 元</p></main></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
}};
