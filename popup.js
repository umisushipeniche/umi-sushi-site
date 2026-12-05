/* UMI opening hours dialog, using the same normalized calendar as reservations. */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id),api=window.UMIOpeningCalendar;
 const trigger=$('umiHoursButton'),entry=$('umiCalendarButton'),overlay=$('umiEventOverlay'),panel=$('umiEventPanel'),close=$('umiEventClose');
 const month=$('umiCalMonth'),year=$('umiCalYear'),days=$('umiCalDays'),details=$('umiCalDetails'),special=$('umiEventSpecial'),image=$('umiEventImage');
 if(!api||!trigger||!entry||!overlay||!panel||!close||!month||!year||!days||!details)return;
 const lang=()=>document.documentElement.lang.startsWith('en')?'en':'pt',locale=()=>lang()==='en'?'en-GB':'pt-PT';
 const tr=(pt,en)=>lang()==='en'?en:pt;
 const format=(date,options)=>new Intl.DateTimeFormat(locale(),{...options,timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
 let selected=api.today(),viewYear=+selected.slice(0,4),viewMonth=+selected.slice(5,7),previousFocus=null,cfg=null,loadedImagePath='';
 const minYear=2020,maxYear=2100;
 function labels(){
   $('umiCalendarButtonLabel').textContent=tr('Consultar calendário','View opening calendar');
   $('umiEventTitle').textContent=tr('Calendário','Opening calendar');
   $('umiRegularHoursTitle').textContent=tr('Horário habitual','Regular opening hours');
   $('umiCalToday').textContent=tr('Hoje','Today');
   $('umiCalPrev').setAttribute('aria-label',tr('Mês anterior','Previous month'));
   $('umiCalNext').setAttribute('aria-label',tr('Mês seguinte','Next month'));
   month.setAttribute('aria-label',tr('Mês','Month'));year.setAttribute('aria-label',tr('Ano','Year'));
   days.setAttribute('aria-label',tr('Dias do mês','Days of the month'));
   close.setAttribute('aria-label',tr('Fechar','Close'));close.title=tr('Fechar','Close');
   $('umiCalNotice').textContent=tr('Horário sujeito a alterações em datas especiais.','Opening hours are subject to change on special dates.');
   if(cfg){$('umiEventSpecialTitle').textContent=cfg['title_'+lang()]||cfg.title_pt||tr('Aviso especial','Special notice');image.alt=cfg['image_alt_'+lang()]||$('umiEventSpecialTitle').textContent}
 }
 function state(){return window.umiOpeningState?.()||{ready:false,failed:true}}
 function statusText(info){return !info?tr('Horário por confirmar','Hours unavailable'):!info.open?tr('Encerrado','Closed'):info.partial?tr('Horário parcial','Partial opening'):info.special?tr('Horário especial','Special opening hours'):tr('Aberto','Open')}
 function holidayType(type){return {national:tr('Feriado nacional','Public holiday'),municipal:tr('Feriado municipal (data prevista)','Municipal holiday (expected date)'),optional:tr('Feriado facultativo','Optional holiday'),occasion:tr('Data especial','Special occasion')}[type]}
 function displayDetails(holidayMap,cal){
   details.replaceChildren();
   const info=cal?api.day(cal,selected):null;
   details.append(el('h3','umiCalDateTitle',format(selected,{weekday:'long',day:'numeric',month:'long',year:'numeric'})));
   for(const holiday of holidayMap[selected]||[]){
     const p=el('p','umiCalHoliday',holiday[lang()]);p.append(el('small','',holidayType(holiday.type)));details.append(p);
   }
   details.append(el('p','umiCalStatus '+(!info?'unknown':!info.open?'closed':info.special||info.partial?'special':'open'),statusText(info)));
   if(info){
     for(const [key,label] of [['lunch',tr('Almoço','Lunch')],['dinner',tr('Jantar','Dinner')]]){
       const row=el('div','umiCalHoursRow');row.append(el('span','',label),el('strong','',info[key]?info[key].start+'–'+info[key].end:tr('Encerrado','Closed')));details.append(row);
     }
     const note=info['note_'+lang()];if(note)details.append(el('p','umiCalNote',note));
   }else details.append(el('p','umiCalNote',state().failed?tr('Não foi possível carregar o calendário. Contacte-nos para confirmar.','The calendar could not be loaded. Please contact us to confirm.'):tr('A carregar calendário…','Loading calendar…')));
 }
 function render(){
   labels();
   const {calendar,ready}=state(),cal=ready?calendar:null;
   if(month.dataset.locale!==locale()){
   month.replaceChildren();
   for(let m=1;m<=12;m++){const op=el('option','',format(api.dateKey(viewYear,m,1),{month:'long'}));op.value=m;month.append(op)}
   month.dataset.locale=locale();}
   month.value=String(viewMonth);
   if(!year.options.length){for(let y=minYear;y<=maxYear;y++){const op=el('option','',y);op.value=y;year.append(op)}}
   year.value=String(viewYear);
   $('umiCalPrev').disabled=viewYear===minYear&&viewMonth===1;$('umiCalNext').disabled=viewYear===maxYear&&viewMonth===12;
   const week=$('umiCalWeek');week.replaceChildren();
   for(let i=0;i<7;i++){const name=(lang()==='en'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'])[i];week.append(el('span','umiCalWeekday',name))}
   const first=new Date(Date.UTC(viewYear,viewMonth-1,1)),offset=(first.getUTCDay()+6)%7,count=new Date(Date.UTC(viewYear,viewMonth,0)).getUTCDate(),holidayMap=api.holidays(viewYear);
   days.replaceChildren();
   for(let i=0;i<offset;i++)days.append(el('span','umiCalBlank'));
   const now=api.today();
   for(let d=1;d<=count;d++){
     const date=api.dateKey(viewYear,viewMonth,d),info=cal?api.day(cal,date):null,hol=holidayMap[date]||[];
     const kind=!info?'unknown':!info.open?'closed':info.partial||info.special?'special':'open';
     const button=el('button','umiCalDay '+kind,String(d));button.type='button';button.dataset.date=date;
     button.setAttribute('aria-pressed',String(date===selected));if(date===now)button.setAttribute('aria-current','date');
     button.setAttribute('aria-label',format(date,{day:'numeric',month:'long',year:'numeric'})+', '+statusText(info)+(hol.length?', '+hol.map(h=>h[lang()]).join(', '):''));
     if(hol.length)button.append(el('span','umiCalDot '+(hol.some(h=>h.type==='national'||h.type==='municipal')?'holiday':'occasion')));
     days.append(button);
   }
   const legend=$('umiCalLegend');legend.replaceChildren();
   for(const [kind,label] of [['open',tr('Aberto','Open')],['closed',tr('Encerrado','Closed')],['special',tr('Horário especial','Special hours')],['holiday',tr('Feriado / data especial','Holiday / occasion')]]){
     const n=el('span','');n.append(el('i',kind),document.createTextNode(label));legend.append(n);
   }
   $('umiRegularHoursText').textContent=cal?api.regularText(cal,lang()):tr('Confirme o horário com o restaurante.','Please confirm opening hours with the restaurant.');
   displayDetails(holidayMap,cal);
 }
 function move(y,m){if(y<minYear||y>maxYear)return;viewYear=y;viewMonth=m;const now=api.today();selected=now.startsWith(api.dateKey(y,m,1).slice(0,7))?now:api.dateKey(y,m,1);render()}
 function step(n){const dt=new Date(Date.UTC(viewYear,viewMonth-1+n,1));move(dt.getUTCFullYear(),dt.getUTCMonth()+1)}
 $('umiCalPrev').addEventListener('click',()=>step(-1));$('umiCalNext').addEventListener('click',()=>step(1));
 month.addEventListener('change',()=>move(viewYear,+month.value));year.addEventListener('change',()=>move(+year.value,viewMonth));
 $('umiCalToday').addEventListener('click',()=>{selected=api.today();move(+selected.slice(0,4),+selected.slice(5,7))});
 days.addEventListener('click',event=>{const b=event.target.closest('button[data-date]');if(!b)return;selected=b.dataset.date;for(const item of days.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item===b));displayDetails(api.holidays(viewYear),state().ready?state().calendar:null)});
 function active(){const now=api.today();return cfg?.enabled===true&&(!cfg.start_date||now>=cfg.start_date)&&(!cfg.end_date||now<=cfg.end_date)}
 function displayPoster(){
   const path=typeof cfg?.image==='string'?cfg.image.replace(/^\//,''):'';
   special.hidden=true;
   if(!active()||!/^assets\/[a-z0-9/_-]+\.(?:webp|png|jpe?g)$/i.test(path))return;
   labels();
   if(loadedImagePath===path){special.hidden=false;return}
   const im=new Image();im.onload=()=>{if(!overlay.hidden&&active()){image.src='/'+path;loadedImagePath=path;special.hidden=false}};im.src='/'+path;
 }
 function expanded(v){for(const b of [trigger,entry])b.setAttribute('aria-expanded',String(v))}
 function open(){previousFocus=document.activeElement;selected=api.today();viewYear=+selected.slice(0,4);viewMonth=+selected.slice(5,7);overlay.hidden=false;expanded(true);document.body.classList.add('umiEventOpen');render();$('umiEventBody').scrollTop=0;close.focus({preventScroll:true});displayPoster()}
 function dismiss(){overlay.hidden=true;expanded(false);document.body.classList.remove('umiEventOpen');(previousFocus?.isConnected?previousFocus:entry).focus({preventScroll:true})}
 for(const b of [trigger,entry])b.addEventListener('click',()=>overlay.hidden?open():dismiss());
 close.addEventListener('click',dismiss);overlay.addEventListener('click',e=>{if(e.target===overlay)dismiss()});
 document.addEventListener('keydown',e=>{
   if(overlay.hidden)return;
   if(e.key==='Escape'){e.preventDefault();dismiss();return}
   if(e.key==='Tab'){
     const f=[...panel.querySelectorAll('button:not([disabled]),select:not([disabled]),a[href],input:not([disabled])')].filter(n=>n.getClientRects().length);
     if(!f.length){e.preventDefault();close.focus();return}
     if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}
     else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}
   }
 });
 new MutationObserver(()=>{labels();if(!overlay.hidden)render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('umi:calendar-change',()=>{if(!overlay.hidden)render()});
 fetch('content/popup.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Notice unavailable');return r.json()}).then(data=>{cfg=data;if(!overlay.hidden)displayPoster()}).catch(()=>{});
 labels();
})();
