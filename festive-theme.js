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
    const christmas=s.theme==='christmas';
    for(let i=0;i<(christmas?30:24);i++){
      const f=document.createElement('span');f.className='umiFestiveFlake';
      const n=(i*37+7)%100;
      f.style.setProperty('--x',n+'%');f.style.setProperty('--s',(3+i%5)+'px');
      f.style.setProperty('--o',String(.48+(i%5)*.11));f.style.setProperty('--d',(12+i%9)+'s');f.style.setProperty('--delay',-(i*3%23)+'s');f.style.setProperty('--drift',((i%7)-3)*13+'px');
      if(christmas){
        const type=['crystal','soft','spark','crystal','soft','dot','crystal','soft','spark','crystal'][i%10];
        const size=type==='crystal'?12+(i*5)%7:type==='soft'?9+(i*5)%8:type==='spark'?7+(i*3)%5:2+(i%2);
        const duration=(type==='soft'?19:15)+(i*7)%10;
        f.classList.add('umiFestiveSnow--'+type);
        f.style.setProperty('--s',size+'px');f.style.setProperty('--d',duration+'s');
        f.style.setProperty('--delay',-(duration*((i*17+9)%31)/31).toFixed(2)+'s');
        f.style.setProperty('--drift',(((i*11)%9)-4)*7+'px');
        f.style.setProperty('--o',String(type==='crystal'?.90+(i%3)*.045:type==='soft'?.45+(i%3)*.08:type==='spark'?.75+(i%3)*.07:.65));
        const ns='http://www.w3.org/2000/svg';
        if(type==='crystal'||type==='soft'){
          f.classList.add('umiFestiveCrystal');
          f.style.setProperty('--spin',(i%2===0?1:-1)*(12+(i*13)%44)+'deg');
          const svg=document.createElementNS(ns,'svg');
          svg.setAttribute('viewBox','0 0 32 32');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.35');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
          for(let angle=0;angle<360;angle+=60){
            const arm=document.createElementNS(ns,'path');arm.setAttribute('d','M16 16V2 M16 8L12.5 4.5 M16 8L19.5 4.5 M16 12L10.5 6.5 M16 12L21.5 6.5');arm.setAttribute('transform','rotate('+angle+' 16 16)');svg.append(arm);
          }
          f.append(svg);
        }else if(type==='spark'){
          const svg=document.createElementNS(ns,'svg'),star=document.createElementNS(ns,'path');
          svg.setAttribute('viewBox','0 0 20 20');svg.setAttribute('fill','currentColor');
          star.setAttribute('d','M10 0 Q11.2 8.8 20 10 Q11.2 11.2 10 20 Q8.8 11.2 0 10 Q8.8 8.8 10 0Z');
          svg.append(star);f.append(svg);
        }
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
