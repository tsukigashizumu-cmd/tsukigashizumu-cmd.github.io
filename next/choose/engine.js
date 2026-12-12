(async function(){
  const get=async path=>{const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
  const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
  try{
    const [config,catalog]=await Promise.all([get('scenarios.json'),get('../data/apps.json')]);
    if(config.schemaVersion!==1||!Array.isArray(config.pairs)||!Array.isArray(catalog.apps))throw Error('schema');
    const apps=new Map(catalog.apps.map(a=>[String(a.id),a]));
    const keys=new Set();
    for(const pair of config.pairs){
      if(!/^[a-z]+$/.test(pair.id)||keys.has(pair.id)||!pair.label||!pair.headline||!pair.intro||!Array.isArray(pair.options)||pair.options.length!==2||pair.options[0].appId===pair.options[1].appId)throw Error('pair');
      keys.add(pair.id);
      for(const o of pair.options){const a=apps.get(o.appId);if(!/^\d+$/.test(o.appId)||!a||!a.name||!o.heading||!o.body)throw Error('app');const u=new URL(a.appStoreUrl);if(u.origin!=='https://apps.apple.com'||!u.pathname.startsWith('/us/app/')||!u.pathname.endsWith('/id'+o.appId))throw Error('link');}
    }
    const requested=new URLSearchParams(location.search).get('pair');
    const pair=config.pairs.find(p=>p.id===requested)||config.pairs.find(p=>p.id===config.default);if(!pair)throw Error('default');
    const nav=document.createDocumentFragment(), products=document.createDocumentFragment();
    for(const p of config.pairs){const a=make('a',p.label);a.href='?pair='+encodeURIComponent(p.id);if(p.id===pair.id)a.setAttribute('aria-current','page');nav.append(a);}
    for(const o of pair.options){const a=apps.get(o.appId), el=make('article',null,'product');const cta=make('a','View '+a.name+' on App Store','primary');cta.href=a.appStoreUrl;const detail=make('a','Explore details','details');detail.href='../apps/'+o.appId+'/';el.append(make('h2',o.heading),make('p',o.body),make('h3',a.name),cta,detail);products.append(el);}
    document.getElementById('headline').textContent=pair.headline;document.getElementById('intro').textContent=pair.intro;document.getElementById('products').replaceChildren(products);const n=document.getElementById('pair-nav');n.replaceChildren(nav);n.hidden=false;
  }catch(e){document.getElementById('status').textContent='More shopping situations are temporarily unavailable. You can still compare the two tools below.';}
})();
