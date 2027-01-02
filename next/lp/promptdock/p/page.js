{
const ID='6772130038',NEED='',T={"ja": {"direct": "App Store", "show": "答えを見る", "next": "次の問題へ", "next0": "アプリを見る", "hand": "もう一度遊ぶ", "store": "App Storeで見る", "price0": "いまの値段は、App Storeで確認できます。", "price": "いまの値段：{p}", "rank": "{c}のApp Store 有料・{g}で{r}位（{d}、AppWinners調べ）", "copy": "問題のリンクを送る", "copied": "リンクをコピーしました", "all": "ほかのアプリの値札", "priv": "プライバシー", "name": "PromptDock AI", "title": "PromptDock AI｜AIに、また同じ頼み方を書いてる？", "q": "昨日の頼み方と、<br>どこが違う？", "qs": "今日の文から、違う所を3つ探して押してください。", "left": "当たり。あと{k}つ。", "same": "そこは、昨日と同じです。あと{k}つ。", "smp": "答えを見る", "yes": "昨日、AIに書いた文", "tod": "今日、AIに書いた文", "tpl": "次からは、黄色だけ", "won": "違ったのは、<br>{n}文字だけ。", "wonm": "残りの{r}文字は、昨日と同じ。型にしておけば、次に書くのは黄色い所だけです。", "ex": "押した場所は、保存も送信もしません。", "h2": "このアプリが、<br>返事も書く？", "q2": "PromptDock AIにできるのは、どこまででしょう。", "cover": "どちらか選ぶと、<br>答えが出ます", "r2": "正解。頼み方までです。", "w2": "作るのは、頼み方までです。", "i2": "作るのは、頼み方までです。", "e2": "できた文をコピーして、いつものAIに貼ります。ChatGPTなら、コピーしてそのまま開けます。返事を書くのは、貼った先のAIです。", "real": "だれが、何をするか", "l1": "型を選ぶ", "l1b": "このアプリ", "l2": "空欄を埋めてコピー", "l2b": "このアプリ", "l3": "返事を書く", "l3b": "いつものAI", "shotsh": "アプリの画面", "shot": "App Storeに掲載している画面 {n}枚目", "s1": "の人が、同じ文を別のAIにも入れ直した。", "s1s": "最初の答えが物足りなかったからです。アメリカ、イギリス、オーストラリアでフルタイムで働く6,000人への調査で分かりました。", "src": "出典：Glean「Work AI Index」（2026年）", "mk": "同じ説明は、<br>一度だけ書く。", "mk1": "役割や文体は、型の中に残ります。毎回変わる所だけが、空欄になります。前に入れた言葉は候補に出るので、選ぶだけで埋まることもあります。", "end": "変わる所だけ、<br>書けばいい。", "ends": "型を選んで、空欄を埋めて、コピー。", "qshare": "昨日の頼み方と今日の頼み方。違う所はどこ？", "fx": "0123456789"}, "en": {"direct": "App Store", "show": "Show me the answer", "next": "Next question", "next0": "See the app", "hand": "Play again", "store": "See it on the App Store", "price0": "See the current price on the App Store.", "price": "Price right now: {p}", "rank": "No. {r} in paid {g} apps, {c} App Store ({d}, AppWinners)", "copy": "Send this question", "copied": "Link copied", "all": "More apps, more price tags", "priv": "Privacy", "name": "PromptDock AI", "title": "PromptDock AI | Writing the same request to AI again?", "q": "What changed<br>since yesterday?", "qs": "Tap the three parts of today’s request that are different.", "left": "Yes. {k} to go.", "same": "That part’s the same as yesterday. {k} to go.", "smp": "Show the answer", "yes": "What you asked AI yesterday", "tod": "What you asked AI today", "tpl": "Next time, just the yellow", "won": "Only {n} words<br>changed.", "wonm": "The other {r} were the same as yesterday. Save them as a template and next time you only write the yellow parts.", "ex": "What you tap isn’t saved or sent.", "h2": "Does the app<br>answer, too?", "q2": "How far does PromptDock AI go?", "cover": "Pick one to<br>see the answer", "r2": "Right. It writes the request.", "w2": "It only writes the request.", "i2": "It only writes the request.", "e2": "You copy the finished text and paste it into the AI you already use. For ChatGPT, you can copy and open it in one go. The answer comes from that AI.", "real": "Who does what", "l1": "Pick a template", "l1b": "This app", "l2": "Fill in and copy", "l2b": "This app", "l3": "Write the answer", "l3b": "Your AI", "shotsh": "Inside the app", "shot": "App Store screenshot {n}", "s1": "put the same prompt into another AI tool.", "s1s": "The first answer wasn’t good enough, so they ran it again somewhere else. That’s from a survey of 6,000 full-time workers in the US, UK and Australia.", "src": "Source: Glean, Work AI Index 2026", "mk": "Explain it once.<br>Not every day.", "mk1": "The role and the tone stay in the template. Only the parts that change are left blank. Words you’ve entered before come up as suggestions, so sometimes you just pick one.", "end": "Write only<br>what changes.", "ends": "Pick a template, fill in the blanks, copy.", "qshare": "Yesterday’s request and today’s. What changed?", "fx": ""}},IMG={"ja": {}, "en": {}},TWO={"ja": {"o": ["返事も書く", "頼み方まで"], "ok": 1}, "en": {"o": ["Yes, both", "Just the request"], "ok": 1}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LIVE=location.hostname==='tsukigashizumu-cmd.github.io',Q=new URLSearchParams(location.search);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sto={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
/* 言葉は50言語（lp50.js）。L は 'ja'・'en'（米国）・ほかの言語コード */
let L='en',CAT=null;const WANT=LP50.key(LP50.first(Q.get('language'),sto.get('tsz-tag-lang'),sto.get('tsz-next-language')));
window.TSZ_I18N={get locale(){return LP50.full(L)}};
async function speak(l){if(!T[l]){const d=await LP50.load('promptdock',l,T.en);if(!d)return false;T[l]=d;IMG[l]=/^en-/.test(l)?IMG.en:Object.fromEntries(Object.keys(IMG.en).map(k=>[k,`/next/lp/promptdock/${l}-${k}.webp`]));if(d.two)TWO[l]={...TWO.en,o:d.two.split('/')};else TWO[l]=TWO.en}L=l;CAT=T[l]._cat||null;return true}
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
/* 昨日と今日の頼み方をくらべて、違う所だけを探す。数はこの文から数える。押した場所は、保存も送信もしない */
const PCAT={k:'Productivity',ja:'仕事効率化',en:'Productivity'},
TX={ja:[['あなたは','親切な','店員です。',['冬物のセール','春の新作の傘'],'について、',['初めての人','常連さん'],'に送る','案内を、',['5行','3行'],'で','書いてください。','やわらかい','言葉で。','絵文字は','使わないで。'],''],
 en:[['You are','a friendly','shop assistant.','Write','a message','about',['the winter sale','our spring umbrellas'],'for',['new customers','regulars'],'in',['five lines.','three lines.'],'Keep it','warm','and polite.','No emoji.'],' ']};
/* ほかの言葉の例文は「/」で区切り、変わる所だけ「昨日=今日」と書く。中国語とタイ語は文字を、ほかは単語を数える */
const JO=()=>/^(ja|th|zh)/.test(L),txs=()=>TX[L]||(T[L].tx?[T[L].tx.split('/').map(x=>x.includes('=')?x.split('='):x),JO()?'':' ']:TX.en);
let S;const len=s=>!JO()?s.trim().split(' ').length:window.Intl?.Segmenter?[...new Intl.Segmenter(L,{granularity:'grapheme'}).segment(s)].length:s.length;
function build(){const [c,g]=txs();$('#ye').innerHTML=c.map((x,i)=>`<span class="${x.map?'v':'z'}" data-i="${i}">${x.map?x[0]:x}</span>`).join(g);$('#to').innerHTML=c.map((x,i)=>`<button class="${x.map?'v':'z'}" data-i="${i}">${x.map?x[1]:x}</button>`).join(g);S.n=c.filter(x=>x.map).reduce((a,x)=>a+len(x[1]),0);S.all=c.reduce((a,x)=>a+len(x.map?x[1]:x),0)}
function draw(w){const e=S.hit.length===3;$('#stage').classList.toggle('win',e);$('#tl').textContent=T[L][e?'tpl':'tod'];
 say(e?'won':'q',e?'wonm':w?'same':S.hit.length?'left':'qs',{n:S.n,r:S.all-S.n,k:3-S.hit.length});
 $$('.pp [data-i]').forEach(b=>{const f=S.hit.includes(+b.dataset.i);b.classList.toggle('f',f);if(b.tagName==='BUTTON'){b.setAttribute('aria-pressed',f);b.disabled=e}});
 $('#show').hidden=e;$('#next').hidden=$('#hd').hidden=!e}
function reset(focus){S={hit:[]};build();draw();if(focus)$('#to button').focus({preventScroll:true})}
function end(){ev('lp_flip');draw();$('#next').focus({preventScroll:true})}
$('#to').onclick=e=>{const b=e.target.closest('button');if(!b||S.hit.length===3)return;const i=+b.dataset.i;if(S.hit.includes(i))return;ev('lp_pick');
 if(b.classList.contains('v')){S.hit.push(i);return S.hit.length===3?end():draw()}b.classList.remove('no');void b.offsetWidth;b.classList.add('no');draw(true)};
$('#show').onclick=()=>{S.hit=txs()[0].flatMap((x,i)=>x.map?[i]:[]);end()};
/* App Storeに出ている画像を、そのまま並べる。読めなければ区画ごと出さない */
function shots(x){const c=now.c,u=(x.screenshotUrls||[]).filter(s=>/^https:\/\/[a-z0-9-]+\.mzstatic\.com\//.test(s)).slice(0,5),box=$('#shots');box.hidden=true;$('#sh').textContent='';if(!u.length)return;
 u.forEach((s,i)=>{const m=new Image();m.referrerPolicy='no-referrer';m.alt=fill('shot',{n:i+1});m.onload=()=>{if(now?.c!==c||m.naturalWidth<200)return m.remove();box.hidden=false};m.onerror=()=>m.remove();$('#sh').append(m);m.src=s.replace(/\/\d+x\d+bb\.(\w+)$/,'/600x1300bb.$1')})}

LP50.picker($('#lang'),L,async l=>{if(!await speak(l))return false;const v=LP50.full(l);sto.set('tsz-next-language',v);sto.set('tsz-tag-lang',v);sto.set('tsz-tag-store','');now=null;lang();market();return true});
$$('.hand').forEach(b=>b.onclick=()=>{reset(true);$('#stage').scrollIntoView();ev('lp_hand')});
$('#copy').hidden=!LIVE;$('#copy').onclick=async()=>{const url=LP50.link('promptdock',L);ev('lp_share_open');
 try{if(navigator.share)await navigator.share({title:T[L].name,text:T[L].qshare,url});else{await navigator.clipboard.writeText(url);$('#copy').textContent=T[L].copied}}catch{}};
/* FULL：共感・提案・絞り込み。値段は、上の仕組みが読めたときだけ数字で出す */
Object.assign(T.ja,{"u2": "一度買えば、<br>毎月は払わない。", "u_v1": "1つ。困ったときに、思い出してください。", "u_v2": "2つ。わりと早く、出番が来ます。", "u_v3": "3つとも。あなた向けのアプリです。", "u_on": "アプリがあると？", "u_off": "もとに戻す", "u_once": "買い切り", "u_in": "込み", "u_sub": "毎月の支払い", "u_add": "アプリ内の追加課金", "u_no": "なし", "u_now": "いまの値段", "u_chk": "App Storeで確認", "u_chg": "値段は、変わることがあります。", "u3": "いくつ、<br>当てはまる？", "u_v0": "押して、数えてみてください。", "u_nf": "こんな人には、いりません", "u_p0": "App Storeで、<br>*{r}位*になった。", "u_pm": "*1位*を、<br>{n}つの国と地域で。", "u_pr": "{c}・有料{g} {r}位", "u_pn": "AppWinnersの記録です。書いてある日の順位で、いまの順位ではありません。画像を押すと大きく見られます。", "u_po": "ほかの国の最高順位を見る（{n}）", "u_pc": "閉じる", "u1": "AIへの頼み方を、<br>また最初から。", "u1b": "型を選んで、<br>空欄を埋めるだけ。", "u_p1": "AIに案内文を頼む。役割、文体、守ってほしいことを、ひとつずつ書く。", "u_p2": "うまくいった頼み方は、メモに貼った。次の週には、どのメモか分からない。", "u_p3": "探すのをあきらめて、同じ説明をまた最初から打つ。", "u_p4": "型を選び、変わる所だけ入れます。できた文をコピーして、いつものAIに貼れば終わりです。", "u_2s": "会員登録もログインもいりません。書いた内容は端末の中に保存され、作者のサーバーには送られません。", "u_r1": "最初から使える型が6つ、自分の型も作れる", "u_r2": "よく使う入力をまとめて保存、あとで呼び出し", "u_r3": "前に作った文を、履歴からもう一度コピー", "u_f1": "AIに、似たようなことを何度も頼んでいる", "u_f2": "うまくいった頼み方を、あとで探してしまう", "u_f3": "毎回、同じ前置きを書いている", "u_nfs": "AIに頼むことが、毎回まったく違う人。それから、アプリの中で返事まで欲しい人。返事を書くのは、貼った先のAIです。"});Object.assign(T.en,{"u2": "Buy it once.<br>No monthly bill.", "u_v1": "One. Keep it in mind for that moment.", "u_v2": "Two. You could use it before long.", "u_v3": "All three. This was made for you.", "u_on": "What if you had the app?", "u_off": "Go back", "u_once": "Buy it once", "u_in": "Included", "u_sub": "Monthly fee", "u_add": "In-app purchases", "u_no": "None", "u_now": "Price right now", "u_chk": "See the App Store", "u_chg": "The price can change.", "u3": "How many of these<br>sound like you?", "u_v0": "Tap the ones that fit.", "u_nf": "You don’t need it if", "u_p0": "It reached *No. {r}*<br>on the App Store.", "u_pm": "*No. 1* in {n}<br>countries and regions.", "u_pr": "No. {r} in paid {g}, {c}", "u_pn": "Recorded by AppWinners on the dates shown. These aren’t today’s rankings. Tap a card to see it full size.", "u_po": "Best rank in other countries ({n})", "u_pc": "Close", "u1": "The same request to AI,<br>from scratch again.", "u1b": "Pick a template.<br>Fill in the blanks.", "u_p1": "You ask AI for a customer message. You type the role, the tone and the rules, one by one.", "u_p2": "It worked, so you pasted it into a note. A week later, you can’t tell which note.", "u_p3": "You give up looking and type the whole thing again.", "u_p4": "Pick the template and fill in what changed. Copy it, paste it into the AI you already use, and you’re done.", "u_2s": "No account, no sign-in. What you write is stored on your device and never sent to the developer’s server.", "u_r1": "Six templates to start, plus your own", "u_r2": "Saves sets of answers you use often", "u_r3": "Copies past prompts again from history", "u_f1": "I ask AI for similar things again and again", "u_f2": "I go looking for a prompt that worked", "u_f3": "I type the same introduction every time", "u_nfs": "you ask AI something completely different every time, or you want the answer inside the app. The answer comes from the AI you paste into."});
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