/* Standalone festive module; compatible with V3 and main hero markup. */
(function(){
 'use strict';
 const hero=document.querySelector('main#home > .hero');if(!hero)return;
 const root=document.documentElement;
 const valid=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
 function lisbonDate(now=new Date()){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
  return p.year+'-'+p.month+'-'+p.day;
 }
 function activeSeason(config,date){
  if(config?.enabled!==true||!Array.isArray(config.seasons))return null;
  return config.seasons.find(s=>s&&['christmas','new_year'].includes(s.theme)&&valid(s.start_date)&&valid(s.end_date)&&s.start_date<=date&&date<=s.end_date)||null;
 }
 let layer,greeting,observer,resize,config,current,visible=false;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const pictures={christmas:'/assets/festive/christmas-corner.svg',new_year:'/assets/festive/new-year-corner.svg'};
 function clear(){observer?.disconnect();resize?.disconnect();layer?.remove();greeting?.remove();layer=greeting=observer=resize=null;current=null}
 function translate(){
  if(!current||!greeting)return;
  const en=root.lang.toLowerCase().startsWith('en');
  greeting.firstChild.textContent=String(current[en?'message_en':'message_pt']||'').trim();
  greeting.lastChild.textContent=String(current[en?'subtitle_en':'subtitle_pt']||'').trim();
  greeting.hidden=!greeting.firstChild.textContent&&!greeting.lastChild.textContent;
 }
 function snowState(){if(layer)layer.classList.toggle('is-visible',visible&&!document.hidden&&!reduced.matches)}
 function build(s){
  clear();current=s;
  layer=document.createElement('div');layer.className='umiFestiveLayer';layer.dataset.theme=s.theme;layer.setAttribute('aria-hidden','true');
  if(s.decoration===true)for(const side of ['left','right']){
    const img=document.createElement('img');img.className='umiFestiveCorner umiFestiveCorner--'+side;img.alt='';img.src=pictures[s.theme];img.decoding='async';layer.append(img);
  }
  if(s.animation===true){
    const snow=document.createElement('div');snow.className='umiFestiveSnow';
    for(let i=0;i<24;i++){
      const f=document.createElement('span');f.className='umiFestiveFlake';
      const n=(i*37+7)%100;
      f.style.setProperty('--x',n+'%');f.style.setProperty('--s',(3+i%5)+'px');
      f.style.setProperty('--o',String(.48+(i%5)*.11));f.style.setProperty('--d',(12+i%9)+'s');f.style.setProperty('--delay',-(i*3%23)+'s');f.style.setProperty('--drift',((i%7)-3)*13+'px');
      if(s.theme==='christmas'&&i%4!==3){
        const big=i%4<2;
        f.classList.add('umiFestiveCrystal');
        f.style.setProperty('--s',(big?14+(i*3)%9:7+i%4)+'px');
        f.style.setProperty('--o',String(big?.74+(i%3)*.10:.50+(i%3)*.12));
        f.style.setProperty('--spin',(i%2===0?1:-1)*(65+(i%5)*30)+'deg');
        const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
        svg.setAttribute('viewBox','0 0 32 32');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.65');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
        for(let angle=0;angle<360;angle+=60){
          const arm=document.createElementNS(ns,'path');arm.setAttribute('d','M16 16V2 M16 8L12 4 M16 8L20 4 M16 12L11 7 M16 12L21 7');arm.setAttribute('transform','rotate('+angle+' 16 16)');svg.append(arm);
        }
        f.append(svg);
      }else if(s.theme==='christmas'){
        f.style.setProperty('--s',(2+i%3)+'px');
        f.style.setProperty('--o','.42');
      }
      snow.append(f);
    }layer.append(snow);
  }
  hero.append(layer);
  greeting=document.createElement('div');greeting.className='umiFestiveGreeting';
  const title=document.createElement('span');title.className='umiFestiveGreetingTitle';
  const sub=document.createElement('span');sub.className='umiFestiveGreetingSub';
  greeting.append(title,sub);hero.append(greeting);translate();
  // Never cover the existing hero actions: hide the independent greeting when space is insufficient.
  const layout=()=>{
    if(!layer||!greeting)return;
    layer.style.setProperty('--fall',(hero.clientHeight+30)+'px');
    greeting.style.visibility='';
    const a=hero.querySelector('.heroActions');if(a&&!greeting.hidden){const r=a.getBoundingClientRect(),g=greeting.getBoundingClientRect();if(r.bottom+10>g.top&&r.top<g.bottom&&r.right+8>g.left&&r.left<g.right)greeting.style.visibility='hidden'}
  };
  if(typeof ResizeObserver==='function'){resize=new ResizeObserver(layout);resize.observe(hero);const copy=hero.querySelector('.heroCopy');if(copy)resize.observe(copy);resize.observe(greeting)}
  layout();document.fonts?.ready.then(layout);
  if(typeof IntersectionObserver==='function'){observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting===true;snowState()});observer.observe(hero)}else{visible=true;snowState()}
 }
 function refresh(){const next=activeSeason(config,lisbonDate());if(next===current)return;if(next)build(next);else clear()}
 new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();snowState()});
 reduced.addEventListener?.('change',snowState);
 fetch('/content/festive-theme.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{config=data;refresh();setInterval(refresh,60000)}).catch(()=>{});
})();
