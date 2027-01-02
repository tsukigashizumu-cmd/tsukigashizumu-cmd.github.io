{
const ID='6781497015',NEED='',T={"ja": {"direct": "App Store", "show": "答えを見る", "next": "次の問題へ", "next0": "アプリを見る", "hand": "もう一度遊ぶ", "store": "App Storeで見る", "price0": "いまの値段は、App Storeで確認できます。", "price": "いまの値段：{p}", "rank": "{c}のApp Store 有料・{g}で{r}位（{d}、AppWinners調べ）", "copy": "問題のリンクを送る", "copied": "リンクをコピーしました", "all": "ほかのアプリの値札", "priv": "プライバシー", "name": "Herebit", "title": "Herebit｜「そこじゃない」、今日は何回？", "q": "「上のほうの、<br>右寄りの窓」", "qs": "そこに、猫がいます。どの窓か、当ててください。", "smp": "印を見て終わる", "no1": "「そこじゃない。<br>もうちょっと、{d}」", "no1m": "もう一度、どうぞ。", "dl": "左", "dr": "右", "du": "上", "dd": "下", "no2": "「そこでもない。<br>ここ」", "no2m": "赤い丸が付きました。押してください。", "won": "丸ひとつで、<br>通じた。", "wonn": "言葉では、2回はずれました。「上のほうの、右寄り」に合う窓は、6つもあります。", "wonm": "「上のほうの、右寄り」に合う窓は、6つもあります。丸なら、1つに決まります。", "luck": "当たり。<br>でも、たまたま。", "win": "上から{r}段目、左から{c}番目の窓", "wx": "、猫はいない", "wt": "、猫がいる", "wm": "、赤い丸が付いている", "ex": "押した窓は、保存も送信もしません。", "h2": "別の場所も押した。<br>丸は、いくつ？", "q2": "Herebitで、もう一か所を押したときの話です。", "cover": "どちらか選ぶと、<br>答えが出ます", "r2": "正解。1つです。", "w2": "1つのままです。", "i2": "1つのままです。", "e2": "印は、いつも1つだけ。別の場所を押すと、そこへ動きます。「どの丸のこと？」と聞き返されることがありません。", "real": "丸が動いたところ（イメージ）", "shotsh": "アプリの画面", "shot": "App Storeに掲載している画面 {n}枚目", "s1": "倍の時間がかかった。", "s1s": "言葉だけで、レゴの組み立て方を教える実験です。相手の手元が見えない組は、見える組の2倍かかりました。", "src": "出典：Krych・Clark（1997年）", "mk": "画像を選んで、<br>押すだけ。", "mk1": "押した場所に、赤い丸が付きます。四角にも変えられて、色と大きさも選べます。できた画像は、そのまま共有できます。", "end": "説明しないで、<br>指させばいい。", "ends": "画像の「ここ」に、印をひとつ。", "qshare": "「上のほうの、右寄りの窓」。どれか分かる？", "fx": ""}, "en": {"direct": "App Store", "show": "Show me the answer", "next": "Next question", "next0": "See the app", "hand": "Play again", "store": "See it on the App Store", "price0": "See the current price on the App Store.", "price": "Price right now: {p}", "rank": "No. {r} in paid {g} apps, {c} App Store ({d}, AppWinners)", "copy": "Send this question", "copied": "Link copied", "all": "More apps, more price tags", "priv": "Privacy", "name": "Herebit", "title": "Herebit | “No, not there.” How many times today?", "q": "“Near the top,<br>toward the right.”", "qs": "There’s a cat in one window. Which one?", "smp": "Just show me", "no1": "“Not there.<br>A bit more {d}.”", "no1m": "Have another go.", "dl": "left", "dr": "right", "du": "up", "dd": "down", "no2": "“Not there either.<br>Here.”", "no2m": "Now there’s a red circle. Tap it.", "won": "One circle.<br>Got it.", "wonn": "Words missed twice. Six windows are “near the top, toward the right.”", "wonm": "Six windows are “near the top, toward the right.” Only one has the circle.", "luck": "Got it.<br>By luck.", "win": "Window, row {r}, number {c} from the left", "wx": ", no cat", "wt": ", the cat is here", "wm": ", marked with a red circle", "ex": "The windows you tap aren’t saved or sent.", "h2": "You tap a second spot.<br>How many circles?", "q2": "This is about tapping again in Herebit.", "cover": "Pick one to<br>see the answer", "r2": "Right. Just one.", "w2": "Still just one.", "i2": "Still just one.", "e2": "There’s only ever one mark. Tap somewhere else and it moves there, so nobody has to ask which circle you mean.", "real": "After the circle moves (illustration)", "shotsh": "Inside the app", "shot": "App Store screenshot {n}", "s1": "times as long.", "s1s": "In one experiment, people explained in words how to build Lego models. Pairs took twice as long when the person explaining couldn’t see what the other was building.", "src": "Source: Krych & Clark, 1997", "mk": "Pick an image.<br>Tap the spot.", "mk1": "A red circle appears where you tap. Switch it to a rectangle, change the color or the size, then share the marked image.", "end": "Don’t describe it.<br>Point at it.", "ends": "One mark, right where you mean.", "qshare": "“Near the top, toward the right.” Which window?", "fx": ""}},IMG={"ja": {}, "en": {}},TWO={"ja": {"o": ["2つ", "1つ"], "ok": 1}, "en": {"o": ["Two", "One"], "ok": 1}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LIVE=location.hostname==='tsukigashizumu-cmd.github.io',Q=new URLSearchParams(location.search);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sto={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
/* 言葉は50言語（lp50.js）。L は 'ja'・'en'（米国）・ほかの言語コード */
let L='en',CAT=null;const WANT=LP50.key(LP50.first(Q.get('language'),sto.get('tsz-tag-lang'),sto.get('tsz-next-language')));
window.TSZ_I18N={get locale(){return LP50.full(L)}};
async function speak(l){if(!T[l]){const d=await LP50.load('herebit',l,T.en);if(!d)return false;T[l]=d;IMG[l]=/^en-/.test(l)?IMG.en:Object.fromEntries(Object.keys(IMG.en).map(k=>[k,`/next/lp/herebit/${l}-${k}.webp`]));if(d.two)TWO[l]={...TWO.en,o:d.two.split('/')};else TWO[l]=TWO.en}L=l;CAT=T[l]._cat||null;return true}
/* 計測は、訪問者が許可したときだけ。選んだ金額は送らない */
const ev=(n,p={})=>{try{if(window.TSZ_WEB_MEASUREMENT?.allowed&&window.gtag)window.gtag('event',n,{...p,target_app_id:ID,lp_language:TSZ_I18N.locale})}catch{}};
const fill=(k,v={})=>T[L][k].replace(/\{(\w+)\}/g,(_,n)=>v[n]);
/* 金額は円またはセントの整数 */
const money=c=>L==='ja'?'¥'+c.toLocaleString('ja-JP'):'$'+(c/100).toFixed(c%100?2:0);
const say=(h,m,v={})=>{const H=fill(h,v),e=$('#h');if(e.innerHTML!==H)e.innerHTML=H;const M=fill(m,v);if($('#m').textContent!==M)$('#m').textContent=M};

/* 2問目。答えは本物の画面にある */
let P2=null;
function second(){const c=TWO[L];
 $('#opts').innerHTML=c.o.map((x,i)=>`<button data-i="${i}"${P2!==null?' aria-disabled="true"':''} class="${P2===null?'':i===c.ok?'on':P2===i?'no':''}">${x}</button>`).join('');
 $('.cv').classList.toggle('up',P2!==null);
 $('#a2').innerHTML=P2===null?`<button class="lnk" id="show2">${T[L].show}</button>`:`<h3>${T[L][P2===c.ok?'r2':P2===9?'i2':'w2']}</h3><p>${T[L].e2}</p>`}
$('#two').addEventListener('click',e=>{const b=e.target.closest('#opts button,#show2');if(!b||P2!==null)return;P2=b.id?9:+b.dataset.i;second();ev('lp_screen',{lp_choice:P2});if(innerWidth<=820)$('.ph').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})});

/* 見る人の国のApp Store */
const STORES=' ae af ag ai al am ao ar at au az ba bb be bf bg bh bj bm bn bo br bs bt bw by bz ca cd cg ch ci cl cm cn co cr cv cy cz de dk dm do dz ec ee eg es fi fj fm fr ga gb gd ge gh gm gr gt gw gy hk hn hr hu id ie il in iq is it jm jo jp ke kg kh kn kr kw ky kz la lb lc lk lr lt lu lv ly ma md me mg mk ml mm mn mo mr ms mt mu mv mw mx my mz na ne ng ni nl no np nr nz om pa pe pg ph pk pl pt pw py qa ro rs ru rw sa sb sc se sg si sk sl sn sr st sv sz tc td th tj tm tn to tr tt tw tz ua ug us uy uz vc ve vg vn vu xk ye za zm zw ';
const region=()=>LP50.region(L,c=>!!c&&STORES.includes(` ${c} `),sto.get('tsz-tag-store'));
let now=null,recs=null;
/* 実画面の区画は、見る人の国のストアに NEED 以上の版が出ているときだけ見せる。NEED が空なら常に見せる。版が読めないときは隠す。サイト以外では見せる */
const atLeast=(v,n)=>{const a=String(v||'').split('.').map(Number),b=n.split('.').map(Number);if(!v||a.some(Number.isNaN))return false;for(let i=0;i<3;i++){const d=(a[i]||0)-(b[i]||0);if(d)return d>0}return true};
function gate(){const ok=!LIVE||!NEED||now?.c===region()&&atLeast(now.v,NEED);$$('.gate').forEach(e=>e.hidden=!ok);const n=$('#next');n.textContent=T[L][ok?'next':'next0'];n.setAttribute('href',ok?'#two':'#get')}
function links(){gate();const c=region();$$('[data-store]').forEach(a=>{a.href=`https://apps.apple.com/${c}/app/id${ID}`;a.dataset.tszAppId=ID;a.dataset.tszAppSlug='app_'+ID;
  if(now?.c===c){a.dataset.tszShownPrice=now.price;a.dataset.tszShownCurrency=now.cur;a.dataset.tszShownStorefront=c.toUpperCase();a.dataset.tszShownPriceCheckedUtc=now.at}});
 $('#price').textContent=now?fill('price',{p:now.label}):T[L].price0;
 /* 順位は有料Appの記録。いま0円のとき、値段が読めないときは出さない */
 const C=c.toUpperCase(),b=now?.price>0&&recs?.length?[...recs].sort((x,y)=>x.rank-y.rank||(y.country===C)-(x.country===C)||y.periodEnd.localeCompare(x.periodEnd))[0]:null;
 $('#rank').hidden=!b;const G=PCAT;if(b){const D=s=>s.replace(/-/g,'/');$('#rank').textContent=fill('rank',{g:G[L]||CAT?.[G.k]||G.en,c:new Intl.DisplayNames([LP50.full(L)],{type:'region'}).of(b.country),r:b.rank,d:b.periodStart===b.periodEnd?D(b.periodEnd):D(b.periodStart)+'–'+D(b.periodEnd)})}}
async function market(){if(!LIVE)return;const c=region();
 fetch(`https://itunes.apple.com/lookup?id=${ID}&country=${c}`,{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(d=>{const x=d.results?.[0];if(region()!==c)return;if(x&&Number.isFinite(x.price)&&x.formattedPrice){now={c,v:x.version,price:x.price,cur:x.currency,label:x.formattedPrice,at:new Date().toISOString()};links();if(typeof shots==='function')shots(x)}}).catch(()=>{});
 fetch(`/next/finder/ranking-r4r66b/${ID}/all.json`).then(r=>r.json()).then(d=>{recs=(d.records||[]).filter(x=>x.chart==='paid'&&x.category===PCAT.k&&x.publicationApproved===true&&x.rank>0&&x.rank<=10);links()}).catch(()=>{})}
function lang(){LP50.dress(L,T[L]);
 $$('[data-t]').forEach(e=>e.textContent=T[L][e.dataset.t]);$$('[data-h]').forEach(e=>e.innerHTML=T[L][e.dataset.h]);
 $$('[data-l]').forEach(e=>e.setAttribute('aria-label',T[L][e.dataset.l]));$$('[data-img]').forEach(e=>{e.src=IMG[L][e.dataset.img];e.alt=T[L]['alt_'+e.dataset.img]});
 $('#lang').value=LP50.full(L);
 document.title=T[L].title;reset(false);P2=null;second();links();document.dispatchEvent(new Event('tsz-locale-changed'))}
/* 言葉だけで窓を当てる。猫のいる窓は最初から決まっていて、動かさない。押した窓は、保存も送信もしない */
const PCAT={k:'Graphics & Design',ja:'グラフィック／デザイン',en:'Graphics & Design'},W=6,H=5,GOAL=9;
let S;const bd=$('#bd'),
kitty='<svg viewBox="0 0 60 60" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M12 60V30L13 12 24 21H36L47 12 48 30V60Z" fill="#2B2440"/><circle cx="23" cy="34" r="4.5" fill="#FFE08A"/><circle cx="37" cy="34" r="4.5" fill="#FFE08A"/><circle cx="23" cy="34" r="2" fill="#2B2440"/><circle cx="37" cy="34" r="2" fill="#2B2440"/><path d="M27 42h6l-3 3.500z" fill="#FF8A7A"/></svg>',
miss='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M20 20L40 40M40 20L20 40" stroke="#7A6A50" stroke-width="7" stroke-linecap="round"/></svg>';
bd.innerHTML=`<div class="gr">${'<button></button>'.repeat(W*H)}</div>`;const cells=[...bd.querySelectorAll('button')];
const dir=i=>{const a=i%W,b=GOAL%W;return a>b?'dl':a<b?'dr':i>GOAL?'du':'dd'};
function draw(){const w=S.end;$('#stage').classList.toggle('win',!!w);
 if(w)say(w==='luck'?'luck':'won',S.bad.length>1?'wonn':'wonm');
 else if(!S.bad.length)say('q','qs');else if(S.bad.length===1)say('no1','no1m',{d:T[L][dir(S.bad[0])]});else say('no2','no2m');
 cells.forEach((b,i)=>{const x=S.bad.includes(i),t=w&&i===GOAL;b.className=(x?'x':'')+(t?' t':'')+(i===GOAL&&(w||S.bad.length>1)?' m':'');const c=x?miss:t?kitty:'';if(b.dataset.c!==(x?'x':t?'t':'')){b.dataset.c=x?'x':t?'t':'';b.innerHTML=c}
  b.setAttribute('aria-label',fill('win',{r:(i/W|0)+1,c:i%W+1})+(x?T[L].wx:t?T[L].wt:i===GOAL&&S.bad.length>1?T[L].wm:''));b.setAttribute('aria-disabled',!!(w||x))});
 $('#show').hidden=!!w;$('#next').hidden=$('#hd').hidden=!w}
function reset(focus){S={bad:[],end:''};draw();if(focus)cells[0].focus({preventScroll:true})}
function done(k){S.end=k;ev('lp_flip');draw();$('#next').focus({preventScroll:true})}
cells.forEach((b,i)=>b.onclick=()=>{if(S.end||S.bad.includes(i))return;ev('lp_pick');if(i===GOAL)return done(S.bad.length>1?'mark':'luck');if(S.bad.length<2){S.bad.push(i);draw()}});
$('#show').onclick=()=>done('mark');
/* App Storeに出ている画像を、そのまま並べる。読めなければ区画ごと出さない */
function shots(x){const c=now.c,u=(x.screenshotUrls||[]).filter(s=>/^https:\/\/[a-z0-9-]+\.mzstatic\.com\//.test(s)).slice(0,5),box=$('#shots');box.hidden=true;$('#sh').textContent='';if(!u.length)return;
 u.forEach((s,i)=>{const m=new Image();m.referrerPolicy='no-referrer';m.alt=fill('shot',{n:i+1});m.onload=()=>{if(now?.c!==c||m.naturalWidth<200)return m.remove();box.hidden=false};m.onerror=()=>m.remove();$('#sh').append(m);m.src=s.replace(/\/\d+x\d+bb\.(\w+)$/,'/600x1300bb.$1')})}

LP50.picker($('#lang'),L,async l=>{if(!await speak(l))return false;const v=LP50.full(l);sto.set('tsz-next-language',v);sto.set('tsz-tag-lang',v);sto.set('tsz-tag-store','');now=null;lang();market();return true});
$$('.hand').forEach(b=>b.onclick=()=>{reset(true);$('#stage').scrollIntoView();ev('lp_hand')});
$('#copy').hidden=!LIVE;$('#copy').onclick=async()=>{const url=LP50.link('herebit',L);ev('lp_share_open');
 try{if(navigator.share)await navigator.share({title:T[L].name,text:T[L].qshare,url});else{await navigator.clipboard.writeText(url);$('#copy').textContent=T[L].copied}}catch{}};
/* FULL：共感・提案・絞り込み。値段は、上の仕組みが読めたときだけ数字で出す */
Object.assign(T.ja,{"u2": "一度買えば、<br>毎月は払わない。", "u_v1": "1つ。困ったときに、思い出してください。", "u_v2": "2つ。わりと早く、出番が来ます。", "u_v3": "3つとも。あなた向けのアプリです。", "u_on": "アプリがあると？", "u_off": "もとに戻す", "u_once": "買い切り", "u_in": "込み", "u_sub": "毎月の支払い", "u_add": "アプリ内の追加課金", "u_no": "なし", "u_now": "いまの値段", "u_chk": "App Storeで確認", "u_chg": "値段は、変わることがあります。", "u3": "いくつ、<br>当てはまる？", "u_v0": "押して、数えてみてください。", "u_nf": "こんな人には、いりません", "u_p0": "App Storeで、<br>*{r}位*になった。", "u_pm": "*1位*を、<br>{n}つの国と地域で。", "u_pr": "{c}・有料{g} {r}位", "u_pn": "AppWinnersの記録です。書いてある日の順位で、いまの順位ではありません。画像を押すと大きく見られます。", "u_po": "ほかの国の最高順位を見る（{n}）", "u_pc": "閉じる", "u1": "「そこじゃない」を、<br>何度も書いた。", "u1b": "説明するかわりに、<br>指をさす。", "u_p1": "画面のボタンを直したい。AIに「左上の、少し下」と書いた。", "u_p2": "直っていたのは、別のボタン。「そこじゃない」と書き直す。", "u_p3": "次も違った。ボタンひとつの場所を、ずっと説明している。", "u_p4": "画像を選んで、直したい所を押す。印の付いた画像を渡して、「ここを直して」と書けば済みます。", "u_2s": "会員登録もログインもいりません。選んだ画像が、作者のサーバーに送られることもありません。", "u_r1": "押した場所に、印を1つ付ける", "u_r2": "丸と四角、色と大きさを選べる", "u_r3": "印の付いた画像を、そのまま共有", "u_f1": "AIに、画像や画面の直しをよく頼む", "u_f2": "場所の説明だけで、文章が長くなる", "u_f3": "切り抜いて、保存して、送るのが面倒", "u_nfs": "1枚の画像に、印や文字をいくつも入れたい人。Herebitの印は1つだけで、文字は入れられません。印を付けても、AIが必ず思いどおりに直すとは限りません。"});Object.assign(T.en,{"u2": "Buy it once.<br>No monthly bill.", "u_v1": "One. Keep it in mind for that moment.", "u_v2": "Two. You could use it before long.", "u_v3": "All three. This was made for you.", "u_on": "What if you had the app?", "u_off": "Go back", "u_once": "Buy it once", "u_in": "Included", "u_sub": "Monthly fee", "u_add": "In-app purchases", "u_no": "None", "u_now": "Price right now", "u_chk": "See the App Store", "u_chg": "The price can change.", "u3": "How many of these<br>sound like you?", "u_v0": "Tap the ones that fit.", "u_nf": "You don’t need it if", "u_p0": "It reached *No. {r}*<br>on the App Store.", "u_pm": "*No. 1* in {n}<br>countries and regions.", "u_pr": "No. {r} in paid {g}, {c}", "u_pn": "Recorded by AppWinners on the dates shown. These aren’t today’s rankings. Tap a card to see it full size.", "u_po": "Best rank in other countries ({n})", "u_pc": "Close", "u1": "“No, not there.”<br>Over and over.", "u1b": "Stop describing.<br>Just point.", "u_p1": "You want one button fixed. You tell the AI, “top left, a bit lower.”", "u_p2": "It changed a different button. You type, “No, not there.”", "u_p3": "Wrong again. All this typing, just to say where one button is.", "u_p4": "Pick the image and tap the spot. Share the marked image and write, “Fix this.”", "u_2s": "No account, no sign-in. The image you pick is never sent to the developer’s server.", "u_r1": "Puts one mark where you tap", "u_r2": "Circle or rectangle, any color, any size", "u_r3": "Shares the marked image right away", "u_f1": "I often ask AI to fix images or screens", "u_f2": "I write whole sentences just to say where", "u_f3": "I’m tired of cropping, saving and sending", "u_nfs": "you want several marks or text on one image. Herebit places one mark and no text. Even with a mark, an AI may not change exactly what you wanted."});
let fuOn=false;const ckb=$$('.ck button');
function fuSync(){const n=ckb.filter(b=>b.getAttribute('aria-pressed')==='true').length;
 $('#life').classList.toggle('on',fuOn);$('#lh').innerHTML=T[L][fuOn?'u1b':'u1'];LP50.fit();$('#lsw').textContent=T[L][fuOn?'u_off':'u_on'];
 const p=$('#pr2');p.textContent=now?now.label:T[L].u_chk;p.classList.toggle('t',!now);p.classList.toggle('g2',!!now&&now.label.length>7);$('#prn').textContent=now?T[L].u_chg:'';
 $('#vd').textContent=T[L]['u_v'+n];$$('.need').forEach(e=>e.hidden=$('#two').hidden);proof()}
$('#lsw').onclick=()=>{fuOn=!fuOn;fuSync();if(fuOn)ev('lp_life')};
ckb.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');fuSync();ev('lp_fit',{lp_choice:ckb.filter(x=>x.getAttribute('aria-pressed')==='true').length})});
document.addEventListener('click',e=>{const a=e.target.closest('[data-store]');if(a)ev('lp_store',{lp_place:a.dataset.store})});
new MutationObserver(fuSync).observe($('#price'),{childList:true,characterData:true,subtree:true});
if('IntersectionObserver' in window){const rc=$('#rc'),mo=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!mo)rc.classList.add('pre');new IntersectionObserver((x,o)=>{if(x.some(v=>v.isIntersecting)){rc.classList.remove('pre');ev('lp_offer_seen');o.disconnect()}},{threshold:.35}).observe($('.rcw'))}
document.addEventListener('tsz-locale-changed',fuSync);

/* 社会的証明：RankDockが next/finder/ranking-r4r66b/ に出す記録と画像を、開くたびに読む。新しい記録は、LPを直さなくても出る。
   1位は全部。1位のほかに、見ている人の国の最高順位（50位まで）。どちらもなければ、ほかの国の最高順位。残りは「国ごと」の一覧へ。
   有料Appの順位なので、その国でいま有料だと確かめられたときだけ出す */
const PF='/next/finder/ranking-r4r66b/',PC={Shopping:'ショッピング',Utilities:'ユーティリティ',Lifestyle:'ライフスタイル',Productivity:'仕事効率化','Health & Fitness':'ヘルスケア／フィットネス','Graphics & Design':'グラフィック／デザイン',Entertainment:'エンターテインメント',Games:'ゲーム',Business:'ビジネス','Developer Tools':'開発ツール','Photo & Video':'写真／ビデオ'};
let pfr=null,pfo=false;
function proof(){const box=$('#proof');if(!pfr?.length||!window.FU_DEMO&&(!(now?.price>0)||now.c!==region())){box.hidden=true;return}
 const H=region().toUpperCase(),by=(a,b)=>a.rank-b.rank||(b.country===H)-(a.country===H)||b.periodEnd.localeCompare(a.periodEnd);
 const ones=pfr.filter(x=>x.rank===1&&!pfr.some(y=>y!==x&&y.rank===1&&y.country===x.country&&y.category===x.category&&y.periodStart<=x.periodStart&&y.periodEnd>=x.periodEnd&&(y.periodStart!==x.periodStart||y.periodEnd!==x.periodEnd))).sort(by);
 const best=[...pfr.reduce((m,x)=>{const o=m.get(x.country);if(!o||by(x,o)<0)m.set(x.country,x);return m},new Map).values()].sort(by),home=best.find(x=>x.country===H&&x.rank<=50);
 const top=ones.length?[...ones,...(home&&home.rank>1?[home]:[])]:[home||best[0]],rest=best.filter(x=>!top.some(t=>t.country===x.country));
 const nm=c=>{try{return new Intl.DisplayNames([LP50.full(L)],{type:'region',style:'short'}).of(c)}catch{return c}},D=s=>new Date(s+'T00:00:00Z'),day=x=>new Intl.DateTimeFormat(L==='ja'?'ja-JP':LP50.full(L)+'-u-ca-gregory-nu-latn',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).formatRange(D(x.periodStart),D(x.periodEnd));
 const card=x=>{const a=document.createElement('a'),i=new Image,b=document.createElement('b'),s=document.createElement('span'),t=fill('u_pr',{c:nm(x.country),r:x.rank,g:L==='ja'?PC[x.category]||x.category:CAT?.[x.category]||x.category});i.loading='lazy';i.width=1200;i.height=630;i.alt='';i.onerror=()=>i.remove();i.src=a.href=PF+'images/'+x.sha256+'.png';a.target='_blank';a.rel='noopener';b.textContent=t;s.textContent=day(x);a.append(i,b,s);return a};
 const n=new Set(ones.map(x=>x.country)).size;$('#pfh').innerHTML=fill(n>1?'u_pm':'u_p0',{n,r:top[0].rank}).replace(/\*(.+?)\*/g,'<em>$1</em>');
 $('#pfw').classList.toggle('pf1',top.length===1);$('#pft').replaceChildren(...top.map(card));$('#pfl').replaceChildren(...rest.map(card));
 const m=$('#pfm');m.hidden=!rest.length;m.textContent=pfo?T[L].u_pc:fill('u_po',{n:rest.length});m.setAttribute('aria-expanded',pfo);$('#pfl').hidden=!pfo||!rest.length;box.hidden=false}
$('#pfm').onclick=()=>{pfo=!pfo;proof();if(pfo)ev('lp_proof_more')};
if(LIVE||window.FU_DEMO)fetch(PF+ID+'/all.json').then(r=>r.ok?r.json():null).then(d=>{pfr=(d?.records||[]).filter(x=>x.appID===ID&&x.chart==='paid'&&x.publicationApproved===true&&Number.isInteger(x.rank)&&x.rank>0&&/^[A-Z]{2}$/.test(x.country)&&/^[0-9a-f]{64}$/.test(x.sha256)&&/^\d{4}-\d\d-\d\d$/.test(x.periodStart)&&/^\d{4}-\d\d-\d\d$/.test(x.periodEnd));proof()}).catch(()=>{});
$('.cv').hidden=false;if(WANT==='en'){lang();market()}else{document.body.style.visibility='hidden';speak(WANT).then(()=>{lang();market()}).finally(()=>{document.body.style.visibility=''})}
if(LIVE){const c=document.createElement('link');c.rel='stylesheet';c.href='/next/web-measurement.css';document.head.append(c);const s=document.createElement('script');s.src='/next/web-measurement.js';document.body.append(s)}

}