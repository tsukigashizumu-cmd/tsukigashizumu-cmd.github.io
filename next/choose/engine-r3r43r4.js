(async function(){
  'use strict';
  const get=async path=>{const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
  const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==null&&text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
  const $=id=>document.getElementById(id);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  try{
    const [config,catalog]=await Promise.all([get('scenarios-r3r43r4.json'),get('../data/apps.json')]);
    if(config.release!=='R3R43R4'||document.body.dataset.release!=='R3R43R4'||config.schemaVersion!==1||!Array.isArray(config.pairs)||!Array.isArray(catalog.apps))throw Error('schema');
    const apps=new Map(catalog.apps.map(a=>[String(a.id),a]));
    if(!config.publisher||config.publisher.name!==catalog.developerName||String(config.publisher.id)!==String(catalog.developerId))throw Error('publisher mismatch');
    const keys=new Set();
    for(const pair of config.pairs){
      if(!/^[a-z]+$/.test(pair.id)||keys.has(pair.id)||!pair.label||!pair.headline||!pair.intro||!pair.question||!pair.closeHeading||!Array.isArray(pair.options)||pair.options.length!==2||pair.options[0].appId===pair.options[1].appId)throw Error('pair');
      keys.add(pair.id);
      for(const o of pair.options){const a=apps.get(o.appId);if(!/^\d+$/.test(o.appId)||!a||!a.name||!o.heading||!o.quickBenefit||!o.quickResult||!o.quickInvestment||!o.body||!o.pain||!o.belief||!o.consequence||!o.future||!o.identity||!o.example||!o.result||!o.fit||!o.cta||!o.closeCta||!o.detailLabel||!/^[-a-z0-9]*$/.test(o.detailAnchor)||!new RegExp('^\\.\\./assets/appstore-creatives/'+o.appId+'/header-[a-f0-9-]+\\.png$').test(o.image))throw Error('app');const u=new URL(a.appStoreUrl);if(u.origin!=='https://apps.apple.com'||!u.pathname.startsWith('/us/app/')||!u.pathname.endsWith('/id'+o.appId))throw Error('link');const d=o.demo;if(!d||!['budget','discount','return','warranty','wait','bundle'].includes(d.kind)||!['labels','defaults','maxima','steps'].every(k=>Array.isArray(d[k])&&d[k].length===2)||!d.resultLabel||!d.help)throw Error('demo schema');if(!o.evidence||!(o.evidence.rank===null||(Number.isInteger(o.evidence.rank.position)&&o.evidence.rank.position>0&&['Russia','United States'].includes(o.evidence.rank.country)&&/^\d{4}-\d{2}-\d{2}$/.test(o.evidence.rank.date))))throw Error('evidence schema');if(!Array.isArray(o.objections)||o.objections.length!==3||!o.objections.every(v=>typeof v==='string'&&v.trim()))throw Error('objections schema');}
    }
    const pairs=config.pairs;
    const currentIndex=()=>{const q=new URLSearchParams(location.search).get('pair');const i=pairs.findIndex(p=>p.id===q);return i<0?pairs.findIndex(p=>p.id===config.default):i};
    let active=currentIndex();if(active<0)throw Error('default');
    const fields=[], links=[], figures=[], preload=[], tabs=[];
    let mode='calm', imageMs=400, rotateMs=450, perspective=1800, drumAngle=90, easing='ease-in-out';
    const rotaryModes=new Set(['horizontal','vertical','flip','cylinder','belt','belt-inner']);
    let rotary=null, rotating=false, queued=null, turnToken=0;
    const labEnabled=location.hostname==='127.0.0.1'&&new URL(location.href).searchParams.get('qa')==='1';
    // Optional public configuration: no visitor IDs, storage, or event collection.
    // Local preview never tags links. Missing/invalid configuration fails open.
    const priceMode=new URL(location.href).searchParams.get('price')==='store'?'store':'value';
    document.body.dataset.priceMode=priceMode;
    const campaignToken=priceMode==='store'?'tsz-choose-r43r4-store':'tsz-choose-r43r4';
    const campaignIds=new Set(pairs.flatMap(p=>p.options.map(o=>o.appId)));
    let campaign=null;
    function storeURL(raw){
      if(!campaign)return raw;
      try{const u=new URL(raw);const id=u.pathname.match(/\/id(\d+)$/)?.[1];
        if(u.origin!=='https://apps.apple.com'||!u.pathname.startsWith('/us/app/')||!campaignIds.has(id))return raw;
        u.searchParams.set('pt',campaign.pt);u.searchParams.set('ct',campaignToken);u.searchParams.set('mt',campaign.mt);return u.href;
      }catch{return raw;}
    }
    function applyCampaign(){
      for(const {el,urls} of links)el.setAttribute('href',storeURL(urls[active]));
      // Also covers static fallback anchors before the detailed cards are replaced.
      for(const a of document.querySelectorAll('a[href^="https://apps.apple.com/"]'))a.setAttribute('href',storeURL(a.getAttribute('href')));
    }
    if(location.hostname!=='127.0.0.1'&&location.hostname!=='localhost'&&!labEnabled){
      const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),1800);
      fetch('../data/choose-campaigns.json',{cache:'no-store',credentials:'omit',signal:controller.signal})
        .then(r=>r.ok?r.json():null).then(c=>{
          if(controller.signal.aborted||!c||c.schemaVersion!==1||typeof c.pt!=='string'||!/^\d{1,20}$/.test(c.pt)||typeof c.mt!=='string'||!/^\d{1,3}$/.test(c.mt)||Object.keys(c).sort().join(',')!=='mt,pt,schemaVersion')return;
          campaign=c;applyCampaign();document.body.dataset.campaign='configured';
        }).catch(()=>{}).finally(()=>clearTimeout(timer));
    }
    document.body.dataset.campaign='direct';
    // Public Apple Lookup: only app IDs and US country, no customer inputs or IDs.
    // One attempt per app per page; asynchronous and independent of navigation.
    const proofData=new Map(), proofRequested=new Set();
    function safeScreenshot(raw){
      if(typeof raw!=='string')return null;
      try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&u.hostname.endsWith('.mzstatic.com')?u.href:null;}catch{return null;}
    }
    function readProof(id,data){
      const rows=Array.isArray(data?.results)?data.results.filter(x=>String(x?.trackId)===id):[];
      if(rows.length!==1)return null;
      const a=rows[0];if(String(a.artistId)!==String(config.publisher.id)||a.currency!=='USD'||a.kind!=='software')return null;
      // Preserve Apple order; keep iPhone and iPad separate (iPad is fallback only).
      const clean=raw=>[...new Set((Array.isArray(raw)?raw:[]).map(safeScreenshot).filter(Boolean))].slice(0,10);
      const phone=clean(a.screenshotUrls),tablet=clean(a.ipadScreenshotUrls);
      const screenshots=phone.length?phone:tablet,device=phone.length?'iPhone':'iPad';
      const price=typeof a.price==='number'&&Number.isFinite(a.price)&&a.price>=0&&a.price<=9999.99?'US '+new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(a.price):null;
      return {screenshots,device,price};
    }
    const dialog=$('portrait-dialog');let portrait=null,portraitOpener=null,portraitEpoch=0;
    function renderPortrait(){
      if(!portrait)return;const {id,data,index}=portrait,epoch=++portraitEpoch;
      $('portrait-title').textContent=apps.get(id).name+' · '+data.device;
      $('portrait-count').textContent=(index+1)+' / '+data.screenshots.length;
      const focused=document.activeElement; $('portrait-prev').disabled=index===0;$('portrait-next').disabled=index===data.screenshots.length-1; if(focused===$('portrait-prev')&&focused.disabled)$('portrait-next').focus();if(focused===$('portrait-next')&&focused.disabled)$('portrait-prev').focus();
      $('portrait-details').href='../apps/'+id+'/?language=en-US&storefront=us#screens';
      const prior=$('portrait-image'),img=make('img');img.id='portrait-image';img.alt=apps.get(id).name+' — '+data.device+' App Store screenshot '+(index+1);img.referrerPolicy='no-referrer';
      prior.replaceWith(img);$('portrait-error').hidden=true;
      img.addEventListener('error',()=>{if(epoch===portraitEpoch&&dialog.open){img.hidden=true;$('portrait-error').hidden=false;}},{once:true});img.src=data.screenshots[index];
    }
    function stepPortrait(delta){if(!portrait||!dialog.open)return;const i=portrait.index+delta;if(i<0||i>=portrait.data.screenshots.length)return;portrait.index=i;renderPortrait();}
    $('portrait-prev').addEventListener('click',()=>stepPortrait(-1));$('portrait-next').addEventListener('click',()=>stepPortrait(1));
    $('portrait-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{if(dialog.open)return;portraitEpoch++;portrait=null;$('portrait-image').removeAttribute('src');if(portraitOpener?.isConnected)portraitOpener.focus({preventScroll:true});portraitOpener=null;});
    document.addEventListener('keydown',e=>{if(dialog.open&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();stepPortrait(e.key==='ArrowLeft'?-1:1);}});
    for(const link of document.querySelectorAll('.instant-proof'))link.addEventListener('click',e=>{
      if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||typeof dialog.showModal!=='function')return;
      const id=link.dataset.appId,data=proofData.get(id);if(!data?.screenshots.length||link.querySelector('img').hidden)return;
      e.preventDefault();portrait={id,data,index:0};portraitOpener=link;dialog.showModal();renderPortrait();$('portrait-close').focus();
    });
    function showProof(index){
      for(let side=0;side<2;side++){
        const o=pairs[index].options[side],id=o.appId,card=$('instant-grid').children[side];
        const link=card.querySelector('.instant-proof'),price=card.querySelector('.instant-price'),img=link.querySelector('img'),label=link.querySelector('.instant-proof-label');
        link.href='../apps/'+id+'/?language=en-US&storefront=us#screens';link.dataset.appId=id;
        link.setAttribute('aria-label','View App Store screenshots for '+apps.get(id).name);
        const data=proofData.get(id);price.textContent=priceMode==='store'?'Price in App Store':(data?.price||'Check price in store');
        const source=data?.screenshots[0]||'';
        if(img.dataset.appId===id&&img.dataset.source===source)continue;
        const fresh=make('img',null,'instant-proof-image');fresh.dataset.appId=id;fresh.dataset.source=source;fresh.hidden=true;fresh.decoding='async';fresh.referrerPolicy='no-referrer';fresh.alt='';img.replaceWith(fresh);label.textContent='Screenshots';label.hidden=false;link.dataset.ready='false';
        if(!source)continue;
        fresh.alt=apps.get(id).name+' — '+data.device+' App Store screenshot 1';
        fresh.addEventListener('load',()=>{if(fresh.isConnected&&fresh.dataset.appId===id&&fresh.naturalWidth>0){fresh.hidden=false;label.hidden=true;link.dataset.ready='true';}},{once:true});
        fresh.addEventListener('error',()=>{if(fresh.isConnected){fresh.hidden=true;label.textContent='Screenshots';label.hidden=false;link.dataset.ready='false';}},{once:true});fresh.src=source;
      }
    }
    function requestProof(index){
      showProof(index);
      for(const o of pairs[index].options){
        const id=o.appId;if(proofRequested.has(id))continue;proofRequested.add(id);
        const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3000);
        fetch('https://itunes.apple.com/lookup?country=us&entity=software&id='+id,{signal:controller.signal,cache:'no-store',credentials:'omit',mode:'cors',referrerPolicy:'no-referrer'})
          .then(r=>r.ok?r.json():null).then(data=>{if(controller.signal.aborted)return;const proof=readProof(id,data);if(proof){proofData.set(id,proof);showProof(active);}}).catch(()=>{}).finally(()=>clearTimeout(timer));
      }
    }
    if(labEnabled)mode='belt-inner';
    document.body.dataset.motion=mode;
    document.body.style.setProperty('--image-duration',imageMs+'ms');
    const indicator=make('span',null,'motion-indicator');indicator.setAttribute('aria-hidden','true');
    function moveIndicator(){
      const a=tabs[active];if(!a||!a.isConnected)return;
      const r=a.getBoundingClientRect(), n=$('pair-nav').getBoundingClientRect();
      indicator.style.width=Math.max(0,r.width-2)+'px';
      indicator.style.height=Math.max(0,r.height-2)+'px';
      indicator.style.transform=`translate(${r.left-n.left}px, ${r.top-n.top}px)`;
    }
    function setMode(next){
      stopRotary();cancelTextMotion();paintImages(active,false);mode=next;document.body.dataset.motion=mode;moveIndicator();scheduleQA();
    }
    function setupLab(){
      if(!labEnabled)return;
      const panel=make('section',null,'motion-lab');panel.setAttribute('aria-label','Local preview motion laboratory');
      const title=make('p','LOCAL PREVIEW · MOTION LAB','lab-title');
      const label=make('label','Motion style');label.htmlFor='motion-mode';
      const select=make('select');select.id='motion-mode';
      for(const [v,t] of [['still','Still — no animation'],['calm','Calm — tab indicator only'],['soft','Soft — tab + images'],['cinematic','Cinematic — text + images'],['horizontal','Horizontal — 3-face prism'],['vertical','Vertical — 3-face drum'],['flip','Card flip — two cards'],['cylinder','Cylinder — adjustable drum arc'],['belt','Belt — two cards slide together'],['belt-inner','Belt inner — fixed card frames']]){const o=make('option',t);o.value=v;select.append(o)}
      select.value=mode;select.addEventListener('change',()=>setMode(select.value));
      const rangeLabel=make('label','Image fade');rangeLabel.htmlFor='motion-duration';
      const range=make('input');range.type='range';range.id='motion-duration';range.min='100';range.max='1000';range.step='50';range.value=String(imageMs);
      const out=make('output',imageMs+' ms');out.htmlFor='motion-duration';
      range.addEventListener('input',()=>{paintImages(active,false);imageMs=Number(range.value);document.body.style.setProperty('--image-duration',imageMs+'ms');out.textContent=imageMs+' ms';scheduleQA()});
      const controls=make('div',null,'lab-controls');controls.append(label,select,rangeLabel,range,out);const rotaryControls=make('div',null,'lab-controls rotary-controls');
      function slider(id,title,min,max,step,value,unit,change){
        const l=make('label',title);l.htmlFor=id;const r=make('input');r.type='range';r.id=id;r.min=min;r.max=max;r.step=step;r.value=value;const o=make('output',value+unit);o.htmlFor=id;
        r.addEventListener('input',()=>{stopRotary();change(Number(r.value));o.textContent=r.value+unit;scheduleQA()});rotaryControls.append(l,r,o);
      }
      slider('rotate-duration','Travel / rotation',250,1200,50,rotateMs,' ms',v=>rotateMs=v);
      slider('rotate-perspective','Perspective',900,3000,100,perspective,' px',v=>perspective=v);
      slider('rotate-angle','Cylinder arc',60,120,5,drumAngle,'°',v=>drumAngle=v);
      const easeLabel=make('label','Easing');easeLabel.htmlFor='rotate-easing';const ease=make('select');ease.id='rotate-easing';for(const v of ['ease-in-out','ease-out','linear','cubic-bezier(.2,.75,.25,1)']){const o=make('option',v);o.value=v;ease.append(o)}ease.addEventListener('change',()=>{stopRotary();easing=ease.value});rotaryControls.append(easeLabel,ease);
      panel.append(title,controls,rotaryControls,make('p','Belt slides two complete cards; Belt inner keeps their outer frames fixed and slides the content. Both use the travel time and easing controls, with no fading or perspective. Perspective and arc apply only to rotary modes. Reduced motion overrides all modes.','lab-note'));
      $('instant-choice').after(panel);
    }
    // One live text node per field. Invisible measuring probes exist only during layout.
    function fill(el,values,group){
      const node=document.createTextNode(values[active]);el.replaceChildren(node);el.classList.add('stage-text');
      fields.push({el,node,values,group});return el;
    }
    function field(tag,values,cls,group){return fill(make(tag,null,cls),values,group||cls||tag)}
    function measure(){
      const probes=[],maxima=new Map();
      for(const f of fields){f.el.style.minHeight='';}
      for(const f of fields){
        const width=f.el.getBoundingClientRect().width;if(width<=0)throw Error('zero text width: '+f.group);
        for(const value of f.values){
          const clone=f.el.cloneNode(false);clone.removeAttribute('id');clone.textContent=value;clone.setAttribute('aria-hidden','true');
          Object.assign(clone.style,{position:'absolute',visibility:'hidden',pointerEvents:'none',width:width+'px',height:'auto',minHeight:'0',maxHeight:'none',margin:'0',left:'0',top:'0',alignSelf:'auto',flex:'none'});
          probes.push({clone,parent:f.el.parentElement,group:f.group});
        }
      }
      for(const q of probes)q.parent.append(q.clone);
      for(const q of probes)maxima.set(q.group,Math.max(maxima.get(q.group)||0,q.clone.getBoundingClientRect().height));
      for(const q of probes)q.clone.remove();
      for(const f of fields)f.el.style.minHeight=Math.ceil(maxima.get(f.group))+'px';
    }
    function action(opts,group){
      const el=make('a',null,'primary');
      const label=field('span',opts.map(o=>group==='closing-cta'?o.closeCta:o.cta),'stage-cta-label',group);
      el.append(label,make('span','Check price on the App Store','stage-caption'));
      const urls=opts.map(o=>apps.get(o.appId).appStoreUrl);el.href=urls[active];links.push({el,urls});return el;
    }
    function figure(opts){
      const fig=make('figure',null,'stage-figure');
      const layers=opts.map((o,i)=>{
        const layer=make('div',null,'stage-image');const img=make('img');
        img.alt=apps.get(o.appId).name+' — promotional illustration, not an app screenshot';img.decoding='async';img.loading='eager';
        layer.append(img);layer.classList.toggle('is-base',i===active);layer.setAttribute('aria-hidden',String(i!==active));
        const ready=new Promise(resolve=>{
          let finished=false,timer;
          const done=ok=>{if(finished)return;finished=true;clearTimeout(timer);if(!ok){layer.replaceChildren(make('p','Product preview could not load.','image-error'));document.body.dataset.imageError='true'}resolve(ok)};
          img.addEventListener('error',()=>done(false),{once:true});
          timer=setTimeout(()=>done(false),15000);
          img.src=o.image;
          if(img.decode)img.decode().then(()=>done(img.naturalWidth>0),()=>done(false));
          else if(img.complete)done(img.naturalWidth>0);
          else img.addEventListener('load',()=>done(img.naturalWidth>0),{once:true});
        });
        preload.push(ready);return layer;
      });
      fig.append(...layers);figures.push({layers,timer:0});return fig;
    }
    // R3R43R4: local-only interactive illustrations. No network/storage in input handlers.
    const demoState=new Map(), demoPanels=[];
    const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
    const percent=new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
    function demoValue(spec,inputs){
      const values=inputs.map((input,i)=>{
        const n=Number(input.value),step=Number(spec.steps[i]);
        return input.value.trim()!==''&&Number.isFinite(n)&&n>=0&&n<=spec.maxima[i]&&Math.abs(n/step-Math.round(n/step))<0.00001?n:NaN;
      });
      if(values.some(n=>!Number.isFinite(n))||(spec.kind==='discount'&&values[0]<=0))return '—';
      const [a,b]=values, cents=Math.round(a*100)-Math.round(b*100);
      switch(spec.kind){
        case 'budget':case 'wait':case 'bundle':return usd.format(cents/100);
        case 'discount':return percent.format(Math.max(0,(a-b)/a*100))+'%';
        case 'return':return String(a-b)+' days';
        case 'warranty':return String(a-b)+' months';
        default:return '—';
      }
    }
    function updateDemo(panel,index,save=false){
      const option=pairs[index].options[panel.side],spec=option.demo;
      if(save)demoState.set(option.appId,panel.inputs.map(x=>x.value));
      const result=demoValue(spec,panel.inputs);
      panel.output.textContent=result;
      panel.feedback.textContent=result==='—'?'Enter valid numbers.':'Calculated locally.';
    }
    function renderDemos(index){
      for(const panel of demoPanels){
        const o=pairs[index].options[panel.side],spec=o.demo;
        const values=demoState.get(o.appId)||spec.defaults.map(String);
        panel.inputs.forEach((input,i)=>{input.min='0';input.max=String(spec.maxima[i]);input.step=spec.steps[i];input.value=values[i];});
        updateDemo(panel,index);
      }
    }
    function setupDemos(){
      for(let side=0;side<2;side++){
        const opts=pairs.map(p=>p.options[side]),specs=opts.map(o=>o.demo);
        const card=make('article',null,'try-card');
        const title=field('h3',opts.map(o=>apps.get(o.appId).name),'try-name','try-name');
        const help=field('p',specs.map(s=>s.help),'try-help','try-help');
        const controls=make('div',null,'try-fields'),inputs=[];
        for(let i=0;i<2;i++){
          const item=make('div',null,'try-input');
          const label=field('label',specs.map(s=>s.labels[i]),'try-label','try-label-'+i);
          const input=make('input');input.type='number';input.inputMode='decimal';input.id='try-'+side+'-'+i;label.htmlFor=input.id;input.autocomplete='off';
          item.append(label,input);controls.append(item);inputs.push(input);
        }
        const result=make('div',null,'try-result');
        const resultLabel=field('p',specs.map(s=>s.resultLabel),'try-result-label','try-result-label');
        const output=make('output','—','try-number');output.setAttribute('aria-live','polite');output.setAttribute('aria-atomic','true');output.setAttribute('for',inputs.map(x=>x.id).join(' '));
        const feedback=make('p','Calculated locally.','try-feedback');
        const reset=make('button','Reset example','try-reset');reset.type='button';
        result.append(resultLabel,output,feedback);card.append(title,help,controls,result,reset);$('try-panels').append(card);
        const panel={side,inputs,output,feedback};demoPanels.push(panel);
        inputs.forEach(input=>input.addEventListener('input',()=>updateDemo(panel,active,true)));
        reset.addEventListener('click',()=>{const o=pairs[active].options[side];demoState.delete(o.appId);inputs.forEach((x,i)=>x.value=String(o.demo.defaults[i]));updateDemo(panel,active);});
      }
      $('try-section').hidden=false;
    }
    const products=document.createDocumentFragment(), closing=document.createDocumentFragment();
    for(let side=0;side<2;side++){
      const opts=pairs.map(p=>p.options[side]), vals=k=>opts.map(o=>o[k]);
      const el=make('article',null,'product');const ex=make('div',null,'example');
      ex.append(make('span','ILLUSTRATIVE EXAMPLE'),field('p',vals('example'),'example-copy'),field('strong',vals('result'),'example-result'));
      const detail=field('a',vals('detailLabel'),'details','detail-label'),urls=opts.map(o=>'../apps/'+o.appId+'/'+(o.detailAnchor?'#'+o.detailAnchor:''));detail.href=urls[active];links.push({el:detail,urls});
      el.append(field('h2',vals('heading')),field('p',vals('pain'),'pain'),field('p',opts.map(o=>o.belief+' '+o.consequence),'reframe'),field('p',opts.map(o=>o.future+' '+o.identity),'future'),figure(opts),ex,field('p',vals('body'),'benefit'),field('p',vals('fit'),'fit'),field('h3',opts.map(o=>apps.get(o.appId).name)),action(opts,'card-cta'),detail);
      products.append(el);closing.append(action(opts,'closing-cta'));
    }
    // Decode all six images before enabling tabs. Leave static fallback visible meanwhile.
    const outcomes=await Promise.all(preload);document.body.dataset.preloaded=String(outcomes.filter(Boolean).length);
    // Re-read URL in case it changed during preload.
    const initial=currentIndex();
    
    fill($('close-title'),pairs.map(p=>p.closeHeading),'close-title');
    for(let side=0;side<2;side++){
      const opts=pairs.map(p=>p.options[side]);const card=$('instant-grid').children[side];
      fill(card.querySelector('.instant-heading'),opts.map(o=>o.heading),'instant-heading');
      fill(card.querySelector('.instant-name'),opts.map(o=>apps.get(o.appId).name),'instant-name');
      fill(card.querySelector('.instant-benefit'),opts.map(o=>o.quickBenefit),'instant-benefit');
      fill(card.querySelector('.instant-result'),opts.map(o=>o.quickResult),'instant-result');
      fill(card.querySelector('.instant-example-label'),opts.map(o=>o.example),'instant-example-label');
      fill(card.querySelector('.instant-limit'),opts.map(o=>o.fit),'instant-limit');
      const el=card.querySelector('.instant-store');const urls=opts.map(o=>apps.get(o.appId).appStoreUrl);links.push({el,urls});
    }
    setupDemos();
    function setupProof(){
      $('proof-publisher-name').textContent=config.publisher.name;
      for(let side=0;side<2;side++){
        const opts=pairs.map(p=>p.options[side]);
        const card=make('article',null,'proof-card');
        const title=field('h3',opts.map(o=>apps.get(o.appId).name),'proof-name','proof-name');
        const gallery=make('a','View app screenshots','proof-gallery');
        const galleryUrls=opts.map(o=>'../apps/'+o.appId+'/?language=en-US&storefront=us#screens');
        const rankCopy=field('p',opts.map(o=>{const r=o.evidence.rank;return r?`#${r.position} · ${r.country} · Paid Shopping · ${r.date}`:'Explore the features and limitations of this app.'}),'proof-record','proof-record');
        const source=field('a',opts.map(o=>o.evidence.rank?'View archived AppWinners record':'Read full app details'),'proof-source','proof-source');
        const sourceUrls=opts.map(o=>o.evidence.rank?'../apps/'+o.appId+'/#rankdock-achievement':'../apps/'+o.appId+'/');
        const official=make('a','Check price, compatibility & privacy on the App Store','proof-official');
        for(const [el,urls] of [[gallery,galleryUrls],[source,sourceUrls],[official,opts.map(o=>apps.get(o.appId).appStoreUrl)]]){el.href=urls[active];links.push({el,urls});}
        card.append(title,gallery,rankCopy,source,official);$('proof-panels').append(card);
      }
      $('proof-section').hidden=false;
    }
    setupProof();
    function setupObjections(){
      const questions=['How do I start?','Why not use a free tool?','Is this right for me?'];
      for(let side=0;side<2;side++){
        const opts=pairs.map(p=>p.options[side]);
        const card=make('article',null,'objection-card');
        card.append(field('h3',opts.map(o=>apps.get(o.appId).name),'objection-name','objection-name'));
        questions.forEach((q,i)=>{
          const row=make('div',null,'objection-row');
          row.append(make('h4',q,'objection-question'),field('p',opts.map(o=>o.objections[i]),'objection-answer','objection-answer-'+i));card.append(row);
        });
        $('objection-panels').append(card);
      }
      $('objection-section').hidden=false;
    }
    setupObjections();
    function setFields(index){$('decision-question').textContent=pairs[index].question;renderDemos(index);for(let side=0;side<2;side++)$('instant-grid').children[side].querySelector('.instant-store').setAttribute('aria-label','View '+apps.get(pairs[index].options[side].appId).name+' on the App Store');for(const f of fields)if(f.node.data!==f.values[index])f.node.data=f.values[index];for(const {el,urls} of links){const url=storeURL(urls[index]);if(el.getAttribute('href')!==url)el.setAttribute('href',url);}}
    // One live text node; outgoing glyphs are a separate paint-only layer.
    const textMotion=new Map();
    const ghostRoot=make('div',null,'stage-ghost-root');
    ghostRoot.setAttribute('aria-hidden','true');ghostRoot.inert=true;
    document.body.append(ghostRoot);
    const paintProperties=['font-family','font-size','font-weight','font-style','font-stretch','font-variant','font-feature-settings','font-kerning','font-optical-sizing','line-height','letter-spacing','word-spacing','text-align','text-transform','text-indent','text-decoration','text-shadow','color','white-space','overflow-wrap','word-break','hyphens','direction','writing-mode','display','align-items','justify-content','flex-direction','padding-top','padding-right','padding-bottom','padding-left'];
    function cancelTextMotion(){
      for(const [f,m] of textMotion){m.out.onfinish=null;m.out.cancel();m.incoming.cancel();f.ghost.hidden=true;f.ghost.textContent='';}
      textMotion.clear();
    }
    function prepareText(changed){
      cancelTextMotion();
      if(mode!=='cinematic'||reduce.matches||typeof Element.prototype.animate!=='function')return [];
      const snapshots=changed.map(f=>{const r=f.el.getBoundingClientRect(),c=getComputedStyle(f.el);return {f,r,old:f.node.data,styles:paintProperties.map(k=>[k,c.getPropertyValue(k)])};});
      for(const {f,r,old,styles} of snapshots){
        if(!f.ghost){f.ghost=make('div',null,'stage-ghost');f.ghost.hidden=true;ghostRoot.append(f.ghost);}
        const g=f.ghost;
        for(const [k,v] of styles)g.style.setProperty(k,v);
        Object.assign(g.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
        g.textContent=old;g.hidden=false;
      }
      return snapshots.map(s=>s.f);
    }
    function animateText(changed){
      const options={duration:280,easing:'ease-in-out',fill:'both'};
      for(const f of changed){
        const out=f.ghost.animate([{opacity:1},{opacity:0}],options);
        const incoming=f.el.animate([{opacity:0},{opacity:1}],options);
        const m={out,incoming};textMotion.set(f,m);
        out.onfinish=()=>{if(textMotion.get(f)!==m)return;f.ghost.hidden=true;f.ghost.textContent='';out.cancel();incoming.cancel();textMotion.delete(f);};
      }
    }
    // Settle if the viewport moves, so old glyphs cannot drift over other fields.
    addEventListener('scroll',cancelTextMotion,{passive:true});
    addEventListener('resize',cancelTextMotion,{passive:true});
    function paintImages(index,animate){
      for(const fig of figures){const {layers}=fig;clearTimeout(fig.timer);
        const finish=()=>{layers.forEach((l,i)=>{l.classList.remove('is-incoming');l.classList.toggle('is-base',i===index);l.setAttribute('aria-hidden',String(i!==index))})};
        if(!animate||reduce.matches||index===active){finish();continue;}
        // Keep an opaque image beneath the incoming one. On rapid clicks, settle
        // the previous target first; never fade the background or the entire card.
        layers.forEach((l,i)=>{l.classList.remove('is-incoming');l.classList.toggle('is-base',i===active);l.setAttribute('aria-hidden',String(i!==index))});
        layers[index].classList.add('is-incoming');fig.timer=setTimeout(finish,imageMs+30);
      }
    }
    // Rotary display is a paint-only stage with three prebuilt scenes. The
    // canonical cards remain in flow and own all accessible links and text.
    function buildRotary(){
      if(!labEnabled)return;
      const root=make('div',null,'rotary-root');root.hidden=true;root.inert=true;root.setAttribute('aria-hidden','true');
      const source=$('products'), cards=[...source.children];
      const tracks=[];
      function track(side){
        const scene=make('div',null,'rotary-scene'),rotor=make('div',null,'rotary-rotor');scene.append(rotor);root.append(scene);
        const faces=pairs.map((pair,i)=>{
          const face=make('div',null,'rotary-face');
          for(const [k,card] of cards.entries()){
            if(side!==null&&k!==side)continue;
            const clone=card.cloneNode(true);
            const original=[...card.querySelectorAll('.stage-text')], copy=[...clone.querySelectorAll('.stage-text')];
            original.forEach((el,n)=>{copy[n].textContent=fields.find(f=>f.el===el).values[i]});
            const layers=[...clone.querySelectorAll('.stage-image')];layers.forEach((l,n)=>{if(n!==i)l.remove();else{l.classList.add('is-base');l.classList.remove('is-incoming');l.removeAttribute('aria-hidden');}});
            clone.querySelectorAll('a').forEach(a=>{a.removeAttribute('href');a.tabIndex=-1});face.append(clone);
          }
          rotor.append(face);return face;
        });
        const t={scene,rotor,faces,side};tracks.push(t);return t;
      }
      track(null);track(0);track(1);source.append(root);rotary={root,tracks,cards};document.body.dataset.rotaryFaces=String(tracks.reduce((n,t)=>n+t.faces.length,0));
    }
    function syncRotary(){
      if(!rotary)return;
      for(const t of rotary.tracks)for(const face of t.faces){
        [...face.children].forEach((card,j)=>{const src=rotary.cards[t.side===null?j:t.side];const orig=[...src.querySelectorAll('.stage-text')];[...card.querySelectorAll('.stage-text')].forEach((el,n)=>{el.style.minHeight=orig[n].style.minHeight});});
      }
    }
    function stopRotary(){
      turnToken++;queued=null;rotating=false;
      if(!rotary)return;
      rotary.tracks.forEach(t=>t.rotor.getAnimations().forEach(a=>a.cancel()));
      rotary.root.hidden=true;$('products').classList.remove('rotary-running','belt-inner-running');rotary.cards.forEach(c=>c.inert=false);$('closing-actions').inert=false;$('try-section').inert=false;$('proof-section').inert=false;document.body.dataset.rotating='false';
    }
    function rotateTo(from,to){
      if($('detail-content').classList.contains('is-collapsed')||!rotary||reduce.matches||!rotaryModes.has(mode)||typeof Element.prototype.animate!=='function')return false;
      const token=++turnToken;rotating=true;document.body.dataset.rotating='true';
      const {root,tracks,cards}=rotary,host=$('products').getBoundingClientRect();
      const belt=mode==='belt'||mode==='belt-inner',perCard=mode==='flip'||mode==='belt-inner',axis=mode==='vertical'||mode==='cylinder'?'X':'Y',angle=mode==='cylinder'?drumAngle:perCard?180:120;
      const direction=(to-from+3)%3===1?1:-1;
      const animations=[];root.hidden=false;root.dataset.travel=belt?'belt':'rotary';
      for(const t of tracks){
        const enabled=perCard?t.side!==null:t.side===null;t.scene.hidden=!enabled;if(!enabled)continue;
        const r=t.side===null?host:cards[t.side].getBoundingClientRect();
        Object.assign(t.scene.style,{left:(r.left-host.left)+'px',top:(r.top-host.top)+'px',width:r.width+'px',height:r.height+'px',perspective:Math.max(perspective,Math.max(r.width,r.height)*1.3)+'px'});
        if(belt){
          t.scene.style.perspective='none';
          for(let i=0;i<t.faces.length;i++){const f=t.faces[i];f.hidden=i!==from&&i!==to;f.style.transform=`translateX(${i===to?direction*100:0}%)`;}
          t.rotor.style.transform='translateX(0%)';
          animations.push(t.rotor.animate([{transform:'translateX(0%)'},{transform:`translateX(${-direction*100}%)`}],{duration:rotateMs,easing,fill:'both'}));
          continue;
        }
        const radius=angle===180?0:(axis==='X'?r.height:r.width)/2/Math.tan(angle*Math.PI/360);
        const third=3-from-to;
        for(let i=0;i<t.faces.length;i++){
          const f=t.faces[i];f.hidden=i===third&&(perCard||mode==='cylinder');
          const a=i===from?0:i===to?direction*angle:-direction*angle;
          f.style.transform=`rotate${axis}(${a}deg) translateZ(${radius}px)`;
        }
        const pose=a=>`translateZ(${-radius}px) rotate${axis}(${a}deg)`;
        t.rotor.style.transform=pose(0);
        animations.push(t.rotor.animate([{transform:pose(0)},{transform:pose(-direction*angle)}],{duration:rotateMs,easing,fill:'both'}));
      }
      $('products').classList.add('rotary-running');if(mode==='belt-inner')$('products').classList.add('belt-inner-running');cards.forEach(c=>c.inert=true);$('closing-actions').inert=true;$('try-section').inert=true;$('proof-section').inert=true;
      Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
        if(token!==turnToken)return;
        const next=queued;stopRotary();scheduleQA();if(next&&next.index!==active)choose(next.index,next.push);
      });return true;
    }
    function choose(index,push){
      if(rotating){queued={index,push};return;}
      if(index===active)return;
      const previous=active;
      if(push){const url=new URL(location.href);url.searchParams.set('pair',pairs[index].id);url.searchParams.set('r','R3R43R4');history.pushState(null,'',url);}
      const changed=prepareText(fields.filter(f=>!f.el.closest('#instant-choice,#try-section,#proof-section,#objection-section,.is-collapsed')&&f.values[index]!==f.node.data));
      setFields(index);paintImages(index,mode==='soft'||mode==='cinematic');active=index;requestProof(active);animateText(changed);rotateTo(previous,index);
      tabs.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
      document.body.dataset.pair=pairs[active].id;moveIndicator();scheduleQA();
    }
    const nav=document.createDocumentFragment();
    pairs.forEach((p,i)=>{const a=make('a',p.label);const u=new URL(location.href);u.searchParams.set('pair',p.id);u.searchParams.set('r','R3R43R4');a.href=u.href;
      a.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();choose(i,true)});tabs.push(a);nav.append(a);});
    active=initial<0?active:initial;setFields(active);paintImages(active,false);
    $('products').replaceChildren(products);$('closing-actions').replaceChildren(closing);$('pair-nav').replaceChildren(nav,indicator);$('pair-nav').hidden=false;setupLab();
    measure();buildRotary();syncRotary();
    const detail=$('detail-content'),detailToggle=$('detail-toggle');
    function setDetail(open){stopRotary();cancelTextMotion();detail.classList.toggle('is-collapsed',!open);detail.inert=!open;detailToggle.setAttribute('aria-expanded',String(open));detailToggle.querySelector('span').textContent=open?'⌃':'⌄';qaBaselines.clear();scheduleQA();}
    detailToggle.hidden=false;detail.classList.add('is-collapsed');detail.inert=true;detailToggle.setAttribute('aria-expanded','false');
    detailToggle.addEventListener('click',()=>setDetail(detailToggle.getAttribute('aria-expanded')!=='true'));

    let resizeFrame=0;const relayout=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{stopRotary();cancelTextMotion();measure();syncRotary();moveIndicator();scheduleQA()})};
    addEventListener('resize',relayout);if(document.fonts?.status==='loading')document.fonts.ready.then(relayout);
    let lastWidth=$('products').getBoundingClientRect().width;
    if('ResizeObserver' in window)new ResizeObserver(()=>{const w=$('products').getBoundingClientRect().width;if(Math.abs(w-lastWidth)>.1){lastWidth=w;relayout()}}).observe($('products'));

    tabs[active].setAttribute('aria-current','page');moveIndicator();document.body.dataset.pair=pairs[active].id;document.body.dataset.rendered='R3R43R4';requestProof(active);
    const qaEnabled=location.hostname==='127.0.0.1'&&new URL(location.href).searchParams.get('qa')==='1';
    let qaTimer=0;const qaBaselines=new Map();
    function scheduleQA(){if(!qaEnabled)return;clearTimeout(qaTimer);qaTimer=setTimeout(recordQA,Math.max(380,imageMs+100,rotaryModes.has(mode)?rotateMs+100:0))}
    function recordQA(){
      if($('detail-content').classList.contains('is-collapsed')){document.body.dataset.previewQA='DETAILS_COLLAPSED';return;}
      const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y+scrollY,r.width,r.height].map(x=>Math.round(x*100)/100)};
      const nodes=[...document.querySelectorAll('h1,#intro,#decision-question,nav,#instant-choice,.instant-card,.instant-card > *,.product,.product > *, .example > *, .primary .stage-cta-label,.primary .stage-caption,.closing,.closing-actions,.closing-actions > *,#try-section,.try-card,.try-card > *,.try-input,.try-label,#proof-section,.proof-card,.proof-card > *,#objection-section,.objection-card,.objection-row,.objection-answer,footer')].filter(e=>!e.closest('.rotary-root'));
      const geometry=nodes.map(rect),key=innerWidth+':'+$('products').clientWidth;const base=qaBaselines.get(key)||geometry;qaBaselines.set(key,base);
      const maxDelta=Math.max(0,...geometry.flatMap((r,i)=>r.map((v,j)=>Math.abs(v-base[i][j]))));
      const images=[...document.querySelectorAll('.stage-figure')].filter(e=>!e.closest('.rotary-root')).map(f=>{const img=f.querySelector('.is-base img'),r=rect(f);return {frame:r,image:img?rect(img):null,natural:img?[img.naturalWidth,img.naturalHeight]:null,visible:!!img&&img.complete&&img.naturalWidth>0&&r[3]>0&&img.getBoundingClientRect().height>0&&getComputedStyle(img).visibility==='visible'}});
      const starts=[...document.querySelectorAll('.example-result')].filter(e=>!e.closest('.rotary-root')).map(e=>{const r=document.createRange();r.setStart(e.firstChild,0);r.setEnd(e.firstChild,1);return Math.round((r.getBoundingClientRect().left-e.getBoundingClientRect().left)*100)/100});
      const buttons=[...document.querySelectorAll('.primary')].filter(e=>!e.closest('.rotary-root')).map(e=>{const a=e.querySelector('.stage-cta-label'),c=e.querySelector('.stage-caption');return {height:rect(e)[3],labelHeight:rect(a)[3],gap:Math.round((c.getBoundingClientRect().top-a.getBoundingClientRect().bottom)*100)/100}});
      const ok=images.length===2&&images.every(i=>i.visible)&&maxDelta<=1&&starts.every(x=>Math.abs(x)<=1)&&buttons.every(x=>x.gap>=0&&x.gap<=5)&&fields.every(f=>f.el.childNodes.length===1&&f.el.firstChild===f.node);
      const report={release:'R3R43R4',pair:pairs[active].id,width:innerWidth,mode,imageMs,rotateMs,perspective,drumAngle,easing,rotaryFaces:document.body.dataset.rotaryFaces,rotating,reducedMotion:reduce.matches,maxDelta,preloaded:document.body.dataset.preloaded,images,starts,buttons,ok};
      console.info('R3R43R4 preview QA',report);document.body.dataset.previewQA=ok?'PASS':'FAIL';
      fetch('/__tsz_r3r43r4_qa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report),cache:'no-store'}).catch(e=>console.warn('Preview QA report not saved',e));
    }
    scheduleQA();
    if('scrollRestoration' in history)history.scrollRestoration='manual';
    addEventListener('popstate',()=>{stopRotary();choose(currentIndex(),false)});
    reduce.addEventListener?.('change',()=>{if(reduce.matches){stopRotary();cancelTextMotion();paintImages(active,false)}});
  }catch(e){document.body.dataset.rendered='error';console.error('R3R43R4 render:',e);$('status').textContent='More shopping situations are temporarily unavailable. You can still compare the two tools below.';}
})();
