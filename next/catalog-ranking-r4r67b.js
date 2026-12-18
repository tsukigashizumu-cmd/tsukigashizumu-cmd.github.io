/* R4R67B: paid-only client for RankDock's approved historical evidence. */
(() => {
  'use strict';
  const scriptURL = document.currentScript.src;
  const base = new URL('./finder/ranking-r4r66b/', scriptURL);
  const AGE=300000;
  const owner='1817908735';
  function paid(proof, id, selectedCountry, now=Date.now()) {
    return proof && proof.appID===String(id) && proof.country===selectedCountry &&
      /^[a-z]{2}$/.test(selectedCountry) && proof.verified===true &&
      Number.isFinite(proof.price) && proof.price>0 && proof.price<=999999 &&
      typeof proof.currency==='string' && /^[A-Z]{3}$/.test(proof.currency) &&
      Number.isFinite(proof.checkedAt) && now>=proof.checkedAt && now-proof.checkedAt<AGE;
  }
  function proofFromLookup(raw,id,country,platform='ios',now=Date.now()) {
    if (!/^[a-z]{2}$/.test(country)||!/^\d{8,12}$/.test(String(id))||!raw||!Array.isArray(raw.results)||
        raw.resultCount!==raw.results.length) return null;
    const rows=raw.results.filter(r=>r&&String(r.trackId)===String(id));
    if(rows.length!==1)return null;
    const r=rows[0];let u;try{u=new URL(r.trackViewUrl)}catch(_){return null}
    if(String(r.artistId)!==owner||r.kind!==(platform==='mac'?'mac-software':'software')||
       u.origin!=='https://apps.apple.com'||u.username||u.password||
       !u.pathname.startsWith('/'+country+'/')||!new RegExp('/id'+id+'/?$').test(u.pathname)||
       typeof r.price!=='number'||!Number.isFinite(r.price)||r.price<0||r.price>999999||
       !/^[A-Z]{3}$/.test(r.currency||''))return null;
    try{new Intl.NumberFormat('en-US',{style:'currency',currency:r.currency}).format(r.price)}catch(_){return null}
    return {appID:String(id),country,price:r.price,currency:r.currency,checkedAt:now,verified:true};
  }
  async function lookupPrice(id,country,platform='ios'){
    if(!/^\d{8,12}$/.test(String(id))||! /^[a-z]{2}$/.test(country))return null;
    const url=new URL('https://itunes.apple.com/lookup');url.searchParams.set('country',country);
    url.searchParams.set('entity',platform==='mac'?'macSoftware':'software');url.searchParams.set('id',id);
    const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),8500);
    try{const res=await fetch(url.href,{mode:'cors',credentials:'omit',cache:'no-store',signal:ctl.signal,referrerPolicy:'no-referrer'});
      return res.ok?proofFromLookup(await res.json(),id,country,platform):null;
    }catch(_){return null}finally{clearTimeout(timer)}
  }
  const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href=new URL('catalog-ranking-r4r67b.css',scriptURL).href;
  document.head.append(sheet);
  const sha = /^[a-f0-9]{64}$/;
  const appKey = /^\d{8,12}$/;
  const date = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    Number.isFinite(Date.parse(s)) && new Date(s+'T00:00:00Z').toISOString().slice(0,10) === s;
  const fields = ['appID','country','chart','category','periodStart','periodEnd','sha256','rank','publicationApproved'];
  const same = (a,b) => fields.every(k => a[k] === b[k]);
  function parse(raw, id, mode) {
    if (!raw || raw.schemaVersion !== 2 || typeof raw.generation !== 'string' || !sha.test(raw.generation) ||
        !Number.isSafeInteger(raw.total) || raw.total < 1 || !Array.isArray(raw.records) ||
        !raw.records.length || raw.records.length > raw.total ||
        (mode === 'all' && raw.records.length !== raw.total)) return null;
    const records = raw.records;
    if (!records.every(r => r && r.appID === id && r.publicationApproved === true &&
      typeof r.sha256 === 'string' && sha.test(r.sha256) &&
      typeof r.country === 'string' && /^[A-Z]{2}$/.test(r.country) && r.country !== 'WW' &&
      Number.isSafeInteger(r.rank) && r.rank > 0 &&
      ['paid','free','grossing'].includes(r.chart) && typeof r.category === 'string' && r.category.trim() &&
      date(r.periodStart) && date(r.periodEnd) && r.periodStart <= r.periodEnd)) return null;
    if (new Set(records.map(r => r.sha256)).size !== records.length ||
      (mode === 'featured' && new Set(records.map(r => r.country)).size !== records.length)) return null;
    return {generation:raw.generation,total:raw.total,records};
  }
  function allMatches(all, featured) {
    if (!all || all.generation !== featured.generation || all.total !== featured.total) return false;
    const indexed = new Map(all.records.map(r => [r.sha256,r]));
    return featured.records.every(r => indexed.has(r.sha256) && same(r,indexed.get(r.sha256)));
  }

  // Metadata only; at most six concurrent GETs. No persistent cache, no ranking images
  // before an explicit expansion. A missing app manifest is normal.
  const queue = [];
  let active = 0;
  function pump() {
    while (active < 6 && queue.length) {
      const job = queue.shift(); active++;
      Promise.resolve().then(job.run).then(job.resolve,job.reject).finally(() => { active--; pump(); });
    }
  }
  const schedule = run => new Promise((resolve,reject) => {queue.push({run,resolve,reject});pump();});
  async function request(id,mode) {
    return schedule(async () => {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(),6000);
      try {
        const r = await fetch(new URL(id+'/'+mode+'.json',base),{
          cache:'no-store', signal:ctl.signal, credentials:'same-origin', redirect:'error'
        });
        if (!r.ok) return null;
        return parse(await r.json(),id,mode);
      } catch (_) { return null; }
      finally { clearTimeout(timer); }
    });
  }

  const node = (tag,cls,copy) => {
    const n = document.createElement(tag);
    if (cls) n.className=cls;
    if (copy !== undefined) n.textContent=copy;
    return n;
  };
  function strings(locale) {
    return /^ja(?:-|$)/i.test(locale) ? {
      heading:'過去のApp Storeランキング実績 · 出典 AppWinners', rank:n=>n+'位', paid:'有料', free:'無料', grossing:'売上',
      view:'実績画像を見る', hide:'実績画像を閉じる', full:n=>'すべての実績を見る（'+n+'件）',
      loading:'読み込み中…', failure:'全実績を取得できませんでした。再試行してください。',
      original:'原本画像を開く', unavailable:'画像を取得できませんでした。'
    } : {
      heading:'Historical App Store rankings · AppWinners', rank:n=>'#'+n, paid:'Paid', free:'Free', grossing:'Grossing',
      view:'View ranking evidence', hide:'Hide ranking evidence', full:n=>'View all evidence ('+n+')',
      loading:'Loading…', failure:'Could not load all evidence. Please try again.',
      original:'Open original image', unavailable:'Image unavailable.'
    };
  }
  function country(code,locale) {
    try { return new Intl.DisplayNames([locale||'en-US'],{type:'region',fallback:'code'}).of(code)||code; }
    catch (_) {return code;}
  }
  function line(r,s,locale) { return country(r.country,locale)+' '+s.rank(r.rank); }
  const chart = (r,s) => s[r.chart]+' · '+r.category;
  const interval = r => r.periodStart === r.periodEnd ? r.periodEnd : r.periodStart+' – '+r.periodEnd;

  function figure(r,s,locale) {
    const fig = node('figure','r67-figure');
    fig.dataset.r67Sha=r.sha256;
    const caption=node('figcaption','r67-caption');
    caption.append(node('strong','',line(r,s,locale)),node('span','',chart(r,s)),
      node('span','r67-date',interval(r)));
    const link=node('a','r67-original');
    link.href=new URL('images/'+r.sha256+'.png',base).href;
    link.target='_blank';link.rel='noopener noreferrer';
    link.setAttribute('aria-label',s.original+' · '+line(r,s,locale)+' · '+interval(r));
    const img=node('img','r67-image');
    img.alt=s.heading+' · '+line(r,s,locale)+' · '+interval(r);
    img.loading='lazy';img.decoding='async';
    img.addEventListener('error',()=>{
      img.remove();link.append(node('span','r67-img-error',s.unavailable+' '+s.original));
    },{once:true});
    img.src=link.href;
    link.append(img);
    fig.append(caption,link);
    return fig;
  }

  function build(host,m,id,locale,live) {
    const s=strings(locale);
    const title=node('div','r67-heading',s.heading);
    const chips=node('ul','r67-chips');
    for (const r of m.records) {
      const chip=node('li','r67-chip'+(r.rank===1?' r67-first':r.rank<=10?' r67-top10':''));
      chip.dataset.r67Sha=r.sha256;
      chip.title=interval(r);
      chip.append(node('strong','r67-rank',line(r,s,locale)),node('span','r67-context',chart(r,s)));
      chips.append(chip);
    }
    const details=node('details','r67-details');
    const summary=node('summary','r67-summary',s.view+' ('+m.records.length+')');
    const gallery=node('div','r67-gallery');
    details.append(summary,gallery);
    let built=false;
    details.addEventListener('toggle',()=>{
      summary.textContent=details.open?s.hide:s.view+' ('+m.records.length+')';
      if (!details.open || built || !live()) return;
      built=true;
      m.records.forEach(r=>gallery.append(figure(r,s,locale)));
      if (m.total===m.records.length) return;
      const more=node('button','r67-more',s.full(m.total));more.type='button';
      const status=node('span','r67-status');status.setAttribute('role','status');
      const extra=node('div','r67-extra');
      gallery.append(more,status,extra);
      more.addEventListener('click',async()=>{
        if (more.disabled || !live()) return;
        more.disabled=true;status.textContent=s.loading;
        const all=await request(id,'all');
        if (!live()) return;
        if (!allMatches(all,m)) {status.textContent=s.failure;more.disabled=false;return;}
        const seen=new Set(m.records.map(r=>r.sha256));
        all.records.filter(r=>!seen.has(r.sha256)).forEach(r=>extra.append(figure(r,s,locale)));
        status.textContent='';more.hidden=true;
      });
    });
    host.replaceChildren(title,chips,details);
    host.hidden=false;
  }

  // A host is independent per surface. Metadata is shared within this page only.
  const entries=new Map(), mounts=new WeakMap(), manifests=new Map();
  function featured(id){
    if(!manifests.has(id))manifests.set(id,request(id,'featured'));
    return manifests.get(id);
  }
  function hide(host){
    const old=mounts.get(host);if(old){clearTimeout(old.timer);mounts.delete(host);}
    host.hidden=true;host.replaceChildren();
  }
  function mount(host,appId,locale,country,proof){
    if(!host)return;
    const id=String(appId);locale=String(locale||'en-US');
    host.classList.add('r67-ranking');host.dataset.r67App=id;
    if(!appKey.test(id)||!paid(proof,id,country)){hide(host);return;}
    const key=id+'|'+locale+'|'+country;
    let entry=mounts.get(host);
    if(entry?.key!==key){hide(host);entry={key,proof};mounts.set(host,entry);
      const live=()=>mounts.get(host)===entry&&paid(entry.proof,id,country);
      void featured(id).then(m=>{if(m&&live())build(host,m,id,locale,live);});
    }else entry.proof=proof;
    clearTimeout(entry.timer);
    entry.timer=setTimeout(()=>{if(mounts.get(host)===entry&&!paid(entry.proof,id,country))hide(host);},
      Math.max(1,AGE-(Date.now()-proof.checkedAt)));
  }
  function attach(article,appId,locale,country,proof,scope){
    const id=String(appId);if(!appKey.test(id))return;
    const key=String(scope)+'|'+id;
    let host=entries.get(key);
    if(!paid(proof,id,country)){if(host)hide(host);return;}
    if(!host){host=node('section','r67-ranking');host.hidden=true;entries.set(key,host);}
    article.append(host);mount(host,id,locale,country,proof);
  }
  window.TSZ_RANKING_R67B=Object.freeze({attach,mount,hide,paid,proofFromLookup,lookupPrice,parse,allMatches});
})();
