import React,{useEffect} from 'react';
import {SITE,PLACES,formatRange,url,ratio,themeStyle,go} from './lib';
import {Pol,Trees} from './ui';
const POS=['top-[3%] left-[11%] w-[34%] h-[28%] md:w-[20%] md:h-[38%]','top-[4%] right-[3%] w-[34%] h-[26%] md:w-[24%] md:h-[34%]','bottom-[12%] left-[12%] w-[34%] h-[26%] md:w-[22%] md:h-[34%]','bottom-[10%] right-[3%] w-[30%] h-[30%] md:w-[20%] md:h-[38%]','hidden md:flex top-[40%] right-[27%] w-[14%] h-[22%]'];
function Hero(){const ph=(SITE.landingPhotos||[]).slice(0,5);return(
 <section id="top" className="sec ruled relative fit flex items-center justify-center">
  {ph.map((p,i)=><Pol key={i} src={url(p.src)} r={ratio(p.r)} rot={[-4,3,3,-3,5][i]} tape={i%2===0} cls={'absolute '+POS[i]}/>)}
  <div className="absolute inset-0" style={{background:'radial-gradient(ellipse at center,var(--paper) 25%,transparent 75%)'}}/>
  <div className="relative z-10 text-center px-12 max-w-2xl fade"><h1 className="leading-none" style={{fontSize:'clamp(2.6rem,9dvh,6rem)'}}>{SITE.title}</h1><p className="k mt-4 opacity-70 tb">{SITE.subtitle}</p></div>
  <button onClick={()=>go(PLACES[0]?.id||'top')} className="k ts absolute bottom-4 left-1/2 -translate-x-1/2 opacity-60">Scroll <span className="bob">⌄</span></button>
 </section>)}
function Empty(){return(
 <section className="sec ruled relative fit flex items-center justify-center text-center px-14"><div>
  <h2 className="t1 wavy">No trips yet</h2>
  <p className="k tb mt-4 opacity-70">{import.meta.env.DEV?'Click “✎ Admin” at the bottom-right to add your first trip.':'Check back soon.'}</p></div></section>)}
function Destination({p,next}){const ph=(p.homePhotos||[]).slice(0,4),m=p.memory||{};return(
 <section id={p.id} className="sec relative fit flex flex-col" style={themeStyle(p.theme)}>
  <div className="absolute inset-y-0 left-6 md:left-12 w-px" style={{background:'var(--ac)',opacity:.55}}/>
  <span className="absolute left-6 md:left-12 top-[28px] md:top-[40px] -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full" style={{background:'var(--ac)',boxShadow:'0 0 0 6px color-mix(in srgb,var(--ac) 25%,transparent)'}}/>
  <span className="absolute left-6 md:left-12 bottom-[28px] md:bottom-[40px] -translate-x-1/2 translate-y-1/2 w-3.5 h-3.5 rounded-full" style={{background:'var(--paper)',border:'2px solid var(--ac)'}}/>
  <header className="shrink-0 pl-14 md:pl-28 pr-24 pt-[12px] md:pt-[16px]">
   <a href={'#/place/'+p.id} className="block"><h2 className="t1 wavy">{p.name}</h2></a>
   <p className="k ts mt-2 opacity-70">{formatRange(p.startDate,p.endDate)}</p></header>
  <div className="flex-1 min-h-0 pl-14 md:pl-28 pr-4 md:pr-12 pt-[1.5dvh] pb-[76px] md:pb-[100px] grid grid-rows-[1.2fr_1fr] md:grid-rows-1 md:grid-cols-[1.2fr_1fr] gap-3 md:gap-10">
   <div className={'min-h-0 grid auto-rows-fr gap-2 '+(ph.length>1?'grid-cols-2':'grid-cols-1')}>
    {ph.map((x,i)=><Pol key={i} src={url(x.src)} r={ratio(x.r)} rot={[-3,2.5,1.5,-2][i]} tape={i%2===0}/>)}</div>
   <div className="min-h-0 flex flex-col gap-2 md:gap-4 overflow-hidden">
    <p className="tb">{p.short}</p>
    {(m.text||m.photo)&&<div className="note flex gap-3 items-center px-3 py-3 -rotate-1" style={{background:'var(--note)'}}>
     {m.photo&&<div className="w-16 h-16 md:w-24 md:h-24 shrink-0"><img src={url(m.photo)} alt="" className="w-full h-full object-cover"/></div>}
     <div><p className="k ts opacity-60">Best memory</p><p className="k ts">{m.text}</p></div></div>}
   </div></div>
  <button onClick={()=>go(next.id)} className="absolute left-14 md:left-28 bottom-[28px] md:bottom-[40px] translate-y-1/2 text-left"><span className="k ts block opacity-50 uppercase tracking-widest">Next place</span><span className="t2 block">{next.label}</span></button>
  <a href={'#/place/'+p.id} className="k ts absolute right-4 md:right-12 bottom-[14px] md:bottom-[28px] border border-current rounded-full px-3 py-1" style={{color:'var(--ac)'}}>Open full page →</a>
 </section>)}
// Rough offline map (no API key needed). Opens on India; "World" is one click away.
const LAND=[[[66,-168],[70,-140],[72,-95],[70,-80],[55,-60],[48,-55],[42,-70],[30,-80],[26,-97],[20,-105],[15,-90],[8,-80],[18,-105],[32,-117],[48,-125],[60,-140]],[[36,-10],[43,-9],[50,0],[58,10],[70,30],[77,100],[68,180],[55,160],[45,140],[30,122],[20,110],[5,100],[15,95],[8,80],[20,72],[25,55],[15,40],[35,35],[38,25],[37,10]],[[35,-17],[37,10],[30,32],[12,43],[-5,40],[-34,20],[-20,12],[5,-5],[20,-17]],[[10,-75],[-5,-35],[-35,-55],[-55,-70],[-20,-70],[0,-80]],[[-12,115],[-12,150],[-38,148],[-34,116]]];
const INDIA=[[37,74.8],[36,77.8],[35.4,79.2],[34.3,78.8],[32.8,79.5],[31,79],[30.2,80.2],[28.8,81],[27.5,84],[27.2,88],[27.9,88.8],[28,91],[27.8,93.5],[28.8,96],[27.2,97.3],[25.5,95],[23.5,93.4],[22,92.6],[24,91.8],[25.2,89.8],[26.2,89.8],[26.5,88.3],[25.4,88.2],[22.5,88.7],[21.6,87],[19.8,86.3],[17,82.3],[15.5,80.2],[13,80.3],[10.3,79.8],[8.1,77.5],[9,76.4],[12,75],[15,74],[18.5,72.8],[21,72.6],[22.3,69],[23.2,68.8],[24.5,71],[26,70],[28,70],[30,71.5],[31.2,74.5],[32.5,74.6],[34,73.7],[35.5,74.3]];
const LANKA=[[9.8,80.2],[8,81.1],[6,80.6],[6.6,79.8]];
const P=([la,lo])=>[(lo+180)*4,(90-la)*4];
const poly=a=>a.map(q=>P(q).join(',')).join(' ');
const VIEWS={india:'978 200 144 144',world:'0 0 1440 720'};
const inIndia=p=>p.coords.lat>=5&&p.coords.lat<=38&&p.coords.lon>=66&&p.coords.lon<=99;
function MapView(){
 const pts=PLACES.filter(p=>p.coords&&p.coords.lat!=null&&p.coords.lon!=null);const [view,setV]=React.useState('india');
 if(!pts.length)return null;
 const vb=VIEWS[view],w=+vb.split(' ')[2],k=w/1440,u=view==='india'?w*.012:w*.0035;
 const shown=view==='india'?pts.filter(inIndia):pts,hidden=pts.length-shown.length;
 return(<section id="map" className="sec relative fit pl-14 md:pl-28 pr-4 md:pr-12 pt-[clamp(2.7rem,7dvh,3.6rem)] pb-4 flex flex-col gap-3" style={{backgroundColor:'#e4def0',backgroundImage:'linear-gradient(transparent 30px,rgba(90,70,150,.2) 31px,transparent 32px)',backgroundSize:'100% 32px','--ac':'#7a56c2'}}>
  <div className="flex items-end justify-between gap-2"><h2 className="t1 wavy">The Map</h2>
   <div className="flex gap-2 k ts">{[['india','India'],['world','World']].map(([v,l])=><button key={v} onClick={()=>setV(v)} className={'border border-current rounded-full px-3 py-1 '+(view===v?'bg-black text-white border-black':'')}>{l}</button>)}</div></div>
  <div className="flex-1 min-h-0 rounded-sm border border-black/20 overflow-hidden" style={{background:'#efe3c8'}}>
   <svg viewBox={vb} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    {view==='world'?LAND.map((l,i)=><polygon key={i} points={poly(l)} fill="#d9c7a0" stroke="#7a5c3a" strokeOpacity=".6" strokeWidth={k}/>)
     :[INDIA,LANKA].map((l,i)=><polygon key={i} points={poly(l)} fill="#d9c7a0" stroke="#7a5c3a" strokeOpacity=".7" strokeWidth={k*1.5} strokeLinejoin="round"/>)}
    {shown.map((p,i)=>{const [x,y]=P([p.coords.lat,p.coords.lon]);return <g key={p.id} style={{cursor:'pointer'}} onClick={()=>go(p.id)}><circle cx={x} cy={y} r={u*1.8} fill="#ef4444" fillOpacity=".3"/><circle cx={x} cy={y} r={u} fill="#ef4444" stroke="#fff" strokeWidth={u*.3}/><text x={x+u*2.2} y={y+(i%2?u*3.6:-u*1.6)} fontSize={u*4.2} fill="#2b241e" fontFamily="Caveat,cursive">{p.name.split(',')[0]}</text></g>})}
   </svg></div>
  <p className="k ts opacity-60">{hidden>0?`${hidden} trip${hidden>1?'s are':' is'} outside India — tap “World” to see ${hidden>1?'them':'it'}. `:''}Rough outline, not to scale.</p></section>)}
export default function Home({target}){
 const nexts=PLACES.map((p,i)=>PLACES[i+1]?{id:PLACES[i+1].id,label:PLACES[i+1].name}:{id:'map',label:'The Map'});
 const hasMap=PLACES.some(p=>p.coords&&p.coords.lat!=null);
 useEffect(()=>{if(target)setTimeout(()=>document.getElementById(target)?.scrollIntoView(),50)},[target]);
 return(<>
  {hasMap&&<button onClick={()=>go('map')} className="k ts fixed top-3 right-3 z-40 rounded-full border border-black/30 px-3 py-1.5" style={{background:'rgba(243,234,214,.9)'}}>🗺 Map</button>}
  {import.meta.env.DEV&&<a href="#/admin" className="k ts fixed bottom-3 right-3 z-40 rounded-full border border-black/30 px-3 py-1.5" style={{background:'rgba(243,234,214,.9)'}}>✎ Admin</a>}
  <main className="snap h-[100dvh] overflow-y-auto overflow-x-hidden">
   <Hero/>{PLACES.length?PLACES.map((p,i)=><Destination key={p.id} p={p} next={nexts[i]}/>):<Empty/>}<MapView/>
  </main></>)}
