/* 全LP共通：50言語と、その国の通貨。
   ja と en-US の文章はLPの中にある。ほかは lp/common/<言語>.json と lp/<LP名>/<言語>.json を、見る人の言語だけ読む。
   見本の値段は為替で換算しない。買い物の値段として自然な桁にする（倍率は、実画面を撮ったときと同じ）。
   文章の中の {c598} は「598セント相当の見本の値段」で、読み込んだときにその国の通貨へ変わる */
window.LP50=(()=>{'use strict';
const LOC='ar-SA:العربية:sa:SAR:5,bn-BD:বাংলা:bd:BDT:100,ca:Català:es:EUR:1,cs:Čeština:cz:CZK:25,da:Dansk:dk:DKK:10,de-DE:Deutsch:de:EUR:1,el:Ελληνικά:gr:EUR:1,en-AU:English (Australia):au:AUD:1,en-CA:English (Canada):ca:CAD:1,en-GB:English (UK):gb:GBP:1,en-US:English:us:USD:1,es-ES:Español (España):es:EUR:1,es-MX:Español (México):mx:MXN:20,fi:Suomi:fi:EUR:1,fr-CA:Français (Canada):ca:CAD:1,fr-FR:Français:fr:EUR:1,gu-IN:ગુજરાતી:in:INR:50,he:עברית:il:ILS:5,hi:हिन्दी:in:INR:50,hr:Hrvatski:hr:EUR:1,hu:Magyar:hu:HUF:400,id:Bahasa Indonesia:id:IDR:10000,it:Italiano:it:EUR:1,ja:日本語:jp:JPY:100,kn-IN:ಕನ್ನಡ:in:INR:50,ko:한국어:kr:KRW:1000,ml-IN:മലയാളം:in:INR:50,mr-IN:मराठी:in:INR:50,ms:Bahasa Melayu:my:MYR:5,nl-NL:Nederlands:nl:EUR:1,no:Norsk:no:NOK:10,or-IN:ଓଡ଼ିଆ:in:INR:50,pa-IN:ਪੰਜਾਬੀ:in:INR:50,pl:Polski:pl:PLN:5,pt-BR:Português (Brasil):br:BRL:5,pt-PT:Português (Portugal):pt:EUR:1,ro:Română:ro:RON:5,ru:Русский:ru:RUB:100,sk:Slovenčina:sk:EUR:1,sl-SI:Slovenščina:si:EUR:1,sv:Svenska:se:SEK:10,ta-IN:தமிழ்:in:INR:50,te-IN:తెలుగు:in:INR:50,th:ไทย:th:THB:40,tr:Türkçe:tr:TRY:40,uk:Українська:ua:UAH:50,ur-PK:اردو:pk:PKR:300,vi:Tiếng Việt:vn:VND:20000,zh-Hans:简体中文:cn:CNY:10,zh-Hant:繁體中文:tw:TWD:30'.split(',').map(x=>x.split(':'));
const SYS=/^(ar|bn|el|gu|he|hi|kn|ko|ml|mr|or|pa|ru|ta|te|th|uk|ur|zh)/,RTL=/^(ar|he|ur)/,info=l=>LOC.find(x=>x[0]===l)||LOC[10],full=L=>L==='en'?'en-US':L,key=l=>l==='en-US'?'en':l;
function match(x){const s=String(x||'').replace(/_/g,'-').toLowerCase(),p=s.split('-')[0];if(!s)return null;const e=LOC.find(l=>l[0].toLowerCase()===s);if(e)return e[0];
 if(p==='zh')return/-(tw|hk|mo|hant)/.test(s)?'zh-Hant':'zh-Hans';if(p==='es')return s==='es'?'es-ES':'es-MX';if(p==='en')return'en-US';if(p==='fr')return'fr-FR';if(p==='pt')return'pt-BR';
 const q={nb:'no',nn:'no',iw:'he',in:'id'}[p]||p;return LOC.find(l=>l[0].split('-')[0]===q)?.[0]||null}
/* 言語ごとのページ /next/s/<言語>/<LP名> と、もとのページ /next/<LP名>（英語） */
const AT=/^\/next\/(?:s\/([A-Za-z-]+)\/)?([a-z0-9-]+?)(?:\.html)?$/.exec(location.pathname),path=(s,l)=>full(l)==='en-US'?`/next/${s}`:`/next/s/${full(l)}/${s}`;
const link=(s,l,q='')=>location.origin+path(s,l)+(q?'?'+q:'');
/* アドレス欄も、見ている言語のページにする（そのまま貼れば、その言語のカードが出る） */
function address(l){if(!AT||!/github\.io$/.test(location.hostname))return;const q=new URLSearchParams(location.search),h=q.has('language');q.delete('language');if(l==='en-US'&&(h||/^\/next\/s\//.test(location.pathname)||match(navigator.language)!=='en-US'))q.set('language',l);
 const r=q.toString(),u=path(AT[2],l)+(r?'?'+r:'')+location.hash;if(u!==location.pathname+location.search+location.hash)try{history.replaceState(null,'',u)}catch{}}
const first=(...a)=>[AT?.[1],...a,...(navigator.languages||[navigator.language])].map(match).find(Boolean)||'en-US';
const iso=(L,s)=>RTL.test(L)?'\u2066'+(L==='he'?s.replace(/[\u200e\u200f]/g,''):s)+'\u2069':s;
const num=(v,L,max=3)=>new Intl.NumberFormat(full(L)+'-u-nu-latn',{maximumFractionDigits:max}).format(v);
/* c はセント。割り切れない単価だけ、小数3桁まで出す */
function money(c,L){const[,,,cur,k]=info(full(L)),v=Math.round(c*k*10)/1000,d=Number.isInteger(v)?0:Math.abs(v*100-Math.round(v*100))<1e-6||v>=100?2:3;
 try{return iso(L,new Intl.NumberFormat(full(L)+'-u-nu-latn',{style:'currency',currency:cur,currencyDisplay:'narrowSymbol',minimumFractionDigits:d&&2,maximumFractionDigits:d}).format(v).replace(/ر\.س\./,'ر.س'))}catch{return v.toFixed(d)+' '+cur}}
/* 符号つきの金額。右から読む言葉では、符号を数字に付ける（通貨の側に離れないように） */
const signed=(g,c,L)=>{const m=money(c,L);return RTL.test(L)?m.replace(/\d[\d.,]*/,n=>'\u2066'+g+n+'\u2069'):g+m};
const scaled=(c,L)=>c/100*info(full(L))[4];
/* その国のApp Store。1) 値札で選んだ国 2) その言語でブラウザに設定してある国 3) その言語の国。バングラデシュにはApp Storeがないのでインド */
function region(L,ok,saved){if(ok(saved))return saved;const l=full(L);for(const x of navigator.languages||[navigator.language||'']){const m=/-([A-Z]{2})$/i.exec(x),y=match(x);if(m&&y&&ok(m[1].toLowerCase())&&(y===l||y.split('-')[0]===l.split('-')[0]&&(!/^(en|es|fr|pt)-/.test(l)||l==='en-US'||l==='es-MX')))return m[1].toLowerCase()}
 const c=info(l)[2];return c==='bd'?'in':c}
const get=async u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),7000);try{const r=await fetch(u,{signal:c.signal});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(t)}};
/* 読めなければ null。そのときは英語のまま使える */
async function load(app,L,en){const[a,b]=await Promise.all([/^en-/.test(L)?{}:get(`/next/lp/common/${L}.json`),get(`/next/lp/${app}/${L}.json`)]);if(!a||!b)return null;
 const d={...en,...a,...b};for(const k in d)if(typeof d[k]==='string'){d[k]=d[k].replace(/([+−])?\{c(\d+)(?:_(\d+))?\}/g,(_,g,i,f)=>{const c=+(i+'.'+(f||0));return g?signed(g,c,L):money(c,L)});d[k]=d[k].replace(/(\d) (?=(?:g|kg|г|кг|mL)(?![a-zа-яіїє]))/g,'$1\u00a0');if(RTL.test(L))d[k]=d[k].replace(/(?<![\u2066\d.,])\d[\d.,]*\s?(?:g|kg|mL)(?![a-z])/g,m=>'\u2066'+m+'\u2069')}return d}
/* 見出しが長い言語では、決めた行数に収まるまで字を小さくする */
const fitOne=h=>{h.style.fontSize='';if(!/^(ja|en)$/.test(document.documentElement.dataset.l50||'en')){const n=h.querySelectorAll('br').length+1,z=parseFloat(getComputedStyle(h).fontSize),lh=parseFloat(getComputedStyle(h).lineHeight)/z;if(!h.clientWidth)return;const r=document.createRange();r.selectNodeContents(h);
  for(let s=z;s>=z*.6;s-=Math.max(1,z*.03)){h.style.fontSize=s+'px';if(r.getBoundingClientRect().height<=lh*s*(n+.45)&&h.scrollWidth<=h.clientWidth+1)break}}};
const heads='h1,h2[data-h],#a2 h3';let raf=0;const fitNum=e=>{e.style.fontSize='';if(/^(ja|en)$/.test(document.documentElement.dataset.l50||'en')&&document.documentElement.lang.length<3||!e.clientWidth)return;const z=parseFloat(getComputedStyle(e).fontSize);for(let s=z;s>=z*.5&&e.scrollWidth>e.clientWidth;s-=z*.04)e.style.fontSize=s+'px'};
const fit=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{document.querySelectorAll(heads).forEach(fitOne);document.querySelectorAll('.tag .p,.tag .u b,.three b,.three span:not(.z),[data-fit]').forEach(fitNum)})};
/* 絵の中の文字。data-sv の言葉を入れて、data-w の幅に収める */
const cx=document.createElement('canvas').getContext('2d');function pic(e,t){const z=e.dataset.z??=e.getAttribute('font-size');e.textContent=t;e.style.direction=document.documentElement.dir;const A=e.dataset.a??=e.getAttribute('text-anchor')||'start';e.setAttribute('text-anchor',document.documentElement.dir==='rtl'&&A!=='middle'?(A==='start'?'end':'start'):A);const c=getComputedStyle(e);cx.font=c.fontWeight+' 100px '+c.fontFamily;e.setAttribute('font-size',Math.min(+z,(+e.dataset.w||150)/cx.measureText(t).width*100).toFixed(1))}
/* グラフの中の文字の幅（19pxの見出し用の字） */
const width=(t,e)=>{const c=getComputedStyle(e.querySelector('text')||document.querySelector('h1'));cx.font=(document.documentElement.classList.contains('sys')?'800':c.fontWeight)+' 100px '+c.fontFamily;return cx.measureText(t).width*.19};
/* リンクを貼ったときに出る画像と言葉も、見ている言語にする。言語ごとの入口は s/<言語>/<LP名> */
function card(l,T){const s=AT?.[2];if(!s||!T?.q)return;address(l);const u=link(s,l),t=document.createElement('i');t.innerHTML=(/\{/.test(T.q)?T.title:T.q).replace(/<br\s*\/?>/g,/^(ja|zh)/.test(l)?'':' ');
 for(const[k,v]of[['title',t.textContent],['description',T.qshare],['url',u],['image',u+(l==='en-US'?'-og.png':'.png')]])if(v)document.querySelector(`meta[property="og:${k}"]`)?.setAttribute('content',v)}
function dress(L,T){const h=document.documentElement,l=full(L);h.lang=l==='en-US'?'en':l;h.dir=RTL.test(l)?'rtl':'ltr';h.dataset.l50=/^en-/.test(l)?'en':l;h.classList.toggle('sys',SYS.test(l));h.classList.toggle('lat',!SYS.test(l)&&!/^(ja|en)/.test(l));
 document.querySelectorAll('svg .en:not([data-sv])').forEach(e=>{const o=e.dataset.o??=e.textContent,m=/^([\d.]+)(¢?)$/.exec(o);if(!m)return;e.textContent=l==='en-US'?o:m[2]&&!/^ar/.test(l)?money(+m[1],L).replace(/[\u2066\u2069]/g,''):num(scaled(+m[1]*(m[2]?1:100),L),L,5)});document.querySelectorAll('svg .en[data-sv]').forEach(e=>{const o=e.dataset.o??=e.textContent;if(l==='en-US'){e.textContent=o;e.style.direction='';if(e.dataset.a)e.setAttribute('text-anchor',e.dataset.a);if(e.dataset.z)e.setAttribute('font-size',e.dataset.z)}else pic(e,T?.[e.dataset.sv]??o)});card(l,T);fit()}
function picker(el,L,go){el.innerHTML=LOC.map(l=>`<option value="${l[0]}" lang="${l[0]}">${l[1]}</option>`).join('');el.value=full(L);el.onchange=async()=>{const v=el.value;el.disabled=true;const ok=await go(key(v));el.disabled=false;if(!ok)el.value=document.documentElement.dataset.l50&&el.dataset.v||'en-US';else el.dataset.v=v}}
const st=document.createElement('style');st.textContent=`@font-face{font-family:Tag;src:url(/next/tag/fonts/anton.woff2) format("woff2");font-weight:100 900;font-display:swap}
#lang{font:700 15px/1.3 var(--body);color:inherit;background:none;border:0;border-bottom:2px solid;border-radius:0;min-height:32px;max-width:8.2em;padding:0;text-overflow:ellipsis;cursor:pointer}@media(max-width:430px){#lang{max-width:5em}header{gap:12px!important}}header .st{flex:none}header .n span{line-height:1.25;overflow-wrap:anywhere}#lang option{color:#111;background:#fff}
html.sys{--big:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans","PingFang SC","PingFang TC","Apple SD Gothic Neo",sans-serif}html.sys :is(h1,h2,h3,.btn,.off,.fd p,.cv,.fubtn,.vd,#pfm,.rc a){font-weight:800;line-height:1.3}
html.lat :is(h1,h2){line-height:1.14}
.tag .z,.three .z,.o,.p,.u b,.three b,.off{unicode-bidi:isolate}[dir=rtl] :is(.tag .z,.three .z,.tag .o,.p,.u b,.three b){direction:ltr}[dir=rtl] :is(.sl,.ends){direction:ltr}[dir=rtl] .s:before,[dir=rtl] .s:after{left:-50vw;right:-24px}svg text{direction:ltr}[dir=rtl] .off{right:auto;left:-8px}[dir=rtl] .rc dd{text-align:left}
@media(min-width:821px){html.sys .c h1{font-size:clamp(36px,4.3vw,64px)}}@media(max-width:820px){html.sys .c h1{font-size:36px}[dir=rtl] .s:before,[dir=rtl] .s:after{left:-24px}}`;document.head.append(st);
addEventListener('resize',fit);document.fonts?.ready.then(fit);
return{width,link,LOC,first,full,key,money,signed,num,scaled,region,load,dress,fit,picker,info,rank:L=>get('/next/tag/rank-words.json').then(d=>d?.[L]||null)}})();
