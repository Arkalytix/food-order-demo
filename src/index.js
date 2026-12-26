const data={
 drinks:{title:'手搖飲團訂',cols:['訂購人','品項','甜度','冰塊','杯數','金額'],rows:[
  ['小明','珍珠奶茶','半糖','少冰',1,65],['小華','四季春青茶','無糖','去冰',1,40],
  ['阿哲','珍珠奶茶','全糖','正常冰',2,130],['小美','冬瓜檸檬','微糖','少冰',1,55],
  ['大雄','紅茶拿鐵','半糖','去冰',1,60]]},
 bento:{title:'便當訂購',cols:['訂購人','品項','飯量','辣度','份數','金額'],rows:[
  ['小明','雞腿便當','正常','不辣',1,120],['小華','排骨便當','少飯','小辣',1,110],
  ['阿哲','雞腿便當','加飯','中辣',2,240],['小美','素食便當','正常','不辣',1,100],
  ['大雄','魚排便當','正常','小辣',1,130]]}};
export default { async fetch(req){
 const url=new URL(req.url), key=url.pathname==='/bento'?'bento':'drinks', d=data[key];
 const qty=d.rows.reduce((s,r)=>s+r[4],0), total=d.rows.reduce((s,r)=>s+r[5],0);
 const rows=d.rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${i>=4?'num':''}">${typeof c==='number'?c.toLocaleString():c}</td>`).join('')}</tr>`).join('');
 return new Response(`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>團購統計頁（示範）</title><style>body{font-family:sans-serif;background:#F7F2E7;color:#211A10;margin:0;padding:24px}main{max-width:860px;margin:auto}h1{font-size:32px}nav a{display:inline-block;padding:10px 18px;margin-right:10px;border:2px solid #B97E10;border-radius:999px;color:#211A10;text-decoration:none;font-size:18px}nav a.on{background:#B97E10;color:#fff}table{width:100%;border-collapse:collapse;background:#FFFDF7;border-radius:14px;overflow:hidden;margin-top:18px}th{background:#211A10;color:#F7F2E7;text-align:left}th,td{padding:14px 16px;font-size:18px;border-bottom:1px solid #E3D8C2}.num{text-align:right}th:nth-child(5),th:nth-child(6){text-align:right}tfoot td{font-weight:700;color:#B97E10;border-top:2px solid #B97E10}.note{color:#777}</style>
 <main><h1>團購統計頁 — ${d.title}</h1><p class="note">唯讀示範頁（假名假資料）</p>
 <nav><a href="/" class="${key==='drinks'?'on':''}">手搖飲團訂</a><a href="/bento" class="${key==='bento'?'on':''}">便當訂購</a></nav>
 <table><tr>${d.cols.map(c=>`<th>${c}</th>`).join('')}</tr>${rows}
 <tfoot><tr><td colspan="4">小計</td><td class="num">${qty.toLocaleString()}</td><td class="num">${total.toLocaleString()}</td></tr></tfoot></table>
 </main></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
}};
