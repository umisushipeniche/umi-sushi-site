// CMS image is the source of truth; HTML/Worker preload the same image.
function applyDesktopHero(configured){
  const el=$('heroImage');if(!el||el.tagName!=='IMG')return;
  const normalize=value=>typeof value==='string'&&/^\/?assets\/(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+\.(?:webp|png|jpe?g|avif)$/i.test(value)?'/'+value.replace(/^\//,''):null;
  const optimized='/assets/umi-home-desktop.webp',original='/assets/umi-hero.png';
  const preferred=normalize(configured)||optimized;
  if(el.dataset.heroConfig===preferred)return;
  el.dataset.heroConfig=preferred;
  const sources=[...new Set([preferred,optimized,original])];let index=0;
  const next=()=>{index++;if(index<sources.length)el.src=sources[index];else el.onerror=null};
  el.onerror=next;
  if(normalize(el.getAttribute('src'))!==preferred)el.src=preferred;
  else if(el.complete&&el.naturalWidth===0)next();
}

const DEFAULTS={"brand":"Umi Sushi Peniche","takeaway_url":"/takeaway","address":"RUA DOS AIRINHOS Nº6 2520-348 PENICHE","maps_url":"https://maps.app.goo.gl/YWFvCZhDVTTmF6eE6","instagram_url":"https://www.instagram.com/umisushipeniche/","hero_title_pt":"UMI SUSHI","hero_title_en":"UMI SUSHI","hero_subtitle_pt":"TRADIÇÃO · QUALIDADE · EXPERIÊNCIA ÚNICA","hero_subtitle_en":"TRADITION · QUALITY · A UNIQUE EXPERIENCE","hero_image":"assets/umi-home-desktop.webp","intro_pt":"Uma experiência completa com uma grande variedade de sushi, sashimi, pratos quentes e muito mais.","intro_en":"Enjoy a varied selection of sushi, sashimi, hot dishes and much more.","price_pt":"Consulte as condições no restaurante.","price_en":"Please consult the conditions at the restaurant.","hours_pt":"Terça a domingo\n12h–15h · 19h–23h","hours_en":"Tuesday to Sunday\n12:00–15:00 · 19:00–23:00","gallery":[{"image":"assets/umi-hero.png","caption_pt":"O nosso espaço","caption_en":"Our restaurant"},{"image":"assets/umi-space-02.jpeg","caption_pt":"Ambiente UMI","caption_en":"UMI atmosphere"}],"categories":[],"dishes":[],"phone":"+351 965 777 779","whatsapp":"351965777779","lunch_times":["12:00","12:30","13:00","13:30","14:00"],"dinner_times":["19:00","19:30","20:00","20:30","21:00","21:30","22:00"]};
const T={pt:{floatReserva:'RESERVAS',navHome:'Início',delivery:'DELIVERY',galleryEyebrow:'GALERIA',menuEmpty:'O menu será atualizado em breve.',heroEyebrow:'SABORES ASIÁTICOS · PENICHE',navContact:'Contactos',viewFullMenu:'Ver menu completo ↓',quality1:'INGREDIENTES FRESCOS',quality2:'CULINÁRIA ASIÁTICA',quality3:'AMBIENTE ACOLHEDOR',quality4:'EXPERIÊNCIA ÚNICA',guestPhoneLabel:'Telefone',spaceDescription:'Um ambiente moderno e confortável para cada refeição.',navSpace:'Galeria',navMenu:'Menu',navPrices:'All You Can Eat',navBooking:'Reservas',navTakeaway:'Takeaway',book:'Reservar mesa',seeMenu:'Ver menu',demo:'DEMONSTRAÇÃO · fotografias ilustrativas',welcome:'BEM-VINDO AO UMI',introTitle:'Um lugar para estar. Sabores para descobrir.',spaceEyebrow:'O NOSSO ESPAÇO',spaceTitle:'O NOSSO ESPAÇO',photoNotice:'Fotografias do UMI SUSHI Peniche.',experience:'À DISCRIÇÃO À LA CARTE',experienceTitle:'Ao seu ritmo, à sua mesa.',experienceText:'Escolha os seus favoritos e peça em várias rondas, diretamente pelo telemóvel à mesa.',discover:'Descobrir o menu ↗',menuEyebrow:'EM DESTAQUE',menuTitle:'O NOSSO MENU',menuInfo:'Explore as nossas especialidades asiáticas.',pricesEyebrow:'SABOREIE SEM LIMITES',pricesTitle:'Preços & condições',priceWarning:'Antes de publicar, confirme os preços reais, regras para crianças e bebidas.',bookingEyebrow:'RESERVAS',bookingTitle:'RESERVAS',bookingDesc:'Escolha uma data, horário e número de pessoas. Envie o pedido pelo WhatsApp ou ligue-nos.',confirmation:'Reserva sujeita a confirmação.',name:'Nome',date:'Data',guests:'Pessoas',time:'Hora pretendida',notes:'Observações (opcional)',whatsapp:'Pedir por WhatsApp ↗',phone:'Reservar por telefone ↗',takeawayEyebrow:'TAKEAWAY',takeawayTitle:'Os seus favoritos, onde quiser.',takeawayDesc:'Encomende diretamente na nossa plataforma de pedidos online.',order:'Pedir online ↗',find:'ENCONTRE-NOS',visitTitle:'Venha visitar-nos em Peniche.',address:'Morada',hours:'Horário',contactPhone:'Telefone / WhatsApp',footerContact:'Fale Connosco',map:'Ver no mapa ↗',privacy:'Política de Privacidade',terms:'Termos de Utilização',demoFooter:'Versão de demonstração — dados por confirmar.',selectTime:'Selecione um horário',lunch:'Almoço',dinner:'Jantar',noPhone:'Número de telefone ainda não configurado.',noWhatsapp:'Número de WhatsApp ainda não configurado.',noTakeaway:'Link do takeaway ainda não configurado.',callDetails:'Dados da reserva: ',notice:'Aguardo a vossa confirmação.'},en:{floatReserva:'RESERVATIONS',navHome:'Home',delivery:'DELIVERY',galleryEyebrow:'GALLERY',menuEmpty:'The menu will be updated soon.',heroEyebrow:'ASIAN FLAVOURS · PENICHE',navContact:'Contact',viewFullMenu:'View full menu ↓',quality1:'FRESH INGREDIENTS',quality2:'ASIAN CUISINE',quality3:'WELCOMING ATMOSPHERE',quality4:'UNIQUE EXPERIENCE',guestPhoneLabel:'Phone number',spaceDescription:'A comfortable modern setting for every visit.',navSpace:'Gallery',navMenu:'Menu',navPrices:'All You Can Eat',navBooking:'Reservations',navTakeaway:'Takeaway',book:'Book a table',seeMenu:'View menu',demo:'DEMO · illustrative photography',welcome:'WELCOME TO UMI',introTitle:'A place to gather. Flavours to discover.',spaceEyebrow:'OUR SPACE',spaceTitle:'OUR SPACE',photoNotice:'Photos of UMI SUSHI Peniche.',experience:'ALL YOU CAN EAT À LA CARTE',experienceTitle:'Your pace, your table.',experienceText:'Choose your favourites and order several rounds, right from your phone at the table.',discover:'Explore the menu ↗',menuEyebrow:'HIGHLIGHTS',menuTitle:'OUR MENU',menuInfo:'Explore our Asian specialities.',pricesEyebrow:'ALL YOU CAN EAT',pricesTitle:'Prices & conditions',priceWarning:'Confirm actual prices, children’s rules and drinks before launch.',bookingEyebrow:'RESERVATIONS',bookingTitle:'RESERVATIONS',bookingDesc:'Choose a date, time and number of guests. Send a WhatsApp request or call us.',confirmation:'Reservation subject to confirmation.',name:'Name',date:'Date',guests:'Guests',time:'Preferred time',notes:'Notes (optional)',whatsapp:'Request via WhatsApp ↗',phone:'Book by phone ↗',takeawayEyebrow:'TAKEAWAY',takeawayTitle:'Your favourites, wherever you are.',takeawayDesc:'Order directly from our existing online ordering platform.',order:'Order online ↗',find:'FIND US',visitTitle:'Visit us in Peniche.',address:'Address',hours:'Opening hours',contactPhone:'Phone / WhatsApp',footerContact:'Get in Touch',map:'View map ↗',privacy:'Privacy Policy',terms:'Terms of Use',demoFooter:'Demo version — details to be confirmed.',selectTime:'Choose a time',lunch:'Lunch',dinner:'Dinner',noPhone:'Restaurant phone number is not configured yet.',noWhatsapp:'Restaurant WhatsApp number is not configured yet.',noTakeaway:'Takeaway ordering link is not configured yet.',callDetails:'Reservation details: ',notice:'I look forward to your confirmation.'}};
let d,lang=localStorage.getItem('umi-lang')==='en'?'en':'pt',category='all';const $=id=>document.getElementById(id);function image(url){return url||''}function paint(){document.documentElement.lang=lang;$('lang').textContent=lang==='pt'?'EN':'PT';for(const code of ['pt','en']){const el=$('lang'+(code==='pt'?'Pt':'En'));if(el){el.setAttribute('aria-pressed',String(lang===code));el.classList.toggle('is-active',lang===code)}}const footerHeading=document.querySelector('.umiFooterPhoneButton>span:last-child');if(footerHeading){const title=footerHeading.querySelector('[data-t="footerContact"]');if(title)title.textContent=lang==='pt'?'Fale Connosco':'Get in Touch';}if($('priceToggle'))$('priceToggle').textContent=lang==='pt'?'Consultar Preços':'View Prices';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[lang][e.dataset.t]||e.textContent);if(!d)return;$('heroTitle').textContent=d['hero_title_'+lang]||DEFAULTS['hero_title_'+lang];$('heroSubtitle').textContent=d['hero_subtitle_'+lang]||DEFAULTS['hero_subtitle_'+lang];$('introText').textContent=d['intro_'+lang]||DEFAULTS['intro_'+lang];if($('priceText'))$('priceText').textContent=lang==='pt'?'Consulte as condições no restaurante.':'Please consult the conditions at the restaurant.';if($('priceDialogIntro'))$('priceDialogIntro').textContent=lang==='pt'?'Preço por pessoa':'Price per person';$('hoursText').textContent=bookingCalendarReady?opening.regularText(bookingCalendar,lang):(d['hours_'+lang]||DEFAULTS['hours_'+lang]);$('addressText').textContent=d.address;const contact=$('contactPhoneLink'),footerPhone=$('footerPhoneLink');const phone=d.phone||DEFAULTS.phone;const dial='tel:'+phone.replace(/[^+\d]/g,'');if(contact){contact.href=dial;contact.textContent=phone}if(footerPhone){footerPhone.href=dial;const phoneText=footerPhone.querySelector('small');if(phoneText)phoneText.textContent=phone;const dialLink=$('footerDialLink'),waLink=$('footerWhatsappLink');if(dialLink)dialLink.href=dial;if(waLink)waLink.href='https://wa.me/'+(d.whatsapp||phone).replace(/\D/g,'')}const footerWaIcon=$('footerWhatsappIcon');if(footerWaIcon)footerWaIcon.href='https://wa.me/'+(d.whatsapp||phone).replace(/\D/g,'');renderTastingPrices();const fb=$('facebookLink');if(fb&&d.facebook_url)fb.href=d.facebook_url;applyDesktopHero(image(d.hero_image));$('featureImage').style.backgroundImage=`url(${JSON.stringify(image(d.tasting_image||'assets/menu-tasting.jpeg'))})`;if($('visitImage'))$('visitImage').style.backgroundImage=`url(${JSON.stringify(image(d.gallery?.[0]?.image))})`;$('mapLink').href=d.maps_url||'https://www.google.com/maps/search/?api=1&query=UMI+SUSHI+Peniche';const gallery=$('gallery');gallery.replaceChildren();(d.gallery||[]).forEach(item=>{const f=document.createElement('figure'),im=document.createElement('img'),cap=document.createElement('figcaption');im.src=item.image;im.onerror=()=>{if(!im.dataset.fallback){im.dataset.fallback='1';im.src=(item.image||'').replace(/umi-hero\.jpg(?:$|\?)/,'umi-hero.png').replace(/umi-space-02\.jpg(?:$|\?)/,'umi-space-02.jpeg')}};im.alt=item['caption_'+lang]||'UMI';im.loading='lazy';cap.textContent=item['caption_'+lang]||'';f.append(im,cap);gallery.append(f)});setupUmiGalleryMarquee(gallery);const tabs=$('categoryTabs');tabs.replaceChildren();[['all',lang==='pt'?'Todos':'All'],...(d.categories||[]).map(c=>[c.id,c[lang]])].forEach(([id,name])=>{const b=document.createElement('button');b.textContent=name;b.className=category===id?'active':'';b.type='button';b.onclick=()=>{category=id;paintMenu()};tabs.append(b)});paintMenu();refreshBookingTimes();const header=$('headerTakeaway');const link=$('takeawayLink');const status=$('takeawayStatus');if(d.takeaway_url==='/takeaway'||/^https:\/\//i.test(d.takeaway_url||'')){for(const a of [link,header,$('menuTakeaway')])if(a){a.href=d.takeaway_url;a.target='_blank';a.rel='noopener noreferrer';a.removeAttribute('aria-disabled')}if(status)status.textContent=''}else{if(link){link.removeAttribute('href');link.removeAttribute('target')}if(header){header.href='#menu';header.removeAttribute('target')}if($('menuTakeaway')){$('menuTakeaway').removeAttribute('href');$('menuTakeaway').setAttribute('aria-disabled','true')}if(status)status.textContent=T[lang].noTakeaway}}
function renderTastingPrices(){
 const el=$('tastingPrices');if(!el||!d)return;
 const pt=lang==='pt',tr=(p,e)=>pt?p:e;
 const price=k=>{const raw=String(d[k]??'').trim();const n=Number(raw.replace(',','.'));return raw&&Number.isFinite(n)?n.toLocaleString(pt?'pt-PT':'en-IE',{style:'currency',currency:'EUR'}):'—'};
 const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
 const height=d.tasting_child_height||'110–130 cm';
 function adult(key){const n=node('div','umiRateAdult');n.append(node('span','umiRateLabel',tr('Preço normal','Standard price')),node('strong','umiRateAmount',price(key+'_adult')));return n}
 function child(key){const n=node('div','umiRateChild');n.append(node('span','umiRateLabel',tr('Criança · Preço especial','Child · Special price')),node('span','umiRateHeight',tr('Altura: ','Height: ')+height),node('strong','umiRateAmount',price(key+'_child')));return n}
 function section(label){const n=node('section','umiRateGroup');n.append(node('h3','umiRateGroupTitle',label));return n}
 function meal(label,key){const n=node('div','umiRateMeal');n.append(node('h4','umiRateMealTitle',label),adult(key),child(key));return n}
 el.replaceChildren();el.setAttribute('aria-label',tr('Preços por pessoa','Prices per person'));
 const weekday=section(tr('Dias úteis','Weekdays')),weekGrid=node('div','umiRateGrid');
 weekGrid.append(meal(tr('Almoço','Lunch'),'tasting_weekday_lunch'),meal(tr('Jantar','Dinner'),'tasting_weekday_dinner'));weekday.append(weekGrid);
 const weekend=section(tr('Fins de semana e feriados','Weekends & public holidays'));weekend.append(node('h4','umiRateMealTitle',tr('Almoço e jantar','Lunch & dinner')));
 const endGrid=node('div','umiRateGrid umiRateWeekend');endGrid.append(adult('tasting_weekend_lunch'),child('tasting_weekend_lunch'));weekend.append(endGrid);
 const free=node('div','umiRateFree'),freeCopy=node('div','umiRateFreeCopy');
 freeCopy.append(node('span','umiRateLabel',tr('Crianças','Children')),node('span','umiRateHeight',tr('Altura inferior a ','Height under ')+(d.tasting_free_height||'110 cm')));
 free.append(freeCopy,node('strong','umiRateFreeAmount',tr('GRÁTIS','FREE')));
 const rules=node('div','umiRateRules');rules.append(node('p','umiRateHeightRule',tr('Crianças com altura superior a 130 cm: preço normal.','Children taller than 130 cm: standard price.')),node('p','umiRateHeightRule',tr('Preço infantil baseado na altura, não na idade.','Child prices are based on height, not age.')),node('p','umiRateNotice',d['tasting_notice_'+lang]||''));
 el.append(weekday,weekend,free,rules);
}

function paintMenu(){
  const grid=$('dishGrid');if(!grid)return;
  grid.replaceChildren();
  const featured=(d.featured_menu||[]).slice(0,4);
  const defaults=[
    {title_pt:'SASHIMI',title_en:'SASHIMI',image:'assets/menu-sashimi.jpeg'},
    {title_pt:'NIGIRI',title_en:'NIGIRI',image:'assets/menu-nigiri.jpeg'},
    {title_pt:'URAMAKI',title_en:'URAMAKI',image:'assets/menu-uramaki.jpeg'},
    {title_pt:'GUNKAN',title_en:'GUNKAN',image:'assets/menu-gunkan.jpeg'}
  ];
  const items=featured.length?featured:defaults;
  const empty=$('menuEmpty');if(empty)empty.hidden=items.length>0;
  const tabs=$('categoryTabs');if(tabs){tabs.replaceChildren();tabs.hidden=true;}
  for(const item of items){
    const card=document.createElement('article');card.className='dish featuredDish';
    const visual=document.createElement('div');visual.className='umiDishVisual';
    const img=document.createElement('img');img.src=item.image||'assets/menu-tasting.jpeg';
    img.loading='lazy';img.alt=item['title_'+lang]||'';
    img.onload=function(){
      const poster=this.naturalHeight>this.naturalWidth*1.15;
      visual.classList.toggle('umiPosterCrop',poster);
      visual.style.backgroundImage=poster?'url('+JSON.stringify(this.currentSrc||this.src)+')':'';
    };
    img.onerror=function(){this.onerror=null;this.src='assets/menu-tasting.jpeg'};
    visual.append(img);
    const copy=document.createElement('div');copy.className='umiDishLabel';const title=document.createElement('h3');
    title.textContent=item['title_'+lang]||item.title_pt||'';
    const description=document.createElement('p');description.className='umiDishDescription';description.textContent=item['description_'+lang]||({SASHIMI:lang==='pt'?'Peixe fresco, cortes perfeitos':'Fresh fish, perfectly sliced',NIGIRI:lang==='pt'?'Tradição em cada detalhe':'Tradition in every detail',URAMAKI:lang==='pt'?'Combinações únicas de sabores':'Distinctive flavour combinations',GUNKAN:lang==='pt'?'Criatividade sem limites':'Creativity without limits'})[item.title_pt]||'';
    copy.append(title,description);card.append(visual,copy);grid.append(card);
  }
}
// Restaurant-local clock: Europe/Lisbon, including DST, regardless of visitor device timezone.
const BOOKING_TZ='Europe/Lisbon';
// Managed in content/booking-calendar.json. JS weekday numbers: Sunday=0, Monday=1.
let bookingCalendar=null;
let bookingCalendarReady=false;
let bookingCalendarFailed=false;
const opening=window.UMIOpeningCalendar;
window.umiOpeningState=()=>({calendar:bookingCalendar,ready:bookingCalendarReady,failed:bookingCalendarFailed});
function bookingDateIsOpen(date){return bookingCalendarReady&&!!opening.day(bookingCalendar,date)?.open}
function bookingClosedMessage(value){
  if(!value||bookingDateIsOpen(value))return '';
  return lang==='pt'?'Encerrado nesta data. Escolha outro dia.':'Closed on this date. Please choose another day.';
}
function lisbonNow(){const parts=new Intl.DateTimeFormat('en-GB',{timeZone:BOOKING_TZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const obj=Object.fromEntries(parts.filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));return {date:`${obj.year}-${obj.month}-${obj.day}`,minutes:Number(obj.hour)*60+Number(obj.minute)}}
function allowedBookingTimes(date){return ['lunch','dinner'].map(key=>[key,bookingCalendarReady?opening.slots(bookingCalendar,date,key,d?.[key+'_times']):[]])}
function bookingSessionIsOpen(date,session){return bookingCalendarReady&&!!opening.day(bookingCalendar,date)?.[session]}
function bookingSessionNotice(date){
 const info=bookingCalendarReady?opening.day(bookingCalendar,date):null;
 if(!info?.partial)return '';
 return info.lunch?(lang==='pt'?'Jantar encerrado nesta data. Apenas reservas para almoço.':'Dinner is closed on this date. Lunch reservations only.'):(lang==='pt'?'Almoço encerrado nesta data. Apenas reservas para jantar.':'Lunch is closed on this date. Dinner reservations only.');
}
function bookingTimeIsFuture(date,time){const now=lisbonNow();if(!date||!time||date<now.date)return false;if(date>now.date)return true;const [h,m]=time.split(':').map(Number);return h*60+m>now.minutes}
function refreshBookingTimes(){const dateEl=$('bookingDate'),timeEl=$('bookingTime');if(!dateEl||!timeEl)return;const now=lisbonNow();dateEl.min=now.date;if(dateEl.value&&dateEl.value<now.date)dateEl.value='';const prev=timeEl.value;timeEl.replaceChildren();const placeholder=new Option(T[lang].selectTime,'');placeholder.disabled=true;timeEl.add(placeholder);let available=0;for(const [key,list] of allowedBookingTimes(dateEl.value)){const group=document.createElement('optgroup');group.label=T[lang][key];for(const v of list){if(bookingCalendarReady&&bookingSessionIsOpen(dateEl.value,key)&&bookingTimeIsFuture(dateEl.value,v)){group.append(new Option(v,v));available++}}if(group.children.length)timeEl.add(group)}if(available&&[...timeEl.options].some(o=>o.value===prev))timeEl.value=prev;else timeEl.value='';timeEl.disabled=!dateEl.value||!available;const status=$('bookingStatus');if(status&&dateEl.value&&!bookingCalendarReady)status.textContent=bookingCalendarFailed?(lang==='pt'?'Calendário indisponível. Contacte-nos por telefone.':'Reservation calendar unavailable. Please call us.'):(lang==='pt'?'A carregar o calendário de reservas…':'Loading reservation calendar…');else if(status&&dateEl.value&&!bookingDateIsOpen(dateEl.value))status.textContent=bookingClosedMessage(dateEl.value);else if(status&&dateEl.value&&!available)status.textContent=lang==='pt'?'Não existem horários disponíveis para esta data. Escolha outra data.':'No available times for this date. Please choose another date.';else if(status&&dateEl.value&&bookingSessionNotice(dateEl.value))status.textContent=bookingSessionNotice(dateEl.value);else if(status&&/Não existem horários|No available times|Encerrado nesta data|Closed on this date|A carregar o calendário|Loading reservation calendar|Almoço encerrado|Lunch is closed|Jantar encerrado|Dinner is closed|Calendário indisponível|Reservation calendar unavailable/.test(status.textContent))status.textContent=''}
function validBookingDateTime(){const date=$('bookingDate').value,time=$('bookingTime').value;return bookingCalendarReady&&bookingDateIsOpen(date)&&allowedBookingTimes(date).some(([key,list])=>bookingSessionIsOpen(date,key)&&list.includes(time))&&bookingTimeIsFuture(date,time)}
$('bookingDate').addEventListener('change',refreshBookingTimes);$('bookingDate').addEventListener('input',refreshBookingTimes);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&d)refreshBookingTimes()});window.addEventListener('focus',()=>{if(d)refreshBookingTimes()});
function bookingText(){const v=id=>$(id).value.trim();return 'Olá, equipa do Umi Sushi!\n\nGostaria de solicitar uma reserva.\n\nNome: '+v('guestName')+'\nTelefone: '+v('guestPhone')+'\nData: '+v('bookingDate')+'\nHora: '+v('bookingTime')+'\nNúmero de pessoas: '+v('guests')+'\nObservações: '+(v('notes')||'-')+'\n\nAguardo a vossa confirmação.\n\nObrigado(a)!'}
function validate(){return $('bookingForm').reportValidity()}const priceDialog=$('priceDialog'),priceToggle=$('priceToggle'),priceClose=$('priceClose');
let priceReturnFocus=null;
function setPriceDialog(open){if(open){priceReturnFocus=document.activeElement;priceDialog.hidden=false;document.body.classList.add('umiModalOpen');priceToggle.setAttribute('aria-expanded','true');priceClose.focus()}else{priceDialog.hidden=true;document.body.classList.remove('umiModalOpen');priceToggle.setAttribute('aria-expanded','false');(priceReturnFocus||priceToggle).focus()}}
priceToggle.addEventListener('click',()=>setPriceDialog(true));priceClose.addEventListener('click',()=>setPriceDialog(false));priceDialog.querySelector('.umiPriceBackdrop').addEventListener('click',()=>setPriceDialog(false));document.addEventListener('keydown',e=>{if(priceDialog.hidden)return;if(e.key==='Escape'){e.preventDefault();setPriceDialog(false)}if(e.key==='Tab'){const focusables=[...priceDialog.querySelectorAll('button,[href],[tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled);if(!focusables.length)return;const first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
$('lang').onclick=()=>{lang=lang==='pt'?'en':'pt';localStorage.setItem('umi-lang',lang);paint();priceToggle.textContent=lang==='pt'?'Consultar Preços':'View Prices';};for(const code of ['pt','en']){const el=$('lang'+(code==='pt'?'Pt':'En'));if(el)el.onclick=()=>{if(lang===code)return;lang=code;localStorage.setItem('umi-lang',lang);paint()}};$('galleryPrev').onclick=()=>$('gallery').scrollBy({left:-Math.round($('gallery').clientWidth*.7),behavior:'smooth'});$('galleryNext').onclick=()=>$('gallery').scrollBy({left:Math.round($('gallery').clientWidth*.7),behavior:'smooth'});$('bookingForm').onsubmit=e=>{e.preventDefault();const submitStatus=$('bookingSubmitStatus');if(submitStatus)submitStatus.textContent='';refreshBookingTimes();if(!validBookingDateTime()){$('bookingStatus').textContent=bookingClosedMessage($('bookingDate').value)||(lang==='pt'?'Selecione uma data e hora futuras (hora de Portugal).':'Choose a future date and time (Portugal time).');return}if(!validate())return;const num=(d.whatsapp||'').replace(/\D/g,'');if(!/^\d{9,15}$/.test(num)){$('bookingStatus').textContent=T[lang].noWhatsapp;return}window.open('https://wa.me/'+num+'?text='+encodeURIComponent(bookingText()),'_blank','noopener,noreferrer');const bookingHint=document.querySelector('#booking .confirm');if(bookingHint)bookingHint.hidden=true;$('bookingStatus').textContent='';if(submitStatus)submitStatus.textContent=lang==='pt'?'Reserva sujeita a confirmação. Envie a mensagem no WhatsApp.':'Reservation subject to confirmation. Please send the message in WhatsApp.'};$('callBtn').href='tel:'+(d?.phone||DEFAULTS.phone||'+351 965 777 779').replace(/[^+\d]/g,'');$('bookingDate').min=lisbonNow().date;for(let n=1;n<=20;n++)$('guests').add(new Option(n,n));$('guests').value='2';$('year').textContent=opening.today().slice(0,4);Promise.all([fetch('content/site.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}),fetch('content/booking-calendar.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(()=>null)]).then(([json,calendar])=>{try{bookingCalendar=opening.normalize(calendar);bookingCalendarReady=true}catch{bookingCalendarFailed=true}d={...DEFAULTS,...json};if(!d.takeaway_url || /maps\.app\.goo\.gl/i.test(d.takeaway_url))d.takeaway_url=DEFAULTS.takeaway_url;if(!d.hero_image)d.hero_image=DEFAULTS.hero_image;if(!d.hero_title_en)d.hero_title_en=DEFAULTS.hero_title_en;if(!Array.isArray(d.lunch_times)||!d.lunch_times.length)d.lunch_times=DEFAULTS.lunch_times;if(!Array.isArray(d.dinner_times)||!d.dinner_times.length)d.dinner_times=DEFAULTS.dinner_times;paint();window.dispatchEvent(new Event('umi:calendar-change'))}).catch(()=>{bookingCalendarFailed=true;bookingCalendarReady=false;refreshBookingTimes();window.dispatchEvent(new Event('umi:calendar-change'))});paint();
// Transparent header on hero; apply scrolled state after leaving hero.
(function(){const header=document.querySelector("header.top");if(!header)return;const update=()=>header.classList.toggle("scrolled",window.scrollY>40);window.addEventListener("scroll",update,{passive:true});update();})();


// UMI Contactos: language follows the document, including all language controls.
(function(){
 const form=document.getElementById('contactForm');if(!form)return;
 const status=document.getElementById('contactStatus'),button=document.getElementById('contactSubmit');
 const translations={
 pt:{title:'CONTACTE-NOS',address:'Morada:',close:'Fechar',description:'Para qualquer questão mais específica, utilize o formulário em baixo. Entraremos em contacto o mais breve possível.',name:'Nome',email:'Email',phone:'Telefone',message:'Mensagem',consent:'Li e aceito a <a href="privacy.html" target="_blank" rel="noopener">Política de Privacidade</a> relativa ao tratamento dos dados deste contacto.',submit:'Enviar',sending:'A enviar…',success:'Mensagem enviada com sucesso. Entraremos em contacto brevemente.',unavailable:'O formulário está temporariamente indisponível. Escreva-nos para umisushi.peniche@gmail.com.',error:'Não foi possível enviar a mensagem. Tente novamente ou contacte-nos por email.'},
 en:{title:'CONTACT US',address:'Address:',close:'Close',description:'For specific enquiries, please use the form below. We will reply as soon as possible.',name:'Name',email:'Email',phone:'Phone',message:'Message',consent:'I have read and accept the <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a> regarding the processing of this enquiry.',submit:'Send',sending:'Sending…',success:'Your message has been sent. We will get back to you soon.',unavailable:'The form is temporarily unavailable. Email us at umisushi.peniche@gmail.com.',error:'We could not send your message. Please try again or email us.'}
 };
 function current(){return translations[document.documentElement.lang.toLowerCase().startsWith('en')?'en':'pt']}
 let resultKey='';
 function translate(){
   const t=current();
   document.getElementById('contactTitle').textContent=t.title;
   document.getElementById('contactAddressLabel').textContent=t.address;
   document.getElementById('contactDescription').textContent=t.description;
   const close=document.getElementById('contactClose');close.setAttribute('aria-label',t.close);close.title=t.close;
   for(const key of ['name','email','phone','message'])form.querySelector('[data-contact-label="'+key+'"]').textContent=t[key];
   document.getElementById('contactConsentText').innerHTML=t.consent;
   button.textContent=button.disabled?t.sending:t.submit;
   status.textContent=resultKey?t[resultKey]:'';
 }
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('umi:contact-open',translate);
 translate();
 form.addEventListener('submit',async e=>{
   e.preventDefault();resultKey='';status.textContent='';if(!form.reportValidity())return;
   button.disabled=true;translate();
   try{
     const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.elements.name.value.trim(),email:form.elements.email.value.trim(),phone:form.elements.phone.value.trim(),message:form.elements.message.value.trim(),website:form.elements.website.value,consent:document.getElementById('contactConsent').checked})});
     if(response.ok){resultKey='success';form.reset()}else{resultKey=response.status===503||response.status===404?'unavailable':'error'}
   }catch(_){resultKey='unavailable'}finally{button.disabled=false;translate()}
 });
})();

// Contactos dialog behavior: nav opens, backdrop/close/Escape dismiss, keyboard focus stays inside.
(function(){const dialog=document.getElementById('contactDialog'),panel=document.getElementById('contact'),close=document.getElementById('contactClose');if(!dialog||!panel||!close)return;let previousFocus=null;function open(){previousFocus=document.activeElement;document.dispatchEvent(new Event('umi:contact-open'));dialog.hidden=false;document.body.classList.add('umiContactModalOpen');close.focus()}function dismiss(){dialog.hidden=true;document.body.classList.remove('umiContactModalOpen');if(location.hash==='#contact')history.replaceState(null,'',location.pathname+location.search);if(previousFocus&&previousFocus.isConnected)previousFocus.focus()}document.querySelectorAll('a[href="#contact"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open()}));close.addEventListener('click',dismiss);dialog.querySelector('.umiContactBackdrop').addEventListener('click',dismiss);document.addEventListener('keydown',e=>{if(dialog.hidden)return;if(e.key==='Escape'){e.preventDefault();dismiss()}else if(e.key==='Tab'){const focusable=[...panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),textarea:not([disabled]),select:not([disabled])')].filter(el=>el.getClientRects().length);if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});if(location.hash==='#contact')open();window.addEventListener('hashchange',()=>{if(location.hash==='#contact')open()})})();


// V3: accessible mobile header menu; keeps all existing destinations and dialogs.
(function(){
  const toggle=document.getElementById('umiMobileMenuToggle');
  const nav=document.getElementById('umiMobileNav');
  if(!toggle||!nav)return;
  function setOpen(open){
    nav.classList.toggle('is-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  }
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',event=>{if(event.target.closest('a'))setOpen(false)});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
      setOpen(false);toggle.focus();
    }
  });
  document.addEventListener('click',event=>{
    if(toggle.getAttribute('aria-expanded')==='true'&&!toggle.contains(event.target)&&!nav.contains(event.target))setOpen(false);
  });
  window.addEventListener('resize',()=>{if(window.innerWidth>600)setOpen(false)});
})();


/* V3 Ambiente gallery: accessible seamless right-to-left auto-scroll.
   Original image data is left untouched; duplicates are visual-only and aria-hidden. */
const setupUmiGalleryMarquee=(()=>{
  let node=null, originals=[],cycle=0,lastTime=0,pausedUntil=0,hovered=false,touching=false,visible=false;
  let initialized=false,resizeJob=0,position=0,manualStopped=false;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const speed=18; // smooth, relaxed viewing pace on desktop and mobile
  function build(){
    if(!node)return;
    const existing=[...node.children].filter(el=>!el.hasAttribute('data-marquee-copy'));
    node.replaceChildren(...existing);
    originals=existing;
    cycle=0;
    position=0;
    if(motion.matches||!originals.length)return;
    const first=originals[0],last=originals[originals.length-1];
    const gap=parseFloat(getComputedStyle(node).columnGap)||0;
    cycle=last.offsetLeft+last.offsetWidth-first.offsetLeft+gap;
    if(!Number.isFinite(cycle)||cycle<=0)return;
    // Allow room for manual swipes in both directions before returning to the repeating cycle.
    const target=Math.max(node.clientWidth+2*cycle,3*cycle);
    let repetitions=0;
    while(node.scrollWidth<target&&repetitions<20){
      originals.forEach(el=>{
        const copy=el.cloneNode(true);
        copy.dataset.marqueeCopy='1';
        copy.setAttribute('aria-hidden','true');
        copy.querySelectorAll('img').forEach(im=>{im.alt='';im.loading='lazy'});
        node.append(copy);
      });
      repetitions++;
    }
    node.scrollLeft=0;
    position=0;
    lastTime=0;
  }
  function tick(now){
    if(node){
      const dt=lastTime?Math.min(now-lastTime,80):0;
      if(cycle>0){
        if(manualStopped){
          // Once a visitor takes control, never restart automatic motion this page load.
          position=node.scrollLeft;
        }else if(touching||hovered||now<pausedUntil){
          // A swipe, arrow click or inertial scrolling owns the position. Follow it
          // instead of resuming from the old value and fighting the user's input.
          position=node.scrollLeft;
        }else if(visible&&!document.hidden&&!motion.matches){
          // Each repeated copy has the same width, so modulo resets seamlessly.
          // Crucially, normalize user scrolling too: otherwise Safari can sit at
          // the end of the duplicated strip and appear frozen.
          const normalized=((position%cycle)+cycle)%cycle;
          if(Math.abs(normalized-position)>1){
            position=normalized;
            node.scrollLeft=position;
          }
          position+=dt*speed/1000;
          node.scrollLeft=position;
        }
      }
    }
    lastTime=now;
    requestAnimationFrame(tick);
  }
  return function(gallery){
    if(!gallery)return;
    if(node!==gallery){node=gallery;initialized=false}
    build();
    if(initialized)return;
    initialized=true;
    const observer=new IntersectionObserver(entries=>{visible=!!entries[0]?.isIntersecting},{threshold:0.05});
    observer.observe(gallery);
    // Touch browsers synthesize mouseenter after tapping; only hover-pause on real hover pointers.
    if(window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      gallery.addEventListener('mouseenter',()=>{hovered=true});
      gallery.addEventListener('mouseleave',()=>{hovered=false;pausedUntil=performance.now()+1200});
    }
    gallery.addEventListener('touchstart',()=>{manualStopped=true;touching=true;pausedUntil=Infinity},{passive:true});
    gallery.addEventListener('touchend',()=>{touching=false;hovered=false;position=gallery.scrollLeft},{passive:true});
    gallery.addEventListener('touchcancel',()=>{touching=false;position=gallery.scrollLeft},{passive:true});
    gallery.addEventListener('wheel',()=>{manualStopped=true},{passive:true});
    gallery.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'||event.pointerType==='pen')manualStopped=true},{passive:true});
    gallery.addEventListener('focusin',()=>{hovered=true});
    gallery.addEventListener('focusout',()=>{hovered=false;position=gallery.scrollLeft;pausedUntil=performance.now()+1500});
    const prev=document.getElementById('galleryPrev');
    const next=document.getElementById('galleryNext');
    for(const button of [prev,next])if(button){
      button.addEventListener('click',()=>{
        manualStopped=true;
        pausedUntil=Infinity;
        if(button===prev&&cycle>0&&gallery.scrollLeft<gallery.clientWidth){
          gallery.scrollLeft+=cycle;
        }
        // Wait for the smooth arrow scroll to finish before following its new position.
        window.setTimeout(()=>{if(node===gallery)position=gallery.scrollLeft},850);
      },{capture:true});
    }
    window.addEventListener('resize',()=>{
      clearTimeout(resizeJob);
      resizeJob=setTimeout(()=>{
        const previous=node?.scrollLeft||0;
        build();
        if(manualStopped&&node){node.scrollLeft=previous;position=node.scrollLeft}
        else pausedUntil=performance.now()+1200;
      },180);
    });
    if(!motion.matches)requestAnimationFrame(tick);
    else motion.addEventListener('change',()=>{build();requestAnimationFrame(tick)},{once:true});
  };
})();
