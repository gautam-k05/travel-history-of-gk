import React,{useEffect,useState} from 'react';
import Home from './Home';import Place from './Place';import Admin from './Admin';
const route=()=>location.hash.replace(/^#\/?/,'');
export default function App(){
 const [r,setR]=useState(route());
 useEffect(()=>{const f=()=>setR(route());addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 if(import.meta.env.DEV&&r==='admin')return <Admin/>;
 if(r.startsWith('place/'))return <Place id={decodeURIComponent(r.slice(6))}/>;
 return <Home target={r==='map'?'map':null}/>;
}
