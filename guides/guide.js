// チャンプ別ガイドの共通部分。各ページは window.GUIDE に手書きの解説を入れて、このファイルを読み込むだけ。
// 数字（勝率・時間帯・ビルド・相性）は BPノートの data/、スキル名・CD・画像は Data Dragon から。
{
const GD=window.GUIDE;
// ガイドの一覧は list.js（このファイルより先に読み込む）
// タブのアイコン（ページ側に無ければ入れる）
if(!document.querySelector("link[rel=icon]")){const l=document.createElement("link");l.rel="icon";l.href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M16 1c4.5 4.5 7 8 7 11.5a7 7 0 0 1-14 0C9 9 11.5 5.5 16 1z' fill='%23855400'/%3E%3Cellipse cx='16' cy='13' rx='4' ry='2.6' fill='%23ffffff'/%3E%3Ccircle cx='16' cy='13' r='1.4' fill='%23855400'/%3E%3Crect x='14.6' y='19' width='2.8' height='8' rx='1' fill='%23855400'/%3E%3Cpath d='M9 31h14l-2.5-4h-9z' fill='%23855400'/%3E%3C/svg%3E";document.head.appendChild(l);}
const DATA_BASES=["../data/","https://raw.githubusercontent.com/blackpanda0609/lol-sup-ban-pick/main/data/"];
const DDC="https://ddragon.leagueoflegends.com/cdn";
let DD="16.23.1",C=null,TIER="シルバー〜プラチナ";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const getJSON=(u,o)=>fetch(u,o).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();});
const pct=(w,g)=>(w/g*100).toFixed(1)+"%";
const N=n=>Number(n).toLocaleString("ja-JP");
const spImg=i=>!C?"":i==="P"?`${DDC}/${DD}/img/passive/${C.passive.image.full}`:`${DDC}/${DD}/img/spell/${C.spells[i].image.full}`;
const cdTxt=i=>{if(!C||i===null)return "";const v=C.spells[i].cooldown.map(n=>+(+n).toFixed(1));if(v.every(n=>n===0))return "CDなし";return "CD "+(v.every(n=>n===v[0])?v[0]:v[0]+"→"+v[v.length-1])+"秒";};
const ic=sp=>sp===undefined||sp===null?"":`<img class="dd" data-sp="${sp}" alt="">`;
const POS=GD.pos||"JUNGLE",PLAB={JUNGLE:"JG",TOP:"TOP",MIDDLE:"MID",BOTTOM:"BOT",UTILITY:"SUP"}[POS];
const TAB={JUNGLE:"jungle",TOP:"top",MIDDLE:"mid",BOTTOM:"adc",UTILITY:"sup"}[POS];
const MU_SUB=POS==="JUNGLE"?"苦手な相手とは1対1を避け、反対側のジャングルやレーンを回ります。"
  :POS==="UTILITY"||POS==="BOTTOM"?"苦手な相手には、ADCとサポートで無理に仕掛けず、タワーの近くでミニオンを取ってジャングラーを待ちます。"
  :"苦手な相手には無理に戦わず、ミニオンを取ることを優先して、ジャングラーの助けを待ちます。";

// ページ本体
document.title=`${GD.name} ${PLAB}早見帳｜BPノート`;
const K=GD.keys,CB=GD.combo;
$("app").innerHTML=`
<div class="top"><a class="back" href="../#${TAB}-${GD.slug}">← BPノートに戻る</a><span class="st" id="st">データを読み込み中…</span></div>
<header class="hero">
  <div>
    <div class="who"><img class="dd" data-img="champion/${GD.id}.png" alt=""><p>${PLAB} ／ ${esc(GD.role)}<br>${esc(GD.title)}</p></div>
    <h1>${esc(GD.name)} ${PLAB}早見帳</h1>
    <p class="lead">${GD.lead}</p>
    <div class="figs">
      <div class="f"><b id="f-wr">–</b><span>勝率</span></div>
      <div class="f"><b id="f-g">–</b><span>試合</span></div>
      <div class="f"><b id="f-pr">–</b><span>ピック率</span></div>
      <div class="f"><b id="f-ban">–</b><span>BAN率</span></div>
    </div>
  </div>
  <div><p class="wins-h">勝ち方はこの3つ</p><ol class="wins">${GD.wins.map(([b,t])=>`<li><div><b>${b}</b><span>${t}</span></div></li>`).join("")}</ol></div>
</header>
<nav class="jump" aria-label="ページ内の移動"><a href="#skills">スキル</a><a href="#keys">${esc(K.nav)}</a><a href="#combo">コンボ</a><a href="#flow">試合の流れ</a><a href="#build">ビルド</a><a href="#matchup">相性</a><a href="#check">試合前チェック</a></nav>
<section id="skills">
  <h2>${esc(GD.skillsH)}</h2>
  <p class="sub">${GD.skillsSub} CDはスキルヘイスト0・ランク1→最大の値です。</p>
  <div class="grid5" id="skillcards"></div>
</section>
<section id="keys">
  <h2>${esc(K.h)}</h2>
  <p class="sub">${K.sub}</p>
  <div class="route">${K.cards.map(c=>`<div class="card stop"><span class="lv">${esc(c.lv)}</span><div class="big">${ic(c.sp)}${esc(c.title)}</div><p>${c.txt}</p></div>`).join("")}</div>
  ${K.alt?`<p class="alt">${K.alt}</p>`:""}
</section>
<section id="combo">
  <h2>${esc(CB.h)}</h2>
  <p class="sub">${CB.sub}</p>
  <ol class="combo">${CB.steps.map(([t,sp,hot],i)=>(i?`<li class="ar" aria-hidden="true">›</li>`:"")+`<li${hot?' class="hot"':""}>${ic(sp)}${esc(t)}</li>`).join("")}</ol>
  ${CB.alt?`<p class="alt">${CB.alt}</p>`:""}
</section>
<section id="flow">
  <div class="two">
    <div>
      <h2 id="flow-h">試合時間ごとの勝率</h2>
      <p class="sub" id="flow-sub">試合時間ごとの勝率です。</p>
      <div class="bars" id="bars"></div>
      <p class="note" style="margin-top:6px">点線が50%。棒は50%からの差を8倍に広げて描いています。</p>
    </div>
    <div class="phase">${GD.phases.map(([b,t])=>`<div><b>${b}</b>${t}</div>`).join("")}</div>
  </div>
</section>
<section id="build">
  <h2>ビルド</h2>
  <p class="sub" id="build-sub">よく使われる組み合わせと、その勝率です。</p>
  <div class="card" id="builds"><p class="note">読み込み中…</p></div>
</section>
<section id="matchup">
  <h2>相手の${PLAB}との相性</h2>
  <p class="sub">30試合以上ある組み合わせだけ。${MU_SUB}</p>
  <div class="card mu"><div><h3 class="up">得意</h3><ul id="best"></ul></div><div><h3 class="dn">苦手</h3><ul id="worst"></ul></div></div>
</section>
<section id="check">
  <h2>試合前チェック</h2>
  <p class="sub">ロード画面で上から確認。チェックはこのブラウザにだけ残ります。</p>
  <ul class="check" id="checks"></ul>
  <p style="margin-top:8px"><button type="button" class="btn" id="reset">チェックを外す</button></p>
</section>
<section id="others">
  <h2>ほかのガイド</h2>
  ${window.guideOthersHTML?window.guideOthersHTML(GD.slug):""}
</section>
<footer>
  <p id="src">数字は BPノート の集計（JP・KR のソロランク）です。スキルの名前・CD・アイコンは Riot の Data Dragon から。試合数の少ない数字は参考程度に見てください。</p>
  <p>BPノートは Riot Games の承認を受けたものではなく、Riot Games やその関係者の見解・意見を反映するものではありません。League of Legends および Riot Games は Riot Games, Inc. の商標または登録商標です。League of Legends © Riot Games, Inc.</p>
</footer>`;

function drawSkills(){
  $("skillcards").innerHTML=GD.skills.map(([k,i,txt,ex])=>{const name=C?(i===null?C.passive.name:C.spells[i].name):k;
    return `<div class="card sk"><div class="skh"><img src="${spImg(i===null?"P":i)}" alt=""><div><h3><span class="key">${k}</span>${esc(name)}</h3>${i!==null?`<span class="cd">${cdTxt(i)}</span>`:""}</div></div><p>${txt}</p>${ex?`<p class="evo"><b>${esc(ex[0])}</b>　${ex[1]}</p>`:""}</div>`;}).join("");
  document.querySelectorAll("img.dd[data-sp]").forEach(el=>{const s=el.dataset.sp;const u=spImg(s==="P"?"P":+s);if(u)el.src=u;});
}
function setImgs(){document.querySelectorAll(".dd[data-img]").forEach(el=>{el.src=`${DDC}/${DD}/img/${el.dataset.img}`;});}
const itemIc=(id,ITEMS)=>`<span class="it"><img src="${DDC}/${DD}/img/item/${esc(id)}.png" alt="">${esc((ITEMS[id]||{}).name||id)}</span>`;
const topN=(d,n)=>Object.entries(d||{}).sort((a,b)=>b[1][0]-a[1][0]).slice(0,n);
function drawData(ST,B,ITEMS,NAMES){
  const L=ST.lanes[POS],r=L&&L.champs[GD.key];
  if(!r){$("st").textContent="このパッチのデータがまだありません";return;}
  const tot=Object.values(L.champs).reduce((a,x)=>a+x[0],0),bm=ST.ban_matches||ST.matches;
  $("f-wr").textContent=pct(r[1],r[0]);$("f-wr").className=r[1]/r[0]>=.5?"up":"dn";
  $("f-g").textContent=N(r[0]);$("f-pr").textContent=(r[0]/tot*100).toFixed(1)+"%";$("f-ban").textContent=(((ST.bans||{})[GD.key]||0)/bm*100).toFixed(1)+"%";
  const d=new Date(ST.updated);$("st").textContent=`パッチ ${ST.patch}・${isNaN(d)?"":`${d.getMonth()+1}/${d.getDate()}更新`}`;
  $("src").textContent=`勝率などの数字は BPノート の集計（JP・KR ${TIER}のソロランク、パッチ${ST.patch}、${PLAB}の${GD.name} ${N(r[0])}試合）、ビルドはエメラルド以上の試合からです。スキルの名前・CD・アイコンは Riot の Data Dragon（${DD}）から。試合数の少ない数字は参考程度に見てください。`;
  // 試合時間ごとの勝率
  const t=(L.time||{})[GD.key];
  if(t){const lab=["25分未満","25〜30分","30〜35分","35分以上"];
    $("bars").innerHTML=t.map(([g,w],i)=>{if(!g)return "";const p=w/g*100,dd=p-50,wdt=Math.min(50,Math.abs(dd)*8),left=dd>=0?50:50-wdt;
      return `<div class="bar"><span>${lab[i]}</span><span class="track" title="${N(g)}試合"><i style="left:${left}%;width:${wdt}%;background:var(--${dd>=0?"good":"bad"})"></i></span><b class="${dd>=0?"up":"dn"}">${p.toFixed(1)}%</b></div>`;}).join("");
    const e=t[0][1]/t[0][0],l=(t[2][1]+t[3][1])/(t[2][0]+t[3][0]);
    if(l-e>.02){$("flow-h").textContent="長い試合ほど勝てる";$("flow-sub").textContent=`25分未満は${pct(t[0][1],t[0][0])}、30分以上は${(l*100).toFixed(1)}%。序盤に無理をしないのが大事です。`;}
    else if(e-l>.02){$("flow-h").textContent="早い試合ほど勝てる";$("flow-sub").textContent=`25分未満は${pct(t[0][1],t[0][0])}、30分以上は${(l*100).toFixed(1)}%。序盤から仕掛けて、早めに試合を決めましょう。`;}
    else $("flow-sub").textContent="時間帯で勝率はあまり変わりません。";
  }else $("bars").innerHTML=`<p class="note">試合時間ごとのデータはまだたまっていません。</p>`;
  // 相性
  const vs=Object.entries(L.vs[GD.key]||{}).filter(([o,x])=>x[0]>=30&&NAMES[o]).map(([o,x])=>[o,x,(x[1]+10)/(x[0]+20)]).sort((a,b)=>a[2]-b[2]);
  const li=([o,x],c)=>`<li><img src="${DDC}/${DD}/img/champion/${esc(NAMES[o].id)}.png" alt=""><span>${esc(NAMES[o].name)}</span><b class="${c}">${pct(x[1],x[0])}</b><span class="meta">${N(x[0])}試合</span></li>`;
  $("best").innerHTML=vs.slice(-5).reverse().map(v=>li(v,"up")).join("")||`<li>まだデータがありません</li>`;
  $("worst").innerHTML=vs.slice(0,5).map(v=>li(v,"dn")).join("")||`<li>まだデータがありません</li>`;
  // ビルド
  const b=B&&B[POS]&&B[POS][GD.key];
  if(!b){$("builds").innerHTML=`<p class="note">ビルドのデータはまだたまっていません。</p>`;return;}
  const m=r=>`<span class="meta">${N(r[0])}試合・${pct(r[1],r[0])}</span>`;
  const seq=k=>k.split("").map(x=>`<span class="it"><img src="${spImg("QWER".indexOf(x))}" alt="">${x}</span>`).join(`<span class="arw">›</span>`);
  const row=(h,body)=>body?`<div class="brow"><span>${h}</span><div class="its">${body}</div></div>`:"";
  const sp=topN(b.spells,1)[0],SPN={4:["SummonerFlash","フラッシュ"],11:["SummonerSmite","スマイト"],6:["SummonerHaste","ゴースト"],14:["SummonerDot","イグナイト"],7:["SummonerHeal","ヒール"],21:["SummonerBarrier","バリア"],1:["SummonerBoost","クレンズ"],12:["SummonerTeleport","テレポート"],3:["SummonerExhaust","イグゾースト"]};
  const core=topN(b.core,3),st=topN(b.start,1)[0],ea=topN(b.early,1)[0],or=topN(b.order,1)[0],bo=topN(b.boots,2);
  $("build-sub").textContent=`よく使われる組み合わせと、その勝率です（${N(b.g)}試合から。スキル順・購入順は${N(b.tl||0)}試合）。`;
  $("builds").innerHTML=[
    sp?row("スペル",sp[0].split(",").map(k=>SPN[k]?`<span class="it"><img src="${DDC}/${DD}/img/spell/${SPN[k][0]}.png" alt="">${SPN[k][1]}</span>`:"").join("")+`<span class="meta">${Math.round(sp[1][0]/b.g*100)}%の試合で使用</span>`):"",
    st?row("スタート",st[0].split(",").map(i=>itemIc(i,ITEMS)).join("")+m(st[1])):"",
    ea?row("最初の3レベル",seq(ea[0])+m(ea[1])):"",
    or?row("最大の上げ順",seq(or[0])+m(or[1])):"",
    core[0]?row("コアアイテム",core[0][0].split(",").map(i=>itemIc(i,ITEMS)).join(`<span class="arw">›</span>`)+m(core[0][1])):"",
    core.length>1?row("3つ目の別案",core.slice(1).map(([k,r])=>itemIc(k.split(",")[2],ITEMS)+m(r)).join("")):"",
    bo.length?row("靴",bo.map(([k,r])=>itemIc(k,ITEMS)+m(r)).join("")):""
  ].join("");
}
// 試合前チェック（チャンプごとに別々に保存）
const SKEY=`bp-guide-${GD.slug}`;
let saved={};try{saved=JSON.parse(localStorage.getItem(SKEY)||"{}")}catch(e){}
$("checks").innerHTML=GD.checks.map((t,i)=>`<li><input type="checkbox" id="c${i}"${saved[i]?" checked":""}><label for="c${i}">${t}</label></li>`).join("");
$("checks").addEventListener("change",e=>{saved[e.target.id.slice(1)]=e.target.checked;try{localStorage.setItem(SKEY,JSON.stringify(saved))}catch(x){}});
$("reset").addEventListener("click",()=>{saved={};document.querySelectorAll("#checks input").forEach(x=>x.checked=false);try{localStorage.removeItem(SKEY)}catch(x){}});
drawSkills();
(async()=>{
  try{const v=await getJSON("https://ddragon.leagueoflegends.com/api/versions.json");if(v[0])DD=v[0];}catch(e){}
  setImgs();
  let NAMES={},ITEMS={};
  try{const d=await getJSON(`${DDC}/${DD}/data/ja_JP/champion/${GD.id}.json`);C=d.data[GD.id];drawSkills();}catch(e){}
  try{const c=await getJSON(`${DDC}/${DD}/data/ja_JP/champion.json`);for(const id in c.data)NAMES[c.data[id].key]={id,name:c.data[id].name};}catch(e){}
  try{ITEMS=(await getJSON(`${DDC}/${DD}/data/ja_JP/item.json`)).data;}catch(e){}
  for(const base of DATA_BASES){
    try{
      const idx=await getJSON(base+"index.json",{cache:"no-cache"});
      // 勝率はシルバー〜プラチナ（data/stats/）。まだ少ないうちはエメラルド以上（data/patches/）を使う
      const useNew=(idx.stats||[]).some(x=>x.matches>=1000),list=useNew?idx.stats:idx.patches;
      TIER=useNew?"シルバー〜プラチナ":"エメラルド以上";
      let p=list[0];if(p.matches<1000&&list[1]&&list[1].matches>p.matches)p=list[1];
      const ST=await getJSON(base+`${useNew?"stats":"patches"}/${p.patch}.json`,{cache:"no-cache"});
      let B=null;try{B=await getJSON(base+`builds/${p.patch}.json`,{cache:"no-cache"});}catch(e){}
      drawData(ST,B,ITEMS,NAMES);return;
    }catch(e){}
  }
  $("st").textContent="データを読み込めませんでした";
})();
}
