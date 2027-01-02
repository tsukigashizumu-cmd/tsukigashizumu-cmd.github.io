{
const ID='6804756535',NEED='',T={"ja": {"direct": "App Store", "show": "答えを見る", "next": "次の問題へ", "next0": "アプリを見る", "hand": "もう一度遊ぶ", "store": "App Storeで見る", "price0": "いまの値段は、App Storeで確認できます。", "price": "いまの値段：{p}", "rank": "{c}のApp Store 有料・ショッピングで{r}位（{d}、AppWinners調べ）", "copy": "問題のリンクを送る", "copied": "リンクをコピーしました", "all": "ほかのアプリの値札", "priv": "プライバシー", "name": "GroceryRepeat 買い物メモ", "title": "GroceryRepeat 買い物メモ｜牛乳、卵、パン。また書く？", "q": "牛乳、卵、パン。<br>また書く？", "qs": "いつもの6つを探して押す。何秒かかる？", "go": "はじめる", "sec": "秒", "it": "牛乳|卵|パン|バナナ|トマト|チーズ|クロワッサン|レモン|にんじん|りんご|じゃがいも|玉ねぎ", "pk": "今週の<br>買い物リスト。", "pkw": "{w}週目。<br>また同じ6つ。", "pks": "上の6つを、下から探して押す。", "res": "リスト作りに、<br>{t}秒。", "resn": "{w1}週で、<br>{s}秒。", "shop": "買い物中。買った物に印が付きます。", "ask": "次の週も、同じ6つを買います。どうする？", "redo": "もう一度作る", "back": "前のを戻す", "one": "1回押して、<br>6つ戻った。", "ones": "1年なら、作り直すと312回。戻すなら52回。", "ones0": "消えたのは「買った」の印だけです。", "ex": "品物は見本です。1年の回数は、毎週同じ6つを買う場合の計算です。", "h2": "印を外したら、<br>品物も消える？", "q2": "このアプリの、「買った」の印の話です。", "cover": "どちらか選ぶと、<br>答えが出ます", "r2": "正解。品物は残ります。", "w2": "品物は残ります。", "i2": "品物は残ります。", "e2": "外れるのは印だけ。同じ品物が、次の買い物のリストになります。今週だけの物は、その場で足したり消したりできます。", "real": "印を外したあとのリスト（見本）", "shotsh": "アプリの画面", "shot": "App Storeに掲載している画面 {n}枚目", "s1": "の人が、今も紙に書く。", "s1s": "買い物リストを使うアメリカの1,705人に聞いた調査です。", "src": "出典：Storesight", "mk": "いつもの品は、<br>一度だけ登録。", "mk1": "買ったら印を付けて、終わったらまとめて外すだけ。来週も同じリストから始められます。", "end": "来週の分は、<br>もう書いてある。", "ends": "牛乳、卵、パン。書くのは、これで最後。", "qshare": "牛乳、卵、パン、バナナ、トマト、チーズ。いつもの6つ、何秒で選べる？"}, "en": {"direct": "App Store", "show": "Show me the answer", "next": "Next question", "next0": "See the app", "hand": "Play again", "store": "See it on the App Store", "price0": "See the current price on the App Store.", "price": "Price right now: {p}", "rank": "No. {r} in paid Shopping apps, {c} App Store ({d}, AppWinners)", "copy": "Send this question", "copied": "Link copied", "all": "More apps, more price tags", "priv": "Privacy", "name": "Repeat Grocery List", "title": "Repeat Grocery List | Milk, eggs, bread. Again?", "q": "Milk, eggs, bread.<br>Again?", "qs": "Find your usual six and tap them. How fast are you?", "go": "Start", "sec": "s", "it": "Milk|Eggs|Bread|Bananas|Tomatoes|Cheese|Croissant|Lemon|Carrots|Apples|Potatoes|Onions", "pk": "This week’s<br>list.", "pkw": "Week {w}.<br>Same six.", "pks": "Find the six on top and tap them.", "res": "That list took<br>{t} seconds.", "resn": "{w1} weeks,<br>{s} seconds.", "shop": "Shopping. Each one gets checked off.", "ask": "Next week you need the same things. What now?", "redo": "Make it again", "back": "Bring it back", "one": "One tap.<br>All six are back.", "ones": "Over a year, that’s 52 taps. Remaking it takes 312.", "ones0": "Only the check marks went away.", "ex": "Sample items. Yearly taps assume the same six every week.", "h2": "Clear the check marks.<br>Do the items go, too?", "q2": "In this app, that is.", "cover": "Pick one to<br>see the answer", "r2": "Right. They stay.", "w2": "They stay.", "i2": "They stay.", "e2": "Only the check marks are cleared. The same items become your next list, and you can add or delete the one-offs as you go.", "real": "The list after clearing (sample)", "shotsh": "Inside the app", "shot": "App Store screenshot {n}", "s1": "still write it on paper.", "s1s": "That’s from a survey of 1,705 US shoppers who use a grocery list.", "src": "Source: Storesight", "mk": "Add your usual items<br>one time.", "mk1": "Check things off as you shop, then clear all the checks at once. Next week starts from the same list.", "end": "Next week’s list<br>is already written.", "ends": "Milk, eggs, bread. That was the last time.", "qshare": "Milk, eggs, bread, bananas, tomatoes, cheese. How fast can you find your usual six?"}},IMG={"ja": {}, "en": {}},TWO={"ja": {"o": ["消える", "残る"], "ok": 1}, "en": {"o": ["They go", "They stay"], "ok": 1}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LIVE=location.hostname==='tsukigashizumu-cmd.github.io',Q=new URLSearchParams(location.search);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sto={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
/* 言葉は50言語（lp50.js）。L は 'ja'・'en'（米国）・ほかの言語コード */
let L='en',CAT=null;const WANT=LP50.key(LP50.first(Q.get('language'),sto.get('tsz-tag-lang'),sto.get('tsz-next-language')));
window.TSZ_I18N={get locale(){return LP50.full(L)}};
async function speak(l){if(!T[l]){const d=await LP50.load('grocery-repeat',l,T.en);if(!d)return false;T[l]=d;IMG[l]=/^en-/.test(l)?IMG.en:Object.fromEntries(Object.keys(IMG.en).map(k=>[k,`/next/lp/grocery-repeat/${l}-${k}.webp`]));if(d.two)TWO[l]={...TWO.en,o:d.two.split('/')};else TWO[l]=TWO.en}L=l;CAT=T[l]._cat||null;return true}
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
 $('#rank').hidden=!b;if(b){const D=s=>s.replace(/-/g,'/');$('#rank').textContent=fill('rank',{g:CAT?.['Shopping']||'Shopping',c:new Intl.DisplayNames([LP50.full(L)],{type:'region'}).of(b.country),r:b.rank,d:b.periodStart===b.periodEnd?D(b.periodEnd):D(b.periodStart)+'–'+D(b.periodEnd)})}}
async function market(){if(!LIVE)return;const c=region();
 fetch(`https://itunes.apple.com/lookup?id=${ID}&country=${c}`,{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(d=>{const x=d.results?.[0];if(region()!==c)return;if(x&&Number.isFinite(x.price)&&x.formattedPrice){now={c,v:x.version,price:x.price,cur:x.currency,label:x.formattedPrice,at:new Date().toISOString()};links();if(typeof shots==='function')shots(x)}}).catch(()=>{});
 fetch(`/next/finder/ranking-r4r66b/${ID}/all.json`).then(r=>r.json()).then(d=>{recs=(d.records||[]).filter(x=>x.chart==='paid'&&x.category==='Shopping'&&x.publicationApproved===true&&x.rank>0&&x.rank<=10);links()}).catch(()=>{})}
function lang(){LP50.dress(L,T[L]);
 $$('[data-t]').forEach(e=>e.textContent=T[L][e.dataset.t]);$$('[data-h]').forEach(e=>e.innerHTML=T[L][e.dataset.h]);
 $$('[data-l]').forEach(e=>e.setAttribute('aria-label',T[L][e.dataset.l]));$$('[data-img]').forEach(e=>{e.src=IMG[L][e.dataset.img];e.alt=T[L]['alt_'+e.dataset.img]});
 $('#lang').value=LP50.full(L);
 document.title=T[L].title;reset(false);P2=null;second();links();document.dispatchEvent(new Event('tsz-locale-changed'))}
/* リストを作り直す時間を、見る人の指で測る。次の週は、アプリと同じように「買った」の印だけを外して同じ品目を戻す */
const IT=['🥛','🥚','🍞','🍌','🍅','🧀'],EX=['🥐','🍋','🥕','🍎','🥔','🧅'],ALL=[...IT,...EX],nm=e=>T[L].it.split('|')[ALL.indexOf(e)];
let S,tick=0,raf=0;const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sec=ms=>{const s=(ms/1000).toFixed(1);return L==='ja'||L==='en'?s:s.replace('.',LP50.num(1.5,L).replace(/\d/g,''))};
const clk=()=>{$('#clk').innerHTML=S.ph==='pick'?`${sec(performance.now()-S.t0)}<small>${T[L].sec}</small>`:'';if(S.ph==='pick')raf=requestAnimationFrame(clk)};
function draw(){const ph=S.ph,w=S.t.length,v=w?{t:sec(S.t.at(-1)),w:w+1,w1:w,s:sec(S.t.reduce((a,b)=>a+b,0)),n:w}:{};
 if(ph==='ready')say('q','qs');else if(ph==='pick')say(w?'pkw':'pk','pks',{w:w+1});else if(ph==='shop')say('res','shop',v);
 else if(ph==='ask')say(w>1?'resn':'res','ask',v);else if(S.show)say('one','ones0');else say('one','ones',v);
 $('#stage').classList.toggle('win',ph==='back');$('#bg').hidden=ph!=='ready';$('#ch').hidden=ph!=='ask';$('#done').hidden=ph!=='back';$('#clk').hidden=ph!=='pick';
 const grid=ph==='ready'||ph==='pick';
 $('#pp').innerHTML=grid?`<div class="memo">${IT.map(e=>`<span data-fit class="${S.got.has(e)?'ok':''}">${nm(e)}</span>`).join('')}</div><div class="tl">${S.tiles.map(e=>ph==='ready'?'<button class="bl" disabled aria-hidden="true"></button>':`<button data-e="${e}" class="${S.got.has(e)?'got':''}" ${S.got.has(e)?'disabled':''}><u aria-hidden="true">${e}</u>${nm(e)}</button>`).join('')}</div>`
  :`<div class="ls">${IT.map((e,i)=>`<p class="${i<S.v?'v':''}"><u aria-hidden="true">${e}</u><span>${nm(e)}</span><i></i></p>`).join('')}</div>`;LP50.fit()}
function reset(focus){clearTimeout(tick);cancelAnimationFrame(raf);S={ph:'ready',tiles:mix(ALL),got:new Set(),t:[],v:0,t0:0,show:false};draw();clk();IT.forEach((e,i)=>$('#lf'+i).textContent=nm(e));if(focus)$('#go').focus({preventScroll:true})}
function start(){clearTimeout(tick);S.ph='pick';S.tiles=mix(ALL);S.got=new Set();S.t0=performance.now();draw();cancelAnimationFrame(raf);clk();$('.tl button').focus({preventScroll:true})}
function seq(from,to,ms,then){const me=S;if(still){S.v=to;draw();return then()}const f=()=>{if(S!==me)return;if(S.v===to)return then();S.v+=to>from?1:-1;draw();tick=setTimeout(f,ms)};S.v=from;tick=setTimeout(f,ms)}
$('#go').onclick=start;$('#redo').onclick=()=>{ev('lp_pick',{lp_choice:'redo_'+S.t.length});start()};
$('#pp').onclick=e=>{const b=e.target.closest('[data-e]');if(!b||S.ph!=='pick'||b.disabled)return;const x=b.dataset.e;
 if(!IT.includes(x)){b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');return}
 S.got.add(x);if(S.got.size<IT.length){b.classList.add('got');b.disabled=true;$$('.memo span')[IT.indexOf(x)].classList.add('ok');return}
 S.t.push(performance.now()-S.t0);S.ph='shop';S.v=0;draw();clk();seq(0,6,150,()=>{S.ph='ask';draw();$('#back').focus({preventScroll:true})})};
const back=()=>{ev('lp_pick',{lp_choice:S.show?'show':'back_'+S.t.length});ev('lp_flip');S.ph='back';draw();clk();seq(6,0,70,()=>{$('#next').focus({preventScroll:true})})};
$('#back').onclick=back;$('#show').onclick=()=>{S.show=true;S.v=6;back()};
/* App Storeに出ている画像を、そのまま並べる。読めなければ区画ごと出さない */
function shots(x){const c=now.c,u=(x.screenshotUrls||[]).filter(s=>/^https:\/\/[a-z0-9-]+\.mzstatic\.com\//.test(s)).slice(0,5),box=$('#shots');box.hidden=true;$('#sh').textContent='';if(!u.length)return;
 u.forEach((s,i)=>{const m=new Image();m.referrerPolicy='no-referrer';m.alt=fill('shot',{n:i+1});m.onload=()=>{if(now?.c!==c||m.naturalWidth<200)return m.remove();box.hidden=false};m.onerror=()=>m.remove();$('#sh').append(m);m.src=s.replace(/\/\d+x\d+bb\.(\w+)$/,'/600x1300bb.$1')})}

LP50.picker($('#lang'),L,async l=>{if(!await speak(l))return false;const v=LP50.full(l);sto.set('tsz-next-language',v);sto.set('tsz-tag-lang',v);sto.set('tsz-tag-store','');now=null;lang();market();return true});
$$('.hand').forEach(b=>b.onclick=()=>{reset(true);$('#stage').scrollIntoView();ev('lp_hand')});
$('#copy').hidden=!LIVE;$('#copy').onclick=async()=>{const url=LP50.link('grocery-repeat',L);ev('lp_share_open');
 try{if(navigator.share)await navigator.share({title:T[L].name,text:T[L].qshare,url});else{await navigator.clipboard.writeText(url);$('#copy').textContent=T[L].copied}}catch{}};
/* FULL：共感・提案・絞り込み。値段は、上の仕組みが読めたときだけ数字で出す */
Object.assign(T.ja,{"u2": "一度買えば、<br>毎月は払わない。", "u_v1": "1つ。困ったときに、思い出してください。", "u_v2": "2つ。わりと早く、出番が来ます。", "u_v3": "3つとも。あなた向けのアプリです。", "u_on": "アプリがあると？", "u_off": "もとに戻す", "u_once": "買い切り", "u_in": "込み", "u_sub": "毎月の支払い", "u_add": "アプリ内の追加課金", "u_no": "なし", "u_now": "いまの値段", "u_chk": "App Storeで確認", "u_chg": "値段は、変わることがあります。", "u3": "いくつ、<br>当てはまる？", "u_v0": "押して、数えてみてください。", "u_nf": "こんな人には、いりません", "u_p0": "App Storeで、<br>*{r}位*になった。", "u_pm": "*1位*を、<br>{n}つの国と地域で。", "u_pr": "{c}・有料{g} {r}位", "u_pn": "AppWinnersの記録です。書いてある日の順位で、いまの順位ではありません。画像を押すと大きく見られます。", "u_po": "ほかの国の最高順位を見る（{n}）", "u_pc": "閉じる", "u1": "牛乳、卵、パン。<br>先週も書いた。", "u1b": "同じリストから、<br>また始まる。", "u_p1": "買い物が終わった。メモは、線を引いて捨てた。", "u_p2": "次の週、同じ物をまた書く。", "u_p3": "これを毎週。1年で、52回。", "u_p4": "印をまとめて外すと、先週のリストが戻る。", "u_2s": "会員登録もログインもいりません。リストは、iPhoneの中に保存されます。", "u_r1": "買った物に、印を付ける", "u_r2": "印をまとめて外して、次の週も使う", "u_r3": "今週だけの物を、足したり消したり", "u_f1": "毎週、だいたい同じ物を買う", "u_f2": "書いたのに、メモを家に忘れる", "u_f3": "買い忘れが、いつも同じ物", "u_nfs": "毎回、違う物を買う人。家族でリストを同時に編集したい人。"});Object.assign(T.en,{"u2": "Buy it once.<br>No monthly bill.", "u_v1": "One. Keep it in mind for that moment.", "u_v2": "Two. You could use it before long.", "u_v3": "All three. This was made for you.", "u_on": "What if you had the app?", "u_off": "Go back", "u_once": "Buy it once", "u_in": "Included", "u_sub": "Monthly fee", "u_add": "In-app purchases", "u_no": "None", "u_now": "Price right now", "u_chk": "See the App Store", "u_chg": "The price can change.", "u3": "How many of these<br>sound like you?", "u_v0": "Tap the ones that fit.", "u_nf": "You don’t need it if", "u_p0": "It reached *No. {r}*<br>on the App Store.", "u_pm": "*No. 1* in {n}<br>countries and regions.", "u_pr": "No. {r} in paid {g}, {c}", "u_pn": "Recorded by AppWinners on the dates shown. These aren’t today’s rankings. Tap a card to see it full size.", "u_po": "Best rank in other countries ({n})", "u_pc": "Close", "u1": "Milk, eggs, bread.<br>I wrote that last week.", "u1b": "Next week starts<br>from the same list.", "u_p1": "Shopping’s done. You cross it off and toss the note.", "u_p2": "A week later, you write the same things again.", "u_p3": "Every week. That’s 52 times a year.", "u_p4": "Clear all the checks at once, and last week’s list is ready again.", "u_2s": "No account, no sign-in. Your list is saved on your iPhone.", "u_r1": "Check things off as you shop", "u_r2": "Clear every check and use it again", "u_r3": "Add or delete the one-offs", "u_f1": "I buy mostly the same things every week", "u_f2": "I write a list and leave it at home", "u_f3": "I always forget the same item", "u_nfs": "you buy something different every time, or you want to edit one list together as a family."});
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