'use strict';
const deck = document.body.classList.contains('deck');
const params = new URLSearchParams(location.search);
const he = params.has('lang') ? params.get('lang') === 'he' : navigator.language.startsWith('he');
const t = (en, hebrew) => he ? hebrew : en;
const lang = t('en','he'), dir = t('ltr','rtl'), arrow = t('→','←');
document.documentElement.lang = lang;
document.documentElement.dir = dir;
const root = document.querySelector('#app');
const mail = 'mailto:hello@oraxsys.com?subject=ORAXSYS%20Demo';
const home = './?lang='+lang, show = 'presentation/?lang='+lang;
const logo = '<a class="logo" href="'+home+'"><img src="assets/logo/oraxsys-light.png" alt="ORAXSYS"></a>';
const demo = t('Request a demo','תיאום הדגמה'), explore = t('Platform','היכולות'), cases = t('Use cases','תרחישים');
const present = t('Presentation','מצגת'), next = t('Next','הבא'), prev = t('Previous','הקודם');
const label = t('Enterprise AI orchestration','תזמור בינה מלאכותית בארגון');
const headline = t('AI agents, systems and people.<br><em>One workflow.</em>','סוכני AI, מערכות<br>ואנשים.<br><em>תהליך אחד.</em>');
const summary = t('Build workflows that connect AI agents to your business systems. Decide where people step in and track every run from start to finish.','חברו סוכני AI למערכות הארגון, קבעו מתי נדרש אישור אנושי ועקבו אחר כל ריצה מתחילתה ועד סופה.');
const contact = t('Which workflow should we explore?','איזה תהליך תרצו לראות בפעולה?');
const invite = t('Bring one real scenario. We’ll walk through the systems, decisions and exceptions together.','הביאו תרחיש אמיתי מהארגון שלכם. נעבור יחד על המערכות, ההחלטות והמקרים החריגים.');
const data = [...chapters,...scenarios].map(row => [row[0],...row[he?2:1].split('|')]);
const count = chapters.length, total = data.length+2;
const pad = n => String(n).padStart(2,'0');
const language = '<button id="language" lang="'+t('he','en')+'">'+t('עברית','English')+'</button>';
const play = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2L14 8L4 14Z" fill="currentColor"/></svg>';
document.title = 'ORAXSYS | '+(deck?present:label);
function flow(){
 const nodes = [
 [65,201,t('Event','אירוע'),'M14 1L3 14H11L9 23L21 9H13Z'],
 [226,90,t('AI agent','סוכן AI'),'M10 2Q10 12 1 12Q10 12 10 22Q10 12 19 12Q10 12 10 2M19 1V7M16 4H22'],
 [226,312,t('Data check','בדיקת נתונים'),'M3 6C3 0 21 0 21 6S3 12 3 6V18C3 24 21 24 21 18V6M3 12C3 18 21 18 21 12'],
 [382,201,t('Approval','אישור אנושי'),'M11 3A4 4 0 1 0 11 11A4 4 0 1 0 11 3M2 21Q2 13 12 14M14 18L17 21L23 14'],
 [530,201,t('Update','עדכון'),'M3 12L9 18L21 5']];
 return `<svg class="flow" viewBox="0 0 600 410" role="img" aria-label="${t('An event starts an AI review and data check before approval and update','אירוע מפעיל סוכן ובדיקת נתונים לפני אישור ועדכון')}">
 <defs><linearGradient id="line"><stop stop-color="#6138fe"/><stop offset="1" stop-color="#00add6"/></linearGradient>
 <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="#bfcbe6"/></pattern></defs>
 <rect width="600" height="410" fill="url(#dots)" opacity=".65"/>
 ${[-1,1].map(sign=>`<g transform="translate(0 201) scale(1 ${sign})"><path class="wire" d="M65 0H107Q138 0 138 31V80Q138 111 169 111H268Q302 111 302 80V31Q302 0 336 0H530"/><path class="pulse" d="M65 0H107Q138 0 138 31V80Q138 111 169 111H268Q302 111 302 80V31Q302 0 336 0H530"/></g>`).join('')}
 ${nodes.map(([x,y,name,path],i)=>`<g transform="translate(${x} ${y})"><rect x="-39" y="-39" width="78" height="78" rx="23" fill="${i===1?'#5238ec':'white'}" stroke="${i===1?'#674dff':'#ccd8ef'}" class="node"/><path d="${path}" transform="translate(-19 -19) scale(1.58)" fill="none" stroke="${i===1?'white':i===4?'#009e98':'#4746df'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><text text-anchor="middle" y="69">${name}</text></g>`).join('')}</svg>`;
}
function detail(i){
 const [id,name,title,sub,...fields]=data[i];
 return `<div class="detail"><small>${i<count?explore:cases} / ${name}</small><h2>${title}</h2><p>${sub}</p><div class="points">${[0,1,2].map(j=>`<article><bdi>${pad(j+1)}</bdi><h3>${fields[j*2]}</h3><p>${fields[j*2+1]}</p></article>`).join('')}</div></div>`;
}
function cover(){
 return `<div class="hero wrap"><div><small>${label}</small><h1>${headline}</h1><p>${summary}</p>${deck?'':`<div class="buttons"><a class="primary" href="${show}">${play} ${t('View presentation','לצפייה במצגת')}</a><a href="#platform">${t('Explore platform','כל היכולות')} ↓</a></div>`}</div>${flow()}</div>`;
}
function end(){
 return `<div class="wrap close"><small>ORAXSYS</small><h2>${contact}</h2><p>${invite}</p><a class="primary" href="${mail}">hello@oraxsys.com ${arrow}</a></div>`;
}
function site(){
 const nav = [['platform',explore],['marketplace',t('Extensions','תוספים')],['cases',cases]];
 root.innerHTML = `<header><div class="wrap bar">${logo}<nav>${nav.map(([id,name])=>`<a href="#${id}">${name}</a>`).join('')}<a href="${show}">${present}</a></nav>${language}<a class="primary" href="${mail}">${demo}</a></div></header>
 <main><section class="wash">${cover()}</section>
 <section id="platform" class="wrap block"><small>ORAXSYS / 01</small><h2>${t('Explore the platform','יכולות המערכת')}</h2>
 <div class="catalog"><div class="list">${data.slice(0,count).map(([id,name],i)=>`<a href="#${id}"><bdi>${pad(i+1)}</bdi> ${name}</a>`).join('')}</div><div id="panel" aria-live="polite"></div></div></section>
 <section id="cases" class="wash"><div class="wrap block"><small>ORAXSYS / 02</small><h2>${t('Workflows in practice','תהליכים לדוגמה')}</h2>
 <div class="choices">${data.slice(count).map(([id,name])=>`<a href="#${id}">${name}</a>`).join('')}</div><div id="example" aria-live="polite"></div></div></section>
 <section class="contact">${end()}</section></main><footer class="wrap bar">${logo}<a href="${show}">${present} ${arrow}</a><a href="#top">${t('Back to top','חזרה למעלה')} ↑</a></footer>`;
 function select(i){
  const feature=i<count;
  const panel=document.querySelector(feature?'#panel':'#example');
  panel.innerHTML=detail(i)+`<a class="inset" href="${show}#${data[i][0]}">${play} ${t('Present this topic','הצגת הנושא במצגת')}</a>`;
  document.querySelectorAll(feature?'.list a':'.choices a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+data[i][0]?'true':'false'));
 }
 function route(){
  const id=location.hash.slice(1), i=data.findIndex(row=>row[0]===id);
  if(i>=0){select(i);document.querySelector(i<count?(innerWidth<=800?'#panel':'.catalog'):'.choices').scrollIntoView();}
  else if(id==='top')window.scrollTo(0,0);
  else if(['platform','cases'].includes(id))document.getElementById(id).scrollIntoView();
 }
 select(0);select(count);route();window.addEventListener('hashchange',route);
 root.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.hash && a.hash===location.hash && a.getAttribute('href').startsWith('#'))route();});
}
function presentation(){
 const keys=['intro',...data.map(d=>d[0]),'contact'];
 const names=[t('Overview','סקירה'),...data.map(d=>d[1]),demo];
 root.innerHTML=`<header><div class="bar wrap">${logo}${language}<a download href="ORAXSYS-${lang}.pdf">PDF ↓</a><button id="full">${t('Full screen','מסך מלא')}</button><a href="${home}">${t('Website','לאתר')} ↗</a></div></header>
 <main>${keys.map((id,i)=>`<section class="slide" hidden>${i===0?cover():i===total-1?end():'<div class="wrap">'+detail(i-1)+'</div>'}</section>`).join('')}</main>
 <footer><div class="bar wrap"><button id="back">${t('←','→')} ${prev}</button><select aria-label="${present}">${names.map((s,i)=>`<option value="${i}">${pad(i+1)} · ${s}</option>`).join('')}</select><output dir="ltr" aria-live="polite"></output><button class="primary" id="next">${next} ${arrow}</button></div><progress max="${total}"></progress></footer>`;
 const slides=[...root.querySelectorAll('.slide')],picker=root.querySelector('select');
 const back=root.querySelector('#back'),forward=root.querySelector('#next'),full=root.querySelector('#full');
 let index=0;
 function render(){
  index=Math.max(0,keys.indexOf(location.hash.slice(1)));
  slides.forEach((s,i)=>s.hidden=i!==index);
  picker.value=index;back.disabled=index===0;forward.disabled=index===total-1;
  root.querySelector('output').textContent=pad(index+1)+' / '+total;
  root.querySelector('progress').value=index+1;
  document.title='ORAXSYS | '+names[index];
  root.querySelector('main').scrollTop=0;
 }
 function go(i){if(i>=0&&i<total)location.hash=keys[i];}
 picker.onchange=()=>go(+picker.value);
 back.onclick=()=>go(index-1);forward.onclick=()=>go(index+1);
 full.hidden=!document.fullscreenEnabled;
 full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{full.hidden=true;}};
 document.onfullscreenchange=()=>full.textContent=document.fullscreenElement?t('Exit full screen','יציאה ממסך מלא'):t('Full screen','מסך מלא');
 window.addEventListener('hashchange',render);
 window.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return;
  const offsets={ArrowRight:he?-1:1,ArrowLeft:he?1:-1,PageDown:1,PageUp:-1};
  if(e.key in offsets){e.preventDefault();go(index+offsets[e.key]);}
  if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:total-1);}
 });
 let start;
 const stage=root.querySelector('main');
 stage.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null;
 stage.ontouchend=e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))go(index+Math.sign(dx)*(he?1:-1));
  start=null;
 };
 render();
}
if(deck)presentation();else site();
document.getElementById('language').onclick=()=>{
 const url=new URL(location.href);url.searchParams.set('lang',t('he','en'));location.assign(url.href);
};
