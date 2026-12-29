const BOT='vitrina_botsayt_bot',$a=document.getElementById('app');
const LANGS=[['cy','Ўзб'],['la','Özb'],['ru','Рус'],['en','Eng']];
try{lang=localStorage.getItem('vl')||(/^ru/.test(navigator.language)?'ru':/^en/.test(navigator.language)?'en':'la')}catch{}
if(!LANGS.some(l=>l[0]===lang))lang='la';
const TG=/tgWebApp/.test(location.hash)||!!window.TelegramWebviewProxy;
let f=null,v=null,S=null,chat=[],open=false,sound=0;
const D=()=>f.v[v],esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const U={h:'Sohangizni tanlang va eşikdan kiring|Выберите свою сферу и заходите|Pick your field and step inside',
 l:'Har bir eşik ortida uçta tayyor ğoya: sayt va Telegram bot birga işlaydi. Bosib köring, hammasi jonli.|За каждой дверью три готовые идеи: сайт и Telegram-бот работают вместе. Нажимайте, всё живое.|Behind every door are three ideas: a website and a Telegram bot working together. Press anything, it is live.',
 p:'Uçtadan birini oçing|Откройте один из трёх|Open one of three',pl:'Rasm emas, haqiqiy namuna: içiga kirib, tugmalarni bosasiz.|Это не картинки: внутри всё нажимается.|These are not pictures: everything inside can be pressed.',
 go:'Kiriş|Войти|Open',best:'Bizning tanlov|Наш выбор|Our pick',back:'Orqaga|Назад|Back',re:'Qaytadan boşlaş|Начать заново|Start over',
 what:'Bu sizga nima beradi|Что это вам даёт|What you get',want:'Menga şunday kerak|Хочу такой же|I want one like this',
 note:'Namuna: maʼlumotlar öylab topilgan. Nom, rang va tugmalar sizga moslanadi, narxi vazifaga qarab kelişiladi.|Демо: данные вымышлены. Название, цвета и кнопки сделаем под вас, цена зависит от задачи.|Demo with made-up data. Name, colours and buttons are adapted to you, and the price depends on the task.',
 bot:'bot|бот|bot',all:'Yozişma|Переписка|Chat',foot:'Barça namunalarda maʼlumotlar öylab topilgan.|Данные во всех демо вымышлены.|All demo data is made up.'};
const langs=()=>`<div class="langs">${LANGS.map(([k,n])=>`<button data-l="${k}" aria-pressed="${k===lang}">${n}</button>`).join('')}</div>`;
const scene=(d,s,still)=>`<div class="sc x-${d.id}${still?' still':''}" style='${d.th}'><div class="sh"><b>${t(d.site)}</b></div>${d.view(s)}</div>`;
const link=()=>`https://t.me/${BOT}?start=p${F.indexOf(f)}${v}`;
function home(){return`<div class="home"><div class="wrap"><div class="top"><span class="brand">Vitrina</span>${langs()}</div><h1>${t(U.h)}</h1><p class="lead">${t(U.l)}</p>
<div class="street">${F.map(x=>`<button class="shop" data-go="${x.id}" style="--c:${x.c};--w:${x.w}"><span class="sign">${t(x.n)}</span><span class="awn"></span><span class="front"><span class="win">${x.win.map(e=>`<i style="font-style:normal">${e}</i>`).join('')}</span><span class="door"><i></i></span></span></button>`).join('')}</div></div><div class="road"></div><div class="foot"><div class="wrap">${t(U.foot)}</div></div></div>`}
function pick(){return`<div class="pick"><div class="wrap"><div class="top"><button class="back" data-go="">← ${t(U.back)}</button>${langs()}</div><h1>${t(f.n)}: ${t(U.p).toLowerCase()}</h1><p>${t(U.pl)}</p>
<div class="three">${f.v.map((d,i)=>`<article class="var" data-go="${f.id}-${i+1}">${i?'':`<span class="best">${t(U.best)}</span>`}<div class="pv" style='${d.th}' inert>${scene(d,d.init(),1)}</div><div class="tx"><h2>${d.ic} ${t(d.n)}</h2><p>${t(d.hook)}</p><button class="go" data-go="${f.id}-${i+1}">${t(U.go)}</button></div></article>`).join('')}</div></div></div>`}
const msgs=()=>chat.map((m,i)=>`<div class="m${m[0]?' me':''}${i===chat.length-1&&chat.length>1?' new':''}" data-k="m${i}">${esc(t(m[1]))}</div>`).join('');
const keys=()=>D().btns(S).map((b,i)=>`<button data-b="${i}" class="${chat.length<2&&!i?'hint':''}">${esc(t(b[1]))}</button>`).join('');
function demo(){const d=D();return`<div class="demo" style='${d.th}'><div class="dbar"><button class="back" data-go="${f.id}">← ${t(U.back)}</button><div class="tabs">${f.v.map((x,i)=>`<button data-go="${f.id}-${i+1}" aria-pressed="${i===v}">${x.ic} ${t(x.n)}</button>`).join('')}</div><span class="sp"></span><button class="ic" data-re title="${t(U.re)}" aria-label="${t(U.re)}">↺</button>${langs()}</div>
<div class="lay"><div class="l"><div id="sc">${scene(d,S)}</div><div class="perks"><h2>${t(U.what)}</h2><ul>${d.perks.map(p=>`<li>${t(p)}</li>`).join('')}</ul><a class="cta" href="${link()}" target="_blank" rel="noopener" data-cta>${t(U.want)}</a><p class="note">${t(U.note)}</p></div></div>
<div class="bot${open?' open':''}" id="bot"><button class="bh" data-open aria-expanded="${open}"><i>${d.ic}</i><b>${t(d.n)}, ${t(U.bot)}</b><span>${t(U.all)} ${open?'▾':'▴'}</span></button><div class="log" id="log" aria-live="polite">${msgs()}</div><div class="keys" id="keys">${keys()}</div></div></div></div>`}
function fit(){document.querySelectorAll('.pv').forEach(p=>{p.firstElementChild.style.transform=`scale(${p.clientWidth/400})`})}
function down(){const l=document.getElementById('log');if(l)l.scrollTop=l.scrollHeight}
function draw(){document.documentElement.lang={cy:'uz-Cyrl',la:'uz-Latn'}[lang]||lang;$a.innerHTML=!f?home():v===null?pick():demo();fit();down();const tb=document.querySelector('.tabs'),on=tb?.querySelector('[aria-pressed=true]');if(on)tb.scrollLeft=on.offsetLeft-tb.offsetLeft-60;
 document.title=(f?t(v===null?f.n:D().n)+' | ':'')+'Vitrina'}
const into=(id,html)=>{const e=document.getElementById(id),x=document.createElement(e.tagName);x.innerHTML=html;kids(e,x)};
function soft(chatToo){into('sc',scene(D(),S));if(chatToo){into('log',msgs());into('keys',keys());document.getElementById('keys').scrollLeft=0;down()}}
function act(a,x,label){S.n++;const r=D().act(S,a,x);if(label)chat.push([1,label]);if(r)chat.push([0,r]);if(chat.length>60)chat.splice(1,20);soft(true);
 try{window.Telegram?.WebApp?.HapticFeedback?.selectionChanged()}catch{}}
function route(){const h=decodeURIComponent(location.hash.slice(1)),[a,b]=h.split('-'),nf0=F.find(x=>x.id===a)||null,nv=nf0&&nf0.v[b-1]?b-1:null,shut=nv!==null&&!(f===nf0&&v!==null);
 f=nf0;v=nv;chat=[];open=false;if(f&&v!==null){S=D().init();chat=[[0,D().hi]]}draw();scrollTo(0,0);
 if(shut){const s=document.createElement('div');s.className='shut';document.body.append(s);setTimeout(()=>s.remove(),1000)}
 const B=window.Telegram?.WebApp?.BackButton;if(B)f?B.show():B.hide()}
const go=h=>{if(location.hash.slice(1)===h)route();else location.hash=h};
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let x;
 if(x=q('[data-go]'))return go(x.dataset.go);
 if(x=q('[data-l]')){lang=x.dataset.l;try{localStorage.setItem('vl',lang)}catch{}return draw()}
 if(q('[data-re]')){S=D().init();chat=[[0,D().hi]];return draw()}
 if(q('[data-open]')){open=!open;const b=document.getElementById('bot');b.classList.toggle('open',open);const h=q('[data-open]');h.setAttribute('aria-expanded',open);h.lastElementChild.textContent=t(U.all)+(open?' ▾':' ▴');return setTimeout(down,260)}
 if((x=q('[data-cta]'))&&window.Telegram?.WebApp?.initData){e.preventDefault();return Telegram.WebApp.openTelegramLink(x.href)}
 if(x=q('[data-b]')){const b=D().btns(S)[x.dataset.b];return b&&act(b[0],b[2],b[1])}
 if((x=q('#sc [data-a]'))&&!x.disabled){const[a,...r]=x.dataset.a.split(':');act(a,r.length?r.join(':'):undefined)}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('g[data-a]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('input',e=>{const k=e.target.dataset?.i;if(k){D().input(S,k,e.target.value);soft()}});
setInterval(()=>{if(S&&v!==null&&D().tick?.(S))soft()},1000);
addEventListener('resize',fit);addEventListener('hashchange',route);
if(TG){const s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js';s.onload=()=>{const w=Telegram.WebApp;w.ready();w.expand();w.BackButton.onClick(()=>go(v!==null?f.id:''));f&&w.BackButton.show()};document.head.append(s)}
/* бот соҳани ?s=dokon билан очади */
const q0=new URLSearchParams(location.search).get('s');
if(q0&&F.some(x=>x.id===q0)&&(!location.hash||TG)){if(TG)f=F.find(x=>x.id===q0),draw();else location.replace('#'+q0)}else route();
document.fonts?.ready.then(fit);
