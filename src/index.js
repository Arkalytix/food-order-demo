const nianRows=[
 ['小明','九鼎套餐（9道）','冷凍宅配',1,6888],
 ['小華','八喜套餐（8道）','冷凍宅配',1,4888],
 ['阿哲','九鼎套餐（9道）','冷凍宅配',2,13776],
 ['小美','八喜套餐（8道）','自取',1,4888],
 ['小芬','單點佛跳牆','冷凍宅配',1,880],
 ['大雄','九鼎套餐（9道）','冷凍宅配',1,6888],
 ['阿珍','單點紅蟳米糕','冷凍宅配',1,1280],
 ['志明','單點炭烤烏魚子','冷凍宅配',2,1560],
 ['春嬌','單點獅子頭','自取',1,680],
 ['阿國','八喜套餐（8道）+單點佛跳牆','冷凍宅配',1,5768]];
const drinkRows=[
 ['小明','珍珠奶茶','半糖','少冰',1,65],['小華','翡翠綠茶','無糖','去冰',1,40],
 ['阿哲','紅柚翡翠','半糖','正常冰',2,158],['小美','柳丁翡翠','微糖','少冰',1,65],
 ['大雄','茶王奶茶','半糖','去冰',1,60],['阿珍','極品紅茶','無糖','少冰',1,40],
 ['志明','紫葡蘆薈春','半糖','正常冰',1,75],['春嬌','蘋果紅萱','微糖','去冰',1,69],
 ['阿國','碎銀普洱奶茶','半糖','少冰',2,120],['小芬','翡翠雷夢','半糖','少冰',1,60],
 ['建宏','三十三茶王','無糖','去冰',1,45],['淑芬','極品奶茶','全糖','正常冰',1,55]];
const intro=`<section class="cards">
 <article><h2>九鼎套餐（9道）</h2><p class="price">6,888 元</p>
 <ul><li>一品佛跳牆</li><li>紅蟳米糕</li><li>炭烤烏魚子</li><li>筍乾蹄膀</li><li>花雕醉雞</li><li>清蒸石斑</li><li>獅子頭白菜滷</li><li>櫻花蝦米糕</li><li>甜湯圓</li></ul>
 <p>適合 8–10 人，冷凍宅配、覆熱即可上桌。</p></article>
 <article><h2>八喜套餐（8道）</h2><p class="price">4,888 元</p>
 <ul><li>一品佛跳牆</li><li>花雕醉雞</li><li>紅燒獅子頭</li><li>櫻花蝦米糕</li><li>筍乾蹄膀</li><li>清蒸石斑</li><li>白菜滷</li><li>甜湯圓</li></ul>
 <p>適合 6–8 人，冷凍宅配、覆熱即可上桌。</p></article></section>
 <section class="cards"><article><h2>單點加購</h2><ul><li>一品佛跳牆 880 元</li><li>紅蟳米糕 1,280 元</li><li>炭烤烏魚子 780 元</li><li>紅燒獅子頭 680 元</li></ul></article></section>
 <p class="note">商品金額滿 5,000 元享免運優惠（未達門檻運費 250 元）</p>`;
const drinkIntro=`<section class="cards">
 <article><h2>醇萃</h2><ul><li>極品紅茶 40 元</li><li>翡翠綠茶 40 元</li><li>三韻紅萱 45 元</li><li>三十三茶王 45 元</li><li>碎銀普洱茶 45 元</li></ul></article>
 <article><h2>果茶</h2><ul><li>翡翠雷夢 60 元</li><li>柳丁翡翠 65 元</li><li>蘋果紅萱 69 元</li><li>紫葡蘆薈春 75 元</li><li>紅柚翡翠 79 元</li></ul></article>
 <article><h2>奶茶</h2><ul><li>極品奶茶 55 元</li><li>翡翠奶茶 55 元</li><li>茶王奶茶 60 元</li><li>碎銀普洱奶茶 60 元</li><li>珍珠奶茶 65 元</li></ul></article></section>`;
const fmt=n=>n.toLocaleString();
export default { async fetch(req){
 const u=new URL(req.url), key=u.pathname==='/drinks'?'drinks':'nian', shot=u.searchParams.has('shot');
 let head,rows,foot,title;
 if(key==='nian'){
  title='年菜團訂'; head=['訂購人','套餐','配送','組數','商品金額','運費','總金額'];
  const shipOf=r=>(r[2]==='自取'||r[4]>=5000)?0:250;
  rows=nianRows.map(r=>{const sh=shipOf(r);return `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td><td class="num">${fmt(r[4])}</td><td class="num">${fmt(sh)}</td><td class="num">${fmt(r[4]+sh)}</td></tr>`}).join('');
  const qty=nianRows.reduce((s,r)=>s+r[3],0), amt=nianRows.reduce((s,r)=>s+r[4],0), ship=nianRows.reduce((s,r)=>s+shipOf(r),0);
  foot=`<tr><td colspan="3">小計</td><td class="num">${fmt(qty)}</td><td class="num">${fmt(amt)}</td><td class="num">${fmt(ship)}</td><td class="num">${fmt(amt+ship)}</td></tr>
  <tr><td colspan="7" class="note">運費以每位訂購人計算：商品金額滿 5,000 免運，未滿 250，自取免運費。</td></tr>`;
 } else {
  title='手搖飲團訂'; head=['訂購人','品項','甜度','冰塊','杯數','金額'];
  rows=drinkRows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="num">${r[4]}</td><td class="num">${fmt(r[5])}</td></tr>`).join('');
  const qty=drinkRows.reduce((s,r)=>s+r[4],0), amt=drinkRows.reduce((s,r)=>s+r[5],0);
  foot=`<tr><td colspan="4">小計</td><td class="num">${fmt(qty)}</td><td class="num">${fmt(amt)}</td></tr>`;
 }
 return new Response(`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>團購統計頁（示範）</title><style>body{font-family:sans-serif;background:#F7F2E7;color:#211A10;margin:0;padding:24px}main{max-width:900px;margin:auto}h1{font-size:32px}nav a{display:inline-block;padding:10px 18px;margin-right:10px;border:2px solid #B97E10;border-radius:999px;color:#211A10;text-decoration:none;font-size:18px}nav a.on{background:#B97E10;color:#fff}.cards{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:18px 0}@media(max-width:640px){.cards{grid-template-columns:1fr}}article{background:#FFFDF7;border:1px solid #E3D8C2;border-radius:16px;padding:18px}article h2{margin:0 0 6px}.price{font-size:26px;font-weight:700;color:#B97E10;margin:0 0 10px}ul{margin:0 0 10px;padding-left:22px;line-height:1.7}.wrap{overflow:auto;max-height:70vh}table{width:100%;table-layout:auto;border-collapse:collapse;background:#FFFDF7;border-radius:14px;overflow:hidden;margin-top:18px;white-space:nowrap}th{position:sticky;top:0;background:#211A10;color:#F7F2E7;text-align:left}th,td{padding:14px 16px;font-size:18px;border-bottom:1px solid #E3D8C2}.num{text-align:right}th.num{text-align:right}th{text-align:left}tfoot td{font-weight:700;color:#B97E10}.note{color:#777}${shot?'<style>body{padding:10px}h1{font-size:22px}article{padding:10px}ul{line-height:1.35}th,td{padding:6px 10px;font-size:15px}.cards{gap:8px;margin:8px 0}.wrap{max-height:none}</style>':''}</style>
 <main><h1>團購統計頁 — ${title}</h1><p class="note">唯讀示範頁（假名假資料）</p>
 <nav><a href="/" class="${key==='nian'?'on':''}">年菜團訂</a><a href="/drinks" class="${key==='drinks'?'on':''}">手搖飲團訂</a></nav>
 ${key==='nian'?intro:drinkIntro}
 <div class="wrap"><table><tr>${head.map((c,i)=>`<th class="${i>=(key==='nian'?3:4)?'num':''}">${c}</th>`).join('')}</tr>${rows}<tfoot>${foot}</tfoot></table></div>
 </main></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
}};
