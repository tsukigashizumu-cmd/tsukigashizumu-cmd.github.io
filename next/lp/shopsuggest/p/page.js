{
const ID='6760823598',NEED='',T={"ja": {"direct": "App Store", "show": "答えを見る", "next": "次の問題へ", "next0": "アプリを見る", "hand": "もう一度遊ぶ", "store": "App Storeで見る", "price0": "いまの値段は、App Storeで確認できます。", "price": "いまの値段：{p}", "rank": "{c}のApp Store 有料・ショッピングで{r}位（{d}、AppWinners調べ）", "copy": "問題のリンクを送る", "copied": "リンクをコピーしました", "all": "ほかのアプリの値札", "priv": "プライバシー", "name": "ShopSuggest", "title": "ShopSuggest｜23文字を、何文字で済ませる？", "q": "23文字の買い物。<br>何文字で出せる？", "qs": "少ない文字数で、3つとも選んで。", "qn": "あと{n}つ。少ない文字数で。", "goal": "探す物", "cnt": "{n}文字", "keys": "文字キー", "del": "1文字消す", "clr": "全消し", "none": "前に書いた物に、ありません。", "tot": "合計", "top": "{f}文字を、<br>{n}文字で。", "tops": "これが最少です。もう打つ所がありません。", "fin": "{f}文字を、<br>{n}文字で。", "fins": "最少は{p}文字です。", "late": "{g}は、打つ前から出ていました。", "full": "{n}文字、<br>打った。", "is": "最少は、<br>{n}文字。", "iss": "{g}は、打つ前から出ています。", "again": "もっと少なく", "ex": "品物は見本です。前に12品を書いたことがある人の画面として作っています。", "h2": "ひらがなで打っても、<br>「ペーパー」は出る？", "q2": "「ぺーぱー」と打ったところです。", "cover": "どちらか選ぶと、<br>答えが出ます", "r2": "正解。出ます。", "w2": "出ます。", "i2": "出ます。", "e2": "ひらがなとカタカナの違いは気にしません。品名の途中の文字でも見つかります。候補になるのは、前に自分で書いた言葉です。", "real": "候補の出方（見本）", "lq": "ぺーぱー", "l1": "キッチンペーパー", "l2": "トイレットペーパー", "shotsh": "アプリの画面", "shot": "App Storeに掲載している画面 {n}枚目", "s1": "店を、1か月に回る。", "s1s": "食料品を買う店の数の平均です。アメリカの2026年の調査です。", "src": "出典：FMI（2026年8月）", "mk": "リストは、<br>店ごとに分ける。", "mk1": "よく買う物は、前に書いた言葉から選べます。順番は指で入れ替えて、どこまで買ったかも店ごとに見えます。", "end": "次に書く物は、<br>前にも書いた物。", "ends": "前の自分に、任せる。", "qshare": "トイレットペーパー、キッチンペーパー、ハンドソープ。23文字を、何文字で済ませる？", "fx": "0123456789"}, "en": {"direct": "App Store", "show": "Show me the answer", "next": "Next question", "next0": "See the app", "hand": "Play again", "store": "See it on the App Store", "price0": "See the current price on the App Store.", "price": "Price right now: {p}", "rank": "No. {r} in paid Shopping apps, {c} App Store ({d}, AppWinners)", "copy": "Send this question", "copied": "Link copied", "all": "More apps, more price tags", "priv": "Privacy", "name": "ShopSuggest", "title": "ShopSuggest | 33 characters. How few can you type?", "q": "33 characters.<br>How few can you type?", "qs": "Pick all three with as few letters as you can.", "qn": "{n} to go. Keep it short.", "goal": "Find", "cnt": "{n} typed", "keys": "Letter keys", "del": "Delete one letter", "clr": "Clear", "none": "Nothing you’ve typed before matches.", "tot": "Total", "top": "{f} characters,<br>{n} typed.", "tops": "You can’t go lower than that.", "fin": "{f} characters,<br>{n} typed.", "fins": "It can be done in {p}.", "late": "{g} was showing before you typed anything.", "full": "You typed<br>{n}.", "is": "It can be<br>done in {n}.", "iss": "{g} shows up before you type anything.", "again": "Go lower", "ex": "Sample items. This is what it’s like after you’ve written 12 things before.", "h2": "Type “paper.”<br>Does “Toilet paper” show?", "q2": "The match is in the middle of the name.", "cover": "Pick one to<br>see the answer", "r2": "Right. It shows.", "w2": "It does.", "i2": "It does.", "e2": "Matches count anywhere in the name, not just at the start. The suggestions are things you’ve typed before.", "real": "How suggestions appear (sample)", "lq": "paper", "l1": "Paper towels", "l2": "Toilet paper", "shotsh": "Inside the app", "shot": "App Store screenshot {n}", "s1": "stores a month.", "s1s": "That’s how many the average US grocery shopper visits, in 2026 research.", "src": "Source: FMI, August 2026", "mk": "One list<br>for each store.", "mk1": "Pick your regulars from what you’ve typed before. Drag to reorder, and see how far you’ve got in each store.", "end": "You’ve written<br>this list before.", "ends": "Let the last one help.", "qshare": "Toilet paper, paper towels, hand soap. 33 characters. How few can you type?"}},IMG={"ja": {}, "en": {}},TWO={"ja": {"o": ["出る", "出ない"], "ok": 0}, "en": {"o": ["Yes", "No"], "ok": 0}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LIVE=location.hostname==='tsukigashizumu-cmd.github.io',Q=new URLSearchParams(location.search);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sto={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
/* 言葉は50言語（lp50.js）。L は 'ja'・'en'（米国）・ほかの言語コード */
let L='en',CAT=null;const WANT=LP50.key(LP50.first(Q.get('language'),sto.get('tsz-tag-lang'),sto.get('tsz-next-language')));
window.TSZ_I18N={get locale(){return LP50.full(L)}};
async function speak(l){if(!T[l]){const d=await LP50.load('shopsuggest',l,T.en);if(!d)return false;T[l]=d;IMG[l]=/^en-/.test(l)?IMG.en:Object.fromEntries(Object.keys(IMG.en).map(k=>[k,`/next/lp/shopsuggest/${l}-${k}.webp`]));if(d.two)TWO[l]={...TWO.en,o:d.two.split('/')};else TWO[l]=TWO.en;prep(l,d)}L=l;CAT=T[l]._cat||null;return true}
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
/* 候補の出し方はアプリと同じ：最近使った順。打てば、品名のどこかに含む物だけになる。見えるのは5つまで */
const H={ja:'コーヒー豆|ハンドソープ|ヨーグルト|アイスクリーム|食器用洗剤|オリーブオイル|キッチンペーパー|トイレットペーパー|バター|シャンプー|ティッシュ|ラップ',en:'Coffee|Hand soap|Yogurt|Ice cream|Dish soap|Olive oil|Paper towels|Toilet paper|Butter|Shampoo|Tissues|Plastic wrap'};
const GOAL={ja:['トイレットペーパー','キッチンペーパー','ハンドソープ'],en:['Toilet paper','Paper towels','Hand soap']},KEY={ja:[...'トイレペーキンソ'],en:[...'TPWLESHR']};
/* 「1文字」は、見た目の1文字（インドの言葉は母音記号まで含む）。日本語と英語は今までどおり */
const SEG={},seg=(x,l=L)=>{const f=LP50.full(l);if(!self.Intl?.Segmenter)return[...x];return[...(SEG[f]??=new Intl.Segmenter(f,{granularity:'grapheme'})).segment(x)].map(s=>s.segment)};
const low=(x,l=L)=>x.toLocaleLowerCase(LP50.full(l)),at=(x,q,l=L)=>{const a=seg(low(x,l),l),b=seg(low(q,l),l);for(let i=0;i+b.length<=a.length;i++)if(b.every((c,j)=>a[i+j]===c))return[i,b.length];return null};
const pool=(l=L)=>H[l].split('|'),find=(q,l=L)=>q?pool(l).filter(x=>at(x,q,l)).slice(0,5):pool(l).slice(0,5);
/* ほかの言語：品物から、探す物3つと8つの字を決める。いちばん短い打ち方に要る字は必ず入れる */
function prep(l,d){const it=d.items?.split(';');if(!it){H[l]=H.en;GOAL[l]=GOAL.en;KEY[l]=KEY.en}else{H[l]=it.join('|');const G=GOAL[l]=[it[7],it[6],it[1]],C=[...new Set(G.flatMap(g=>seg(low(g,l),l)))].filter(c=>/[\p{L}]/u.test(c)),K=new Set;
  for(const g of G){let q=[''];for(let n=0;n<4;n++){const k=q.find(x=>find(x,l).includes(g));if(k!==undefined){seg(k,l).forEach(c=>K.add(c));break}q=q.flatMap(x=>C.map(c=>x+c)).filter(x=>at(g,x,l))}}
  for(const c of C)if(K.size<8)K.add(c);const up=c=>{const u=c.toLocaleUpperCase(LP50.full(l));return l!=='el'&&seg(u,l).length===1&&low(u,l)===c?u:c};KEY[l]=C.filter(c=>K.has(c)).map(up)}
 const G=GOAL[l],tp=seg(G[0],l),n=LP50.num(G.reduce((s,g)=>s+seg(g,l).length,0),l),pa=seg(d.lq,l).slice(0,l==='ar-SA'?3:2).join('');
 for(const k in d)if(typeof d[k]==='string')d[k]=d[k].replace('{tn}',tp.length).replace('{pa}',pa);for(const k of['q','title','qshare'])d[k]=d[k].replace('{f}',n);
 d.sv_tp=G[0];d.sv_t1=tp.slice(0,Math.max(1,Math.round(tp.length*.35))).join('').trim()+'…';d.sv_t2=tp.slice(0,Math.ceil(tp.length*.75)).join('').trim()+'…'}
const best=g=>{let q=[''];for(let n=0;n<4;n++){if(q.some(x=>find(x).includes(g)))return n;q=q.flatMap(x=>KEY[L].map(k=>x+k))}return 9};
let S;const sum=a=>a.reduce((x,y)=>x+y,0),mark=(x,q)=>{const m=q?at(x,q):null,a=seg(x);return m?a.slice(0,m[0]).join('')+'<mark>'+a.slice(m[0],m[0]+m[1]).join('')+'</mark>'+a.slice(m[0]+m[1]).join(''):x};
function draw(){const G=GOAL[L],full=sum(G.map(g=>seg(g).length)),par=sum(G.map(best)),end=S.i>=G.length,n=sum(S.u),v={f:full,n,p:par,g:G[2]};
 if(!end)say('q',S.i?'qn':'qs',{n:G.length-S.i});else if(S.show)say('is','iss',v);else say(n===par?'top':n<full?'fin':'full',n===par?'tops':S.u[2]>0?'late':'fins',v);
 $('#why b').textContent=LP50.num(5.4,L);$('#stage').classList.toggle('win',end&&n<full);LP50.fit();$('#pl').hidden=end;$('#done').hidden=!end;$('#again').hidden=end&&n===par;
 if(end){$('#cd').innerHTML=`<div class="sc">${G.map((g,i)=>`<div><strong>${g}</strong><span><s>${seg(g).length}</s><u>${S.u[i]}</u></span></div>`).join('')}<div class="t"><strong>${T[L].tot}</strong><span><s>${full}</s><u>${n}</u></span></div></div>`;return}
 const c=find(S.q);$('#cd').innerHTML=`<div class="tg"><small>${T[L].goal}</small><b data-fit>${G[S.i]}</b><i>${S.i+1}/${G.length}</i></div><div class="fdl"><em>${fill('cnt',{n:S.c})}</em><span>${S.q}</span></div><div class="cn">${c.map(x=>`<button data-x="${x}"><span>${mark(x,S.q)}</span></button>`).join('')||`<p>${T[L].none}</p>`}</div>`}
function reset(focus){S={i:0,q:'',c:0,u:[],show:false};$('#ky').innerHTML=KEY[L].map(k=>`<button data-k="${k}">${k}</button>`).join('')+`<button class="d" data-k="<" aria-label="${T[L].del}">⌫</button><button class="d" data-k="0" data-fit>${T[L].clr}</button>`;draw();if(focus)$('#ky button').focus({preventScroll:true})}
/* 消しても、打った回数は減らない */
$('#ky').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k||seg(S.q).length>9&&k!=='<'&&k!=='0')return;if(k==='<')S.q=seg(S.q).slice(0,-1).join('');else if(k==='0')S.q='';else{S.q+=k;S.c++}draw()};
$('#cd').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x!==GOAL[L][S.i]){b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');return}
 S.u.push(S.c);S.i++;S.q='';S.c=0;draw();if(S.i>=GOAL[L].length){ev('lp_pick',{lp_choice:S.u.join('_')});ev('lp_flip');($('#again').hidden?$('#next'):$('#again')).focus({preventScroll:true})}};
$('#show').onclick=()=>{S={i:3,q:'',c:0,u:GOAL[L].map(best),show:true};ev('lp_pick',{lp_choice:'show'});draw();$('#next').focus({preventScroll:true})};$('#again').onclick=()=>reset(true);
/* App Storeに出ている画像を、そのまま並べる。読めなければ区画ごと出さない */
function shots(x){const c=now.c,u=(x.screenshotUrls||[]).filter(s=>/^https:\/\/[a-z0-9-]+\.mzstatic\.com\//.test(s)).slice(0,5),box=$('#shots');box.hidden=true;$('#sh').textContent='';if(!u.length)return;
 u.forEach((s,i)=>{const m=new Image();m.referrerPolicy='no-referrer';m.alt=fill('shot',{n:i+1});m.onload=()=>{if(now?.c!==c||m.naturalWidth<200)return m.remove();box.hidden=false};m.onerror=()=>m.remove();$('#sh').append(m);m.src=s.replace(/\/\d+x\d+bb\.(\w+)$/,'/600x1300bb.$1')})}

LP50.picker($('#lang'),L,async l=>{if(!await speak(l))return false;const v=LP50.full(l);sto.set('tsz-next-language',v);sto.set('tsz-tag-lang',v);sto.set('tsz-tag-store','');now=null;lang();market();return true});
$$('.hand').forEach(b=>b.onclick=()=>{reset(true);$('#stage').scrollIntoView();ev('lp_hand')});
$('#copy').hidden=!LIVE;$('#copy').onclick=async()=>{const url=LP50.link('shopsuggest',L);ev('lp_share_open');
 try{if(navigator.share)await navigator.share({title:T[L].name,text:T[L].qshare,url});else{await navigator.clipboard.writeText(url);$('#copy').textContent=T[L].copied}}catch{}};
/* FULL：共感・提案・絞り込み。値段は、上の仕組みが読めたときだけ数字で出す */
Object.assign(T.ja,{"u2": "一度買えば、<br>毎月は払わない。", "u_v1": "1つ。困ったときに、思い出してください。", "u_v2": "2つ。わりと早く、出番が来ます。", "u_v3": "3つとも。あなた向けのアプリです。", "u_on": "アプリがあると？", "u_off": "もとに戻す", "u_once": "買い切り", "u_in": "込み", "u_sub": "毎月の支払い", "u_add": "アプリ内の追加課金", "u_no": "なし", "u_now": "いまの値段", "u_chk": "App Storeで確認", "u_chg": "値段は、変わることがあります。", "u3": "いくつ、<br>当てはまる？", "u_v0": "押して、数えてみてください。", "u_nf": "こんな人には、いりません", "u_p0": "App Storeで、<br>*{r}位*になった。", "u_pm": "*1位*を、<br>{n}つの国と地域で。", "u_pr": "{c}・有料{g} {r}位", "u_pn": "AppWinnersの記録です。書いてある日の順位で、いまの順位ではありません。画像を押すと大きく見られます。", "u_po": "ほかの国の最高順位を見る（{n}）", "u_pc": "閉じる", "u1": "トイレットペーパー。<br>何回、打った？", "u1b": "少し打てば、<br>前の自分が出てくる。", "u_p1": "買い物メモに、また「トイレットペーパー」。", "u_p2": "先月も打った。その前も打った。", "u_p3": "打っている間に、ほかに買う物を忘れた。", "u_p4": "前に書いた言葉が候補に出る。選べば、それで終わり。", "u_2s": "会員登録もログインもいりません。リストは店ごとに分けられます。", "u_r1": "前に書いた物を、候補から選ぶ", "u_r2": "リストを、店ごとに分ける", "u_r3": "順番を、指で入れ替える", "u_f1": "長い品名を、毎回打っている", "u_f2": "スーパーとドラッグストアを分けて回る", "u_f3": "店の中を、行ったり来たりする", "u_nfs": "買う物を、紙に書くのが好きな人。1回の買い物が、2つか3つで済む人。"});Object.assign(T.en,{"u2": "Buy it once.<br>No monthly bill.", "u_v1": "One. Keep it in mind for that moment.", "u_v2": "Two. You could use it before long.", "u_v3": "All three. This was made for you.", "u_on": "What if you had the app?", "u_off": "Go back", "u_once": "Buy it once", "u_in": "Included", "u_sub": "Monthly fee", "u_add": "In-app purchases", "u_no": "None", "u_now": "Price right now", "u_chk": "See the App Store", "u_chg": "The price can change.", "u3": "How many of these<br>sound like you?", "u_v0": "Tap the ones that fit.", "u_nf": "You don’t need it if", "u_p0": "It reached *No. {r}*<br>on the App Store.", "u_pm": "*No. 1* in {n}<br>countries and regions.", "u_pr": "No. {r} in paid {g}, {c}", "u_pn": "Recorded by AppWinners on the dates shown. These aren’t today’s rankings. Tap a card to see it full size.", "u_po": "Best rank in other countries ({n})", "u_pc": "Close", "u1": "Toilet paper.<br>How many times now?", "u1b": "Type a little.<br>Past you did the rest.", "u_p1": "“Toilet paper” goes on the list again.", "u_p2": "You typed it last month. And the month before.", "u_p3": "While you typed, you forgot what else you needed.", "u_p4": "Things you’ve typed before show up as suggestions. Pick one, done.", "u_2s": "No account, no sign-in. You can keep a list for each store.", "u_r1": "Pick from things you’ve typed before", "u_r2": "A separate list for each store", "u_r3": "Drag to put things in order", "u_f1": "I type the same long names every time", "u_f2": "I go to more than one store", "u_f3": "I walk back and forth in the aisles", "u_nfs": "you like writing lists on paper, or you only ever buy two or three things."});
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