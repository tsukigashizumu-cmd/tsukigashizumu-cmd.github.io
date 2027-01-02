(()=>{'use strict';
const S=window.TAG_STRINGS,A=window.TAG_APPS,$=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k){try{return localStorage.getItem('tsz-tag-'+k)}catch(_){return null}},set(k,v){try{localStorage.setItem('tsz-tag-'+k,v)}catch(_){}}};
const url=new URL(location.href);
/* 50言語。日本語と英語は strings.js / apps.js、ほかは i18n/<言語>.json をその場で読む */
const LOC='ar-SA:العربية:sa,bn-BD:বাংলা:bd,ca:Català:es,cs:Čeština:cz,da:Dansk:dk,de-DE:Deutsch:de,el:Ελληνικά:gr,en-AU:English (Australia):au,en-CA:English (Canada):ca,en-GB:English (UK):gb,en-US:English:us,es-ES:Español (España):es,es-MX:Español (México):mx,fi:Suomi:fi,fr-CA:Français (Canada):ca,fr-FR:Français:fr,gu-IN:ગુજરાતી:in,he:עברית:il,hi:हिन्दी:in,hr:Hrvatski:hr,hu:Magyar:hu,id:Bahasa Indonesia:id,it:Italiano:it,ja:日本語:jp,kn-IN:ಕನ್ನಡ:in,ko:한국어:kr,ml-IN:മലയാളം:in,mr-IN:मराठी:in,ms:Bahasa Melayu:my,nl-NL:Nederlands:nl,no:Norsk:no,or-IN:ଓଡ଼ିଆ:in,pa-IN:ਪੰਜਾਬੀ:in,pl:Polski:pl,pt-BR:Português (Brasil):br,pt-PT:Português (Portugal):pt,ro:Română:ro,ru:Русский:ru,sk:Slovenčina:sk,sl-SI:Slovenščina:si,sv:Svenska:se,ta-IN:தமிழ்:in,te-IN:తెలుగు:in,th:ไทย:th,tr:Türkçe:tr,uk:Українська:ua,ur-PK:اردو:pk,vi:Tiếng Việt:vn,zh-Hans:简体中文:cn,zh-Hant:繁體中文:tw'.split(',').map(x=>x.split(':'));
const RTL=['ar-SA','he','ur-PK'],SYS=/^(ar|bn|el|gu|he|hi|kn|ko|ml|mr|or|pa|ru|ta|te|th|uk|ur|zh)/;
function match(x){const s=String(x||'').replace(/_/g,'-').toLowerCase(),p=s.split('-')[0];if(!s)return null;const e=LOC.find(l=>l[0].toLowerCase()===s);if(e)return e[0];
 if(p==='zh')return/-(tw|hk|mo|hant)/.test(s)?'zh-Hant':'zh-Hans';if(p==='es')return s==='es'?'es-ES':'es-MX';if(p==='en')return'en-US';if(p==='fr')return'fr-FR';if(p==='pt')return'pt-BR';
 const q={nb:'no',nn:'no',iw:'he',in:'id'}[p]||p;return LOC.find(l=>l[0].split('-')[0]===q)?.[0]||null}
const saved=()=>{try{return localStorage.getItem('tsz-next-language')}catch(_){return null}};
let loc=[url.searchParams.get('language'),store.get('lang'),saved(),...(navigator.languages||[navigator.language])].map(match).find(Boolean)||'en-US',lang='en',X=null;
const side=l=>l==='ja'?'ja':l.startsWith('en')?'en':l;
window.TSZ_I18N={get locale(){return loc}};
/* 文章がそろってから言語を切り替える。読めなければ英語のまま */
async function load(l){const s=side(l);if(!S[s]){const c=new AbortController(),k=setTimeout(()=>c.abort(),8000);try{const r=await fetch(`tag/i18n/${s}.json`,{signal:c.signal});if(!r.ok)throw 0;const d=await r.json();d.ui._=d.apps;S[s]=d.ui}catch(_){return false}finally{clearTimeout(k)}}loc=l;lang=s;X=S[s]._||null;return true}
/* 計測。訪問者が許可したときだけ送る（許可の前は何も送らない・ためない） */
const ev=(n,p)=>{try{if(window.TSZ_WEB_MEASUREMENT?.allowed&&window.gtag)window.gtag('event',n,{...p,lp_language:loc})}catch(_){}};
const raw=(k,v={})=>S[lang][k].replace(/\{(\w+)\}/g,(_,n)=>v[n]==null?'':RTL.includes(loc)&&typeof v[n]==='string'&&/\d/.test(v[n])?'\u2066'+v[n]+'\u2069':v[n]);
/* 日本語は文節の切れ目でだけ折り返す（「売り場にい/るうちに」を防ぐ） */
const jb=s=>lang==='ja'?s.replace(/([ぁ-ん、。？」）])(?=[一-龥ァ-ヶA-Za-z$「（])(?!(?<=り)場|(?<=[いべじ])物)/g,'$1\u200b').replace(/App Store/g,'App\u00a0Store').replace(/(\d+[％%])(?=[引オ])/g,'$1\u2060'):s;
const t=(k,v)=>jb(raw(k,v));
const c2=n=>Math.round(n*100);                       // お金はすべてセントの整数で計算
/* 問題の金額。桁は通貨ごとに prices.js の表で決める（為替では換算しない） */
let CUR='USD',SC=1,LOCAL=false,FIVE=[];
const $$=c=>{const v=Math.round(c*SC)/100,d=SC>=100||LOCAL&&CUR==='JPY'||Math.abs(v-Math.round(v))<1e-9?0:2;
 try{return new Intl.NumberFormat(loc+'-u-nu-latn',{style:'currency',currency:CUR,currencyDisplay:'narrowSymbol',minimumFractionDigits:d,maximumFractionDigits:d}).format(v).replace('\uFFE5','¥')}catch(_){return'$'+v.toFixed(d)}};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const APP={stack:'6802308517',ship:'6821840147',unit:'6804760060',cart:'6802814389'};
const nm_=a=>X?.[a[0]]?.[0]||a[lang==='ja'?3:2],q_=a=>X?.[a[0]]?.[1]||a[lang==='ja'?5:4],b_=a=>X?.[a[0]]?X[a[0]][2]:a[lang==='ja'?7:6],nameOf=id=>nm_(A.find(a=>a[0]===id));
/* どの国のApp Storeの値段を出すか。1) 自分で選んだ国 2) その言語でブラウザに設定してある国（en-IN なら in） 3) その言語の国。
   バングラデシュにはApp Storeがないので、ベンガル語で見られるインドにする */
const STORES='ae af ag ai al am ao ar at au az ba bb be bf bg bh bj bm bn bo br bs bt bw by bz ca cd cg ch ci cl cm cn co cr cv cy cz de dk dm do dz ec ee eg es fi fj fm fr ga gb gd ge gh gm gr gt gw gy hk hn hr hu id ie il in iq is it jm jo jp ke kg kh kn kr kw ky kz la lb lc lk lr lt lu lv ly ma md me mg mk ml mm mn mo mr ms mt mu mv mw mx my mz na ne ng ni nl no np nr nz om pa pe pg ph pk pl pt pw py qa ro rs ru rw sa sb sc se sg si sk sl sn sr st sv sz tc td th tj tm tn to tr tt tw tz ua ug us uy uz vc ve vg vn vu xk ye za zm zw'.split(' ');
let myStore=STORES.includes(store.get('store'))?store.get('store'):'';
function autoRegion(){for(const x of navigator.languages||[navigator.language||'']){const m=/-([A-Z]{2})$/i.exec(x);if(m&&side(match(x)||'')===lang&&STORES.includes(m[1].toLowerCase()))if(!/^(en|es|fr|pt)-/.test(loc)||loc==='en-US'||loc==='es-MX'||match(x)===loc)return m[1].toLowerCase()}
 const c=LOC.find(l=>l[0]===loc)[2];return c==='bd'?'in':c}
const region=()=>myStore||autoRegion();
const place=c=>{const C=c.toUpperCase();for(const l of[loc,'en'])try{const n=new Intl.DisplayNames([l],{type:'region'}).of(C);if(n&&n!==C)return n}catch(_){}return C};
const storeURL=id=>`https://apps.apple.com/${id==='6758993822'?'jp':region()}/app/id${id}`;

const link=(id,place,cls='')=>{const l=live[id],p=place==='shelf_tag'&&l?.price>=0&&l.cur&&l.at?` data-tsz-shown-price="${l.price}" data-tsz-shown-currency="${l.cur}" data-tsz-shown-storefront="${(id==='6758993822'?'jp':region()).toUpperCase()}" data-tsz-shown-price-checked-utc="${l.at}"${l.free?' data-tsz-offer-type="free"':''}`:'';return`<a${cls} href="${storeURL(id)}" data-tsz-app-id="${id}" data-tsz-app-slug="app_${id}" data-place="${place}"${p}>`};
/* App Storeのバッジ。Appleが配る各言語の絵をそのまま使う（自分で訳した絵を作らない決まり）。届かなければ文字にする */
const BADGE={'ar-SA':'ar-ar','bn-BD':'bn-in',ca:'ca-es',cs:'cs-cz',da:'da-dk',el:'el-gr',fi:'fi-fi',he:'he-il',hi:'hi-in',hr:'hr-hr',hu:'hu-hu',id:'id-id',it:'it-it',ja:'ja-jp',ko:'ko-kr',ms:'ms-my',no:'no-no',pl:'pl-pl',ro:'ro-ro',ru:'ru-ru',sk:'sk-sk',sv:'sv-se',th:'th-th',tr:'tr-tr',uk:'uk-ua','ur-PK':'ur-in',vi:'vi-vn','zh-Hans':'zh-cn','zh-Hant':'zh-tw'};
const badge=nm=>`<img class="badge" src="https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/${BADGE[loc]||(loc.startsWith('en')?'en-us':loc.toLowerCase())}" alt="${raw('store',{app:nm})}" referrerpolicy="no-referrer">`;
document.addEventListener('error',e=>{const i=e.target;if(i.classList?.contains('badge')){const a=i.parentElement;a.textContent=i.alt;a.classList.remove('bd');if(a.dataset.place==='shelf_tag')a.classList.add('go')}},true);
document.addEventListener('click',e=>{const a=e.target.closest?.('a[data-place]');if(a)ev('lp_store_tap',{target_app_id:a.dataset.tszAppId,lp_place:a.dataset.place})},true);
/* --- 問題。ok: 0=左 1=右。loss はまちがえたときに失う額 --- */
const solve={
 stack(q){const m=q.p*(100-q.a)/100,r=m*(100-q.b)/100,trap=q.p*(100-q.a-q.b)/100;return{ok:q.flip?0:1,loss:r-trap,m,r,trap}},
 ship(q){const a=q.cart+q.ship,b=q.cart+q.item;return{ok:b<a?0:1,loss:Math.abs(a-b),a,b}},
 unit(q){const a=q.pa/q.ga,b=q.pb/q.gb;const ok=a<b?0:1;return{ok,loss:Math.round(Math.abs(a-b)*(ok?q.gb:q.ga)),a,b}},
 cart(q){const s=q.items.reduce((x,y)=>x+y,0);return{ok:s<=q.budget?0:1,loss:Math.abs(s-q.budget),s}}
};
/* 5問の数字は、screens/ の実際のアプリ画面と同じ */
const MAX_=()=>FIVE.reduce((n,q)=>n+q.s.loss,0);
function setCur(){const c=window.TAG_CURRENCY[region()]||'USD',L=window.TAG_LOCAL[loc];LOCAL=!!L&&L.cur===c;CUR=c;SC=LOCAL?1:window.TAG_SCALE[c]||1;
 FIVE=(LOCAL?L.five:window.TAG_FIVE).map(q=>({...q,s:solve[q.k](q),src:q.img&&`tag/screens/${LOCAL?loc+'/':''}${q.img}`}))}
/* 画面が別の通貨のときと、税込みの画面のときの、ひとこと */
const shotNote=q=>q.note||(!LOCAL&&q.img&&CUR!=='USD'?raw('real')+' (US$)':'');
const shot=(q,nm)=>{const alt=esc(raw('real')+': '+nm),n=shotNote(q),fig=x=>`<figure class="cut">${x}<figcaption>${n&&!q.note?n:t('real')+(n?'<br>'+n:'')}</figcaption></figure>`;
 if(!LOCAL)return`<div class="phone"><img src="${q.src}.webp" alt="${alt}"></div>`+fig(`<img src="${q.src}-c.webp" alt="${alt}">`);
 const[a,b]=q.crop,R=2.174;return`<div class="phone"><img src="${q.src}" alt="${alt}" data-local></div>`+fig(`<div class="crop" style="--ar:${(100/((b-a)*R)).toFixed(4)}"><img src="${q.src}" alt="${alt}" data-local style="margin-top:${(-a*R).toFixed(2)}%"></div>`)};

/* --- 毎日の1枚 --- */
const dayNo=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)-20815;
function daily(n){let x=(n*2654435761)>>>0||1;const R=k=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x%k};for(let i=0;i<5;i++)R(9);
 const k=['stack','ship','unit'][((n%3)+3)%3];let q;
 if(k==='stack')q={k,p:(2+R(9))*2000,a:10+5*R(7),b:10+5*R(4),flip:R(2)};
 if(k==='ship'){const item=(3+R(10))*100;let ship=(4+R(9))*100;if(ship===item)ship+=200;q={k,item,ship,cart:(R(2)?5000:3500)-item}}
 if(k==='unit'){const ga=(3+R(4))*100,gb=ga+(1+R(3))*100,u=.5+R(60)/100;let pa=Math.round(u*ga),pb=Math.round(u*(R(2)?.88:1.1)*gb);if(pa%10===0)pa--;if(pb%10===0)pb--;q={k,pa,ga,pb,gb}}
 q.s=solve[k](q);return q}
window.__tag={solve,daily,dayNo,get FIVE(){return FIVE},money:$$,get cur(){return CUR}};

/* --- 値札の揺れ --- */
let arm=300,sway=.1,hang=null,th=0,om=0,drag=null,raf=0,lastT=0;
function loop(now){raf=requestAnimationFrame(loop);if(!hang)return;const dt=Math.min(.032,(now-lastT)/1000||.016);lastT=now;
 if(!drag&&!demo){om+=(-26*Math.sin(th)-1.5*om)*dt;th+=om*dt}
 hang.style.transform=`rotate(${th}rad)`}
function tell(d){const s=document.querySelector('.stamp'),h=$('.hint'),b=document.querySelectorAll('.choices button');if(!s||b.length!==2)return;
 const f=Math.min(1,Math.abs(d)/70);if(f<.12){s.style.opacity=0;h&&(h.textContent=t('hint'));return}
 const a=b[d<0?0:1].dataset.a;s.textContent=a;s.style.opacity=f<1?.45+f*.5:1;s.style.transform=`translate(-50%,-50%) rotate(-9deg) scale(${1.5-f*.5})`;s.classList.toggle('set',f===1);h&&(h.textContent=t(f<1?'pull':'let',{a}))}
/* 最初の1枚だけ、手本を見せる：左へ引くと左の答え、右へ引くと右の答えが光る */
let demo=0;function showHow(){if(still||!hang)return;const finger=document.createElement('i');finger.className='finger';hang.querySelector('.tag').append(finger);const T0=performance.now(),D=2600,R=Math.min(.16,(innerWidth<=760?22:60)/arm);demo=1;
 const step=n=>{if(!demo||!hang||!pick){demo=0;finger.remove();lean(0);tell(0);return}const p=(n-T0)/D;if(p>=1){demo=0;finger.remove();lean(0);tell(0);om=0;return}
  const d=p<.5?-Math.sin(p*2*Math.PI)*62:Math.sin((p-.5)*2*Math.PI)*62;th=-d/62*R;om=0;finger.style.transform=`translate(${d*.3}px,0)`;lean(Math.abs(d)>26?d:0);tell(d);requestAnimationFrame(step)};requestAnimationFrame(step)}
function lean(v){const b=document.querySelectorAll('.choices button');if(b.length===2){b[0].classList.toggle('lean',v<0);b[1].classList.toggle('lean',v>0)}}
const OVER=()=>innerWidth<=760?125:170;
function mount(html,cls=''){const rig=$('#rig');rig.innerHTML=`<div class="hang ${cls}"><i class="string"></i><div class="tag"><div class="face">${html}</div><b class="stamp" aria-hidden="true"></b></div></div>`;
 hang=rig.firstChild;const H=rig.clientHeight,W=rig.clientWidth,phone=innerWidth<=760;
 let w=Math.min(W*.74,phone?300:430);w=Math.min(w,(H-(phone?18:90))/1.2);w=Math.max(w,176);
 const tag=hang.querySelector('.tag');hang.style.setProperty('--w',w+'px');
 for(let n=0;phone&&n<8&&tag.offsetHeight>H-34&&w>130;n++){w*=.94;hang.style.setProperty('--w',w+'px')}
 tag.querySelectorAll('.num,.pair small').forEach(n=>{let s=parseFloat(getComputedStyle(n).fontSize);while(n.scrollWidth>n.clientWidth&&s>8.5)n.style.fontSize=(s*=.94)+'px'});
 const top=phone?Math.max(16,(H-tag.offsetHeight)*.6):Math.max(60,(H-tag.offsetHeight)*.42);
 const up=phone?-12:60;hang.style.top=-up+'px';hang.querySelector('.string').style.cssText=`top:0;height:${top+up+Math.round(w*.08)}px`;tag.style.top=top+up+'px';
 arm=top+up+w*.6;sway=(phone?20:80)/arm;th=still?0:sway;om=0;
 tag.onpointerdown=e=>{demo=0;drag={x:e.clientX,y:e.clientY,id:e.pointerId};try{tag.setPointerCapture(e.pointerId)}catch(_){}};
 tag.onpointermove=e=>{if(!drag)return;const d=e.clientX-drag.x,L=top+up+w*.6;const n=-Math.max(-.6,Math.min(.6,d/L));om=(n-th)*18;th=n;drag.d=d;lean(Math.abs(d)>=70?d:0);tell(d);if(Math.abs(d)>=OVER()&&pick){drag=null;pick(d>0?1:0)}};
 const up_=()=>{if(!drag)return;const d=drag.d||0;drag=null;lean(0);if(Math.abs(d)>=70&&pick)pick(d>0?1:0);else tell(0)};
 tag.onpointerup=up_;tag.onpointercancel=()=>{drag=null;lean(0);tell(0)};}

const face={
 stack:q=>`<small>${t('regular')}</small><span class="num">${$$(q.p)}</span><div class="band">${t('off',{n:q.a})}</div><div class="band">${t('extra',{n:q.b})}</div>`,
 ship:q=>`<div class="pair"><div><small>${t('cart')}</small><span class="num s">${$$(q.cart)}</span></div><div><small>${t('ship')}</small><span class="num s">${$$(q.ship)}</span></div></div><div class="band">${t('freeAt',{x:$$(q.item)})}</div>`,
 unit:q=>`<div class="pair"><div><span class="g">${q.ga} g</span><span class="num">${$$(q.pa)}</span></div><div><span class="g">${q.gb} g</span><span class="num">${$$(q.pb)}</span></div></div>`,
 cart:q=>`<small>${t('budget')}</small><span class="num">${$$(q.budget)}</span><small>${t('watch')}</small>`};
const ask={
 stack:q=>{const s=q.s,o=[$$(s.trap),$$(s.r)];if(q.flip)o.reverse();return[t('qStack'),...o]},
 ship:q=>[t('qShip',{x:$$(q.item)}),t('add'),t('skip'),1],
 unit:q=>[t('qUnit'),q.ga+' g',q.gb+' g'],
 cart:()=>[t('qCart'),t('enough'),t('short'),1]};
const per=v=>$$(v*100);
const why={
 stack:q=>t('wStack',{p:$$(q.p),m:$$(q.s.m),r:$$(q.s.r)}),
 ship:q=>t(q.s.ok?'wShipNo':'wShipYes',{a:$$(q.s.a),b:$$(q.s.b),d:$$(q.s.loss)}),
 unit:q=>t(q.s.ok?'wUnit':'wUnitA',{a:per(q.s.a),b:per(q.s.b)}),
 cart:q=>t('wCart',{t:$$(q.s.s),d:$$(q.s.loss),g:$$(q.budget)})};

/* --- 進行 --- */
let i=0,miss=[],mode='five',view='q',pick=null,timers=[];
const lostNow=()=>FIVE.map((q,n)=>miss[n]?q.s.loss:0),taken=()=>lostNow().reduce((a,b)=>a+b,0);
const stage=c=>{demo=0;document.body.className=c;timers.forEach(clearTimeout);timers=[];pick=null;drag=null};
const cur=()=>mode==='post'?POST:mode==='daily'?daily(dayNo()):FIVE[i];
function streakNow(){const n=dayNo(),l=+store.get('day')||-9,s=+store.get('streak')||0;return l>=n-1?s:0}
/* 長い言語でも、値札が問いに重ならず、答えのボタンが画面に収まるまで、見出しを少しずつ小さくする */
function fit(draw){draw();const h=$('#talk h1')||$('.meter b'),hangs=()=>{const T=hang&&hang.querySelector('.tag'),Q=$('#act .q'),C=$('.choices')||$('#act .go');return innerWidth<=760&&T&&Q&&(T.offsetTop+T.offsetHeight+hang.offsetTop>$('#rig').clientHeight+4||C.getBoundingClientRect().bottom+scrollY>innerHeight-4)};
 if(!h)return;let s=parseFloat(getComputedStyle(h).fontSize);for(let n=0;n<9&&s>25&&hangs();n++){s-=3;h.style.fontSize=s+'px';draw()}}
function question(){if(mode==='post')return postAsk();view='q';stage('play');const q=cur(),dare=url.searchParams.get('beat');
 let head;
 if(mode==='daily'){const s=streakNow();head=`<h1>${t('dailyH')}</h1>${s?`<p class="why">${s>1?t('dailyStreak',{n:s}):t('dailyStreak1')}</p>`:''}`}
 else if(i===0){/* 挑戦状は「何問目をまちがえたか」で送る。受け取った人の通貨で金額を出せる */const d=/^w[01]{5}$/.test(dare||'')?FIVE.reduce((n,q,x)=>n+(dare[x+1]==='1'?q.s.loss:0),0):!LOCAL&&/^\d{1,2}(\.\d{2})?$/.test(dare||'')&&c2(+dare)<=MAX_()?c2(+dare):null;head=(d!==null?`<p class="dare">${t('dare',{x:$$(d)})}</p>`:'')+`<h1>${t('h1')}</h1>`}
 else head=`<p class="meter">${t('took')}<b>${$$(taken())}</b><span>${t('left',{n:i+1})}</span></p>`;
 $('#talk').innerHTML=head;
 const a=ask[q.k](q);
 const buttons=()=>{$('#act').innerHTML=`<p class="q">${a[0]}</p><div class="choices">${[a[1],a[2]].map((x,n)=>`<button class="${a[3]?'w':''} ${n?'r':'l'}" data-n="${n}" data-a="${x}"><i aria-hidden="true"></i><span>${x}</span></button>`).join('')}</div><p class="hint">${t('hint')}</p>`;
  pick=n=>answer(n);$('#act').querySelectorAll('button').forEach(b=>b.onclick=()=>pick&&pick(+b.dataset.n));
  $('#act').querySelectorAll('.choices button').forEach(b=>{let s=parseFloat(getComputedStyle(b).fontSize);while(b.children[0].offsetWidth+b.children[1].offsetWidth+s*.4>b.clientWidth-14&&s>13)b.style.fontSize=--s+'px'})};
 if(q.k==='cart'){$('#act').innerHTML=`<p class="q">${a[0]}</p><button class="go">${t('flash')}</button>`;
  $('#act .go').onclick=e=>{e.currentTarget.disabled=true;e.currentTarget.style.visibility='hidden';
   q.items.forEach((p,n)=>timers.push(setTimeout(()=>{hang.querySelector('.face').innerHTML=`<small>${t('item',{n:n+1})}</small><span class="num">${$$(p)}</span>`;const N=hang.querySelector('.num');let s=parseFloat(getComputedStyle(N).fontSize);while(N.scrollWidth>N.clientWidth+1&&s>13)N.style.fontSize=(s*=.94)+'px';if(!still)om=(n%2?1:-1)*sway*7},n*950)));
   timers.push(setTimeout(()=>{buttons();fit(()=>mount(`<small>${t('budget')}</small><span class="num">${$$(q.budget)}</span>`,q.k));$('.choices button').focus({preventScroll:true})},q.items.length*950))}}
 else buttons();
 fit(()=>mount(face[q.k](q),q.k));if((mode==='five'&&i===0&&!store.get('how'))||mode==='daily'&&!store.get('how')){timers.push(setTimeout(showHow,1100));store.set('how','1')}}
let last=null;
function answer(n){const q=cur(),ok=n===q.s.ok,l=ok?0:q.s.loss;pick=null;
 if(mode==='five')miss[i]=ok?0:1;else if(mode==='daily'){const d=dayNo();if((+store.get('day')||-9)<d){store.set('streak',streakNow()+1);store.set('day',d)}}
 last={q,ok,l,n};ev('lp_puzzle_answer',{lp_puzzle:mode==='post'?'post_'+POST.id:mode==='daily'?'daily_'+q.k:(i+1)+'_'+q.k,lp_result:ok?'win':'lose'});
 const tag=hang.querySelector('.tag');tag.classList.add('drop');
 document.body.className=ok?'win':'lose';$('#act').querySelectorAll('button').forEach(b=>b.disabled=true);
 timers.push(setTimeout(reveal,still?50:430))}
function reveal(){if(mode==='post')return postReveal();view='a';const{q,ok,l}=last,id=APP[q.k],nm=nameOf(id);stage((ok?'win':'lose')+' answer');hang=null;
 $('#talk').innerHTML=`<h1 class="mid" tabindex="-1">${ok?t('win'):t('lose',{x:$$(l)})}</h1><p class="why">${why[q.k](q)}</p>`;
 if(q.img){$('#rig').innerHTML=shot(q,nm);const n=shotNote(q);if(n)$('#talk').insertAdjacentHTML('beforeend',`<p class="cap">${n}</p>`);$('#rig').querySelectorAll('[data-local]').forEach(m=>m.onerror=()=>{if(view==='a'&&last.q===q&&$('#rig .phone')){$('.cap')?.remove();document.body.classList.add('sum');mount(sums(q),'sum')}})}
 else mount(sums(q),'sum');
 const end=mode==='daily',lastQ=i===4;
 $('#act').innerHTML=`<div class="app"><img src="tag/icons/${id}.webp" alt=""><p>${t(q.img?'shows':'showsDaily',{app:nm})||nm}<br>${link(id,'answer',' class="bd"')}${badge(nm)}</a></p></div><button class="go">${end?t('done'):lastQ?t('print'):t('next')}</button><p class="rank" hidden></p>`;
 $('#act .go').onclick=()=>{scrollTo(0,0);if(end)bill();else if(lastQ){store.set('five',JSON.stringify(miss));bill()}else{i++;question()}};
 $('#talk h1').focus({preventScroll:true});rank(id)}
/* --- Xの投稿と同じ問題（?p=名前）。数字と文は posts.js。投稿と1つもずらさない --- */
const POST=(()=>{const id=url.searchParams.get('p')||'',P=Object.hasOwn(window.TAG_POSTS||{},id)?window.TAG_POSTS[id]:null;return P&&{...P,id,k:'post',s:{ok:P.ok,loss:0},flip:0}})();
const pt=k=>{const w=POST[lang==='ja'?'ja':'en'][k];return jb(w)};
const postFace=n=>{const v=POST.steps[n];return`<div class="pair">${POST.items.map((x,j)=>`<div><span class="g">${x.size}</span><span class="num">${x.price}</span></div>`).join('')}</div><div class="band">${jb(v[lang==='ja'?'ja':'en'])}</div>`};
const postSum=n=>`<div class="pair">${POST.items.map((x,j)=>`<div><span class="g">${x.size}</span><span class="num">${POST.steps[n].per[j]}</span></div>`).join('')}</div><small>${pt('unit')}</small><div class="band">${jb(POST.steps[n][lang==='ja'?'ja':'en'])}</div>`;
function postAsk(){if(POST.flip)return postFlip();view='q';stage('play');
 $('#talk').innerHTML=`<h1>${pt('h')}</h1>`;
 $('#act').innerHTML=`<p class="q">${pt('q')}</p><div class="choices">${POST.items.map((x,n)=>`<button class="${n?'r':'l'}" data-n="${n}" data-a="${x.size}"><i aria-hidden="true"></i><span>${x.size}</span></button>`).join('')}</div><p class="hint">${t('hint')}</p>`;
 pick=n=>answer(n);$('#act').querySelectorAll('button').forEach(b=>b.onclick=()=>pick&&pick(+b.dataset.n));
 fit(()=>mount(postFace(0),'unit post'))}
function postReveal(){view='a';POST.flip=0;stage((last.ok?'win':'lose')+' play');
 $('#talk').innerHTML=`<h1 class="mid" tabindex="-1">${pt(last.ok?'win':'lose')}</h1><p class="why">${pt('why')}</p>`;
 $('#act').innerHTML=`<button class="go">${pt('turn')}</button>`;$('#act .go').onclick=()=>{ev('lp_post_flip',{lp_puzzle:'post_'+POST.id});postFlip()};
 fit(()=>mount(postSum(0),'unit post'));$('#talk h1').focus({preventScroll:true})}
function postFlip(){view='f';POST.flip=1;stage('win answer');hang=null;const id=POST.app,nm=nameOf(id);
 $('#talk').innerHTML=`<h1 class="mid" tabindex="-1">${pt('h2')}</h1><p class="why">${pt('why2')}</p>`;
 mount(postSum(1),'unit post');
 $('#act').innerHTML=`<div class="app"><img src="tag/icons/${id}.webp" alt=""><p>${pt('own')}<br>${link(id,'post',' class="bd"')}${badge(nm)}</a></p></div><button class="go">${pt('more')}</button><p class="rank" hidden></p>`;
 $('#act .go').onclick=()=>{scrollTo(0,0);mode='five';i=0;miss=[];question()};
 $('#talk h1').focus({preventScroll:true});rank(id)}
function sums(q){const s=q.s;
 if(q.k==='stack')return`<span class="num s">${$$(q.p)}</span><span class="num s">${$$(s.m)}</span><span class="num">${$$(s.r)}</span>`;
 if(q.k==='ship')return`<div class="pair"><div><small>${t('add')}</small><span class="num s">${$$(s.b)}</span></div><div><small>${t('skip')}</small><span class="num s">${$$(s.a)}</span></div></div>`;
 if(q.k==='cart')return`<small>${t('budget')}</small><span class="num s">${$$(q.budget)}</span><small>${t('rCart')}</small><span class="num">${$$(s.s)}</span>`;
 return`<div class="pair"><div><span class="g">${q.ga} g</span><span class="num s">${per(s.a)}</span></div><div><span class="g">${q.gb} g</span><span class="num s">${per(s.b)}</span></div></div><small>100 g</small>`}
/* 順位は RankDock が書き出す公開データを、その場で読む。無ければ何も出さない */
const CAT={Shopping:'ショッピング',Utilities:'ユーティリティ',Lifestyle:'ライフスタイル',Productivity:'仕事効率化','Health & Fitness':'ヘルスケア／フィットネス','Graphics & Design':'グラフィック／デザイン',Entertainment:'エンターテインメント',Games:'ゲーム',Business:'ビジネス','Developer Tools':'開発ツール','Photo & Video':'写真／ビデオ'};const cat=c=>lang==='ja'?(CAT[c]||c):S[lang].cat?.[c]||c;
/* 端末がその言語の国名や月名を持たないとき（AE、M12 など）は、国名は省き、日付は数字だけにする */
const country=c=>{const n=new Intl.DisplayNames([loc],{type:'region'}).of(c);return n===c?'':n};
const dates=(f,a,b)=>{const s=f.formatRange?f.formatRange(a,b):f.format(b);if(!/M\d\d/.test(s))return s;const z=d=>d.toISOString().slice(0,10).replace(/-/g,'/');return z(a)+'–'+z(b)};
/* 実績は有料Appの順位なので、その国でいま有料だと確かめられたときだけ出す（0円の間・値段が読めない間は隠す） */
const paidNow=id=>live[id]?.price>0;
const got={},asking={};
const records=id=>asking[id]??=fetch(`finder/ranking-r4r66b/${id}/all.json`).then(r=>r.ok?r.json():null).then(d=>{got[id]=(d?.records||[]).filter(x=>x.chart==='paid'&&x.publicationApproved===true&&Number.isInteger(x.rank)&&x.rank>0&&x.rank<=10)}).catch(()=>{got[id]=[]});
/* いちばん良い順位。同じ順位なら、見ている人の国 → 新しい日付の順。11位より下は出さない */
const top=(id,c)=>{const h=region().toUpperCase();return(got[id]||[]).filter(x=>!c||x.country===c).sort((a,b)=>a.rank-b.rank||(b.country===h)-(a.country===h)||b.periodEnd.localeCompare(a.periodEnd))[0]};
const span=b=>{const D=s=>new Date(s+'T00:00:00Z');return dates(new Intl.DateTimeFormat(loc,{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}),D(b.periodStart),D(b.periodEnd))};
const no=n=>raw('no',{n:String(n)}).replace(/[\u2066\u2069]/g,''),join=(...x)=>x.filter(Boolean).join(' · ');
async function rank(id,el=$('.rank')){try{if(el)el.dataset.id=id;await records(id);if(!el||!el.isConnected)return;const b=paidNow(id)&&top(id);if(!b){el.hidden=true;return}
 el.textContent=t('rank',{n:b.rank,g:cat(b.category),c:country(b.country),d:span(b)}).replace(/ · (?= ·)/g,'');el.hidden=false}catch(_){}}
/* めくった値札の、いちばん目立つ実績。国・分野・有料・日付・出典を必ず添える */
const wonHTML=id=>{const b=paidNow(id)&&top(id);if(!b)return'';const h=b.country!==region().toUpperCase()&&top(id,region().toUpperCase());
 return`<b class="medal${b.rank===1?' gold':''}"><bdi>${no(b.rank)}</bdi></b><p><strong>${esc(join(country(b.country),cat(b.category)))}</strong><small>${esc(join(raw('paid'),span(b),S[lang].src||'AppWinners'))}</small>${h?`<small class="home">${esc(country(h.country)||place(region()))} <bdi>${no(h.rank)}</bdi> · ${esc(span(h))}</small>`:''}</p>`};
async function won(id){await records(id);const e=dlg.open&&dlg.dataset.id===id&&dlg.querySelector('.won');if(e)e.innerHTML=wonHTML(id)}
/* 棚：1位を取った値札にシール。棚の頭に、何本が1位を取ったか */
const SEAL='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="'+Array.from({length:36},(_,i)=>{const r=i%2?43:49,x=i*Math.PI/18;return(i?'L':'M')+(50+r*Math.cos(x)).toFixed(1)+' '+(50+r*Math.sin(x)).toFixed(1)}).join('')+'Z"/></svg>';
const seal=()=>`<b class="seal">${SEAL}<bdi>${no(1)}</bdi></b>`;
function crown(){const W=A.filter(a=>paidNow(a[0])&&top(a[0])?.rank===1);
 for(const a of W)document.querySelectorAll(`#shelves .mini[data-id="${a[0]}"] .sw`).forEach(s=>{if(!s.querySelector('.seal'))s.insertAdjacentHTML('afterbegin',seal())});
 $('#won')?.remove();if(W.length<2)return;
 const C=[...new Set(W.flatMap(a=>got[a[0]].filter(x=>x.rank===1).map(x=>country(x.country)).filter(Boolean)))].sort((a,b)=>a.localeCompare(b,loc));
 $('#shelves').insertAdjacentHTML('afterbegin',`<div id="won">${seal()}<div><h3>${t('won',{w:W.length,n:A.length})}</h3><p>${esc(join(raw('paid'),C.join(lang==='ja'?'、':RTL.includes(loc)?'، ':', '),S[lang].src||'AppWinners'))}</p><div class="wins">${W.map(a=>`<button data-id="${a[0]}" aria-haspopup="dialog" aria-label="${esc(nm_(a))}" title="${esc(nm_(a))}"><img src="${esc(pic(a))}" alt="" width="52" height="52"></button>`).join('')}</div></div></div>`);
 $('#won').querySelectorAll('button').forEach(b=>b.onclick=()=>openTag(b.dataset.id,'won'))}
async function readWins(){const q=A.map(a=>a[0]).filter(id=>!asking[id]);if(!q.length)return;await Promise.all(Array.from({length:6},async()=>{for(let id;id=q.shift();)await records(id)}));crown()}
const rows=()=>[t('rStack'),...[1,2].map(n=>t('rShip1',{x:$$(FIVE[n].item)})),t('rUnit'),t('rCart')];
function bars(){let x=0,o='';const seed=miss.join('')+lostNow().join('')+'73915';for(let n=0;x<300;n++){const w=1+(+seed[n%seed.length]+n*7)%5;if(n%2===0)o+=`<rect x="${x}" width="${w}" height="46"/>`;x+=w}return`<svg class="bars" viewBox="0 0 300 46" width="100%" preserveAspectRatio="none" fill="#17164A" aria-hidden="true">${o}</svg>`}
function back(){const n=zeros().length,b=$('.back');if(!b||!n||!taken())return;bill.wait=false;b.innerHTML=`<p class="lead">${t('winBackP',{n})}</p><button class="go" data-z>${t('winBack')}</button>`;b.querySelector('button').onclick=()=>{ev('lp_win_back',{});$('#zero').scrollIntoView({behavior:still?'auto':'smooth'})};const s=$('[data-s]');s.className='ghost'}
function bill(){const lost=lostNow();if(view==='a'&&mode==='five')ev('lp_receipt',{lp_misses:miss.filter(Boolean).length});bill.wait=true;view='b';mode='five';stage('bill');hang=null;const T=taken(),mx=T?lost.indexOf(Math.max(...lost)):0,id=APP[FIVE[mx].k],nm=nameOf(id),opened=(+store.get('day')||-9)>=dayNo();
 $('#talk').innerHTML=`<h1 class="mid" tabindex="-1">${T?t('lose',{x:$$(T)}):t('win')}</h1>`;
 $('#rig').innerHTML=`<div class="slot"><div class="rc"><h2>${t('rTitle')}</h2><dl>${rows().map((r,n)=>`<div><dt>${r}</dt><dd dir="${lost[n]?'ltr':'auto'}" class="${lost[n]?'x':''}">${lost[n]?'−'+$$(lost[n]):t('kept')}</dd></div>`).join('')}</dl><div class="tot ${T?'':'zero'}">${T?t('total'):t('zero')}<b>${$$(T)}</b></div>${bars()}</div></div>`;
 $('#act').innerHTML=`<div class="back"></div><p class="lead">${T?t('best'):t('bestZero')}</p><div class="app"><img src="tag/icons/${id}.webp" alt=""><p>${rows()[mx]}: ${nm}<br>${link(id,'receipt',' class="bd"')}${badge(nm)}</a></p></div><button class="go" data-s>${t('share')}</button><p class="toast" role="status"></p><div class="row">${opened?`<span>${t('tomorrow')}</span>`:`<button data-d>${t('daily')}</button>`}<button data-r>${t('again')}</button></div>`;
 {const b=$('.tot b');let s=parseFloat(getComputedStyle(b).fontSize);while(b.scrollWidth>b.clientWidth&&s>30)b.style.fontSize=(s*=.95)+'px'}
 $('[data-s]').onclick=share;back();ask_();const d=$('[data-d]');if(d)d.onclick=()=>{scrollTo(0,0);mode='daily';question()};$('[data-r]').onclick=()=>{scrollTo(0,0);mode='five';i=0;miss=[];question()};
 $('#talk h1').focus({preventScroll:true})}
async function picture(){const lost=lostNow();const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),T=taken(),F=getComputedStyle($('#talk h1')||document.body).fontFamily;
 try{await Promise.all([document.fonts.load('80px Tag','$0'),document.fonts.load('80px '+F,raw('title'))])}catch(_){}
 g.fillStyle='#FFD400';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(150,0,780,1130);g.beginPath();for(let x=150;x<930;x+=78){g.moveTo(x,1129);g.lineTo(x+39,1160);g.lineTo(x+78,1129)}g.fill();
 g.fillStyle='#17164A';g.textAlign='center';g.font=`58px ${F}`;g.fillText(raw('rTitle'),540,140,700);
 g.font=`700 36px ${getComputedStyle(document.body).fontFamily}`;rows().forEach((r,n)=>{const y=250+n*82;g.fillStyle='#17164A';g.textAlign='left';g.fillText(r.replace(/\u200b/g,''),205,y,430);g.textAlign='right';g.fillStyle=lost[n]?'#E2001A':'#007A57';g.fillText(lost[n]?'−'+$$(lost[n]):raw('kept'),875,y,220)});
 g.setLineDash([16,12]);g.lineWidth=4;g.strokeStyle='#17164A';for(const y of[180,625]){g.beginPath();g.moveTo(205,y);g.lineTo(875,y);g.stroke()}
 g.textAlign='center';g.fillStyle='#17164A';g.fillText(T?raw('total'):raw('zero'),540,710,680);g.fillStyle=T?'#E2001A':'#007A57';g.font='330px Tag,sans-serif';g.fillText($$(T),540,1040,700);
 g.fillStyle='#17164A';g.font=`62px ${F}`;g.fillText(raw('title'),540,1280,940);
 return new Promise(r=>c.toBlob(r,'image/png'))}
async function share(){ev('lp_receipt_share',{lp_misses:miss.filter(Boolean).length});const T=taken(),u=`${new URL('.',document.baseURI).href}?language=${loc}&beat=w${FIVE.map((_,n)=>miss[n]?1:0).join('')}`,text=T?raw('shareText',{x:$$(T)}):raw('shareZero'),el=$('.toast');
 const blob=await picture();const file=new File([blob],'price-tag-receipt.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file],text:text+'\n'+u});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3);
 let ok=false;try{await navigator.clipboard.writeText(text+'\n'+u);ok=true}catch(_){}if(el)el.textContent=t(ok?'copied':'copyFail')}

/* --- 棚：全アプリの値札 --- */
const live={};            // App Store の公開情報。実画面と、新しく公開されたアプリに使う
/* 遊べるLPがあるアプリ。LPは日本語と英語だけなので、ほかの言語は元の詳細ページへ */
const LP={'6762347699':'unit-choice','6802308517':'discount-stack','6804756267':'buy-price','6821840147':'vekunel','6802814389':'cart-budget','6804756968':'return-deadline','6804760060':'unit-price','6804757195':'warranty-deadline','6804757287':'buy-or-wait','6822927747':'bundlevero','6804756535':'grocery-repeat','6760823598':'shopsuggest','6758993822':'kaidoki','6826459096':'nokunera','6804756043':'pack-quantity','6803001339':'pack-compare','6820674560':'nokarvo','6808427228':'ikmahlog','6835389743':'dealpivo','6835366470':'againuary','6781131521':'minpick','6781817734':'mealdrift','6795788626':'kizami','6794575766':'hitotsubu','6775229100':'pocolog','6768180849':'soft-count','6796486391':'breakthree','6781497015':'herebit','6772130038':'promptdock','6786129971':'twelveoath','6767983547':'palette-spin','6768219693':'stockout-zero','6774479410':'cuepic','6787928513':'app-preview-mp4','6798447816':'haulstamp','6825565448':'labelauditlab','6778138017':'knotless','6769388691':'good-person-test','6763169050':'puddingscoop','6761338604':'bacchus-karma','6765972725':'jiiya-roll','6854995615':'tickvendo'},L50=new Set(['unit-choice','buy-price','cart-budget','unit-price','bundlevero','grocery-repeat','return-deadline','warranty-deadline','buy-or-wait','pack-quantity','pack-compare','discount-stack','vekunel','nokarvo','shopsuggest','nokunera','ikmahlog','dealpivo','againuary','minpick','mealdrift','kizami','hitotsubu','pocolog','soft-count','breakthree','herebit','promptdock','twelveoath','palette-spin','stockout-zero','cuepic','app-preview-mp4','haulstamp','labelauditlab','knotless','good-person-test','puddingscoop','bacchus-karma','jiiya-roll','tickvendo']),lpOf=id=>LP[id]&&(/^(ja|en)/.test(loc)||L50.has(LP[id]))?LP[id]:'';   // L50：50言語がそろったLP
/* LPの言語ごとのページ。英語は next/<LP名>、ほかは next/s/<言語>/<LP名> */
const lpHref=id=>{const p=lpOf(id);return p==='kaidoki'?(loc==='ja'?p:`s/en-US/${p}`):loc==='en-US'?p:`s/${loc}/${p}`};
/* 名前から探す一覧。英語は index.html に最初から書いてある（検索エンジンもたどれる）。ここでは見ている言語に直す */
function names(){const N=window.TAG_NAMES,box=$('#names');if(!N||!box)return;const L=[...A.filter(a=>lpOf(a[0])).map(a=>[a[0],nm_(a),q_(a)]),...N.more.filter(m=>!A.some(a=>a[0]===m[0])&&lpOf(m[0])).map(m=>[m[0],m[1],m[2][lang]||m[2].en])];
 const C=new Intl.Collator(loc,{numeric:true});L.sort((a,b)=>C.compare(a[1],b[1]));$('#namesH').textContent=jb(N.h[lang]||N.h.en);$('#names ul').innerHTML=L.map(([id,n,q])=>`<li><a href="${lpHref(id)}"><b>${esc(n)}</b><span>${esc(jb(q))}</span></a></li>`).join('')}
const have=id=>!NOPAGE.includes(id)&&!live[id]?.fresh,NOPAGE=['6835366470','6835389743','6854995615'];
const isZero=a=>window.TAG_SHOW_FREE&&live[a[0]]?.free===true,zeros=()=>A.filter(isZero);
function labels(){document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t,{n:A.length}));const z=$('.zero'),n=zeros().length;z.hidden=!n;z.textContent=t('zeroTop',{n});names()}
/* 松竹梅：同じカテゴリの有料アプリから、いちばん高い・中央値に近い・0円を除いていちばん安い。値段はその場のApp Storeの値 */
const GEN={6024:'Shopping',6002:'Utilities',6012:'Lifestyle',6007:'Productivity',6013:'Health & Fitness',6014:'Games',6016:'Entertainment',6027:'Graphics & Design',6000:'Business',6026:'Developer Tools',6008:'Photo & Video'};
const gen=g=>GEN[g]?cat(GEN[g]):Object.values(live).find(x=>x.genre===g)?.gname||'';
function trio(list,day){const h=id=>{let x=(+id%1e6)*31+day*7919;x=Math.imul(x^x>>>13,1274126177);return(x^x>>>16)>>>0};
 const L=list.filter(x=>x.price>0&&x.label).sort((a,b)=>a.price-b.price||h(a.id)-h(b.id));if(L.length<3)return null;
 const n=L.length,lo=L[0],mx=L[n-1].price,hi=L.filter(x=>x.price===mx)[0],med=n%2?L[(n-1)/2].price:(L[n/2-1].price+L[n/2].price)/2;
 const mid=L.filter(x=>x.price>lo.price&&x.price<mx).sort((a,b)=>Math.abs(a.price-med)-Math.abs(b.price-med)||h(a.id)-h(b.id))[0];return mid?[hi,mid,lo]:null}
window.__tag.trio=trio;
let tg='';/* 日本でしか売っていないカイドキ帳は、比べる3本に入れない */
const NOTRIO=['6758993822'];
function trios(){const o={};for(const a of A){if(NOTRIO.includes(a[0]))continue;const l=live[a[0]];if(l&&l.genre&&l.price>0)(o[l.genre]??=[]).push({id:a[0],price:l.price,label:l.label})}
 return Object.entries(o).map(([g,L])=>({g,n:L.length,set:trio(L,dayNo())})).filter(x=>x.set).sort((a,b)=>b.n-a.n)}
function trioHTML(){if(!window.TAG_SHOW_TRIO)return'';const T=trios();if(!T.length)return'';const cur=T.find(x=>x.g===tg)||T[0];
 return`<div class="rack" id="trio"><h3>${t('trioH')}</h3><p class="note">${t('trioP')}</p>${T.length>1?`<div class="cats" role="group">${T.map(x=>`<button data-g="${x.g}" aria-pressed="${x===cur}">${esc(gen(x.g))}</button>`).join('')}</div>`:''}<div class="three">${cur.set.map((x,i)=>{const a=A.find(y=>y[0]===x.id);return`<button class="mini m${i}" data-id="${x.id}" aria-haspopup="dialog"><span class="sw"><span class="mf"><img class="art" src="${esc(art(a))}" alt="" loading="lazy" width="780" height="520"><span class="rk">${t('rk'+i)}</span><span class="rw">${t('rw'+i)}</span><img class="ic" src="${esc(pic(a))}" alt="" width="56" height="56" loading="lazy"><span class="tn">${esc(nm_(a))}</span><span class="pr${x.label.length>5?' long':''}">${esc(x.label)}</span><span class="mq">${esc(jb(q_(a)))}</span><span class="turn${raw('flip').length>5?' lg':''}">${t('flip')}</span></span></span></button>`}).join('')}</div></div>`}
const pic=a=>live[a[0]]?.fresh?live[a[0]].icon:`tag/icons/${a[0]}.webp`,art=a=>live[a[0]]?.fresh?live[a[0]].icon:`tag/art/${a[0]}.webp`;
function shelves(){const G=['new','shop','life','work','play'];
 G.unshift('zero');$('#shelves').innerHTML=G.map(g=>{const L=g==='zero'?zeros():A.filter(a=>a[1]===g);return L.length?`<div class="rack"${g==='zero'?' id="zero"':''}><h3>${t(g==='zero'?'zeroH':g==='new'?'newG':'g_'+g)}</h3>${g==='zero'?`<p class="note">${t('zeroP')}</p>`:''}<div class="goods">${L.map(a=>`<button class="mini" data-id="${a[0]}" aria-haspopup="dialog"><span class="sw">${isZero(a)?`<b class="sticker" style="--n:${raw('sticker').length}">${t('sticker')}</b>`:''}<span class="mf"><img class="art" src="${esc(art(a))}" alt="" loading="lazy" width="780" height="520"><span class="mq">${esc(jb(q_(a)))}</span><span class="mn"><img src="${esc(pic(a))}" alt="" width="40" height="40" loading="lazy"><span>${esc(nm_(a))}</span></span><span class="turn${raw('flip').length>5?' lg':''}">${t('flip')}</span></span></span></button>`).join('')}</div></div>`:''}).join('');
 /* 先に松竹梅の値段、そのあとに0円の棚。0円を先に見せると、ほかの値段が高く見えるため */
 const H=trioHTML();if(H)$('#shelves').insertAdjacentHTML('afterbegin',H)
 $('#shelves').querySelectorAll('.cats button').forEach(b=>b.onclick=()=>{tg=b.dataset.g;shelves();$(`.cats [data-g="${tg}"]`)?.focus({preventScroll:true})});
 $('#shelves').querySelectorAll('.mini').forEach(b=>{const go=()=>openTag(b.dataset.id,b.closest('#trio')?'trio':b.closest('#zero')?'zero':'shelf');pull(b,b,b.querySelector('.sw'),()=>innerWidth<=760?74:110,go);b.onclick=go});crown()}
const dlg=$('#tagbox');
/* 棚の値札を手で引っぱる。紐の付け根を支点に傾き、下へは紐が少しだけ伸びる。はなすと揺れて戻り、引きすぎるとめくれる */
function pull(host,grip,sw,limit,done){let g=null,th=0,om=0,ex=0,ev=0,raf=0,last=0,moved=false;const amt=k=>host.style.setProperty('--pull',k.toFixed(3));
 const draw=()=>{sw.style.transform=`rotate(${th}rad)`;sw.style.setProperty('--ex',Math.max(0,ex).toFixed(2)+'px')};
 const rest=()=>{raf=0;th=om=ex=ev=0;sw.style.transform='';sw.style.removeProperty('--ex');host.classList.remove('held');host.style.zIndex=''};
 const free=n=>{const dt=Math.min(.03,(n-last)/1000||.016);last=n;om+=(-34*Math.sin(th)-2.1*om)*dt;th+=om*dt;ev+=(-420*ex-26*ev)*dt;ex+=ev*dt;if(ex<0){ex=0;ev=0}draw();
  if(Math.abs(th)<.0015&&Math.abs(om)<.01&&ex<.2)rest();else raf=requestAnimationFrame(free)};
 grip.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(raf);raf=0;const r=host.getBoundingClientRect();g={x:e.clientX,y:e.clientY,id:e.pointerId,th,ex,L:Math.max(170,e.clientY-r.top),t:0};moved=false});
 grip.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y,d=Math.hypot(dx,Math.max(0,dy));
  if(!moved){if(Math.hypot(dx,dy)<6)return;moved=true;host.classList.add('held','quiet');host.style.zIndex=5;try{grip.setPointerCapture(g.id)}catch(_){}}
  const nt=Math.max(-.6,Math.min(.6,g.th-dx/g.L)),now=performance.now();om=Math.max(-2.2,Math.min(2.2,(nt-th)/Math.max(.008,(now-(g.t||now-16))/1000)));g.t=now;th=nt;ex=g.ex+30*(1-Math.exp(-Math.max(0,dy)/60));ev=0;if(!still)draw();amt(Math.min(1,d/limit()));
  if(d>=limit()){end();done(dx)}});
 const end=()=>{if(!g)return;const id=g.id;g=null;amt(0);if(moved){try{grip.releasePointerCapture(id)}catch(_){}if(still)rest();else{last=performance.now();raf=requestAnimationFrame(free)}}};
 grip.addEventListener('pointerup',end);grip.addEventListener('pointercancel',end);grip.addEventListener('lostpointercapture',e=>{if(e.target===grip)end()});
 grip.addEventListener('click',e=>{if(moved){moved=false;e.preventDefault();e.stopImmediatePropagation()}},true);
 host.addEventListener('pointerleave',()=>{if(!g)host.classList.remove('quiet')})}
document.addEventListener('dragstart',e=>e.preventDefault());
/* いまの値段。App Storeから読めたときだけ出す。0円は赤い丸で示すので出さない */
const nowPrice=id=>live[id]?.price>0&&live[id].label?t('nowPrice',{p:esc(live[id].label)}):'';
function openTag(id,from='next'){if(dlg.dataset.id!==id||!dlg.open)ev('lp_tag_open',{target_app_id:id,lp_place:from});const a=A.find(x=>x[0]===id),n=A.indexOf(a),nm=nm_(a),sh=live[id]?.shots||[];
 dlg.innerHTML=`<div class="bigwrap"><div class="bigsw"><i class="bs"></i><div class="bigface"><img class="art" src="${esc(art(a))}" alt="" width="780" height="520">${isZero(a)?`<b class="sticker" style="--n:${raw('sticker').length}">${t('sticker')}</b>`:''}<div class="bt"><h2 tabindex="-1">${esc(jb(q_(a)))}</h2><div class="app"><img src="${esc(pic(a))}" alt=""><p><strong>${esc(nm)}</strong><span class="np">${nowPrice(id)}</span></p></div><div class="won">${wonHTML(id)}</div>${b_(a)?`<p class="body">${esc(jb(b_(a)))}</p>`:''}${link(id,'shelf_tag',' class="bd big"')}${badge(esc(nm))}</a>${sh.length?`<figure class="shots">${sh.map(u=>`<img src="${esc(u)}" alt="${esc(raw('real')+': '+nm)}" loading="lazy">`).join('')}</figure>`:''}<div class="row">${lpOf(id)?`<a href="${lpHref(id)}">${t('play')}</a>`:have(id)?`<a href="apps/${id}/?language=${loc}">${t('more',{app:esc(nm)})}</a>`:''}<button data-n>${t('nextTag')}</button><button data-x>${t('back')}</button></div></div></div></div></div>`;
 if(!dlg.open)dlg.showModal();document.documentElement.style.overflow='hidden';dlg.scrollTop=0;dlg.querySelector('h2').focus({preventScroll:true});dlg.dataset.id=id;
 dlg.querySelector('[data-x]').onclick=()=>dlg.close();dlg.querySelector('[data-n]').onclick=()=>openTag(A[(n+1)%A.length][0]);
 won(id);
 /* 大きい値札も、絵をつかんで横へ引きすぎると、となりの値札になる */
 const bw=dlg.querySelector('.bigsw');pull(bw,dlg.querySelector('.art'),bw,()=>innerWidth<=760?90:130,dx=>openTag(A[(n+(dx<0?1:A.length-1))%A.length][0]))}
dlg.addEventListener('close',()=>{document.documentElement.style.overflow='';const b=document.querySelector(`.mini[data-id="${dlg.dataset.id}"]`);if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})}});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.classList.contains('bigwrap'))dlg.close()});
/* 棚が近づいたら一度だけ、App Storeの公開情報を読む。読めなくても棚はそのまま使える */
let asked='',askedAt=0;
const stSel=$('#store'),stNote=s=>{$('#storeNote').textContent=s};
function storePick(){const c=region();$('#storeL').textContent=t('stL');const L=STORES.map(x=>[x,place(x)]).sort((a,b)=>a[1].localeCompare(b[1],loc));stSel.innerHTML=(myStore?`<option value="">${esc(raw('stAuto'))}</option>`:'')+L.map(([x,n])=>`<option value="${x}">${esc(n)}</option>`).join('');stSel.value=c}
stSel.onchange=()=>{myStore=stSel.value;store.set('store',myStore);storePick();const was=CUR;setCur();if(CUR!==was){view==='a'?reveal():view==='b'?bill():question();stSel.focus({preventScroll:true})}ask_();ev('lp_store_region',{lp_region:region()})};
let ready=false;async function ask_(){if(!ready)return;readWins();const c=region();if(asked===c&&Date.now()-askedAt<6e5)return;
 /* 国が変わったら、前の国の値段は先に消す。ちがう国の値段を見せない */
 if(asked&&asked!==c){for(const id in live)live[id]=live[id].fresh?{fresh:true,icon:live[id].icon}:{};shelves();labels();if(dlg.open)openTag(dlg.dataset.id)}
 asked=c;askedAt=Date.now();stNote('');let got=0;const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),9000);
 try{const r=await fetch(`https://itunes.apple.com/lookup?id=1817908735&entity=software&limit=200&country=${c}`,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal});if(!r.ok)return;const d=await r.json();if(region()!==c)return;const ok=u=>/^https:\/\/[a-z0-9-]+\.mzstatic\.com\//.test(u||'');let add=0;
  for(const x of d.results||[]){if(x.wrapperType!=='software'||String(x.artistId)!=='1817908735')continue;got++;const id=String(x.trackId),shots=(x.screenshotUrls||[]).filter(ok).slice(0,3);live[id]={...live[id],shots,free:x.price===0,price:+x.price,cur:/^[A-Z]{3}$/.test(x.currency||'')?x.currency:'',at:new Date().toISOString(),label:String(x.formattedPrice||''),genre:String(x.primaryGenreId||''),gname:String(x.primaryGenreName||'')};
   if(!A.some(a=>a[0]===id)&&ok(x.artworkUrl512)){const p=String(x.description||'').split(/\n\s*\n/).map(s=>s.replace(/\s*\n\s*/g,' ').trim()).filter(s=>s&&!/[$¥€£₩]\s?\d|\d\s?円/.test(s)),nm=String(x.trackName);live[id].fresh=true;live[id].icon=x.artworkUrl512;A.unshift([id,'new',nm,nm,p[0]||nm,p[0]||nm,p[1]||p[0]||'',p[1]||p[0]||'']);add++}}
  shelves();labels();if(add)readWins();if(view==='b'&&bill.wait)back();
  if(dlg.open&&!dlg.querySelector('.shots'))openTag(dlg.dataset.id);else if(dlg.open){dlg.querySelector('.np').innerHTML=nowPrice(dlg.dataset.id);won(dlg.dataset.id)}const rk=$('#act .rank');if(rk?.dataset.id)rank(rk.dataset.id,rk)}catch(_){}finally{clearTimeout(tm);if(!got&&region()===c){asked='';stNote(t('stOff',{region:esc(place(c))}))}}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ask_()});
new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting))ask_()},{rootMargin:'300px'}).observe($('#shelf'));
const pick_=$('#lang');pick_.innerHTML=LOC.map(l=>`<option value="${l[0]}" lang="${l[0]}">${l[1]}</option>`).join('');
function paint(){const h=document.documentElement;h.lang=loc;h.dir=RTL.includes(loc)?'rtl':'ltr';h.classList.toggle('sys',SYS.test(loc));pick_.value=loc;document.title=raw('title');labels();storePick();setCur();shelves();view==='a'?reveal():view==='b'?bill():question();document.dispatchEvent(new CustomEvent('tsz-locale-changed',{detail:{locale:loc}}))}
pick_.onchange=async()=>{const v=pick_.value;pick_.disabled=true;const ok=await load(v);pick_.disabled=false;if(!ok){pick_.value=loc;return}store.set('lang',v);myStore='';store.set('store','');try{localStorage.setItem('tsz-next-language',v)}catch(_){}url.searchParams.set('language',v);try{history.replaceState(null,'',url)}catch(_){}paint();ask_();pick_.focus({preventScroll:true})};
/* アプリから来たページは <base href="../"> が付くので、ページ内の移動は自分で行う */
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;e.preventDefault();$(a.getAttribute('href'))?.scrollIntoView({behavior:still?'auto':'smooth'})});
addEventListener('keydown',e=>{if(!pick||dlg.open||scrollY>innerHeight*.6||e.target.closest('#shelf'))return;if(e.key==='ArrowLeft')pick(0);if(e.key==='ArrowRight')pick(1)});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;if(view==='q')question()}});
/* 一度終えた人には、今日の値札。挑戦状から来た人には、必ず5枚 */
if(POST)mode='post';else try{const f=JSON.parse(store.get('five')||'null');if(Array.isArray(f)&&f.length===5&&f.every(v=>typeof v==='number')&&!url.searchParams.has('beat')){miss=f.map(v=>v?1:0);if((+store.get('day')||-9)>=dayNo())view='b';else mode='daily'}}catch(_){}
load(loc).then(ok=>{if(!ok)loc='en-US';ready=true;paint();raf=requestAnimationFrame(loop);setTimeout(ask_,1500);
 /* 旧LPの一覧（#catalog など）へのリンクは、棚へ */
 if(/^#(catalog|shelf|free-apps|paid-apps|zero)/.test(location.hash))requestAnimationFrame(()=>$('#shelf').scrollIntoView());
 /* 計測の許可は、遊びの邪魔をしないよう、棚まで来た人にたずねる */
 new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){document.documentElement.classList.add('ask');o.disconnect()}},{rootMargin:'-35% 0px'}).observe($('#shelf'))});
})();
