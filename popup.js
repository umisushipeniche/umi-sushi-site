/* UMI operating-hours dialog. Opened only from the footer Horário button.
 * Ordinary hours always available; special-date poster is optional, from content/popup.json.
 * Booking-date rules remain managed separately by content/booking-calendar.json.
 */
(()=>{'use strict';
  const trigger=document.getElementById('umiHoursButton');
  const overlay=document.getElementById('umiEventOverlay');
  const panel=document.getElementById('umiEventPanel');
  const title=document.getElementById('umiEventTitle');
  const close=document.getElementById('umiEventClose');
  const usualTitle=document.getElementById('umiRegularHoursTitle');
  const usualText=document.getElementById('umiRegularHoursText');
  const special=document.getElementById('umiEventSpecial');
  const specialTitle=document.getElementById('umiEventSpecialTitle');
  const image=document.getElementById('umiEventImage');
  if(!trigger||!overlay||!panel||!title||!close||!usualTitle||!usualText||!special||!specialTitle||!image)return;

  let previousFocus=null,cfg=null,loadedImagePath='';
  const getLang=()=>document.documentElement.lang==='en'?'en':'pt';
  function localDate(){
    const pieces=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const parts=Object.fromEntries(pieces.filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));
    return parts.year+'-'+parts.month+'-'+parts.day;
  }
  function isActive(config){
    if(!config||config.enabled!==true)return false;
    const today=localDate();
    return !(config.start_date&&today<config.start_date)&&!(config.end_date&&today>config.end_date);
  }
  function renderLanguage(){
    const en=getLang()==='en';
    title.textContent=en?'Opening hours':'Horário';
    usualTitle.textContent=en?'Regular opening hours':'Horário habitual';
    usualText.textContent=en
      ? 'Tuesday to Sunday: 12:00–15:00 / 19:00–23:00.\nClosed on Mondays, except special dates.'
      : 'Terça a domingo: 12h–15h / 19h–23h.\nSegunda-feira encerrado, exceto em datas especiais.';
    close.setAttribute('aria-label',en?'Close':'Fechar');
    if(cfg){
      specialTitle.textContent=(en?cfg.title_en:cfg.title_pt)||cfg.title_pt||'Horário especial';
      image.alt=(en?cfg.image_alt_en:cfg.image_alt_pt)||specialTitle.textContent;
    }
  }
  function displayPoster(){
    const path=typeof cfg?.image==='string'?cfg.image.replace(/^\//,''):'';
    if(!isActive(cfg)||typeof path!=='string'||!/^assets\/[a-z0-9/_-]+\.(?:webp|png|jpe?g)$/i.test(path)){
      special.hidden=true;
      return;
    }
    renderLanguage();
    if(loadedImagePath===path){special.hidden=false;return}
    const preload=new Image();
    preload.onload=()=>{
      if(overlay.hidden||!isActive(cfg))return;
      image.src=path;
      loadedImagePath=path;
      special.hidden=false;
    };
    preload.onerror=()=>{special.hidden=true};
    preload.src=path;
  }
  function open(){
    previousFocus=document.activeElement;
    renderLanguage();
    special.hidden=true;
    overlay.hidden=false;
    trigger.setAttribute('aria-expanded','true');
    document.body.classList.add('umiEventOpen');
    close.focus({preventScroll:true});
    displayPoster();
  }
  function dismiss(){
    overlay.hidden=true;
    trigger.setAttribute('aria-expanded','false');
    document.body.classList.remove('umiEventOpen');
    (previousFocus?.isConnected?previousFocus:trigger).focus({preventScroll:true});
  }
  trigger.addEventListener('click',()=>overlay.hidden?open():dismiss());
  close.addEventListener('click',dismiss);
  overlay.addEventListener('click',event=>{if(event.target===overlay)dismiss()});
  document.addEventListener('keydown',event=>{
    if(overlay.hidden)return;
    if(event.key==='Escape'){event.preventDefault();dismiss();return}
    if(event.key==='Tab'){
      const focusables=[...panel.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length);
      if(!focusables.length){event.preventDefault();close.focus();return}
      const first=focusables[0],last=focusables[focusables.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
    }
  });
  fetch('content/popup.json',{cache:'no-store'})
    .then(response=>{if(!response.ok)throw Error('hours configuration unavailable');return response.json()})
    .then(data=>{cfg=data;if(!overlay.hidden)displayPoster()})
    .catch(()=>{/* Regular hours remain visible if the special notice cannot be loaded. */});
})();