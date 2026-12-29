/* Матн: 'özbekça|русский|english'. Кириллча лотиндан ясалади. */
const WORDS={telegram:'телеграм',paratsetamol:'парацетамол',şprits:'шприц'};
function cyr(s){return s.replace(/[A-Za-zÖĞŞÇöğşçʼ]+/g,w=>{
 const low=w.toLowerCase();
 if(WORDS[low])return w[0]!==low[0]?WORDS[low][0].toUpperCase()+WORDS[low].slice(1):WORDS[low];
 const m={a:'а',b:'б',c:'с',d:'д',e:'е',f:'ф',g:'г',h:'ҳ',i:'и',j:'ж',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',q:'қ',r:'р',s:'с',t:'т',u:'у',v:'в',x:'х',y:'й',z:'з','ö':'ў','ğ':'ғ','ş':'ш','ç':'ч','ʼ':'ъ'},two={yo:'ё',yu:'ю',ya:'я',ye:'е'};
 let o='';for(let i=0;i<w.length;i++){const ch=w[i],l=low[i],p=two[low.slice(i,i+2)];let r;
  if(p){r=p;i++}else r=l==='e'&&(!i||'aeiouö'.includes(low[i-1]))?'э':m[l]??ch;
  o+=ch!==l?r.toUpperCase():r}return o})}
let lang='la';
const t=s=>{const p=String(s).split('|');return p.length<3?p[0]:lang==='ru'?p[1]:lang==='en'?p[2]:lang==='cy'?cyr(p[0]):p[0]};
/* J: шаблонга қиймат қўяди (қиймат ҳам уч тилли бўлиши мумкин) */
const J=(tpl,...a)=>{const q=tpl.split('|');return[0,1,2].map(i=>q[i].replace(/\{(\d)\}/g,(_,k)=>{const v=String(a[k]).split('|');return v[i]??v[0]})).join('|')};
const nf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
const M=n=>{const f=nf(n*1000);return`${f} söm|${f} сум|${f} UZS`};/* n: минг сўм */
const sum=a=>a.reduce((x,y)=>x+y,0);
const pop=s=>s.n?' pop':'';
const F=[];/* соҳалар */
/* DOM янгилаш: анимациялар узилмаслиги учун фақат ўзгаргани алмашади */
function morph(a,b){
 if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName||(a.nodeType===1&&a.getAttribute('data-k')!==b.getAttribute('data-k')))return a.replaceWith(b);
 if(a.nodeType!==1){if(a.data!==b.data)a.data=b.data;return}
 for(const x of[...a.attributes])if(!b.hasAttribute(x.name))a.removeAttribute(x.name);
 for(const x of[...b.attributes])if(a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value);
 kids(a,b)}
function kids(a,b){const list=[...b.childNodes];
 list.forEach((n,i)=>{const k=n.nodeType===1&&n.getAttribute('data-k');
  if(k){const m=[...a.childNodes].slice(i).find(e=>e.nodeType===1&&e.getAttribute('data-k')===k);
   if(!m)return a.insertBefore(n,a.childNodes[i]||null);
   if(m!==a.childNodes[i])a.insertBefore(m,a.childNodes[i])}
  const c=a.childNodes[i];c?morph(c,n):a.append(n)});
 while(a.childNodes.length>list.length)a.lastChild.remove()}
