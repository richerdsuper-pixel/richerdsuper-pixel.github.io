/* ДЎКОН */
F.push({id:'dokon',n:'Dökon|Магазин|Shop',c:'#b8324a',w:'#f6d9a8',win:['🍞','🧃','🧺'],v:[
{id:'nasiya',ic:'📒',n:'Nasiya daftari|Тетрадь долгов|Debt book',site:'Nasiya daftari|Тетрадь долгов|Debt book',
 hook:'Kim, qança va qaçondan beri qarz: bir qaraşda.|Кто, сколько и с какого дня должен: видно сразу.|Who owes what, and since when, at a glance.',
 th:'--bg:#eef3ff;--ink:#1b2a6b;--ac:#c8401c;--aci:#fff;--chat:#d5dff7;--f:"Roboto Slab",serif',
 perks:['Muddati ötgan qarz qizaradi|Просроченный долг краснеет сам|Overdue debts turn red by themselves','Eslatma xaridorga muloyim matn bilan boradi|Покупателю уходит вежливое напоминание|The customer gets a polite reminder','Qoğoz daftar yöqolsa ham yozuvlar qoladi|Записи не пропадут вместе с тетрадью|Records survive even if the paper book is lost'],
 init:()=>({n:0,sel:14,r:[{id:14,q:420,d:34},{id:7,q:150,d:12},{id:22,q:90,d:3},{id:31,q:260,d:21}],st:0}),
 hi:'Qarz daftari oçiq. Mijoz №14 tanlangan.|Тетрадь открыта. Выбран клиент №14.|The debt book is open. Customer №14 is selected.',
 btns:s=>[['pay','50 000 töladi|Заплатил 50 000|Paid 50,000'],['add','Yangi qarz 80 000|Новый долг 80 000|New debt 80,000'],['rem','Eslatma yuboriş|Напомнить|Send reminder']],
 act(s,a,x){const r=s.r.find(e=>e.id===s.sel);s.st=0;
  if(a==='sel'){s.sel=+x;const e=s.r.find(e=>e.id===+x);return J('Mijoz №{0}: {1}, {2} kun.|Клиент №{0}: {1}, {2} дн.|Customer №{0}: {1}, {2} days.',x,M(e.q),e.d)}
  if(a==='pay'){if(!r.q)return'Bu mijozda qarz yöq.|У этого клиента долга нет.|This customer owes nothing.';r.q=Math.max(0,r.q-50);s.st=r.id;return r.q?J('Yozildi. №{0} qoldi: {1}.|Записал. За №{0} осталось {1}.|Saved. №{0} still owes {1}.',r.id,M(r.q)):J('№{0} qarzini töliq uzdi!|№{0} полностью закрыл долг!|№{0} has paid in full!',r.id)}
  if(a==='add'){r.q+=80;return J('№{0} qarziga qöşildi. Jami {1}.|Добавил к долгу №{0}. Всего {1}.|Added to №{0}. Total {1}.',r.id,M(r.q))}
  s.rm=r.id;return J('№{0} ga yuborildi:\n«Assalomu alaykum! Qarzingiz {1}. Qulay kuningizni yozing.»|Отправлено №{0}:\n«Здравствуйте! Ваш долг {1}. Напишите, когда вам удобно вернуть.»|Sent to №{0}:\n“Hello! You owe {1}. Please tell us a day that suits you.”',r.id,M(r.q))},
 view:s=>`<div class="ns"><div class="ns-t"><span>${t('Jami qarz|Всего должны|Total owed')}</span><b data-k="t${s.n}" class="${pop(s)}">${t(M(sum(s.r.map(r=>r.q))))}</b></div>
 <ul>${s.r.map(r=>`<li data-k="r${r.id}"><button data-a="sel:${r.id}" class="${s.sel===r.id?'on':''}"><span>№${r.id}</span><b>${nf(r.q*1000)}</b><em>${r.q?t(J('{0} kun|{0} дн.|{0} days',r.d)):'✓'}${s.rm===r.id?' 🔔':''}</em><i><u style="width:${Math.min(100,r.q/5)}%;background:${r.d>30?'#d62839':r.d>14?'#e08a00':'#2a8f5b'}"></u></i></button>${s.st===r.id?`<strong class="stamp" data-k="s${s.n}">${t('TÖLADI|ОПЛАТА|PAID')}</strong>`:''}</li>`).join('')}</ul></div>`},
{id:'savdolaş',ic:'🏷️',n:'Savdolaş|Торг уместен|Haggle',site:'Bozor savdosi|Базарный торг|Bazaar deals',
 hook:'Xaridor bot bilan savdolaşadi, eng past narxni esa siz belgilaysiz.|Покупатель торгуется с ботом, а нижнюю цену задаёте вы.|Customers haggle with the bot, and you set the lowest price.',
 th:'--bg:#ffd23f;--ink:#1b1464;--ac:#1b1464;--aci:#fff;--chat:#ffe894;--f:"Golos Text",sans-serif;--h:var(--ub);--hw:800',
 perks:['Eng past narx faqat egasiga körinadi|Нижнюю цену видит только хозяин|Only the owner sees the lowest price','Xaridor öyin kabi qiziqib qoladi|Покупка превращается в игру|Buying becomes a game','Kelişilgan tovar darhol band qilinadi|Товар сразу бронируется|The item is reserved at once'],
 G:[['🫖','Çoynak|Чайник|Teapot',280,205],['🎒','Maktab sumkasi|Школьный рюкзак|School bag',240,180],['👟','Krossovka|Кроссовки|Trainers',390,300]],
 init(){return{n:0,p:0,price:280,old:0,offer:200,deal:0,r:0,f:'🙂'}},
 hi:'Salom! Bu çoynak 280 000. Siz qançaga olasiz?|Привет! Чайник стоит 280 000. Ваша цена?|Hi! This teapot is 280,000. What is your offer?',
 btns(s){return s.deal?[['next','Keyingi tovar|Следующий товар|Next item']]:[...new Set([.72,.85].map(k=>Math.round(s.price*k/5)*5))].map(o=>['offer',J('{0} beraman|Дам {0}|I offer {0}',nf(o*1000)),o]).concat([['ok',J('Roziman: {0}|Беру за {0}|Deal at {0}',nf(s.price*1000))]])},
 input(s,k,v){s.offer=+v},
 act(s,a,x){const g=this.G[s.p];
  if(a==='next'){s.p=(s.p+1)%3;const q=this.G[s.p];Object.assign(s,{price:q[2],old:0,offer:Math.round(q[2]*.7/5)*5,deal:0,r:0,f:'🙂'});return J('{0}: {1}. Narxingizni ayting!|{0}: {1}. Называйте цену!|{0}: {1}. Name your price!',q[1],M(q[2]))}
  if(s.deal)return'Bu tovar sotildi. Keyingisini köring.|Этот товар уже продан. Посмотрите следующий.|This one is sold. See the next item.';
  if(a==='ok'||+x>=s.price||+x>=g[3]){s.old=s.old||g[2];s.deal=a==='ok'?s.price:Math.min(+x,s.price);s.price=s.deal;s.f='🤝';return J('Kelişdik! {0} siz uçun band qilindi: {1}.|По рукам! {0} отложен для вас: {1}.|Deal! {0} is reserved for you at {1}.',g[1],M(s.deal))}
  s.r++;s.old=s.old||g[2];s.f=+x<g[3]*.8?'😱':'🤔';s.price=s.r>2?g[3]:Math.max(g[3],Math.round((s.price-(s.price-x)*.35)/5)*5);
  return J(+x<g[3]*.8?'Voy, {0} juda kam! Mayli, {1}.|Ой, {0} — это мало! Ладно, {1}.|Oh, {0} is too low! Fine, {1}.':'Yaqinlaşdik. {1} beraman, {0} emas.|Уже ближе. Отдам за {1}, но не за {0}.|Getting closer. {1}, not {0}.',nf(x*1000),M(s.price))},
 view(s){const g=this.G[s.p];return`<div class="sv"><div class="sv-tag${s.deal?' sold':''}" data-k="g${s.p}"><div class="sw" data-k="w${s.n}"><span class="em">${g[0]}</span><span class="nm">${t(g[1])}</span>${s.old&&s.old!==s.price?`<s>${nf(s.old*1000)}</s>`:''}<b>${nf(s.price*1000)}</b></div>${s.deal?`<strong class="stamp" data-k="st">${t('KELIŞDIK|ПО РУКАМ|DEAL')}</strong>`:''}</div>
 <div class="sv-f" data-k="f${s.n}">${s.f}</div>
 ${s.deal?`<button class="bt" data-a="next">${t('Keyingi tovar|Следующий товар|Next item')}</button>`:`<label class="sv-l"><span>${t('Sizning narxingiz|Ваша цена|Your price')}: <b>${nf(s.offer*1000)}</b></span><input type="range" data-i="offer" data-k="i${s.p}" min="${Math.round(g[2]*.5/5)*5}" max="${g[2]}" step="5" value="${s.offer}"></label><button class="bt" data-a="offer:${s.offer}">${t('Taklif qiliş|Предложить|Make offer')}</button>`}</div>`}},
{id:'javon',ic:'🧺',n:'Tirik javon|Живая полка|Live shelf',site:'Mahalla dökoni|Магазин у дома|Corner shop',
 hook:'Sotuv, ombor va çek bitta javonda. Tugaganini bot aytadi.|Продажи, склад и чек на одной полке. Бот скажет, что кончается.|Sales, stock and receipt on one shelf. The bot tells you what is running out.',
 th:'--bg:#ff8552;--ink:#2b2d42;--ac:#2b2d42;--aci:#fff;--chat:#ffd5c2;--f:"Balsamiq Sans",sans-serif',
 perks:['Tovar tugamasdan oldin ogohlantiradi|Предупреждает до того, как товар кончится|Warns you before stock runs out','Çek özi yoziladi, kun oxirida jami tayyor|Чек пишется сам, итог дня готов|Receipts write themselves and the day total is ready','Sotuvçi oddiy telefondan işlaydi|Продавцу хватит простого телефона|Staff only need a simple phone'],
 init:()=>({n:0,g:[['🍞','Non|Хлеб|Bread',4,5],['🥛','Sut|Молоко|Milk',12,2],['🍎','Olma|Яблоки|Apples',15,6],['🧃','Şarbat|Сок|Juice',14,4],['🍫','Şokolad|Шоколад|Chocolate',10,3],['🧼','Sovun|Мыло|Soap',8,1]],rc:[],l:-1}),
 hi:'Javondagi tovarni bosing yoki menga yozing.|Нажмите товар на полке или напишите мне.|Tap an item on the shelf or tell me.',
 btns:s=>[['two','2 ta non sotildi|Продано 2 хлеба|Sold 2 breads'],['in','Tovar keldi|Привезли товар|Delivery arrived'],['low','Nima tugayapti?|Что кончается?|What is running out?']],
 act(s,a,x){s.l=-1;const sell=(i,k)=>{const g=s.g[i];if(g[3]<k)return J('{0} qolmadi. Buyurtma beraymi?|{0}: нет на полке. Заказать?|{0} is out of stock. Shall I order more?',g[1]);g[3]-=k;s.rc.push([g[1],k,g[2]*k]);s.l=i;return J('Sotildi: {0} × {1}, {2}. Qoldi: {3}.|Продано: {0} × {1}, {2}. Осталось: {3}.|Sold: {0} × {1}, {2}. Left: {3}.',g[1],k,M(g[2]*k),g[3])};
  if(a==='sell')return sell(+x,1);if(a==='two')return sell(0,2);
  if(a==='in'){let i=0;s.g.forEach((g,k)=>{if(g[3]<s.g[i][3])i=k});s.g[i][3]=6;s.l=i;return J('Qabul qilindi: {0}. Javonda endi 6 ta.|Принято: {0}. На полке теперь 6.|Received: {0}. Now 6 on the shelf.',s.g[i][1])}
  const w=s.g.filter(g=>g[3]<3);return w.length?[0,1,2].map(i=>['Tugayapti: ','Кончается: ','Running out: '][i]+w.map(g=>g[1].split('|')[i]+' ('+g[3]+')').join(', ')).join('|'):'Hammasi yetarli.|Всего хватает.|Everything is in stock.'},
 view:s=>`<div class="jv"><div class="jv-s">${s.g.map((g,i)=>`<button data-a="sell:${i}" class="${s.l===i?'hit':''}"><span class="it">${Array.from({length:g[3]},(_,k)=>`<i data-k="${k}">${g[0]}</i>`).join('')}</span><span class="pr"><b>${t(g[1])}</b> ${nf(g[2]*1000)}${g[3]<3?`<em>${g[3]?t('Oz qoldi|Мало|Low'):t('Tugadi|Нет|Out')}</em>`:''}</span></button>`).join('')}</div>
 <div class="rc"><b>${t('ÇEK|ЧЕК|RECEIPT')}</b>${s.rc.slice(-4).map((r,i)=>`<p data-k="${s.rc.length-Math.min(4,s.rc.length)+i}" class="ln"><span>${t(r[0])} × ${r[1]}</span><span>${nf(r[2]*1000)}</span></p>`).join('')||`<p><span>${t('Tovarni bosing|Нажмите товар|Tap an item')}</span></p>`}<p class="tt"><span>${t('Jami|Итого|Total')}</span><b>${nf(sum(s.rc.map(r=>r[2]))*1000)}</b></p></div></div>`}]});

/* БУЮРТМА ВА ЁЗИЛИШ */
const NVH=['10:00','11:00','12:00','14:00','15:00','16:00'];
F.push({id:'yozilish',n:'Yoziliş va buyurtma|Запись и заказы|Booking and orders',c:'#0d7f7a',w:'#cfe8dd',win:['💈','☕','🔧'],v:[
{id:'bosh',ic:'🪑',n:'Boş joy|Свободное место|Free seat',site:'Çoyxona «Bahor»|Чайхана «Бахор»|Bahor Teahouse',
 hook:'Mijoz zalni teppadan köradi va joyini özi tanlaydi.|Клиент видит зал сверху и сам выбирает место.|Guests see the room from above and pick their own table.',
 th:'--bg:#d9ecdf;--ink:#12372a;--ac:#12372a;--aci:#fff;--chat:#c3dfcb;--f:"Golos Text",sans-serif;--h:var(--ub);--hw:600',
 perks:['Telefonsiz band qiliş, kuniga 24 soat|Бронь без звонков, круглосуточно|Booking without calls, day and night','Keçiksa, joy saqlab turiladi|Если гость опаздывает, место держится|Late guests keep their table','Sartaroşxona yoki kafega ham moslanadi|Подойдёт и парикмахерской, и кафе|Works for a barber or a café too'],
 P:[[70,62,4],[180,62,2],[290,62,4],[70,165,2],[180,165,6],[290,165,2],[125,258,4],[240,258,4]],
 init:()=>({n:0,t:[0,2,2,1,0,2,0,2],my:-1,m:0}),
 hi:'Yaşil stollar hozir boş. Qaysi biri yoqdi?|Зелёные столы свободны. Какой нравится?|Green tables are free now. Which one do you like?',
 btns:s=>s.my<0?[['near','Boş joy bering|Дайте свободный стол|Give me a free table'],['six','6 kişimiz|Нас шестеро|We are six']]:[['late','10 daqiqa keçikaman|Опоздаю на 10 минут|I am 10 minutes late'],['cancel','Bekor qiliş|Отменить|Cancel']],
 act(s,a,x){const take=i=>{if(s.my>=0)s.t[s.my]=0;s.t[i]=3;s.my=i;s.m=0;return J('{0}-stol sizniki, çipta B-14. Kutamiz: 19:00.|Стол {0} ваш, талон B-14. Ждём в 19:00.|Table {0} is yours, ticket B-14. See you at 19:00.',i+1)};
  if(a==='take')return s.t[x]===0?take(+x):s.t[x]===3?'Bu sizning stolingiz.|Это ваш стол.|This is your table.':s.t[x]===1?'Bu stol 15 daqiqada böşaydi.|Стол освободится через 15 минут.|This table is free in 15 minutes.':'Bu stol band.|Этот стол занят.|This table is taken.';
  if(a==='near')return take(s.t.indexOf(0));
  if(a==='six')return s.t[4]===0?take(4):'Katta stol band.|Большой стол занят.|The big table is taken.';
  if(a==='late'){s.m+=10;return J('Mayli, joyingiz 19:{0} gaça saqlanadi.|Хорошо, держим стол до 19:{0}.|No problem, we hold it until 19:{0}.',s.m)}
  s.t[s.my]=0;s.my=-1;return'Bekor qilindi, stol yana yaşil.|Отменено, стол снова зелёный.|Cancelled, the table is green again.'},
 view(s){const C=['#3fae6a','#f0b429','#a9b7b0','#ff6b4a'];return`<div class="bs"><svg viewBox="0 0 360 310" role="img" aria-label="${t('Zal|Зал|Room')}"><rect x="4" y="4" width="352" height="302" rx="10" fill="#fff" stroke="#12372a" stroke-width="4"/><rect x="150" y="296" width="60" height="14" fill="#d9ecdf"/>${this.P.map(([x,y,c],i)=>{const w=c>4?84:c>2?56:38,k=s.t[i];return`<g data-a="take:${i}" role="button" tabindex="0" aria-label="${i+1}" class="tb">${Array.from({length:c},(_,j)=>{const h=c/2,cx=x+(j%h-(h-1)/2)*(w/h),cy=y+(j<h?-27:27);return`<circle cx="${cx}" cy="${cy}" r="9" fill="${C[k]}"/>`}).join('')}<rect x="${x-w/2}" y="${y-18}" width="${w}" height="36" rx="8" fill="${C[k]}" stroke="#12372a" stroke-width="${k===3?4:0}"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="16" font-weight="700" fill="#12372a">${k===3?'B-14':i+1}</text></g>`}).join('')}</svg>
 <p class="lg"><span><i style="background:${C[0]}"></i>${t('Boş|Свободно|Free')}</span><span><i style="background:${C[1]}"></i>${t('15 daqiqada|Через 15 мин|In 15 min')}</span><span><i style="background:${C[2]}"></i>${t('Band|Занято|Taken')}</span></p>
 <div class="my">${s.my<0?t('Yaşil stolni bosing|Нажмите зелёный стол|Tap a green table'):`<b data-k="${s.n}" class="${pop(s)}">B-14</b> ${t(J('{0}-stol, 19:{1}|Стол {0}, 19:{1}|Table {0}, 19:{1}',s.my+1,String(s.m).padStart(2,'0')))}`}</div></div>`}},
{id:'tablo',ic:'🕙',n:'Navbat tablosi|Табло записи|Booking board',site:'Sartaroşxona tablosi|Табло барбершопа|Barber board',
 hook:'Vokzaldagidek tablo: bekor qilingan vaqt darhol boşqa mijozga ötadi.|Табло как на вокзале: отменённое время сразу уходит другому клиенту.|Like a station board: a cancelled slot goes to another client at once.',
 th:'--bg:#14213d;--ink:#edeff2;--ac:#f6c445;--aci:#14213d;--chat:#24365c;--f:var(--co),sans-serif;--h:var(--co);--hw:800;--key:#14213d',
 perks:['Bekor qilingan vaqt navbatdagiga taklif qilinadi|Отмена предлагается следующему в очереди|Cancelled slots are offered to the waitlist','Har bir ustaning kuni bir qaraşda|День каждого мастера на одном экране|Every barber’s day on one screen','Bir soat oldin eslatma boradi|Напоминание за час до визита|A reminder one hour before'],
 init:()=>({n:0,b:[['A-3','A-1',''],['A-5','','A-2'],['','A-7','A-4'],['A-9','','A-6'],['','A-8',''],['','','A-10']],me:null,k:0,w:2}),
 hi:'Tabloda boş vaqtni bosing yoki eng yaqinini topaman.|Нажмите свободное время или я найду ближайшее.|Tap a free slot, or I will find the nearest one.',
 btns:s=>s.me?[['cancel','Bekor qilaman|Отменяю запись|Cancel my booking'],['rem','Eslatib qöying|Напомните мне|Remind me']]:[['near','Eng yaqin vaqt|Ближайшее время|Nearest time'],['eve','16:00 dan keyin|После 16:00|After 16:00']],
 act(s,a,x){const take=(r,c)=>{if(s.me)s.b[s.me[0]][s.me[1]]='';s.b[r][c]='SIZ|ВЫ|YOU';s.me=[r,c];return J('{0}, {1}. Yozildingiz!|{0}, мастер {1}. Вы записаны!|{0} with {1}. You are booked!',NVH[r],['Ali|Али|Ali','Olim|Олим|Olim','Nodir|Нодир|Nodir'][c])};
  const find=f=>{for(let r=f;r<6;r++)for(let c=0;c<3;c++)if(!s.b[r][c])return take(r,c);return'Boş vaqt qolmadi.|Свободного времени нет.|No free slots left.'};
  if(a==='near')return find(0);if(a==='eve')return find(5);
  if(a==='take'){const[r,c]=x.split('-').map(Number),v=s.b[r][c];return!v?take(r,c):v.includes('|')?'Bu sizning vaqtingiz.|Это ваше время.|This is your slot.':J('Bu vaqt band: {0}.|Время занято: {0}.|Taken: {0}.',v)}
  if(a==='rem')return'Bir soat oldin yozaman.|Напишу за час.|I will write an hour before.';
  const[r,c]=s.me;s.me=null;if(s.w){s.w--;s.k+=60;s.b[r][c]='B-'+(7+s.n%80);return J('Bekor qilindi. Vaqtni navbatdagi {0} oldi, usta boş qolmadi.|Отменено. Время занял {0} из листа ожидания, мастер не простаивает.|Cancelled. {0} from the waitlist took it, so no idle time.',s.b[r][c])}
  s.b[r][c]='';return'Bekor qilindi.|Отменено.|Cancelled.'},
 view:s=>`<div class="tl"><table><thead><tr><th></th>${['Ali|Али|Ali','Olim|Олим|Olim','Nodir|Нодир|Nodir'].map(n=>`<th>${t(n)}</th>`).join('')}</tr></thead><tbody>${s.b.map((r,i)=>`<tr><th>${NVH[i]}</th>${r.map((v,c)=>`<td><button data-a="take:${i}-${c}" data-k="${v||'x'}" class="fl ${s.n?'flip':''} ${!v?'free':v.includes('|')?'me':''}">${v?t(v):t('BÖŞ|СВОБ|FREE')}</button></td>`).join('')}</tr>`).join('')}</tbody></table>
 <div class="tl-b"><p><b data-k="k${s.k}">${nf(s.k*1000)}</b><span>${t('Bugun saqlab qolindi, söm|Спасено сегодня, сум|Saved today, UZS')}</span></p><p><b>${s.w}</b><span>${t('Navbat kutmoqda|В листе ожидания|On the waitlist')}</span></p></div></div>`},
{id:'ustaxona',ic:'🔧',n:'Ustaxona izi|Мастерская на рельсах|Workshop rail',site:'Usta Karim ustaxonasi|Мастерская «Уста Карим»|Usta Karim Workshop',
 hook:'«Tayyor böldimi?» degan qönğiroqlar tugaydi.|Больше не звонят с вопросом «Готово?».|No more calls asking “Is it ready?”',
 th:'--bg:#dde3e6;--ink:#22343f;--ac:#d9480f;--aci:#fff;--chat:#c4ced3;--f:var(--mo),monospace',
 perks:['Qöşimça narx avval mijozdan söraladi|Доплату сначала согласует клиент|Extra cost is approved by the client first','Tayyor bölganda bot özi yozadi|Бот сам напишет, когда готово|The bot writes when it is ready','Usta bir bosişda bosqiçni ötkazadi|Мастер двигает заказ одним нажатием|One tap moves an order forward'],
 S:['Qabul|Приём|Intake','Işda|В работе|Repair','Sinov|Проверка|Check','Tayyor|Готово|Ready'],
 init:()=>({n:0,i:[{e:'🚲',k:31,s:0,l:1,p:120},{e:'📺',k:28,s:2,p:200},{e:'⌚',k:35,s:1,p:60}],l:0}),
 hi:'№31 velosiped: ğildirak ham almaşişi kerak, +40 000. Rozimisiz?|№31, велосипед: нужно заменить и колесо, +40 000. Согласны?|№31, bicycle: the wheel needs replacing too, +40,000. Do you agree?',
 btns:s=>[s.i[0].l?['yes','+40 000 ga roziman|Согласен на +40 000|I agree to +40,000']:['go','Keyingi bosqiç|Следующий этап|Next stage',31],['where','№31 qayerda?|Где №31?|Where is №31?']],
 act(s,a,x){const b=s.i[0];if(a==='yes'){b.l=0;b.p+=40;b.s=1;s.l=31;return J('Rahmat! Narx qotirildi: {0}. Iş boşlandi.|Спасибо! Цена закреплена: {0}. Начали работу.|Thank you! Price fixed at {0}. Work has started.',M(b.p))}
  if(a==='where')return J('№31 hozir: {0}. Narxi {1}.|№31 сейчас: {0}. Цена {1}.|№31 is now at: {0}. Price {1}.',this.S[b.s],M(b.p));
  const i=s.i.find(q=>q.k===+x);s.l=i.k;if(i.l)return'Avval mijoz qöşimça narxga rozi bölişi kerak.|Сначала клиент должен согласиться на доплату.|The client must approve the extra cost first.';
  if(i.s===3){i.s=0;return J('№{0} topşirildi. Yangi buyurtma ilindi.|№{0} выдан. На крюк повешен новый заказ.|№{0} collected. A new order is on the hook.',i.k)}
  i.s++;return i.s===3?J('🔔 №{0} tayyor! Kelib olişingiz mumkin.|🔔 №{0} готов! Можно забирать.|🔔 №{0} is ready to collect!',i.k):J('№{0}: {1}.|№{0}: {1}.|№{0}: {1}.',i.k,this.S[i.s])},
 view(s){return`<div class="us"><div class="us-h">${this.S.map(x=>`<span>${t(x)}</span>`).join('')}</div>${s.i.map(i=>`<div class="rail" data-k="${i.k}"><button data-a="go:${i.k}" class="hook${i.s===3?' rdy':''}" style="left:${i.s*25+12.5}%"><i></i><span class="e">${i.e}</span><b>№${i.k}</b><em>${i.l?'🔒 +40 000':nf(i.p*1000)}</em></button></div>`).join('')}<p class="us-n">${t('Buyumni bosing, u keyingi bosqiçga ötadi|Нажмите вещь, и она поедет дальше|Tap an item to move it along')}</p></div>`}}]});
