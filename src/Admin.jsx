import React,{useState} from 'react';
import {SITE,PLACES,THEMES,formatRange} from './lib';
const slug=s=>s.toLowerCase().trim().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'');
const readImg=f=>new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
 res({data:c.toDataURL('image/jpeg',.85).split(',')[1],r:im.width>=im.height?'4/3':'3/4',prev:c.toDataURL('image/jpeg',.3)})};im.src=r.result};r.readAsDataURL(f)});
const api=async(path,body)=>{const r=await fetch('/api/'+path,{method:'POST',body:JSON.stringify(body)});const j=await r.json();if(!r.ok)throw Error(j.error||'Failed');return j};
const inp='w-full border border-black/25 rounded px-2 py-1.5 bg-white/70 k text-base';
const F=({l,children,hint})=><label className="block mb-3"><span className="k text-sm opacity-70">{l}</span>{hint&&<span className="k text-xs opacity-50"> — {hint}</span>}{children}</label>;
const T=({v,s,...p})=><input className={inp} value={v||''} onChange={e=>s(e.target.value)} {...p}/>;
const TA=({v,s,rows=3})=><textarea className={inp} rows={rows} value={v||''} onChange={e=>s(e.target.value)}/>;
function Photos({l,max=1,v,s,hint}){return(<F l={l+(max>1?` (up to ${max})`:'')} hint={hint}>
 <input type="file" accept="image/*" multiple={max>1} className="block k text-sm" onChange={async e=>{const fs=[...e.target.files].slice(0,max);s(await Promise.all(fs.map(readImg)));e.target.value=''}}/>
 <div className="flex gap-2 mt-2 flex-wrap">{v.map((x,i)=><img key={i} src={x.prev} className="h-14 rounded border" alt=""/>)}{v.length>0&&<button type="button" className="k text-xs underline" onClick={()=>s([])}>clear</button>}</div></F>)}
const Card=({t,children})=><section className="bg-white/50 rounded-lg p-4 mb-5 border border-black/10"><h3 className="text-2xl mb-3">{t}</h3>{children}</section>;
const blank={name:'',start:'',end:'',lat:'',lon:'',theme:PLACES.length%THEMES.length,short:'',about:'',hero:[],home:[],gallery:[],mS:'',mW:'',eS:'',eW:'',stories:[{title:'',text:''}],memP:[],memT:'',memTag:'',people:[{name:'',photo:[]}],peopleText:'',closing:'',relive:'',sign:'Until the next adventure…'};
function Site({say}){const [t,setT]=useState(SITE.title),[s,setS]=useState(SITE.subtitle),[n,setN]=useState(!!SITE.newestFirst),[ph,setPh]=useState([]);
 const save=async()=>{try{const files=[],lp=ph.length?ph.map((x,i)=>{const p=`photos/site/landing-${i+1}.jpg`;files.push({path:p,data:x.data});return{src:p,r:x.r}}):SITE.landingPhotos||[];
  await api('save',{kind:'site',json:{title:t,subtitle:s,newestFirst:n,landingPhotos:lp},files});say('Saved ✓ — reloading…')}catch(e){say('Error: '+e.message)}};
 return(<Card t="1 · Landing page"><F l="Heading"><T v={t} s={setT}/></F><F l="Subtitle"><T v={s} s={setS}/></F>
  <Photos l="Landing photos" max={5} v={ph} s={setPh} hint={`currently ${(SITE.landingPhotos||[]).length} saved; choosing new photos replaces them`}/>
  <label className="k flex gap-2 items-center mb-3"><input type="checkbox" checked={n} onChange={e=>setN(e.target.checked)}/>Show newest trips first</label>
  <button onClick={save} className="k bg-black text-white rounded px-4 py-2">Save landing page</button></Card>)}
function Trip({say}){const [f,setF]=useState(blank);const u=(k,v)=>setF(o=>({...o,[k]:v}));const [q,setQ]=useState('');
 const find=async()=>{try{const r=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(q||f.name))).json();if(!r[0])return say('Place not found — type coordinates by hand');u('lat',(+r[0].lat).toFixed(4));setF(o=>({...o,lat:(+r[0].lat).toFixed(4),lon:(+r[0].lon).toFixed(4)}));say('Found ✓')}catch{say('Search failed (needs internet) — type coordinates by hand')}};
 const setL=(k,i,patch)=>u(k,f[k].map((x,j)=>j===i?{...x,...patch}:x));
 const save=async()=>{try{const id=slug(f.name);if(!id||!f.start)return say('Name and start date are required');
  if(PLACES.some(p=>p.id===id)&&!confirm(`“${f.name}” already exists. Replace it?`))return;
  const files=[],add=(g,a)=>a.map((x,i)=>{const p=`photos/${id}/${g}-${i+1}.jpg`;files.push({path:p,data:x.data});return{src:p,r:x.r}});
  const one=(g,a)=>a[0]?add(g,a)[0]:null;const mp=one('memory',f.memP);
  const json={id,name:f.name.trim(),startDate:f.start,endDate:f.end||f.start,coords:f.lat!==''&&f.lon!==''?{lat:+f.lat,lon:+f.lon}:null,theme:THEMES[f.theme],short:f.short,about:f.about,
   hero:one('hero',f.hero)?.src||'',homePhotos:add('home',f.home),gallery:add('gallery',f.gallery),
   ratings:[{icon:'🧠',label:'My Memorability Rating',score:f.mS,why:f.mW},{icon:'😎',label:'My Enjoyability Rating',score:f.eS,why:f.eW}].filter(r=>r.score!==''),
   stories:f.stories.filter(s=>s.title||s.text),memory:{photo:mp?.src||'',r:mp?.r,text:f.memT,tag:f.memTag},
   people:f.people.filter(p=>p.name).map((p,i)=>({name:p.name,photo:p.photo[0]?add('people-'+(i+1),p.photo)[0].src:''})),peopleText:f.peopleText,closing:f.closing,relive:f.relive,sign:f.sign};
  await api('save',{kind:'place',id,json,files});say('Saved ✓ — reloading…')}catch(e){say('Error: '+e.message)}};
 return(<><Card t="2 · Add a trip — basics"><F l="Place name"><T v={f.name} s={v=>u('name',v)} placeholder="Vancouver, Canada"/></F>
  <div className="grid grid-cols-2 gap-3"><F l="Start date"><T type="date" v={f.start} s={v=>u('start',v)}/></F><F l="End date" hint="same day if one day"><T type="date" v={f.end} s={v=>u('end',v)}/></F></div>
  <F l="Location on the map" hint="search, or type latitude/longitude"><div className="flex gap-2"><T v={q} s={setQ} placeholder={f.name||'Search a place'}/><button type="button" onClick={find} className="k border rounded px-3">Find</button></div>
   <div className="grid grid-cols-2 gap-3 mt-2"><T v={f.lat} s={v=>u('lat',v)} placeholder="latitude"/><T v={f.lon} s={v=>u('lon',v)} placeholder="longitude"/></div></F>
  <F l="Page colour & handwriting"><div className="flex gap-2 flex-wrap">{THEMES.map((t,i)=><button key={i} type="button" onClick={()=>u('theme',i)} className="px-3 py-2 rounded border-2" style={{background:t.bg,color:t.accent,fontFamily:t.font,borderColor:f.theme===i?t.accent:'transparent'}}>{t.name}</button>)}</div></F></Card>
 <Card t="Home page"><Photos l="Home page photos" max={4} v={f.home} s={v=>u('home',v)}/><F l="Short description" hint="shown on the home page"><TA v={f.short} s={v=>u('short',v)}/></F></Card>
 <Card t="Place page · opening"><Photos l="Hero photo" v={f.hero} s={v=>u('hero',v)}/><F l="About the trip" hint="the longer description"><TA v={f.about} s={v=>u('about',v)} rows={5}/></F></Card>
 <Card t="Place page · gallery & ratings"><Photos l="Gallery photos" max={4} v={f.gallery} s={v=>u('gallery',v)}/>
  <div className="grid grid-cols-[6rem_1fr] gap-3"><F l="Memorability /10"><T v={f.mS} s={v=>u('mS',v)} placeholder="8.5"/></F><F l="Why?"><T v={f.mW} s={v=>u('mW',v)}/></F>
  <F l="Enjoyability /10"><T v={f.eS} s={v=>u('eS',v)} placeholder="8"/></F><F l="Why?"><T v={f.eW} s={v=>u('eW',v)}/></F></div></Card>
 <Card t="Place page · stories & best memory">{f.stories.map((s,i)=><div key={i} className="mb-3 p-2 border border-dashed border-black/20 rounded"><F l={'Story '+(i+1)+' title'}><T v={s.title} s={v=>setL('stories',i,{title:v})}/></F><F l="Story text"><TA v={s.text} s={v=>setL('stories',i,{text:v})} rows={2}/></F></div>)}
  {f.stories.length<6&&<button type="button" className="k underline mb-4" onClick={()=>u('stories',[...f.stories,{title:'',text:''}])}>+ add a story</button>}
  <Photos l="Best memory photo" v={f.memP} s={v=>u('memP',v)}/><F l="Best memory"><TA v={f.memT} s={v=>u('memT',v)}/></F><F l="Little tag line" hint="e.g. A trip I’ll always cherish."><T v={f.memTag} s={v=>u('memTag',v)}/></F></Card>
 <Card t="Place page · people & closing">{f.people.map((p,i)=><div key={i} className="mb-3 p-2 border border-dashed border-black/20 rounded"><F l={'Person / group '+(i+1)}><T v={p.name} s={v=>setL('people',i,{name:v})} placeholder="Family"/></F><Photos l="Photo" v={p.photo} s={v=>setL('people',i,{photo:v})}/></div>)}
  {f.people.length<5&&<button type="button" className="k underline mb-4" onClick={()=>u('people',[...f.people,{name:'',photo:[]}])}>+ add a person</button>}
  <F l="Note about the people"><TA v={f.peopleText} s={v=>u('peopleText',v)}/></F><F l="Closing thoughts"><TA v={f.closing} s={v=>u('closing',v)} rows={4}/></F>
  <F l="If I could relive one moment…"><TA v={f.relive} s={v=>u('relive',v)}/></F><F l="Sign-off"><T v={f.sign} s={v=>u('sign',v)}/></F>
  <button onClick={save} className="k bg-black text-white rounded px-4 py-2">Save trip</button></Card></>)}
function Manage({say}){return(<Card t="3 · Manage trips">{!PLACES.length&&<p className="k opacity-60">No trips yet.</p>}
 {PLACES.map(p=><div key={p.id} className="flex items-center justify-between py-2 border-b border-black/10 k"><span>{p.name} <span className="opacity-50 text-sm">· {formatRange(p.startDate,p.endDate)}</span></span>
  <button className="text-red-700 underline" onClick={async()=>{if(!confirm(`Delete “${p.name}”? It moves to the .trash folder.`))return;try{await api('delete',{id:p.id});say('Deleted — reloading…')}catch(e){say('Error: '+e.message)}}}>Delete</button></div>)}</Card>)}
export default function Admin(){const [msg,setMsg]=useState('');const [tab,setTab]=useState('site');
 const say=m=>{setMsg(m);if(m.startsWith('Saved')||m.startsWith('Deleted'))setTimeout(()=>location.reload(),900)};
 return(<div className="h-full overflow-y-auto bg-[#f3ead6]"><div className="max-w-2xl mx-auto p-4 pb-24">
  <div className="flex items-center justify-between mb-4"><h1 className="text-4xl">✎ Admin</h1><a href="#/" className="k underline">← Back to site</a></div>
  <div className="flex gap-2 mb-4 k">{[['site','Landing page'],['trip','Add a trip'],['manage','Manage trips']].map(([k,l])=><button key={k} onClick={()=>setTab(k)} className={'px-3 py-1.5 rounded-full border '+(tab===k?'bg-black text-white':'bg-white/60')}>{l}</button>)}</div>
  {tab==='site'&&<Site say={say}/>}{tab==='trip'&&<Trip say={say}/>}{tab==='manage'&&<Manage say={say}/>}
  {msg&&<div className="k fixed bottom-4 left-1/2 -translate-x-1/2 bg-black text-white rounded-full px-5 py-2 z-50">{msg}</div>}</div></div>)}
