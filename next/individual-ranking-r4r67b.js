/* R67B: individual LPs use the selected storefront and its actual visible CTA. */
(() => {
  'use strict';
  const api=window.TSZ_RANKING_R67B;
  const route=location.pathname.match(/\/apps\/(\d{8,12})\/(?:index\.html)?$/);
  if(!api||!route)return;
  const root=new URL('.',document.currentScript?.src||new URL('../../x',location.href));
  const id=route[1],platform=id==='6787928513'?'mac':'ios';
  const countrySelectors=['p199-country','p19-region','r537-country','lal31-country'];
  const languageSelectors=['p199-language','p19-language','r537-language','lal31-language'];
  const control=ids=>ids.map(k=>document.getElementById(k)).find(e=>e&&e.tagName==='SELECT');
  const host=document.createElement('section');host.className='r67-ranking r67-individual';host.hidden=true;
  let currentCountry='', proof=null, pending=false, serial=0, attemptedAt=0, frame=0;
  const visible=e=>!!e && e.isConnected && e.getClientRects().length>0 &&
    !e.closest('[hidden]') && getComputedStyle(e).visibility!=='hidden';
  function context(){
    const country=String(control(countrySelectors)?.value||'').toLowerCase();
    if(!/^[a-z]{2}$/.test(country))return null;
    // Do not guess from a locale or from the URL: use the page's own selected country.
    // R569: links left pointing at another storefront no longer hide the evidence. The live
    // lookup for the selected country (current app, our own account, paid) stays the gate.
    const heading=[...document.querySelectorAll('main h1,[role="main"] h1,body h1')].find(visible);
    if(!heading)return null;
    const main=heading.closest('main,[role="main"]')||heading.closest('section');
    if(!main||!visible(main))return null;
    let block=heading;
    while(block.parentElement&&block.parentElement!==main)block=block.parentElement;
    if(block.parentElement!==main)return null;
    const locale=String(control(languageSelectors)?.value||document.documentElement.lang||'en-US');
    return {country,locale,block};
  }
  /* --- R570: App Store links follow the selected storefront ---------------------------
     Older sections carry hard-coded /us/ links. Point every App Store app link at the page's
     own selected country. Some sections rewrite their own links; after three resets leave that
     link alone and correct it at the moment it is used, so the two can never fight. */
  const JAPAN_ONLY='6758993822', touched=new WeakMap();
  function localized(href,country){
    try{
      const u=new URL(href);
      if(u.origin!=='https://apps.apple.com')return null;
      const m=u.pathname.match(/^\/(?:([a-z]{2})\/)?(app\/(?:[^/]+\/)?id(\d{8,12})\/?)$/);
      if(!m)return null;
      const cc=m[3]===JAPAN_ONLY?'jp':country;
      if(m[1]===cc)return null;
      u.pathname='/'+cc+'/'+m[2];return u.href;
    }catch(_){return null}
  }
  const storeCountry=()=>{const c=String(control(countrySelectors)?.value||'').toLowerCase();return /^[a-z]{2}$/.test(c)?c:'';};
  function fixLink(a,force){
    const c=storeCountry(),next=c&&localized(a.href,c);if(!next)return;
    const t=touched.get(a),n=t&&t.c===c?t.n:0;
    if(!force&&n>=3)return;
    touched.set(a,{c,n:n+1});a.href=next;
  }
  const fixLinks=()=>document.querySelectorAll('a[href*="apps.apple.com/"]').forEach(a=>fixLink(a,false));
  for(const type of ['pointerdown','click','auxclick','contextmenu'])window.addEventListener(type,e=>{
    const a=e.target.closest?.('a[href*="apps.apple.com/"]');if(a)fixLink(a,true);
  },true);
  function invalidate(){
    serial++;pending=false;proof=null;attemptedAt=0;currentCountry='';api.hide(host);
  }
  // The artwork figure (tsz-r538-creative-assets.js) also sits directly below this block.
  // Keep the order block → artwork → rankings, and move only when it is really wrong;
  // strict adjacency made the two swap places on every frame (visible flicker).
  const art='.tsz-ac-showcase, [data-tsz-ac-variant-gallery]';
  function place(block){
    let before=host.previousElementSibling;
    while(before&&before!==block&&before.matches(art))before=before.previousElementSibling;
    if(host.parentElement===block.parentElement&&before===block)return;
    let after=block;
    while(after.nextElementSibling&&after.nextElementSibling!==host&&after.nextElementSibling.matches('.tsz-ac-showcase-header'))after=after.nextElementSibling;
    after.after(host);
  }
  function refresh(){
    frame=0;
    fixLinks();
    const ctx=context();
    if(!ctx){if(currentCountry||pending||!host.hidden)invalidate();return;}
    place(ctx.block);
    if(currentCountry!==ctx.country){invalidate();currentCountry=ctx.country;}
    if(proof && api.paid(proof,id,ctx.country)){api.mount(host,id,ctx.locale,ctx.country,proof);return;}
    api.hide(host);
    // Both confirmed free and unconfirmed results wait for the next bounded refresh.
    if(pending||Date.now()-attemptedAt<300000)return;
    const token=++serial;pending=true;attemptedAt=Date.now();
    void api.lookupPrice(id,ctx.country,platform).then(value=>{
      if(token!==serial)return;pending=false;proof=value;
      const next=context();
      if(!next||next.country!==currentCountry){invalidate();schedule();return;}
      api.mount(host,id,next.locale,next.country,proof);
    });
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(refresh);}

  /* --- R569: lead with the best placement -------------------------------------------
     The shared ranking component (catalog-ranking-r4r67b.js) is left untouched. Once it has
     built its chips, put the best paid top-10 placement above them with its original image,
     and leave placements below 10th in the evidence list only. Country, category, "paid",
     dates and source are always shown with the number. */
  const getJSON=u=>fetch(new URL(u,root),{credentials:'same-origin'}).then(r=>r.ok?r.json():null).catch(()=>null);
  let words=null, featured=null, ready=null;
  const load=()=>ready??=Promise.all([getJSON('tag/rank-words.json'),getJSON('finder/ranking-r4r66b/'+id+'/featured.json')])
    .then(([w,f])=>{words=w;featured=api.parse(f,id,'featured');});
  const el=(tag,cls,copy)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(copy!==undefined)n.textContent=copy;return n;};
  const css=`.r67-individual .r68-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;gap:clamp(18px,4vw,44px);background:#0b0b0b;color:#fff;border-top:4px solid #c9992f;border-radius:4px;padding:clamp(18px,3vw,34px);min-width:0}
.r67-individual .r68-no{display:block;font-size:clamp(68px,11vw,132px);font-weight:900;line-height:1;letter-spacing:-.03em;color:#f3b52b;white-space:nowrap;unicode-bidi:isolate}
.r67-individual .r68-where{display:block;font-size:clamp(20px,2.6vw,30px);font-weight:800;line-height:1.3;margin-top:12px;overflow-wrap:anywhere}
.r67-individual .r68-when{display:block;font-size:14px;line-height:1.55;margin-top:6px;color:#d6d2c8;overflow-wrap:anywhere}
.r67-individual .r68-top a{display:block;min-width:0}.r67-individual .r68-top img{display:block;width:100%;height:auto;aspect-ratio:1200/630;border-radius:3px}
.r67-individual .r68-hide{display:none!important}
.r67-individual .r68-top~.r67-chips .r67-rank{font-size:15px}.r67-individual .r68-top~.r67-chips .r67-context{font-size:12px}
@media(max-width:700px){.r67-individual .r68-top{grid-template-columns:minmax(0,1fr)}}`;
  function decorate(){
    const chips=[...host.querySelectorAll('.r67-chip')];
    if(!chips.length||host.dataset.r68==='done'&&host.querySelector('.r68-mark')||!featured)return;
    const ctx=context();if(!ctx)return;
    const lang=ctx.locale,ja=/^ja(?:-|$)/i.test(lang),w=words&&(words[lang]||words[ja?'ja':lang.split('-')[0]])||words?.en||
      {no:'#{n}',paid:'Paid apps',hist:'App Store ranking history',cat:{}};
    const native=ja||/^en(?:-|$)/i.test(lang);
    const no=n=>w.no.replace('{n}',n),cat=c=>w.cat[c]||c;
    const region=c=>{try{return new Intl.DisplayNames([lang],{type:'region'}).of(c)||c;}catch(_){return c;}};
    const day=s=>new Date(s+'T00:00:00Z');
    const span=r=>{try{const s=new Intl.DateTimeFormat(lang,{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).formatRange(day(r.periodStart),day(r.periodEnd));if(!/M\d\d/.test(s))return s;}catch(_){}
      return r.periodStart===r.periodEnd?r.periodEnd:r.periodStart+' – '+r.periodEnd;};
    const home=ctx.country.toUpperCase();
    const best=featured.records.filter(r=>r.chart==='paid'&&r.rank<=10).sort((a,b)=>a.rank-b.rank||
      (b.country===home)-(a.country===home)||b.periodEnd.localeCompare(a.periodEnd))[0];
    const bySha=new Map(featured.records.map(r=>[r.sha256,r]));
    let shown=0;
    for(const chip of chips){
      const r=bySha.get(chip.dataset.r67Sha);if(!r)continue;
      const hide=r===best||r.rank>10;chip.classList.toggle('r68-hide',hide);if(!hide)shown++;
      const a=chip.querySelector('.r67-rank'),b=chip.querySelector('.r67-context');
      if(a)a.textContent=region(r.country)+' '+no(r.rank);
      if(b&&r.chart==='paid')b.textContent=w.paid+' · '+cat(r.category);
      else if(b)b.textContent=b.textContent.replace(r.category,cat(r.category));
    }
    host.querySelector('.r67-chips')?.classList.toggle('r68-hide',!shown);
    const head=host.querySelector('.r67-heading');if(head){head.classList.add('r68-mark');head.textContent=w.hist+' · AppWinners';}
    const details=host.querySelector('.r67-details'),summary=details?.querySelector('summary');
    if(summary&&!native){
      const label=()=>{summary.textContent=w.hist+' ('+chips.length+')';const more=details.querySelector('.r67-more');if(more)more.textContent=w.hist+' ('+featured.total+')';};
      label();details.addEventListener('toggle',label);
    }
    if(best){
      const top=el('div','r68-top'),text=el('div'),link=el('a'),img=el('img');
      text.append(el('strong','r68-no',no(best.rank)),el('span','r68-where',region(best.country)+' · '+cat(best.category)),
        el('span','r68-when',w.paid+' · '+span(best)));
      link.href=new URL('finder/ranking-r4r66b/images/'+best.sha256+'.png',root).href;link.target='_blank';link.rel='noopener noreferrer';
      img.width=1200;img.height=630;img.alt='AppWinners · '+region(best.country)+' '+no(best.rank)+' · '+cat(best.category)+' · '+span(best);
      img.addEventListener('error',()=>link.remove(),{once:true});img.src=link.href;link.append(img);top.append(text,link);
      if(head)head.after(top);else host.prepend(top);
    }
    host.dataset.r68='done';
  }
  function start(){
    document.addEventListener('change',event=>{
      if(countrySelectors.includes(event.target.id)){
        // Hide synchronously; the existing renderer may update href one tick later.
        invalidate();schedule();
      }else if(languageSelectors.includes(event.target.id))schedule();
    },true);
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')schedule();});
    window.addEventListener('pageshow',schedule);
    window.addEventListener('tsz:locale-change',schedule);
    // Existing pages use multiple authored hero variants. Observe completion of their
    // real country controls and visible CTA, instead of injecting into a guessed card.
    const observer=new MutationObserver(records=>{
      if(records.some(r=>{
        if(r.target===host||host.contains(r.target))return false;
        if(r.type==='childList')return [...r.addedNodes,...r.removedNodes].some(n=>n!==host);
        return true;
      }))schedule();
    });
    const style=el('style');style.textContent=css;document.head.append(style);
    void load().then(decorate);
    new MutationObserver(decorate).observe(host,{childList:true});
    observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href','hidden','style','class','lang','value','selected']});
    setInterval(()=>{if(document.visibilityState!=='hidden')schedule();},30000);
    schedule();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
