/* R67B: individual LPs use the selected storefront and its actual visible CTA. */
(() => {
  'use strict';
  const api=window.TSZ_RANKING_R67B;
  const route=location.pathname.match(/\/apps\/(\d{8,12})\/(?:index\.html)?$/);
  if(!api||!route)return;
  const id=route[1],platform=id==='6787928513'?'mac':'ios';
  const countrySelectors=['p199-country','p19-region','r537-country','lal31-country'];
  const languageSelectors=['p199-language','p19-language','r537-language','lal31-language'];
  const control=ids=>ids.map(k=>document.getElementById(k)).find(e=>e&&e.tagName==='SELECT');
  const host=document.createElement('section');host.className='r67-ranking r67-individual';host.hidden=true;
  let currentCountry='', proof=null, pending=false, serial=0, attemptedAt=0, frame=0;
  const visible=e=>!!e && e.isConnected && e.getClientRects().length>0 &&
    !e.closest('[hidden]') && getComputedStyle(e).visibility!=='hidden';
  function storeCountry(href){
    try{
      const u=new URL(href,location.href);
      if(u.origin!=='https://apps.apple.com'||u.username||u.password||
         !new RegExp('/id'+id+'/?$').test(u.pathname))return '';
      return u.pathname.match(/^\/([a-z]{2})\//)?.[1]||'';
    }catch(_){return ''}
  }
  function context(){
    const country=String(control(countrySelectors)?.value||'').toLowerCase();
    if(!/^[a-z]{2}$/.test(country))return null;
    // Do not guess from a locale or from the URL. The page's own selected country
    // and a visible current-app App Store CTA must agree.
    const heading=[...document.querySelectorAll('main h1,[role="main"] h1,body h1')].find(visible);
    if(!heading)return null;
    const main=heading.closest('main,[role="main"]')||heading.closest('section');
    if(!main||!visible(main))return null;
    const countries=new Set([...main.querySelectorAll('a[href]')].filter(visible).map(a=>storeCountry(a.href)).filter(Boolean));
    if(countries.size!==1||!countries.has(country))return null;
    let block=heading;
    while(block.parentElement&&block.parentElement!==main)block=block.parentElement;
    if(block.parentElement!==main)return null;
    const locale=String(control(languageSelectors)?.value||document.documentElement.lang||'en-US');
    return {country,locale,block};
  }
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
    observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href','hidden','style','class','lang','value','selected']});
    setInterval(()=>{if(document.visibilityState!=='hidden')schedule();},30000);
    schedule();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
