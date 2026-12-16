import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import fs from 'fs';import path from 'path';
// Dev-only admin API: writes data + photos into this project. Not included in the built site.
const admin=()=>({name:'admin-api',configureServer(s){s.middlewares.use('/api',(req,res)=>{
 let b='';req.on('data',c=>b+=c);req.on('end',()=>{try{
  const d=JSON.parse(b||'{}'),R=process.cwd(),slug=x=>String(x||'').toLowerCase().replace(/[^a-z0-9-]/g,'');
  const photos=path.resolve(R,'public/photos');
  const safe=p=>{const f=path.resolve(R,'public',p);if(!f.startsWith(photos+path.sep))throw Error('Bad path');return f};
  if(req.url==='/save'){
   if(d.kind==='place'){const id=slug(d.id);if(!id||id==='site')throw Error('Bad trip name');
    fs.rmSync(path.join(photos,id),{recursive:true,force:true});fs.mkdirSync(path.join(R,'data/places'),{recursive:true});
    fs.writeFileSync(path.join(R,'data/places',id+'.json'),JSON.stringify(d.json,null,2));
   }else{if((d.files||[]).length)fs.rmSync(path.join(photos,'site'),{recursive:true,force:true});
    fs.writeFileSync(path.join(R,'data/site.json'),JSON.stringify(d.json,null,2));}
   for(const f of d.files||[]){const t=safe(f.path);fs.mkdirSync(path.dirname(t),{recursive:true});fs.writeFileSync(t,Buffer.from(f.data,'base64'))}
  }else if(req.url==='/delete'){const id=slug(d.id),T=path.join(R,'.trash',id+'-'+Date.now());fs.mkdirSync(T,{recursive:true});
   const j=path.join(R,'data/places',id+'.json');if(fs.existsSync(j))fs.renameSync(j,path.join(T,id+'.json'));
   const p=path.join(photos,id);if(fs.existsSync(p))fs.renameSync(p,path.join(T,'photos'));
  }else throw Error('Unknown route');
  res.setHeader('content-type','application/json');res.end('{"ok":true}');
 }catch(e){res.statusCode=400;res.end(JSON.stringify({error:e.message}))}})})}});
export default defineConfig({base:'./',plugins:[react(),admin()]});
