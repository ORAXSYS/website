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
const logo = '<a class="brand" dir="ltr" href="'+home+'"><img src="assets/logo/oraxsys-light.png" alt="ORAXSYS"></a>';
const demo = t('Request a demo','תיאום הדגמה'), explore = t('Platform','היכולות'), cases = t('Use cases','תרחישים');
const present = t('Presentation','מצגת'), next = t('Next','הבא'), prev = t('Previous','הקודם');
const label = t('Enterprise AI orchestration','תזמור סוכני AI בארגון');
const headline = t('AI agents and people. <em>One workflow.</em>','סוכני AI ואנשים. <em>תהליך אחד.</em>');
const summary = t('Connect agents to business systems, decide where people step in and follow each run in real time.','חברו סוכנים למערכות הארגון, החליטו מתי נדרש אישור אנושי ועקבו אחר כל שלב בזמן אמת.');
const contact = t('Which workflow should we explore?','איזה תהליך תרצו לראות בפעולה?');
const invite = t('Bring one real scenario. We’ll walk through the systems, decisions and exceptions together.','הביאו תרחיש אמיתי מהארגון שלכם. נעבור יחד על המערכות, ההחלטות והמקרים החריגים.');
const data = [...chapters,...scenarios].map(row => [row[0],...row[he?2:1].split('|')]);
const count = chapters.length;
const pad = n => String(n).padStart(2,'0');
const language = '<button id="language" lang="'+t('he','en')+'">'+t('עברית','English')+'</button>';
const play = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2L14 8L4 14Z" fill="currentColor"/></svg>';
document.title = 'ORAXSYS | '+(deck?present:label);
const paths=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M2 9h6v6H2zM16 3h6v6h-6zM16 15h6v6h-6zM8 12h4V6h4M12 12v6h4','M1 12h5l4-9 4 18 4-9h5'];
const screens=[
 ['center',t('Command center','מרכז הבקרה'),t('Active runs and exceptions awaiting review','ריצות פעילות וחריגות שמחכות לטיפול')],
 ['flow',t('Flow designer','עורך התהליכים'),t('Order validation and approval routing','בדיקת הזמנה והעברת חריגה לאישור')],
 ['health',t('Activity & health','פעילות וחיבורים'),t('Event timeline and service health','ציר זמן ומצב החיבור לשירותים')]
];
const groups=[
 [0,t('Design','תכנון')],[2,t('AI & knowledge','סוכנים וידע')],[5,t('Systems & data','מערכות ונתונים')],
 [8,t('Operations','תפעול')],[12,t('Governance & deployment','ניהול ופריסה')]
];
const slug = i=>data[i][0];
const goToDeck=(id,title)=>`<a class="launch" href="${show}#${id}">${play}${title}</a>`;
const imageFor=i=>`<img src="assets/${screens[i][0]}.png" alt="${screens[i][2]}" data-n="${i}">`;
function preview(i){
 return `<figure><figcaption><span>${screens[i][2]}</span><button data-expand="${i}">${t('Expand','הגדלה')} ↗</button></figcaption><button id="zoom" data-expand="${i}">${imageFor(i)}</button></figure>`;
}
function heading(){
 return `<small>${label}</small><h1>${headline}</h1><p>${summary}</p>`;
}
function end(){
 return `<div class="end"><small>ORAXSYS</small><h2>${contact}</h2><p>${invite}</p><a class="launch" dir="ltr" href="${mail}">hello@oraxsys.com ↗</a></div>`;
}
function detail(i){
 const [id,name,title,sub,...fields]=data[i];
 const group=i<count?groups.filter(([start])=>start<=i).at(-1)[1]:cases;
 return `<div class="detail ${i>=count?'scenario':i%2?'split':''}"><div class="lead"><small>${group} <span> / </span> ${name}</small><h2>${title}</h2><p>${sub}</p></div><div class="points">${[0,1,2].map(j=>`<article><strong dir="ltr">${pad(j+1)}</strong><div><h3>${fields[j*2]}</h3><p>${fields[j*2+1]}</p></div></article>`).join('')}</div></div>`;
}
function site(){
 const nav=[['platform',explore],['marketplace',t('Extensions','תוספים')],['cases',cases]];
 const tabs=screens.map(([,name],i)=>`<button data-screen="${i}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="${paths[i]}"/></svg>${name}</button>`).join('');
 const list=data.slice(0,count).map(([id,name],i)=>{
   const group=groups.find(([start])=>start===i);
   return (group?`<h3>${group[1]}</h3>`:'')+`<a href="#${id}">${name}</a>`;
 }).join('');
 root.innerHTML=`<header>${logo}<nav id="navigation">${nav.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')}<a href="${show}">${present}</a></nav>
 <div class="actions">${language}<a class="cta" href="${mail}">${demo}</a><button id="menu" aria-controls="navigation" aria-expanded="false" aria-label="${t('Menu','תפריט')}">☰</button></div></header>
 <main><section class="hero">${heading()}<div class="tabs">${tabs}</div><div id="gallery" aria-live="polite"></div>
 <div class="links">${goToDeck('intro',t('View presentation','לצפייה במצגת'))}<a href="#platform">${t('Explore the platform','לכל היכולות')} ↓</a></div></section>
 <section id="platform" class="wrap block"><small>ORAXSYS / 01</small><h2>${t('Explore the platform','יכולות המערכת')}</h2>
 <div class="catalog"><div class="list">${list}</div><select id="topics" aria-label="${explore}">${data.slice(0,count).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select><div id="panel" aria-live="polite"></div></div></section>
 <section id="cases"><div class="wrap block"><small>ORAXSYS / 02</small><h2>${t('Workflows in practice','תהליכים לדוגמה')}</h2>
 <div class="choices">${data.slice(count).map(([id,name])=>`<a href="#${id}">${name}</a>`).join('')}</div><div id="example" aria-live="polite"></div></div></section>
 <section class="wrap pitch">${end()}<div>${goToDeck('intro',t('Open presentation','פתיחת המצגת'))}<a download href="ORAXSYS-${lang}.pdf">${t('Download PDF','הורדת PDF')} ↓</a></div></section></main>
 <footer class="sitefoot wrap">${logo}<a href="#top">${t('Back to top','חזרה למעלה')} ↑</a></footer>`;
 const menu=document.querySelector('#menu'),navBar=menu.closest('header');
 menu.onclick=()=>menu.setAttribute('aria-expanded',navBar.classList.toggle('open'));
 navBar.querySelector('nav').onclick=()=>{navBar.classList.remove('open');menu.setAttribute('aria-expanded','false')};
 const screenButtons=[...document.querySelectorAll('[data-screen]')];
 function chooseScreen(i){
  screenButtons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  document.querySelector('#gallery').innerHTML=preview(i);
 }
 screenButtons.forEach((button,i)=>button.onclick=()=>chooseScreen(i));
 chooseScreen(0);
 const topics=document.querySelector('#topics');
 topics.onchange=()=>location.hash=topics.value;
 function select(i){
  const feature=i<count;
  if(feature)topics.value=slug(i);
  const panel=document.querySelector(feature?'#panel':'#example');
  panel.innerHTML=detail(i)+goToDeck(slug(i),t('Present this topic','הצגת הנושא במצגת'));
  document.querySelectorAll(feature?'.list a':'.choices a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+slug(i)?'true':'false'));
 }
 function route(){
  const id=location.hash.slice(1),i=data.findIndex(row=>row[0]===id);
  if(i>=0){select(i);document.querySelector(i<count?'.catalog':'.choices').scrollIntoView();}
  else if(id==='top')window.scrollTo(0,0);
  else if(['platform','cases'].includes(id))document.getElementById(id).scrollIntoView();
 }
 select(0);select(count);route();window.addEventListener('hashchange',route);
 root.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.hash && a.hash===location.hash && a.getAttribute('href').startsWith('#'))route();});
}
function presentation(){
 const pages=[['intro',t('Overview','סקירה'),`<div class="opening">${heading()}</div>`]];
 function addScreen(i){
  const [id,name,caption]=screens[i];
  pages.push(['screen-'+id,name,`<div class="product"><small>${name}</small><h2>${caption}</h2><button data-expand="${i}">${imageFor(i)}</button><button class="hint" data-expand="${i}">${t('Expand','הגדלה')} ↗</button></div>`]);
 }
 addScreen(0);
 data.forEach((row,i)=>{
  pages.push([row[0],row[1],detail(i)]);
  if(i===0)addScreen(1);
  if(i===10)addScreen(2);
 });
 pages.push(['contact',demo,end()]);
 const keys=pages.map(p=>p[0]),names=pages.map(p=>p[1]),total=pages.length;
 root.innerHTML=`<header>${logo}${language}<a download href="ORAXSYS-${lang}.pdf">PDF ↓</a><button id="full">${t('Full screen','מסך מלא')}</button><a href="${home}">${t('Website','לאתר')} ↗</a></header>
 <main>${pages.map(([id,name,body],i)=>`<section class="slide" hidden><div class="wrap"><div class="folio" dir="ltr"><span class="brand"><img src="assets/logo/oraxsys-light.png" alt="ORAXSYS"></span>${pad(i+1)} / ${total}</div>${body}</div></section>`).join('')}</main>
 <footer><div class="bar wrap"><button id="back">${t('←','→')} ${prev}</button><select aria-label="${present}">${names.map((s,i)=>`<option value="${i}">${pad(i+1)} · ${s}</option>`).join('')}</select><output dir="ltr" aria-live="polite"></output><button class="launch" id="next">${next} ${arrow}</button></div><progress max="${total}"></progress></footer>`;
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
  root.querySelector('header a:last-child').href=home+(data.some(d=>d[0]===keys[index])?'#'+keys[index]:'');
 }
 function go(i){if(i>=0&&i<total)location.hash=keys[i];}
 picker.onchange=()=>go(+picker.value);
 back.onclick=()=>go(index-1);forward.onclick=()=>go(index+1);
 full.hidden=!document.fullscreenEnabled;
 full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{full.hidden=true;}};
 document.onfullscreenchange=()=>full.textContent=document.fullscreenElement?t('Exit full screen','יציאה ממסך מלא'):t('Full screen','מסך מלא');
 window.addEventListener('hashchange',render);
 window.addEventListener('keydown',e=>{
  if(document.querySelector("dialog[open]")||e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return;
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
const modal=document.createElement('dialog');
modal.innerHTML=`<button>${t('Close','סגירה')} ×</button><div><img></div>`;
document.body.appendChild(modal);
modal.querySelector('button').onclick=()=>modal.close();
root.addEventListener('click',e=>{
 const button=e.target.closest('[data-expand]');
 if(!button)return;
 const i=Number(button.dataset.expand),img=modal.querySelector('img');
 img.src='assets/'+screens[i][0]+'.png';img.alt=screens[i][2];
 modal.showModal();modal.querySelector('div').scrollLeft=0;
});
document.querySelector('#language').onclick=()=>{
 const url=new URL(location.href);url.searchParams.set('lang',t('he','en'));location.assign(url.href);
};
