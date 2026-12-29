/* ЎҚУВ МАРКАЗИ */
F.push({id:'oquv',n:'Öquv markazi|Учебный центр|Learning center',c:'#5b2a86',w:'#dccdf0',win:['📚','✏️','🎓'],v:[
{id:'avtobus',ic:'🚌',n:'Guruh avtobusi|Автобус-группа|Group bus',site:'«Ziyo» kurslari|Курсы «Зиё»|Ziyo Courses',
 hook:'Joylar tölsa, guruh yölga çiqadi. Oxirgi joylarni hamma şoşib oladi.|Места заполнились, и группа поехала. Последние места разбирают быстро.|When the seats fill, the group departs. Last seats go fast.',
 th:'--bg:#7de2d1;--ink:#3b1a5a;--ac:#5b2a86;--aci:#fff;--chat:#b5efe5;--f:"Golos Text",sans-serif;--h:var(--ub);--hw:800',
 perks:['Guruh foydaga çiqqan joy çiziq bilan körinadi|Черта показывает, когда группа окупается|A line shows when the group pays for itself','Dost taklif qilgan öquvçiga çegirma|Скидка тем, кто привёл друга|A discount for bringing a friend','Sinov darsiga yoziliş bir bosişda|Запись на пробный урок в одно нажатие|One tap to join a trial lesson'],
 init:()=>({n:0,g:[{n:'Ingliz tili|Английский|English',c:4,h:'15:00'},{n:'Matematika|Математика|Maths',c:3,h:'14:00'}],l:-1}),
 hi:'Avtobuslar yölovçi kutmoqda! Qaysi kursga çiqasiz?|Автобусы ждут пассажиров! На какой курс садитесь?|The buses are boarding! Which course will you take?',
 btns:s=>[['join','Ingliz tiliga joy|Место на английский|Seat in English',0],['join','Matematikaga joy|Место на математику|Seat in Maths',1],['fr','Dostim bilan kelaman|Приду с другом|I bring a friend']],
 act(s,a,x){const i=a==='fr'?0:+x,g=s.g[i];s.l=i;
  if(a==='go'){if(g.go){g.go=0;g.c=1;return J('{0}: yangi guruhga yoziliş oçildi.|{0}: открыт набор в новую группу.|{0}: a new group is open.',g.n)}g.go=1;return J('{0} guruhi yölga çiqdi! 🎉 Birinçi dars ertaga {1}.|Группа «{0}» отправилась! 🎉 Первый урок завтра в {1}.|{0} has departed! 🎉 First lesson tomorrow at {1}.',g.n,g.h)}
  if(g.go)return'Bu avtobus ketdi. Yangi guruhni oçing.|Этот автобус уехал. Откройте новую группу.|This bus has left. Open a new group.';
  const k=Math.min(a==='fr'?2:1,10-g.c);if(!k)return'Joy qolmadi.|Мест больше нет.|No seats left.';g.c+=k;
  return J(a==='fr'?'{0}: ikki joy sizniki, dostingiz uçun 10% çegirma. Yana {1} joy bor.|{0}: два места ваши, скидка 10% за друга. Осталось мест: {1}.|{0}: two seats are yours, 10% off for your friend. {1} left.':'{0}: joy sizniki, dars {2} da. Yana {1} joy bor.|{0}: место ваше, занятия в {2}. Осталось мест: {1}.|{0}: the seat is yours, lessons at {2}. {1} left.',g.n,10-g.c,g.h)},
 view:s=>`<div class="av">${s.g.map((g,i)=>`<section><h3><span>${t(g.n)}</span><b>${g.c}/10</b></h3><div class="road2"><div class="bus${g.go?' go':''}" data-k="${i}${g.go?'':'a'+(g.c<2?'n':'')}"><div class="seats">${Array.from({length:10},(_,k)=>`<button data-a="join:${i}" class="${k===5?'be':''}" aria-label="${k+1}">${k<g.c?`<i data-k="p" class="${s.n?'pop':''}">${['🧑','👧','👦','🧕','👨','👩'][(k+i*2)%6]}</i>`:''}</button>`).join('')}</div><u></u><u></u></div></div>
 <button class="bt" data-a="go:${i}" ${g.c<6&&!g.go?'disabled':''}>${g.go?t('Yangi guruh oçiş|Открыть новую группу|Open a new group'):g.c<6?t(J('Yölga çiqişga yana {0} kişi|До отправления ещё {0}|{0} more to depart',6-g.c)):t('Yölga çiqamiz!|Поехали!|Depart!')}</button></section>`).join('')}</div>`},
{id:'choqqi',ic:'🏔️',n:'Çöqqiga yöl|Путь к вершине|Road to the summit',site:'Bilim çöqqisi|Вершина знаний|Summit of knowledge',
 hook:'Har bir vazifa çöqqiga bir qadam. Bolalar özi darsga şoşadi.|Каждое задание поднимает выше. Дети сами спешат на урок.|Every task is a step up. Children hurry to class themselves.',
 th:'--bg:#a5dff0;--ink:#26304f;--ac:#d2350f;--aci:#fff;--chat:#cdeef7;--f:"Balsamiq Sans",sans-serif',
 perks:['Ota-onaga har hafta hisobot|Родителям отчёт каждую неделю|A weekly report for parents','Tölov muddati ötsa, belgi çiqadi|Просрочка оплаты видна по значку|Late payments get a flag','Reyting bahosiz, bolani uyaltirmaydi|Рейтинг без оценок, никого не стыдит|A ranking without grades, so nobody is shamed'],
 P:[[46,268],[104,236],[166,250],[214,196],[158,152],[214,108],[258,52]],
 init:()=>({n:0,s:0,k:[{e:'🦊',p:2,n:'Tulki|Лис|Fox'},{e:'🐼',p:3,n:'Panda|Панда|Panda'},{e:'🦁',p:1,n:'Şer|Лев|Lion',d:1}]}),
 hi:'Salom! Tulki 2-manzilda. Uy vazifasi bajarildimi?|Привет! Лис на 2-й стоянке. Домашнее задание готово?|Hi! Fox is at camp 2. Is the homework done?',
 btns:s=>[['hw','Uy vazifasi bajarildi|Домашка готова|Homework done'],['rep','Ota-onaga hisobot|Отчёт родителям|Report to parents'],...(s.k[2].d?[['pay','Şer uçun tölandi|За Льва оплатили|Lion’s fee paid']]:[])],
 act(s,a,x){const k=s.k[s.s];if(a==='sel'){s.s=+x;const q=s.k[x];return J('{0}: {1}-manzil, çöqqigaça {2} qadam.|{0}: стоянка {1}, до вершины шагов: {2}.|{0}: camp {1}, {2} steps to the summit.',q.n,q.p,6-q.p)}
  if(a==='pay'){s.k[2].d=0;return'Tölov yozildi, bayroqça olindi.|Оплата записана, значок снят.|Payment saved, the flag is gone.'}
  if(a==='rep')return J('{0} bu hafta 3 ta darsda böldi, {1}-manzilga yetdi. Zör!|{0}: на этой неделе 3 урока, дошёл до стоянки {1}. Отлично!|{0} attended 3 lessons this week and reached camp {1}. Great!',k.n,k.p);
  if(k.p>5){k.p=0;return J('{0} yangi çöqqini boşladi!|{0} начинает новую вершину!|{0} starts a new summit!',k.n)}k.p++;
  return k.p===6?J('🎉 {0} çöqqida! Sertifikat tayyor.|🎉 {0} на вершине! Сертификат готов.|🎉 {0} is at the summit! The certificate is ready.',k.n):J('{0} {1}-manzilga çiqdi!|{0} поднялся на стоянку {1}!|{0} climbed to camp {1}!',k.n,k.p)},
 view(s){return`<div class="cq"><svg viewBox="0 0 340 300"><path d="M0 300V210L70 130l40 40L258 20l82 150v130z" fill="#6c7fb0"/><path d="M258 20l-48 49 22 12 18-12 22 18 21-10z" fill="#fff"/><path d="M0 300v-46l60-16 80 26 90-30 110 40v26z" fill="#3f8f63"/><polyline points="${this.P.map(p=>p.join()).join(' ')}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>${this.P.map(([x,y],i)=>{const on=s.k.some(k=>k.p>=i);return i===6?`<path d="M${x} ${y}v-34h26l-7 9 7 9h-26" fill="#d2350f" stroke="#26304f" stroke-width="3"/>`:`<circle cx="${x}" cy="${y}" r="9" fill="${on?'#ffc83d':'#fff'}" stroke="#26304f" stroke-width="3"/>`}).join('')}
 ${s.k.map((k,i)=>`<g class="kid" role="button" tabindex="0" aria-label="${t(k.n)}" data-a="sel:${i}" style="transform:translate(${this.P[k.p][0]+(i-1)*17}px,${this.P[k.p][1]-15}px)"><circle r="15" cy="-7" fill="${s.s===i?'#ffc83d':'#fff'}" stroke="#26304f" stroke-width="2.5"/><text text-anchor="middle" y="0" font-size="20">${k.e}</text></g>`).join('')}</svg>
 <ol>${s.k.map((k,i)=>[k,i]).sort((a,b)=>b[0].p-a[0].p).map(([k,i])=>`<li data-k="${i}"><button data-a="sel:${i}" class="${s.s===i?'on':''}"><span>${k.e} ${t(k.n)}${k.d?` <em>${t('Tölov kutilmoqda|Ждём оплату|Fee due')}</em>`:''}</span><b>${k.p}/6</b></button></li>`).join('')}</ol></div>`}},
{id:'daraja',ic:'🧮',n:'Doskadagi sinov|Тест у доски|Chalkboard test',site:'Darajangizni biling|Узнайте свой уровень|Find your level',
 hook:'Qiziqqan odam 5 savoldan keyin sinov darsiga yoziladi.|Пять вопросов, и любопытный гость записан на пробный урок.|Five questions turn a curious visitor into a trial booking.',
 th:'--bg:#1f4d3a;--ink:#f7f7f2;--ac:#ffb8c9;--aci:#1f4d3a;--chat:#35664f;--f:"Balsamiq Sans",sans-serif;--h:Caveat;--key:#1f4d3a',
 perks:['Savollarni özingiz istalgan fandan yozasiz|Вопросы вы пишете сами, по любому предмету|You write the questions for any subject','Bot har kimni mos guruhga yöllaydi|Бот направит каждого в подходящую группу|The bot sends everyone to the right group','Test topşirganlar röyxati sizga keladi|Список прошедших тест приходит вам|You receive the list of everyone tested'],
 Q:[['7 × 8 = ?',[54,56,63],1],['2, 4, 8, 16, …',[18,24,32],2],['200 : 4 = ?',[50,40,80],0],['¾ + ¼ = ?',['½','1','4/8'],1],['15² = ?',[225,215,125],0]],
 init:()=>({n:0,q:0,ok:0,a:[],seat:3,b:0}),
 hi:'Doskaga çiqing! Birinçi savol: 7 × 8 = ?|К доске! Первый вопрос: 7 × 8 = ?|Come to the board! First question: 7 × 8 = ?',
 btns(s){return s.q<5?this.Q[s.q][1].map((o,i)=>['ans',String(o),i]):s.b?[['again','Qaytadan|Ещё раз|Start again']]:[['book','Sinov darsiga yoziliş|На пробный урок|Book a trial lesson'],['again','Qaytadan|Ещё раз|Start again']]},
 lv:s=>s.ok>4?'Yuqori|Высокий|Advanced':s.ok>2?'Örta|Средний|Intermediate':'Boşlanğiç|Начальный|Beginner',
 act(s,a,x){if(a==='again'){Object.assign(s,{q:0,ok:0,a:[],b:0});return J('Boşladik! {0}|Начали! {0}|Here we go! {0}',this.Q[0][0])}
  if(a==='book'){if(s.b)return'Siz allaqaçon yozilgansiz.|Вы уже записаны.|You are already booked.';s.b=1;s.seat--;return J('Yozildingiz! {0} guruhi, şanba 10:00. Yana {1} joy qoldi.|Вы записаны! Группа «{0}», суббота, 10:00. Осталось мест: {1}.|Booked! {0} group, Saturday 10:00. {1} seats left.',this.lv(s),s.seat)}
  if(s.q>4)return null;const q=this.Q[s.q],r=+x===q[2];s.a.push(r);if(r)s.ok++;s.q++;const h=r?'Töğri! |Верно! |Correct! ':J('Yöq, javob {0}. |Нет, ответ {0}. |No, it is {0}. ',q[1][q[2]]);
  return s.q<5?[0,1,2].map(i=>h.split('|')[i]+this.Q[s.q][0]).join('|'):[0,1,2].map(i=>h.split('|')[i]+['Darajangiz: ','Ваш уровень: ','Your level: '][i]+this.lv(s).split('|')[i]+' ('+s.ok+'/5).').join('|')},
 view(s){const d=s.q>4,q=this.Q[Math.min(4,s.q)];return`<div class="dk"><div class="bd"><p data-k="q${s.q}" class="chalk">${d?t(this.lv(s)):q[0]}</p>${d?`<small>${s.ok}/5. ${t(J('Boş joylar: {0}|Свободных мест: {0}|Seats left: {0}',s.seat))}</small>`:`<div class="op">${q[1].map((o,i)=>`<button data-a="ans:${i}">${o}</button>`).join('')}</div>`}</div>
 <div class="st">${[1,2,3,4,5].map(i=>`<i style="height:${i*17}%" class="${s.ok>=i?'on':''}"></i>`).join('')}<span style="left:${s.ok?s.ok*18-7:-1}%;bottom:${s.ok*17}%">${d&&s.ok>4?'🥳':'🧑‍🎓'}</span></div>
 <p class="tk">${s.a.map(r=>r?'✓':'✗').join(' ')||'&nbsp;'}</p>${d&&!s.b?`<button class="bt" data-a="book">${t('Sinov darsiga yoziliş|На пробный урок|Book a trial lesson')}</button>`:''}</div>`}}]});

/* ХУСУСИЙ КЛИНИКА */
F.push({id:'klinika',n:'Xususiy klinika|Частная клиника|Private clinic',c:'#0077b6',w:'#d8ecf7',win:['🩺','🩻','🌿'],v:[
{id:'chipta',ic:'🎟️',n:'Navbat çiptasi|Талон в очередь|Queue ticket',site:'Navbat zali|Зал ожидания|Waiting hall',
 hook:'Yölakda tirbandlik yöq: odamlar navbatni telefonda kuzatadi.|В коридоре нет толпы: очередь видна в телефоне.|No crowded corridor: people follow the queue on their phone.',
 th:'--bg:#e3f2fa;--ink:#0b3350;--ac:#0077b6;--aci:#fff;--chat:#c5e3f3;--f:"Golos Text",sans-serif;--h:var(--co);--hw:800',
 perks:['Bot «uydan çiqing» deb vaqtida yozadi|Бот вовремя напишет: «пора выходить»|The bot tells people when to leave home','Çiptada ism emas, faqat raqam|На талоне номер, а не имя|Tickets show a number, never a name','Zaldagi televizorga ham çiqadi|Работает и на телевизоре в зале|Works on the TV in the hall too'],
 init:()=>({n:0,now:17,room:2,q:[18,19,20,21],me:0,x:22}),
 hi:'Assalomu alaykum! Hozir A-17 qabulda, 4 kişi kutmoqda.|Здравствуйте! Сейчас на приёме A-17, ждут четверо.|Hello! A-17 is being seen now, 4 people are waiting.',
 btns:s=>!s.me?[['take','Çipta oliş|Взять талон|Take a ticket'],['many','Navbat kattami?|Большая очередь?|How long is the queue?']]:[['out','Qaçon çiqay?|Когда выходить?|When should I leave?'],['pass','Oldinga ötkazaman|Пропущу вперёд|Let one ahead'],['late','Keçikyapman|Опаздываю|I am late']],
 act(s,a){const i=s.q.indexOf(s.me),w=k=>J('oldinda {0} kişi, taxminan {1} daqiqa|впереди {0}, примерно {1} мин.|{0} ahead, about {1} min',k,k*10+5);
  const mv=k=>{if(i<0||i===s.q.length-1)return'Siz navbat oxiridasiz.|Вы и так последний в очереди.|You are already last.';const j=Math.min(s.q.length-1,i+k);s.q.splice(i,1);s.q.splice(j,0,s.me);return J('Bajarildi: {0}.|Готово: {0}.|Done: {0}.',w(j))};
  if(a==='take'){if(s.me)return'Çiptangiz bor.|Талон у вас уже есть.|You already have a ticket.';s.me=s.x++;s.q.push(s.me);return J('Çiptangiz A-{0}: {1}.|Ваш талон A-{0}: {1}.|Your ticket is A-{0}: {1}.',s.me,w(s.q.length-1))}
  if(a==='many')return J('Kutayotganlar: {0}, taxminan {1} daqiqa.|Ждут: {0}, примерно {1} мин.|Waiting: {0}, about {1} min.',s.q.length,s.q.length*10);
  if(a==='pass')return mv(1);if(a==='late')return mv(2);
  if(a==='out')return i<1?'Hozir çiqing, siz keyingisiz!|Выходите сейчас, вы следующий!|Leave now, you are next!':J('{0} daqiqadan keyin çiqsangiz bas.|Можно выйти через {0} мин.|You can leave in {0} minutes.',i*10);
  if(!s.q.length){s.q=[s.x++,s.x++,s.x++]}s.now=s.q.shift();s.room=s.room%3+1;
  if(s.now===s.me){s.me=0;return J('🔔 A-{0}, sizning navbatingiz! {1}-xona.|🔔 A-{0}, ваша очередь! Кабинет {1}.|🔔 A-{0}, it is your turn! Room {1}.',s.now,s.room)}
  if(s.q.length<3)s.q.push(s.x++);return J('A-{0} {1}-xonaga çaqirildi.|A-{0} приглашён в кабинет {1}.|A-{0} called to room {1}.',s.now,s.room)},
 view:s=>`<div class="ct"><div class="tv"><small>${t('Hozir qabulda|Сейчас на приёме|Now serving')}</small><b data-k="n${s.now}" class="${pop(s)}">A-${s.now}</b><span>${t(J('{0}-xona|Кабинет {0}|Room {0}',s.room))}</span></div>
 <ul class="ch">${s.q.map(q=>`<li data-k="${q}" class="${q===s.me?'me':''}"><span>${q===s.me?'🙋':'🧍'}</span>A-${q}</li>`).join('')}</ul>
 <div class="two"><div class="disp"><div class="slot"></div>${s.me?`<div class="tik" data-k="${s.me}"><b>A-${s.me}</b><small>${t(J('Oldinda: {0}|Впереди: {0}|Ahead: {0}',s.q.indexOf(s.me)))}</small></div>`:`<button class="bt" data-a="take">${t('Çipta oliş|Взять талон|Take a ticket')}</button>`}</div><button class="bt alt" data-a="next">${t('Keyingisini çaqiriş|Вызвать следующего|Call next')}</button></div></div>`},
{id:'smeta',ic:'🧾',n:'Narx va vaqt|Цена и время|Price and time',site:'Taşrif hisobi|Расчёт визита|Visit planner',
 hook:'Bemor kelişdan oldin narxni ham, vaqtni ham biladi.|Пациент заранее знает и цену, и сколько займёт визит.|Patients know the price and the time before they come.',
 th:'--bg:#f7d6cc;--ink:#1f2f63;--ac:#274690;--aci:#fff;--chat:#fbe8e2;--f:"Golos Text",sans-serif;--h:"PT Serif"',
 perks:['Kassada tortişuv bölmaydi|Никаких споров у кассы|No disputes at the till','Narxni özingiz istalgan vaqtda özgartirasiz|Цены вы меняете сами в любой момент|You change prices yourself at any time','Xizmatlar vaqtga qarab ketma-ket qöyiladi|Услуги сами складываются по времени|Services line up in time automatically'],
 V:[['Şifokor qabuli|Приём врача|Doctor visit',80,20,'#274690'],['UTT|УЗИ|Ultrasound',100,15,'#d9574a'],['EKG|ЭКГ|ECG',50,10,'#2a8f7b'],['Umumiy tahlil|Общий анализ|Blood test',40,5,'#e0a100']],
 init:()=>({n:0,o:[1,0,0,0],h:'10:00',b:0}),
 hi:'Nima kerak? Belgilang, narx va vaqtni darhol aytaman.|Что нужно? Отметьте, и я сразу назову цену и время.|What do you need? Pick, and I will tell you the price and time.',
 btns(s){return[...this.V.map((v,i)=>[v,i]).filter(([,i])=>!s.o[i]).slice(0,2).map(([v,i])=>['tg',J('+ {0}|+ {0}|+ {0}',v[0]),i]),['book',J('{0} ga yoziliş|Записаться на {0}|Book {0}',s.h)]]},
 act(s,a,x){const T=()=>{const p=this.V.filter((_,i)=>s.o[i]);return[M(sum(p.map(v=>v[1]))),sum(p.map(v=>v[2]))]};
  if(a==='tg'){s.o[x]^=1;s.b=0;return J('{0}. Jami {1}, {2} daqiqa.|{0}. Итого {1}, {2} мин.|{0}. Total {1}, {2} min.',s.o[x]?J('Qöşildi: {0}|Добавлено: {0}|Added: {0}',this.V[x][0]):J('Olindi: {0}|Убрано: {0}|Removed: {0}',this.V[x][0]),...T())}
  if(a==='h'){s.h=x;s.b=0;return J('Vaqt: {0}.|Время: {0}.|Time: {0}.',x)}
  if(!sum(s.o))return'Avval xizmat tanlang.|Сначала выберите услугу.|Pick a service first.';s.b=1;return J('Yozildingiz: {0}, raqam S-41. Tölov {1}, şu narx özgarmaydi.|Вы записаны на {0}, номер S-41. К оплате {1}, цена не изменится.|Booked for {0}, number S-41. You pay {1}, and it will not change.',s.h,T()[0])},
 view(s){let a=-90;const R=70,arc=this.V.map((v,i)=>{if(!s.o[i])return'';const f=a*Math.PI/180,e=(a+v[2]*6-1.5)*Math.PI/180;a+=v[2]*6;return`<path d="M${100+R*Math.cos(f)} ${100+R*Math.sin(f)}A${R} ${R} 0 0 1 ${100+R*Math.cos(e)} ${100+R*Math.sin(e)}" stroke="${v[3]}" stroke-width="22" fill="none"/>`}).join(''),p=this.V.filter((_,i)=>s.o[i]);
 return`<div class="sm"><div class="sm-t"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#1f2f63" stroke-width="5"/>${Array.from({length:12},(_,i)=>`<path d="M100 14v8" stroke="#1f2f63" stroke-width="3" transform="rotate(${i*30} 100 100)"/>`).join('')}${arc}<text x="100" y="104" text-anchor="middle" font-size="36" font-weight="700" fill="#1f2f63">${sum(p.map(v=>v[2]))}</text><text x="100" y="124" text-anchor="middle" font-size="14" fill="#1f2f63">${t('daqiqa|минут|minutes')}</text></svg><p><small>${t('Jami|Итого|Total')}</small><b data-k="${s.n}" class="${pop(s)}">${t(M(sum(p.map(v=>v[1]))))}</b>${s.b?`<strong>S-41, ${s.h} ✓</strong>`:''}</p></div>
 <ul>${this.V.map((v,i)=>`<li><button data-a="tg:${i}" aria-pressed="${!!s.o[i]}"><i style="background:${s.o[i]?v[3]:'#fff'};border-color:${v[3]}">${s.o[i]?'✓':''}</i><span>${t(v[0])}</span><em>${t(J('{0} daq|{0} мин|{0} min',v[2]))}</em><b>${nf(v[1]*1000)}</b></button></li>`).join('')}</ul>
 <div class="hs">${['10:00','11:30','15:00'].map(h=>`<button data-a="h:${h}" aria-pressed="${s.h===h}">${h}</button>`).join('')}<button class="bt" data-a="book">${t('Yoziliş|Записаться|Book')}</button></div></div>`}},
{id:'qavatlar',ic:'🏥',n:'Klinika içida|Клиника в разрезе|Inside the clinic',site:'Xonadan xonaga|Из кабинета в кабинет|Room to room',
 hook:'Birinçi marta kelgan odam ham adaşmaydi: lift va yöl körinib turadi.|Даже новичок не заблудится: видно лифт и маршрут.|Even first-time visitors never get lost: the lift shows the way.',
 th:'--bg:#cfe9e4;--ink:#2c2566;--ac:#3d348b;--aci:#fff;--chat:#e2f3f0;--f:"Golos Text",sans-serif;--h:var(--ub);--hw:600',
 perks:['Bot keyingi xonani özi aytadi|Бот сам подскажет следующий кабинет|The bot names the next room','Har qavatdagi kutiş vaqti körinadi|Видно, сколько ждать на каждом этаже|Waiting time is shown for each floor','Qabulxonaga savollar kamayadi|Меньше вопросов в регистратуру|Fewer questions at reception'],
 R:[['Qabulxona|Регистратура|Reception','🛎️','101'],['Şifokor|Врач|Doctor','🩺','204'],['UTT xonasi|Кабинет УЗИ|Ultrasound','🖥️','305'],['Laboratoriya|Лаборатория|Laboratory','🧪','402']],
 W:[0,1,3,2,0],
 init:()=>({n:0,i:-1,at:0}),
 hi:'Xuş kelibsiz! Kelganingizni ayting, yölni körsataman.|Добро пожаловать! Скажите, что пришли, и я покажу путь.|Welcome! Tell me you have arrived and I will show the way.',
 btns:s=>s.i<0?[['go','Men keldim|Я пришёл|I have arrived']]:s.i<4?[['go','Böldi, keyingisi|Готово, дальше|Done, next'],['wh','Qayerga boray?|Куда идти?|Where do I go?']]:[['re','Qaytadan|Сначала|Start again']],
 act(s,a,x){const r=i=>J('{0}-qavat, {1}-xona: {2}|{0}-й этаж, кабинет {1}: {2}|Floor {0}, room {1}: {2}',i+1,this.R[i][2],this.R[i][0]);
  if(a==='re'){s.i=-1;s.at=0;return'Yangi taşrif. Keldingizmi?|Новый визит. Вы пришли?|New visit. Have you arrived?'}
  if(a==='fl'){s.at=+x;return J('{0}. Kutiş: {1} daqiqa.|{0}. Ожидание: {1} мин.|{0}. Wait: {1} min.',r(+x),[2,10,5,3][x])}
  if(a==='wh'){s.at=this.W[s.i];return r(s.at)}
  if(s.i>=4)return null;s.i++;s.at=this.W[s.i];if(!s.i)return J('Siz şu yerdasiz: {0}. Röyxatdan ötdingizmi?|Вы здесь: {0}. Записались?|You are here: {0}. Have you signed in?',r(0));return s.i===4?'✅ Hammasi tugadi! Qoğozlaringiz qabulxonada tayyor.|✅ Всё пройдено! Ваши бумаги готовы в регистратуре.|✅ All done! Your papers are ready at reception.':J('Lift ketdi! {0}.|Лифт поехал! {0}.|The lift is moving! {0}.',r(s.at))},
 view(s){return`<div class="qv"><div class="roof"></div><div class="bld">${[3,2,1,0].map(i=>{const d=s.i>=0&&this.W.slice(0,s.i).includes(i)&&!(i===s.at);return`<button data-a="fl:${i}" class="${s.at===i?'on':''}"><span class="no">${i+1}</span><span class="rm">${this.R[i][1]}</span><span class="nm"><b>${t(this.R[i][0])}</b>${this.R[i][2]}${d?' ✓':''}</span></button>`}).join('')}<div class="lift" style="transform:translateY(${(3-s.at)*100}%)"><i>${s.i<0?'🚪':'🧍'}</i></div></div><ol>${this.W.map((w,i)=>`<li class="${i<s.i?'ok':i===s.i?'cur':''}">${this.R[w][1]}</li>`).join('')}</ol></div>`}}]});
