(async function(){
  'use strict';
  const get=async path=>{const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
  const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==null&&text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
  const $=id=>document.getElementById(id);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  try{
    const [config,catalog]=await Promise.all([get('scenarios-r3r5.json'),get('../data/apps.json')]);
    if(config.release!=='R3R5'||document.body.dataset.release!=='R3R5'||config.schemaVersion!==1||!Array.isArray(config.pairs)||!Array.isArray(catalog.apps))throw Error('schema');
    const apps=new Map(catalog.apps.map(a=>[String(a.id),a]));
    const keys=new Set();
    for(const pair of config.pairs){
      if(!/^[a-z]+$/.test(pair.id)||keys.has(pair.id)||!pair.label||!pair.headline||!pair.intro||!Array.isArray(pair.options)||pair.options.length!==2||pair.options[0].appId===pair.options[1].appId)throw Error('pair');
      keys.add(pair.id);
      for(const o of pair.options){const a=apps.get(o.appId);if(!/^\d+$/.test(o.appId)||!a||!a.name||!o.heading||!o.body||!o.pain||!o.example||!o.result||!o.fit||!o.cta||!new RegExp('^\\.\\./assets/appstore-creatives/'+o.appId+'/header-[a-f0-9-]+\\.png$').test(o.image))throw Error('app');const u=new URL(a.appStoreUrl);if(u.origin!=='https://apps.apple.com'||!u.pathname.startsWith('/us/app/')||!u.pathname.endsWith('/id'+o.appId))throw Error('link');}
    }
    const pairs=config.pairs;
    const currentIndex=()=>{const q=new URLSearchParams(location.search).get('pair');const i=pairs.findIndex(p=>p.id===q);return i<0?pairs.findIndex(p=>p.id===config.default):i};
    let active=currentIndex();if(active<0)throw Error('default');
    const fields=[], links=[], figures=[], preload=[], tabs=[];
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
      const label=field('span',opts.map(o=>o.cta),'stage-cta-label',group);
      el.append(label,make('span','View on the App Store','stage-caption'));
      const urls=opts.map(o=>apps.get(o.appId).appStoreUrl);el.href=urls[active];links.push({el,urls});return el;
    }
    function figure(opts){
      const fig=make('figure',null,'stage-figure');
      const layers=opts.map((o,i)=>{
        const layer=make('div',null,'stage-image');const img=make('img');
        img.alt=apps.get(o.appId).name+' — existing App Store creative';img.decoding='async';img.loading='eager';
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
    const products=document.createDocumentFragment(), closing=document.createDocumentFragment();
    for(let side=0;side<2;side++){
      const opts=pairs.map(p=>p.options[side]), vals=k=>opts.map(o=>o[k]);
      const el=make('article',null,'product');const ex=make('div',null,'example');
      ex.append(make('span','ILLUSTRATIVE EXAMPLE'),field('p',vals('example'),'example-copy'),field('strong',vals('result'),'example-result'));
      const detail=make('a','Explore details','details'),urls=opts.map(o=>'../apps/'+o.appId+'/');detail.href=urls[active];links.push({el:detail,urls});
      el.append(field('h2',vals('heading')),field('p',vals('pain'),'pain'),figure(opts),ex,field('p',vals('body'),'benefit'),field('p',vals('fit'),'fit'),field('h3',opts.map(o=>apps.get(o.appId).name)),action(opts,'card-cta'),detail);
      products.append(el);closing.append(action(opts,'closing-cta'));
    }
    // Decode all six images before enabling tabs. Leave static fallback visible meanwhile.
    const outcomes=await Promise.all(preload);document.body.dataset.preloaded=String(outcomes.filter(Boolean).length);
    // Re-read URL in case it changed during preload.
    const initial=currentIndex();
    function setFields(index){for(const f of fields)f.node.data=f.values[index];for(const {el,urls} of links)el.setAttribute('href',urls[index]);}
    // Animate only live text, never its containing card or the background.
    // Opacity stays above 0.78: no empty text frame or spatial movement.
    const textMotion=new Map();
    function cancelTextMotion(){for(const a of textMotion.values())a.cancel();textMotion.clear();}
    function animateText(changed){
      cancelTextMotion();
      if(reduce.matches)return;
      for(const f of changed){
        if(typeof f.el.animate!=='function')continue;
        const a=f.el.animate([{opacity:.78},{opacity:1}],{duration:240,easing:'cubic-bezier(.2,.65,.3,1)'});
        textMotion.set(f.el,a);
        a.onfinish=()=>{if(textMotion.get(f.el)===a)textMotion.delete(f.el);};
      }
    }
    function paintImages(index,animate){
      for(const fig of figures){const {layers}=fig;clearTimeout(fig.timer);
        const finish=()=>{layers.forEach((l,i)=>{l.classList.remove('is-incoming');l.classList.toggle('is-base',i===index);l.setAttribute('aria-hidden',String(i!==index))})};
        if(!animate||reduce.matches||index===active){finish();continue;}
        // Keep an opaque image beneath the incoming one. On rapid clicks, settle
        // the previous target first; never fade the background or the entire card.
        layers.forEach((l,i)=>{l.classList.remove('is-incoming');l.classList.toggle('is-base',i===active);l.setAttribute('aria-hidden',String(i!==index))});
        layers[index].classList.add('is-incoming');fig.timer=setTimeout(finish,300);
      }
    }
    function choose(index,push){
      if(index===active)return;
      if(push){const url=new URL(location.href);url.searchParams.set('pair',pairs[index].id);url.searchParams.set('r','R3R5');history.pushState(null,'',url);}
      const changed=fields.filter(f=>f.values[index]!==f.node.data);
      setFields(index);paintImages(index,true);active=index;animateText(changed);
      tabs.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
      document.body.dataset.pair=pairs[active].id;scheduleQA();
    }
    const nav=document.createDocumentFragment();
    pairs.forEach((p,i)=>{const a=make('a',p.label);const u=new URL(location.href);u.searchParams.set('pair',p.id);u.searchParams.set('r','R3R5');a.href=u.href;
      a.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();choose(i,true)});tabs.push(a);nav.append(a);});
    fill($('headline'),pairs.map(p=>p.headline),'headline');fill($('intro'),pairs.map(p=>p.intro),'intro');
    active=initial<0?active:initial;setFields(active);paintImages(active,false);
    $('products').replaceChildren(products);$('closing-actions').replaceChildren(closing);$('pair-nav').replaceChildren(nav);$('pair-nav').hidden=false;
    measure();
    let resizeFrame=0;const relayout=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{measure();scheduleQA()})};
    addEventListener('resize',relayout);if(document.fonts?.status==='loading')document.fonts.ready.then(relayout);
    let lastWidth=$('products').getBoundingClientRect().width;
    if('ResizeObserver' in window)new ResizeObserver(()=>{const w=$('products').getBoundingClientRect().width;if(Math.abs(w-lastWidth)>.1){lastWidth=w;relayout()}}).observe($('products'));

    tabs[active].setAttribute('aria-current','page');document.body.dataset.pair=pairs[active].id;document.body.dataset.rendered='R3R5';
    const qaEnabled=location.hostname==='127.0.0.1'&&new URL(location.href).searchParams.get('qa')==='1';
    let qaTimer=0;const qaBaselines=new Map();
    function scheduleQA(){if(!qaEnabled)return;clearTimeout(qaTimer);qaTimer=setTimeout(recordQA,380)}
    function recordQA(){
      const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y+scrollY,r.width,r.height].map(x=>Math.round(x*100)/100)};
      const nodes=[...document.querySelectorAll('h1,#intro,nav,.product,.product > *, .example > *, .primary .stage-cta-label,.primary .stage-caption,.closing,.closing-actions,.closing-actions > *,footer')];
      const geometry=nodes.map(rect),key=innerWidth+':'+$('products').clientWidth;const base=qaBaselines.get(key)||geometry;qaBaselines.set(key,base);
      const maxDelta=Math.max(0,...geometry.flatMap((r,i)=>r.map((v,j)=>Math.abs(v-base[i][j]))));
      const images=[...document.querySelectorAll('.stage-figure')].map(f=>{const img=f.querySelector('.is-base img'),r=rect(f);return {frame:r,image:img?rect(img):null,natural:img?[img.naturalWidth,img.naturalHeight]:null,visible:!!img&&img.complete&&img.naturalWidth>0&&r[3]>0&&img.getBoundingClientRect().height>0&&getComputedStyle(img).visibility==='visible'}});
      const starts=[...document.querySelectorAll('.example-result')].map(e=>{const r=document.createRange();r.setStart(e.firstChild,0);r.setEnd(e.firstChild,1);return Math.round((r.getBoundingClientRect().left-e.getBoundingClientRect().left)*100)/100});
      const buttons=[...document.querySelectorAll('.primary')].map(e=>{const a=e.querySelector('.stage-cta-label'),c=e.querySelector('.stage-caption');return {height:rect(e)[3],labelHeight:rect(a)[3],gap:Math.round((c.getBoundingClientRect().top-a.getBoundingClientRect().bottom)*100)/100}});
      const ok=images.length===2&&images.every(i=>i.visible)&&maxDelta<=1&&starts.every(x=>Math.abs(x)<=1)&&buttons.every(x=>x.gap>=0&&x.gap<=5)&&fields.every(f=>f.el.childNodes.length===1&&f.el.firstChild===f.node);
      const report={release:'R3R5',pair:pairs[active].id,width:innerWidth,maxDelta,preloaded:document.body.dataset.preloaded,images,starts,buttons,ok};
      console.info('R3R5 preview QA',report);document.body.dataset.previewQA=ok?'PASS':'FAIL';
      fetch('/__tsz_r3r5_qa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report),cache:'no-store'}).catch(e=>console.warn('Preview QA report not saved',e));
    }
    scheduleQA();
    if('scrollRestoration' in history)history.scrollRestoration='manual';
    addEventListener('popstate',()=>choose(currentIndex(),false));
    reduce.addEventListener?.('change',()=>{if(reduce.matches){cancelTextMotion();paintImages(active,false)}});
  }catch(e){document.body.dataset.rendered='error';console.error('R3R5 render:',e);$('status').textContent='More shopping situations are temporarily unavailable. You can still compare the two tools below.';}
})();
