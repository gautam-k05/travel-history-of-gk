import React,{useLayoutEffect,useRef} from 'react';
const blank="data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'><rect width='4' height='3' fill='#d8d2c4'/></svg>");
export const Pol=({src,label,rot=0,tape=true,r=4/3,cls=''})=>(
 <div className={'cell '+cls}><div className="pol" style={{transform:`rotate(${rot}deg)`,'--r':r}}>{tape&&<span className="tape"/>}<img src={src||blank} alt={label||''}/>{label&&<small className="k">{label} ♡</small>}</div></div>);
export const H=({children,w=-1})=><h2 className="t1 wavy shrink-0 pb-1" style={{transform:`rotate(${w}deg)`,transformOrigin:'left'}}>{children}</h2>;
export const Strip=({children,cls=''})=><span className={'k ts inline-block px-3 py-1 '+cls} style={{background:'color-mix(in srgb,var(--ac) 30%,var(--paper))'}}>{children}</span>;
export const Torn=()=>{let p='M0,30';for(let x=0;x<=100;x+=2)p+=` L${x*10},${14+Math.sin(x*1.7)*7+Math.cos(x*4.3)*5}`;p+=' L1000,40 L0,40Z';
 return <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute left-0 right-0 -top-[17px] w-full h-5 z-10"><path d={p} style={{fill:'var(--paper)'}}/></svg>};
export const Trees=({o=.1})=>(<svg viewBox="0 0 400 60" preserveAspectRatio="none" className="absolute left-0 right-0 bottom-0 w-full h-14 pointer-events-none" style={{opacity:o}}>{[...Array(20)].map((_,i)=><polygon key={i} points={`${i*21},60 ${i*21+11},${8+(i*13%22)} ${i*21+22},60`} fill="#3a2d22"/>)}</svg>);

// Shrinks its text until it fits the space it is given (scrolls inside only if it hits the minimum size).
export function Fit({children,max=30,min=10,k=false,cls=''}){
 const box=useRef(null),el=useRef(null);
 useLayoutEffect(()=>{const b=box.current,e=el.current;if(!b||!e)return;
  const fit=()=>{let s=Math.max(min,Math.min(max,max*innerHeight/900));e.style.fontSize=s+'px';
   while(e.offsetHeight>b.clientHeight&&s>min){s-=.5;e.style.fontSize=s+'px'}
   b.style.overflowY=e.offsetHeight>b.clientHeight+1?'auto':'hidden'};
  fit();const ro=new ResizeObserver(fit);ro.observe(b);document.fonts?.ready.then(fit);return()=>ro.disconnect()},[children,max,min]);
 return <div ref={box} className={'flex-1 min-h-0 '+cls} style={{overflow:'hidden'}}><p ref={el} className={(k?'k ':'')+'leading-snug'}>{children}</p></div>}
