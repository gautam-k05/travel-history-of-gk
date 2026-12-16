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
// Rough offline map (no API key needed)
const LAND=[[[66,-168],[70,-140],[72,-95],[70,-80],[55,-60],[48,-55],[42,-70],[30,-80],[26,-97],[20,-105],[15,-90],[8,-80],[18,-105],[32,-117],[48,-125],[60,-140]],[[36,-10],[43,-9],[50,0],[58,10],[70,30],[77,100],[68,180],[55,160],[45,140],[30,122],[20,110],[5,100],[15,95],[8,80],[20,72],[25,55],[15,40],[35,35],[38,25],[37,10]],[[35,-17],[37,10],[30,32],[12,43],[-5,40],[-34,20],[-20,12],[5,-5],[20,-17]],[[10,-75],[-5,-35],[-35,-55],[-55,-70],[-20,-70],[0,-80]],[[-12,115],[-12,150],[-38,148],[-34,116]]];
const P=([la,lo])=>[(lo+180)*4,(90-la)*4];
function MapView(){const pts=PLACES.filter(p=>p.coords&&p.coords.lat!=null&&p.coords.lon!=null);const [zoom,setZ]=React.useState(false);
 if(!pts.length)return null;
 const xy=pts.map(p=>P([p.coords.lat,p.coords.lon]));let vb='0 0 1440 720';
 if(zoom){const xs=xy.map(a=>a[0]),ys=xy.map(a=>a[1]);let w=Math.max(Math.max(...xs)-Math.min(...xs),60)*1.6,h=w/2,cx=(Math.max(...xs)+Math.min(...xs))/2,cy=(Math.max(...ys)+Math.min(...ys))/2;if(Math.max(...ys)-Math.min(...ys)>h*.7){h=(Math.max(...ys)-Math.min(...ys))*1.6;w=h*2}vb=`${cx-w/2} ${cy-h/2} ${w} ${h}`}
 const k=zoom?+vb.split(' ')[2]/1440:1;
 return(<section id="map" className="sec relative fit pl-14 md:pl-28 pr-4 md:pr-12 pt-[clamp(2.7rem,7dvh,3.6rem)] pb-4 flex flex-col gap-3" style={{backgroundColor:'#e4def0',backgroundImage:'linear-gradient(transparent 30px,rgba(90,70,150,.2) 31px,transparent 32px)',backgroundSize:'100% 32px','--ac':'#7a56c2'}}>
  <div className="flex items-end justify-between"><h2 className="t1 wavy">The Map</h2><button onClick={()=>setZ(!zoom)} className="k ts border border-current rounded-full px-3 py-1">{zoom?'Show world':'Zoom to my trips'}</button></div>
  <div className="flex-1 min-h-0 rounded-sm border border-black/20 overflow-hidden" style={{background:'#efe3c8'}}>
   <svg viewBox={vb} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    {LAND.map((l,i)=><polygon key={i} points={l.map(q=>P(q).join(',')).join(' ')} fill="#d9c7a0" stroke="#7a5c3a" strokeOpacity=".6" strokeWidth={k}/>)}
    {pts.map((p,i)=>{const [x,y]=xy[i];return <g key={p.id} style={{cursor:'pointer'}} onClick={()=>go(p.id)}><circle cx={x} cy={y} r={9*k} fill="#ef4444" fillOpacity=".3"/><circle cx={x} cy={y} r={5*k} fill="#ef4444" stroke="#fff" strokeWidth={1.5*k}/><text x={x+10*k} y={y-8*k} fontSize={26*k} fill="#2b241e" fontFamily="Caveat,cursive">{p.name.split(',')[0]}</text></g>})}
   </svg></div></section>)}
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
