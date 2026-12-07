// ガイドがあるチャンプの一覧（ここだけ直せば、BPノート本体のボタンと各ページの「ほかのガイド」に反映される）
// [ファイル名, Data Dragon の id, チャンプの key, 名前, ロール]
window.GUIDE_LIST=[
  ["irelia","Irelia","39","イレリア","TOP"],["gangplank","Gangplank","41","ガングプランク","TOP"],["poppy","Poppy","78","ポッピー","TOP"],["darius","Darius","122","ダリウス","TOP"],
  ["khazix","Khazix","121","カ＝ジックス","JUNGLE"],["reksai","RekSai","421","レク＝サイ","JUNGLE"],["lillia","Lillia","876","リリア","JUNGLE"],["zyra","Zyra","143","ザイラ","JUNGLE"],
  ["elise","Elise","60","エリス","JUNGLE"],["sejuani","Sejuani","113","セジュアニ","JUNGLE"],["karthus","Karthus","30","カーサス","JUNGLE"],["leesin","LeeSin","64","リー・シン","JUNGLE"],["nidalee","Nidalee","76","ニダリー","JUNGLE"],
  ["annie","Annie","1","アニー","MIDDLE"],["twistedfate","TwistedFate","4","ツイステッド・フェイト","MIDDLE"],["zoe","Zoe","142","ゾーイ","MIDDLE"],
  ["xayah","Xayah","498","ザヤ","BOTTOM"],["swain","Swain","50","スウェイン","BOTTOM"],
  ["alistar","Alistar","12","アリスター","UTILITY"],["blitzcrank","Blitzcrank","53","ブリッツクランク","UTILITY"],["leona","Leona","89","レオナ","UTILITY"],["braum","Braum","201","ブラウム","UTILITY"],["rell","Rell","526","レル","UTILITY"]
].map(([slug,id,key,name,pos])=>({slug,id,key,name,pos}));
window.GUIDE_POS_LABEL={TOP:"TOP",JUNGLE:"JG",MIDDLE:"MID",BOTTOM:"BOT",UTILITY:"SUP"};
// 「ほかのガイド」：ロールごとに並べる。画像は各ページが Data Dragon の版を決めてから入れる（img.dd[data-img]）
window.guideOthersHTML=cur=>Object.keys(window.GUIDE_POS_LABEL).map(p=>{
  const gs=window.GUIDE_LIST.filter(g=>g.pos===p);if(!gs.length)return "";
  return `<div class="others-g"><span class="others-l">${window.GUIDE_POS_LABEL[p]}</span><div class="others">${gs.map(g=>`<a href="${g.slug}.html"${g.slug===cur?' aria-current="page"':""}><img class="dd" data-img="champion/${g.id}.png" alt="">${g.name}</a>`).join("")}</div></div>`;}).join("");
