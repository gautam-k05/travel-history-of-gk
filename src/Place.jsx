import React,{useEffect,useRef,useState} from 'react';
import {PLACES,formatRange,url,ratio,themeStyle,NOTES,person,go} from './lib';
import {Pol,H,Strip,Torn,Trees,Fit} from './ui';
const SLIDE='sec ruled relative fit pl-14 md:pl-28 pr-4 md:pr-12 pt-[clamp(2.7rem,7dvh,3.6rem)] pb-3 flex flex-col gap-[1.5dvh]';
const Split=({both,children})=><div className={'flex-1 min-h-0 grid gap-[1.5dvh] md:gap-10 '+(both?'grid-rows-[11fr_8fr] md:grid-rows-1 md:grid-cols-[1.25fr_1fr]':'grid-cols-1')}>{children}</div>;
const Col=({second,children})=><div className={'flex flex-col min-h-0 gap-[1.2dvh] '+(second?'border-t-2 border-dashed border-black/25 pt-[1.2dvh] md:border-t-0 md:pt-0 md:border-l-2 md:pl-8':'')}>{children}</div>;
export default function Place({id}){
 const P=PLACES.find(p=>p.id===id);const root=useRef(null);const [a,setA]=useState(0);
 const g=P?.gallery||[],rt=(P?.ratings||[]).filter(r=>r.score),st=P?.stories||[],pp=P?.people||[],m=P?.memory||{};
 const S=[['s0','Opening'],(g.length||rt.length)&&['s1','Gallery'],(st.length||m.text||m.photo)&&['s2','Stories'],(pp.length||P?.closing||P?.relive)&&['s3','People']].filter(Boolean);
 useEffect(()=>{if(!P)return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setA(S.findIndex(s=>s[0]===e.target.id))}),{root:root.current,threshold:.35});
  S.forEach(([i])=>{const el=document.getElementById(i);el&&io.observe(el)});return()=>io.disconnect()},[id]);
 if(!P)return <div className="p-10 k">Trip not found. <a href="#/" className="underline">Back to the journal</a></div>;
 const hasMap=P.coords&&P.coords.lat!=null;
 return(<div className="h-full" style={themeStyle(P.theme)}>
  <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between pl-14 md:pl-28 pr-3 pt-3 pb-2 pointer-events-none" style={{color:a===0?'#fff':'var(--ink)'}}>
   <span className="k ts">⛰ Travel History of GK</span>
   <a href={hasMap?'#/map':'#/'} className="k ts pointer-events-auto border border-current rounded-full px-3 py-1" style={{background:a===0?'rgba(0,0,0,.25)':'color-mix(in srgb,var(--paper) 90%,transparent)'}}>{hasMap?'🗺 Back to Map':'← Back'}</a></header>
  <nav className="fixed left-0 top-0 h-full w-12 md:w-24 z-30 flex items-center justify-center pointer-events-none"><div className="relative h-[60%] flex flex-col justify-between pointer-events-auto">
   <div className="absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2" style={{background:'var(--ac)',opacity:.55}}/>
   {S.map(([i,l],n)=><button key={i} onClick={()=>go(i)} aria-label={l} className="relative w-12 md:w-24 h-6 flex items-center justify-center"><span className="rounded-full transition-all" style={n===a?{width:16,height:16,background:'var(--ac)',boxShadow:'0 0 0 6px color-mix(in srgb,var(--ac) 28%,transparent)'}:{width:11,height:11,background:'var(--paper)',border:'2px solid var(--ac)'}}/><span className="k hidden md:block absolute left-14 text-xs uppercase tracking-widest">{l}</span></button>)}</div></nav>
  <main ref={root} className="snap h-[100dvh] overflow-y-auto overflow-x-hidden">
   <section id="s0" className="sec relative fit flex flex-col">
    <div className="relative flex-[5] min-h-0 overflow-hidden" style={{background:'linear-gradient(#6a4a6e,#1b1c24)'}}>
     {P.hero&&<img src={url(P.hero)} alt="" className="absolute inset-0 w-full h-full object-cover"/>}
     <div className="absolute inset-0" style={{background:'linear-gradient(to bottom,rgba(20,15,25,.55),transparent 45%,rgba(20,15,25,.45))'}}/>
     <div className="absolute left-14 md:left-28 bottom-[5dvh] text-white fade"><h1 className="wavy leading-none" style={{fontSize:'clamp(2.6rem,9dvh,6.5rem)'}}>{P.name}</h1><p className="k tm mt-3 opacity-90">📅 {formatRange(P.startDate,P.endDate)}</p></div></div>
    <div className="ruled relative flex-[6] min-h-0 pl-14 md:pl-28 pr-5 md:pr-16 pt-[4dvh] pb-14 overflow-hidden flex flex-col"><Torn/>
     <h2 className="t1 wavy -rotate-1 origin-left shrink-0">About the Trip</h2>
     <Fit max={38} cls="mt-[2.5dvh] max-w-3xl pb-1">{P.about||P.short}</Fit>
     {S.length>1&&<button onClick={()=>go('s1')} className="k ts absolute bottom-3 left-1/2 -translate-x-1/2 border border-current rounded-full px-5 py-1.5 whitespace-nowrap" onClickCapture={e=>{e.currentTarget.blur();go(S[1][0])}}>Scroll to see more <span className="bob">⌄</span></button>}<Trees/></div>
   </section>
   {(g.length||rt.length)>0&&<section id="s1" className={SLIDE}>
    <header className="flex items-end justify-between shrink-0"><div><H>{P.name}</H><p className="k ts opacity-70">📅 {formatRange(P.startDate,P.endDate)}</p></div><Strip cls="-rotate-2">Photo Gallery 📷</Strip></header>
    {g.length>0&&<div className={'min-h-0 grid auto-rows-fr gap-3 md:gap-6 px-1.5 py-1 '+(rt.length?'flex-[5] ':'flex-1 ')+(g.length>1?'grid-cols-2 '+(g.length>2?'md:grid-cols-4':''):'grid-cols-1')}>
     {g.slice(0,4).map((x,i)=><Pol key={i} src={url(x.src)} r={ratio(x.r)} rot={[-4,3,2,-3][i]} tape={i!==2}/>)}</div>}
    {rt.length>0&&<div className={'min-h-0 grid gap-1 md:gap-10 '+(g.length?'flex-[4] ':'flex-1 ')+'grid-rows-2 md:grid-rows-1 md:grid-cols-2'}>
     {rt.map(r=><div key={r.label} className="flex items-center gap-2 md:gap-3 min-h-0 overflow-hidden"><span style={{fontSize:'clamp(1.6rem,4.2dvh,2.8rem)'}}>{r.icon}</span>
      <div className="pl-2 md:pl-3 border-l-2 shrink-0 text-center w-[38%] md:w-auto" style={{borderColor:'var(--ac)'}}><p className="tn">{r.label}</p><p className="t1 wavy mt-1">{r.score}<span className="tn"> / 10</span></p></div>
      {r.why&&<div className="pl-2 md:pl-3 border-l border-black/20 min-w-0"><span className="hl tm">Why?</span><p className="k ts mt-1">{r.why}</p></div>}</div>)}</div>}
    <Trees/></section>}
   {(st.length||m.text||m.photo)&&<section id="s2" className={SLIDE}><Split both={st.length>0&&!!(m.text||m.photo)}>
    {st.length>0&&<Col><H w={-1.5}>Stories from the Trip ✈</H><div className="flex-1 min-h-0 grid grid-cols-2 auto-rows-fr gap-2 md:gap-3">
     {st.slice(0,6).map((s,i)=><div key={i} className={'note relative min-h-0 overflow-hidden flex flex-col '+(i===st.length-1&&st.length%2?'col-span-2':'')} style={{background:NOTES[i%5],transform:`rotate(${[-2,1.5,1,-1.5,-1,1][i]}deg)`,padding:'1.4dvh 1.6dvh'}}><h3 className="tn wavy shrink-0" style={{textUnderlineOffset:4}}>{s.title}</h3><Fit k max={17} min={9} cls="mt-1">{s.text}</Fit></div>)}</div></Col>}
    {(m.text||m.photo)&&<Col second={st.length>0}><H>My Best Memory</H><div className="flex-1 min-h-0 flex md:flex-col gap-3 md:gap-4 items-center">
     {m.photo&&<Pol src={url(m.photo)} r={ratio(m.r)} rot={-3} cls="w-[46%] md:w-[85%] h-full md:h-auto md:flex-1 shrink-0"/>}
     <div className="flex-1 min-w-0 min-h-0 self-stretch md:self-auto md:flex-none md:h-[34%] flex flex-col gap-2"><Fit max={26}>{m.text}</Fit>{m.tag&&<Strip cls="shrink-0 w-fit -rotate-2">{m.tag} ♡</Strip>}</div></div></Col>}
   </Split><Trees/></section>}
   {(pp.length||P.closing||P.relive)&&<section id="s3" className={SLIDE}><Split both={pp.length>0&&!!(P.closing||P.relive||P.sign)}>
    {pp.length>0&&<Col><H>People I Travelled With</H><div className="flex-1 min-h-0 grid grid-cols-3 auto-rows-fr gap-2 md:gap-4 px-1">
     {pp.slice(0,5).map((x,i)=><Pol key={i} src={x.photo?url(x.photo):person()} label={x.name} r={.75} rot={[-6,2,5,-3,4][i]}/>)}
     {P.peopleText&&<div className="min-h-0 overflow-hidden flex flex-col"><Fit k max={20} min={9}>{P.peopleText+' ♡'}</Fit></div>}</div></Col>}
    {(P.closing||P.relive||P.sign)&&<Col second={pp.length>0}>{P.closing&&<><H>Closing Thoughts</H><Fit max={24}>{P.closing}</Fit></>}
     {P.relive&&<div className="note rotate-1 shrink-0" style={{background:'var(--note)',padding:'1.4dvh 1.8dvh'}}><h3 className="tn wavy">If I Could Relive One Moment…</h3><p className="k ts mt-1">{P.relive} ♡</p></div>}
     {P.sign&&<p className="t2 mt-auto -rotate-2 w-fit px-4 py-1" style={{background:'color-mix(in srgb,var(--ac) 28%,transparent)'}}>{P.sign} ♡ 🧭</p>}</Col>}
   </Split><Trees/></section>}
  </main></div>)}
