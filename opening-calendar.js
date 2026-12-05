/* UMI shared operating calendar. Civil dates use UTC arithmetic; today uses Lisbon. */
(function(root){
  'use strict';
  const DEFAULT_HOURS={lunch:'12:00–15:00',dinner:'19:00–23:00'};
  const sessions=['lunch','dinner'];
  const iso=d=>d.toISOString().slice(0,10);
  const stamp=s=>new Date(s+'T00:00:00Z');
  const valid=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(+stamp(s))&&iso(stamp(s))===s;
  const minute=s=>{const [h,m]=s.split(':').map(Number);return h*60+m};
  const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  function range(s){
    if(typeof s!=='string')throw Error('Invalid opening hours');
    const m=s.trim().match(/^([01]\d|2[0-3]):([0-5]\d)\s*[-–]\s*([01]\d|2[0-3]):([0-5]\d)$/);
    if(!m)throw Error('Expected HH:mm–HH:mm');
    const start=m[1]+':'+m[2],end=m[3]+':'+m[4];
    if(start>=end)throw Error('Invalid opening hours interval');
    return {start,end};
  }
  function normalize(c){
    if(!c||!Array.isArray(c.closed_weekdays)||!Array.isArray(c.open_dates)||!Array.isArray(c.closed_dates))throw Error('Invalid calendar');
    if(!c.closed_weekdays.every(v=>Number.isInteger(v)&&v>=0&&v<=6)||!c.open_dates.every(valid)||!c.closed_dates.every(valid))throw Error('Invalid calendar dates');
    const raw=c.closed_sessions;
    if(!Array.isArray(raw)&&(!raw||typeof raw!=='object'))throw Error('Invalid session closures');
    const closures=Object.create(null),overrides=Object.create(null);
    for(const row of Array.isArray(raw)?raw:Object.entries(raw).map(([date,sessions])=>({date,sessions}))){
      if(!row||!valid(row.date)||!Array.isArray(row.sessions)||!row.sessions.length||!row.sessions.every(s=>sessions.includes(s)))throw Error('Invalid session closure');
      closures[row.date]=[...new Set([...(closures[row.date]||[]),...row.sessions])];
    }
    const regular={lunch:range(c.regular_hours?.lunch??DEFAULT_HOURS.lunch),dinner:range(c.regular_hours?.dinner??DEFAULT_HOURS.dinner)};
    if(regular.lunch.end>regular.dinner.start)throw Error('Overlapping regular hours');
    if(c.date_details!=null&&!Array.isArray(c.date_details))throw Error('Invalid special details');
    for(const row of c.date_details||[]){
      if(!row||!valid(row.date)||overrides[row.date])throw Error('Invalid or duplicate special date');
      const detail={};
      for(const s of sessions){const value=row[s+'_hours'];if(value!=null&&value!=='')detail[s]=range(value)}
      for(const k of ['note_pt','note_en']){if(row[k]!=null&&typeof row[k]!=='string')throw Error('Invalid note');detail[k]=(row[k]||'').trim()}
      if((detail.lunch||regular.lunch).end>(detail.dinner||regular.dinner).start)throw Error('Overlapping special hours');
      overrides[row.date]=detail;
    }
    const shift=c.holiday_monday_shift;
    if(shift!=null&&(typeof shift!=='object'||typeof shift.enabled!=='boolean'||(shift.enabled&&!valid(shift.start_date))||(shift.include_carnival!=null&&typeof shift.include_carnival!=='boolean')))throw Error('Invalid holiday rest-day rule');
    const periods=c.daily_open_periods??[];
    if(!Array.isArray(periods)||!periods.every(p=>p&&valid(p.start_date)&&valid(p.end_date)&&p.start_date<=p.end_date))throw Error('Invalid daily opening periods');
    return {daily_open_periods:periods.map(p=>({start_date:p.start_date,end_date:p.end_date})),closed_weekdays:[...new Set(c.closed_weekdays)],open_dates:[...new Set(c.open_dates)],closed_dates:[...new Set(c.closed_dates)],closed_sessions:closures,regular,overrides,holiday_monday_shift:shift||{enabled:false}};
  }
  // A Monday holiday (or Tuesday holiday eve) moves the weekly rest to Wednesday.
  // Explicit closures/openings and partial closures still take precedence.
  const holidayCache=new Map();
  function redDay(c,date){
    const y=+date.slice(0,4);
    if(!holidayCache.has(y))holidayCache.set(y,holidays(y));
    return (holidayCache.get(y)[date]||[]).some(h=>h.type==='national'||h.type==='municipal'||(c.holiday_monday_shift.include_carnival&&h.type==='optional'));
  }
  function dailyOpen(c,date){return (c.daily_open_periods||[]).some(p=>date>=p.start_date&&date<=p.end_date)}
  function shiftedRest(c,date){
    const rule=c.holiday_monday_shift;
    if(!rule?.enabled||!c.closed_weekdays.includes(1)||c.closed_weekdays.includes(3))return null;
    const weekday=stamp(date).getUTCDay();
    if(weekday!==1&&weekday!==3)return null;
    const monday=weekday===1?date:offset(date,-2);
    if(dailyOpen(c,monday)||dailyOpen(c,offset(monday,2))||monday<rule.start_date||(!redDay(c,monday)&&!redDay(c,offset(monday,1))))return null;
    return {closed:weekday===3,kind:weekday===3?'shifted-rest':'holiday-opening'};
  }
  function day(c,date){
    if(!valid(date))return null;
    const shift=shiftedRest(c,date);
    const daily=dailyOpen(c,date);
    const weeklyClosed=daily?false:shift?shift.closed:c.closed_weekdays.includes(stamp(date).getUTCDay());
    const closed=c.closed_dates.includes(date)||(!c.open_dates.includes(date)&&weeklyClosed);
    const detail=c.overrides[date],closures=c.closed_sessions[date]||[];
    const out={date,lunch:null,dinner:null,special:!!shift||c.open_dates.includes(date)||c.closed_dates.includes(date)||closures.length>0||!!detail,note_pt:detail?.note_pt||'',note_en:detail?.note_en||''};
    for(const s of sessions)if(!closed&&!closures.includes(s))out[s]=detail?.[s]||c.regular[s];
    out.open=!!(out.lunch||out.dinner);out.partial=out.open&&!(out.lunch&&out.dinner);
    if(daily&&out.open){
      out.note_pt=['Aberto todos os dias durante este período.',out.note_pt].filter(Boolean).join('\n');
      out.note_en=['Open every day during this period.',out.note_en].filter(Boolean).join('\n');
      if(c.closed_weekdays.includes(stamp(date).getUTCDay()))out.special=true;
    }
    if(shift&&((shift.closed&&!out.open)||(!shift.closed&&out.open))){
      const pt=shift.closed?'Descanso semanal transferido para quarta-feira.':'Abertura excecional devido a feriado ou véspera de feriado.';
      const en=shift.closed?'Weekly rest day moved to Wednesday.':'Special opening for a public holiday or its eve.';
      out.note_pt=[pt,out.note_pt].filter(Boolean).join('\n');
      out.note_en=[en,out.note_en].filter(Boolean).join('\n');
    }
    return out;
  }
  function slots(c,date,s,configured){
    const hours=day(c,date)?.[s];if(!hours)return [];
    const start=minute(hours.start),last=minute(hours.end)-60;
    // Normal booking choices remain CMS-managed. Explicitly changed intervals use
    // half-hour slots, stopping one hour before closing (current UMI convention).
    const base=range(DEFAULT_HOURS[s]);
    const changed=hours.start!==base.start||hours.end!==base.end;
    if(changed){const list=[];for(let n=start;n<=last;n+=30)list.push(clock(n));return list}
    return [...new Set((Array.isArray(configured)?configured:[]).filter(v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v)&&minute(v)>=start&&minute(v)<=last))].sort();
  }
  const dateKey=(y,m,d)=>iso(new Date(Date.UTC(y,m-1,d)));
  function offset(date,n){const d=stamp(date);d.setUTCDate(d.getUTCDate()+n);return iso(d)}
  function easter(y){
    const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),v=h+l-7*m+114;
    return dateKey(y,Math.floor(v/31),v%31+1);
  }
  function holidays(y){
    const result=Object.create(null);
    const add=(date,pt,en,type='national')=>(result[date]??=[]).push({pt,en,type});
    const fixed=(m,d,pt,en,type)=>add(dateKey(y,m,d),pt,en,type);
    const pascoa=easter(y);
    fixed(1,1,'Ano Novo','New Year’s Day');add(offset(pascoa,-2),'Sexta-feira Santa','Good Friday');add(pascoa,'Domingo de Páscoa','Easter Sunday');
    fixed(4,25,'Dia da Liberdade','Freedom Day');fixed(5,1,'Dia do Trabalhador','Labour Day');add(offset(pascoa,60),'Corpo de Deus','Corpus Christi');fixed(6,10,'Dia de Portugal','Portugal Day');
    fixed(8,15,'Assunção de Nossa Senhora','Assumption Day');fixed(10,5,'Implantação da República','Republic Day');fixed(11,1,'Dia de Todos os Santos','All Saints’ Day');fixed(12,1,'Restauração da Independência','Restoration of Independence');fixed(12,8,'Imaculada Conceição','Immaculate Conception');fixed(12,25,'Natal','Christmas Day');
    const august=new Date(Date.UTC(y,7,1));const firstSunday=1+(7-august.getUTCDay())%7;
    fixed(8,firstSunday+1,'Feriado Municipal de Peniche — Nossa Senhora da Boa Viagem','Peniche municipal holiday — Nossa Senhora da Boa Viagem','municipal');
    add(offset(pascoa,-47),'Carnaval','Carnival','optional');
    fixed(1,6,'Dia de Reis','Epiphany','occasion');fixed(2,14,'Dia dos Namorados','Valentine’s Day','occasion');fixed(3,8,'Dia Internacional da Mulher','International Women’s Day','occasion');fixed(3,19,'Dia do Pai','Father’s Day','occasion');
    const may=new Date(Date.UTC(y,4,1));fixed(5,1+(7-may.getUTCDay())%7,'Dia da Mãe','Mother’s Day','occasion');
    fixed(12,24,'Véspera de Natal','Christmas Eve','occasion');fixed(12,31,'Véspera de Ano Novo','New Year’s Eve','occasion');
    return result;
  }
  function today(now=new Date()){
    const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
    return p.year+'-'+p.month+'-'+p.day;
  }
  function regularText(c,lang,compact=false){
    const en=lang==='en',locale=en?'en-GB':'pt-PT';
    const weekdays=Array.from({length:7},(_,i)=>(i+1)%7).filter(i=>!c.closed_weekdays.includes(i));
    const format=new Intl.DateTimeFormat(locale,{weekday:'long',timeZone:'UTC'});
    const names=weekdays.map(i=>format.format(new Date(Date.UTC(2024,0,7+i))));
    const closed=Array.from({length:7},(_,i)=>(i+1)%7).filter(i=>c.closed_weekdays.includes(i)).map(i=>format.format(new Date(Date.UTC(2024,0,7+i))));
    const normal=weekdays.join(',')==='2,3,4,5,6,0'?(en?'Tuesday to Sunday':'Terça-feira a domingo'):(names.join(', ')||(en?'No regular opening days':'Sem dias de abertura habitual'));
    if(compact){
      const time=v=>en?v:v.replace(/:00$/,'h').replace(':','h');
      const interval=r=>time(r.start)+'–'+time(r.end);
      if(dailyOpen(c,today()))return (en?'Open every day: ':'Aberto todos os dias: ')+interval(c.regular.lunch)+(en?' and ':' e ')+interval(c.regular.dinner)+'.';
      const closedText=closed.length===1&&c.closed_weekdays.includes(1)?(en?'Closed on Mondays.':'Encerrado à segunda-feira.'):(closed.length?(en?'Closed: ':'Encerrado: ')+closed.join(', ')+'. ':'');
      return normal+': '+interval(c.regular.lunch)+(en?' and ':' e ')+interval(c.regular.dinner)+'.\n'+(closedText?closedText.trim()+' ':'')+(en?'Except on special dates.':'Exceto em datas especiais.');
    }
    const fmtDate=s=>{const [y,m,d]=s.split('-');return d+'/'+m+'/'+y};
    const periods=(c.daily_open_periods||[]).map(p=>'\n'+(en?'Open every day: ':'Aberto todos os dias: ')+fmtDate(p.start_date)+' – '+fmtDate(p.end_date)+'.').join('');
    return normal+': '+c.regular.lunch.start+'–'+c.regular.lunch.end+' / '+c.regular.dinner.start+'–'+c.regular.dinner.end+'.'+(closed.length?'\n'+(en?'Closed: ':'Encerrado: ')+closed.join(', ')+'.':'')+'\n'+(c.holiday_monday_shift?.enabled&&c.closed_weekdays.includes(1)&&!c.closed_weekdays.includes(3)?(en?'If Monday is a public holiday or its eve, we close on Wednesday instead.':'Se segunda-feira for feriado ou véspera de feriado, encerramos na quarta-feira.'):(en?'Except on special dates.':'Exceto em datas especiais.'))+periods;
  }
  root.UMIOpeningCalendar=Object.freeze({normalize,day,slots,holidays,today,regularText,dateKey,valid,easter});
})(globalThis);
