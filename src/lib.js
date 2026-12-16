import site from '../data/site.json';
const mods=import.meta.glob('../data/places/*.json',{eager:true});
export const SITE=site;
// All trips, sorted automatically by date (set "newestFirst": true in data/site.json to flip).
export const PLACES=Object.values(mods).map(m=>m.default||m).filter(p=>p&&p.id&&p.startDate&&p.name)
 .sort((a,b)=>a.startDate.localeCompare(b.startDate)||(a.endDate||'').localeCompare(b.endDate||'')||a.name.localeCompare(b.name));
if(site.newestFirst)PLACES.reverse();
export const url=p=>!p?'':/^(https?:|data:)/.test(p)?p:import.meta.env.BASE_URL+p;
export const ratio=r=>r==='3/4'?.75:4/3;
const M=['January','February','March','April','May','June','July','August','September','October','November','December'];
export const formatRange=(s,e)=>{const [y1,m1,d1]=s.split('-').map(Number);if(!e||e===s)return `${d1} ${M[m1-1]} ${y1}`;
 const [y2,m2,d2]=e.split('-').map(Number);
 if(y1===y2&&m1===m2)return `${d1}–${d2} ${M[m1-1]} ${y1}`;
 if(y1===y2)return `${d1} ${M[m1-1]} – ${d2} ${M[m2-1]} ${y1}`;
 return `${d1} ${M[m1-1]} ${y1} – ${d2} ${M[m2-1]} ${y2}`};
export const THEMES=[
 {name:'Peach',bg:'#f7d9b5',line:'rgba(160,80,30,.22)',accent:'#d9531e',font:"'Gochi Hand',cursive",note:'#ffe08a'},
 {name:'Sky',bg:'#cfe3ee',line:'rgba(40,90,140,.22)',accent:'#1f6fa8',font:"'Shadows Into Light',cursive",note:'#d6f0e0'},
 {name:'Sage',bg:'#d9e8c8',line:'rgba(60,110,50,.24)',accent:'#4a8a3c',font:"'Gaegu',cursive",note:'#ffd6e0'},
 {name:'Rose',bg:'#f6d5dc',line:'rgba(170,60,90,.22)',accent:'#c2406a',font:"'Patrick Hand',cursive",note:'#fff1b8'},
 {name:'Lilac',bg:'#e4def0',line:'rgba(90,70,150,.2)',accent:'#7a56c2',font:"'Indie Flower',cursive",note:'#fde2c4'},
 {name:'Sand',bg:'#efe3c8',line:'rgba(120,90,40,.22)',accent:'#b5651d',font:"'Caveat',cursive",note:'#cfe8e4'}];
export const NOTES=['#f3d9a8','#f2b8ad','#e3d2de','#f6e6bd','#efc590'];
export const themeStyle=t=>{t=t||THEMES[0];return{backgroundColor:t.bg,backgroundImage:`linear-gradient(transparent 30px,${t.line} 31px,transparent 32px)`,backgroundSize:'100% 32px',fontFamily:t.font,'--ac':t.accent,'--paper':t.bg,'--line':t.line,'--note':t.note}};
export const person=()=>"data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'><rect width='300' height='300' fill='#b9b6bd'/><circle cx='150' cy='115' r='50' fill='#3a3638'/><path d='M50 300 Q60 190 150 180 Q240 190 250 300Z' fill='#3a3638'/></svg>");
export const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});
