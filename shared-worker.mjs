/* Shared, dependency-free document validation, website generation and ZIP export. */
(function(root){
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x));
const safe=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const escape=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function validate(p){
 const errors=[],ids=new Set(),layerIds=new Set(p.layers.map(l=>l.id)),topics=[];
 if(!Array.isArray(p.chapters)||!p.chapters.length)return ['Keep at least one slide.'];
 for(const c of p.chapters){
  if(!/^[a-z][a-z0-9-]*$/.test(c.id)||ids.has(c.id))errors.push('Slide IDs must be unique: '+c.id);ids.add(c.id);
  if(!c.title?.trim())errors.push('A slide needs a title: '+c.id);
  if(!p.topicTitles[c.topic]?.trim())errors.push('Choose a named topic: '+c.id);
  if(topics.at(-1)!==c.topic){if(topics.includes(c.topic))errors.push('Keep each topic’s slides together: '+c.topic);topics.push(c.topic);}
  if(!Array.isArray(c.center)||c.center.length!==2||!c.center.every(Number.isFinite)||Math.abs(c.center[0])>180||Math.abs(c.center[1])>85)errors.push('Check longitude and latitude: '+c.title);
  for(const [key,min,max] of [['zoom',0,19],['pitch',0,85],['bearing',-360,360]])if(!Number.isFinite(c[key])||c[key]<min||c[key]>max)errors.push('Check '+key+': '+c.title);
  if(!Array.isArray(c.paragraphs))errors.push('Text is missing: '+c.title);
  for(const id of c.layers||[])if(!layerIds.has(id))errors.push('Unknown map layer '+id);
  if(c.imageSwipe&&(c.comparisonFigures||[]).length!==2)errors.push('An image swipe needs exactly two pictures: '+c.title);
 }
 for(const l of p.layers){if(!/^[a-z][a-z0-9-]*$/.test(l.id))errors.push('Invalid layer ID: '+l.id);if(l.opacity!=null&&(!Number.isFinite(l.opacity)||l.opacity<0||l.opacity>1))errors.push('Layer opacity must be between 0 and 1: '+l.label);}
 function urls(o){if(!o||typeof o!=='object')return;for(const [k,v]of Object.entries(o)){if(typeof v==='object')urls(v);else if(typeof v==='string'&&(/url$|source$|image$|mapFigure$|path$/i.test(k))&&/^\s*(javascript|vbscript|file):/i.test(v))errors.push('Unsupported link in '+k);}}
 urls(p);return [...new Set(errors)];
}
function uniqueId(title,used){const base=title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'slide';let id=/^[a-z]/.test(base)?base:'slide-'+base;const prefix=id;let n=2;while(used.includes(id))id=prefix+'-'+n++;return id;}
function moveSlide(p,id,step){const i=p.chapters.findIndex(c=>c.id===id),j=i+step;if(j<0||j>=p.chapters.length||p.chapters[j].topic!==p.chapters[i].topic)return false;[p.chapters[i],p.chapters[j]]=[p.chapters[j],p.chapters[i]];return true;}
function changeTopic(p,id,topic){const i=p.chapters.findIndex(c=>c.id===id),[c]=p.chapters.splice(i,1);c.topic=topic;const last=p.chapters.map(x=>x.topic).lastIndexOf(topic);p.chapters.splice(last<0?p.chapters.length:last+1,0,c);}
function moveTopic(p,topic,step){const topics=[...new Set(p.chapters.map(c=>c.topic))],i=topics.indexOf(topic),j=i+step;if(j<0||j>=topics.length)return false;[topics[i],topics[j]]=[topics[j],topics[i]];p.chapters=topics.flatMap(t=>p.chapters.filter(c=>c.topic===t));return true;}
function replaceData(html,id,value){const tag='<script id="'+id+'" type="application/json">'+safe(value)+'</script>';const pattern=new RegExp('<script id="'+id+'" type="application/json">[\\s\\S]*?</script>');return pattern.test(html)?html.replace(pattern,()=>tag):html.replace('</body>',tag+'</body>');}
function website(template,p,base){let html=replaceData(template,'story-data',p.chapters);html=replaceData(html,'layer-data',p.layers);html=replaceData(html,'topic-data',p.topicTitles);html=html.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+escape(p.chapters[0].title)+'</title>');const d=p.design||{};const css=':root{'+Object.entries({ink:'--ink',paper:'--paper',accent:'--accent',muted:'--muted'}).filter(([k])=>/^#[a-f0-9]{6}$/i.test(d[k]||'')).map(([k,v])=>v+':'+d[k]).join(';')+'}';const style='<style id="editor-design">'+css+'</style>';html=html.replace(/<style id="editor-design">[\s\S]*?<\/style>/,'');html=html.replace('</head>',style+'</head>');if(base)html=html.replace('<head>','<head><base href="'+escape(base)+'">');return html;}
const table=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
function crc32(bytes){let n=0xffffffff;for(const b of bytes)n=table[(n^b)&255]^(n>>>8);return (n^0xffffffff)>>>0;}
function zip(files){const enc=new TextEncoder(),chunks=[],central=[];let offset=0;const now=new Date(),date=((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate(),time=(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1);for(const [filename,content]of Object.entries(files)){const name=enc.encode(filename),bytes=typeof content==='string'?enc.encode(content):content,crc=crc32(bytes);const head=new Uint8Array(30+name.length),v=new DataView(head.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(10,time,true);v.setUint16(12,date,true);v.setUint32(14,crc,true);v.setUint32(18,bytes.length,true);v.setUint32(22,bytes.length,true);v.setUint16(26,name.length,true);head.set(name,30);chunks.push(head,bytes);const cd=new Uint8Array(46+name.length),w=new DataView(cd.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(8,0x800,true);w.setUint16(12,time,true);w.setUint16(14,date,true);w.setUint32(16,crc,true);w.setUint32(20,bytes.length,true);w.setUint32(24,bytes.length,true);w.setUint16(28,name.length,true);w.setUint32(42,offset,true);cd.set(name,46);central.push(cd);offset+=head.length+bytes.length;}const end=new Uint8Array(22),v=new DataView(end.buffer),size=central.reduce((s,c)=>s+c.length,0);v.setUint32(0,0x06054b50,true);v.setUint16(8,central.length,true);v.setUint16(10,central.length,true);v.setUint32(12,size,true);v.setUint32(16,offset,true);return new Blob([...chunks,...central,end],{type:'application/zip'});}
const api={copy,safe,escape,validate,uniqueId,moveSlide,changeTopic,moveTopic,replaceData,website,zip,crc32};root.EditorCore=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);

// Three-way merge: independent fields merge, overlapping changes stop.
const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function mergeValue(base,local,remote,path,conflicts){
 if(equal(local,base))return clone(remote);
 if(equal(remote,base)||equal(local,remote))return clone(local);
 if(object(base)&&object(local)&&object(remote)){
  const out={};for(const k of new Set([...Object.keys(base),...Object.keys(local),...Object.keys(remote)])){
   if(['__proto__','constructor','prototype'].includes(k))throw Error('Unsupported object key');
   const v=mergeValue(base[k],local[k],remote[k],path+'.'+k,conflicts);if(v!==undefined)out[k]=v;
  }return out;
 }
 conflicts.push(path);return clone(local);
}
function records(base,local,remote,label,conflicts){
 const b=new Map(base.map(v=>[v.id,v])),l=new Map(local.map(v=>[v.id,v])),r=new Map(remote.map(v=>[v.id,v]));
 const ids=new Set([...b.keys(),...l.keys(),...r.keys()]),merged=new Map();
 for(const id of ids){const v=mergeValue(b.get(id),l.get(id),r.get(id),label+'['+id+']',conflicts);if(v!==undefined)merged.set(id,v);}
 const orderBase=base.map(v=>v.id),orderLocal=local.map(v=>v.id),orderRemote=remote.map(v=>v.id);
 let order;
 if(equal(orderLocal,orderBase))order=orderRemote;
 else if(equal(orderRemote,orderBase)||equal(orderLocal,orderRemote))order=orderLocal;
 else {
  const surviving=orderBase.filter(id=>merged.has(id));
  const commonOrder=list=>list.filter(id=>b.has(id)&&merged.has(id));
  if(equal(commonOrder(orderLocal),surviving)&&equal(commonOrder(orderRemote),surviving)){
   order=[...surviving];
   // Insert independent additions beside their preceding surviving item.
   const additions=[...new Set([...orderLocal,...orderRemote])].filter(id=>!b.has(id)&&merged.has(id)).sort();
   for(const id of additions){const list=l.has(id)?orderLocal:orderRemote,index=list.indexOf(id);let at=-1;for(let i=index-1;i>=0;i--)if(order.includes(list[i])){at=order.indexOf(list[i]);break;}order.splice(at+1,0,id);}
  }else{conflicts.push(label+'.order');order=orderLocal;}
 }
 return [...new Set([...order,...merged.keys()])].filter(id=>merged.has(id)).map(id=>merged.get(id));
}
function mergeProject(base,local,remote){
 const conflicts=[],out=mergeValue({...base,chapters:undefined,layers:undefined,buildId:undefined},{...local,chapters:undefined,layers:undefined,buildId:undefined},{...remote,chapters:undefined,layers:undefined,buildId:undefined},'story',conflicts);
 out.chapters=records(base.chapters,local.chapters,remote.chapters,'slides',conflicts);out.layers=records(base.layers,local.layers,remote.layers,'layers',conflicts);out.buildId=remote.buildId;
 const seen=new Set();let topic;for(const c of out.chapters){if(c.topic!==topic){if(seen.has(c.topic))conflicts.push('slides.topic-order');seen.add(c.topic);topic=c.topic;}}
 return {project:out,conflicts:[...new Set(conflicts)]};
}

const Core=globalThis.EditorCore,encoder=new TextEncoder(),decoder=new TextDecoder();
const MAX_BODY=24*1024*1024,MAX_ASSET=8*1024*1024,CHUNK=512*1024;
export class HttpError extends Error{constructor(status,message,details={}){super(message);this.status=status;this.details=details;}}
const json=(value,status=200,extra={})=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra}});
const base64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=32768)s+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(s);};
const unbase64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64url=bytes=>base64(bytes).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
const random=()=>b64url(crypto.getRandomValues(new Uint8Array(32)));
async function key(env){if(!env.SESSION_SECRET||env.SESSION_SECRET.length<32)throw new HttpError(503,'The shared editor has not been configured.');return crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',encoder.encode(env.SESSION_SECRET)),{name:'AES-GCM'},false,['encrypt','decrypt']);}
export async function seal(value,env){const iv=crypto.getRandomValues(new Uint8Array(12)),data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(env),encoder.encode(JSON.stringify(value)));return b64url(iv)+'.'+b64url(new Uint8Array(data));}
export async function unseal(value,env){try{const [iv,data]=value.split('.').map(s=>unbase64(s.replace(/-/g,'+').replace(/_/g,'/')));return JSON.parse(decoder.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},await key(env),data)));}catch{throw new HttpError(401,'Please sign in with GitHub again.');}}
function cookie(req,name){return (req.headers.get('Cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='))?.slice(name.length+1);}
const setCookie=(name,value,age)=>name+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+age;
function repoPath(env,path){return '/repos/'+encodeURIComponent(env.GITHUB_OWNER)+'/'+encodeURIComponent(env.GITHUB_REPO)+path;}
export async function github(env,token,path,method='GET',body){const response=await (env.FETCH||fetch)('https://api.github.com'+path,{method,headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28','User-Agent':'Hebron-Story-Editor','Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});let data;try{data=await response.json();}catch{data={};}if(!response.ok)throw new HttpError(response.status===401?401:response.status===403?403:response.status===404?404:502,response.status===401?'GitHub sign-in expired.':response.status===403?'GitHub denied access. Check app installation and repository write access.':'GitHub request failed ('+response.status+').',{providerStatus:response.status});return data;}
export async function authenticate(req,env){const token=cookie(req,'__Host-story-session');if(!token)throw new HttpError(401,'Sign in with GitHub to open the shared draft.');const session=await unseal(token,env);if(session.expiresAt<Date.now())throw new HttpError(401,'Your session expired. Please sign in again.');const repo=await github(env,session.token,repoPath(env,''));if(!repo.permissions?.push)throw new HttpError(403,'Repository write access is required for this shared editor.');return session;}
export function protectWrite(req,session){if(req.headers.get('Origin')!==new URL(req.url).origin)throw new HttpError(403,'Cross-origin writes are not allowed.');if(req.headers.get('X-Story-CSRF')!==session.csrf)throw new HttpError(403,'Reload the editor before saving.');if(!req.headers.get('Content-Type')?.startsWith('application/json'))throw new HttpError(415,'Use a JSON request.');}
async function body(req){if(Number(req.headers.get('Content-Length')||0)>MAX_BODY)throw new HttpError(413,'This update is too large. Upload one image at a time.');const reader=req.body?.getReader();let size=0;const chunks=[];if(!reader)throw new HttpError(400,'Missing request body.');while(true){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>MAX_BODY){await reader.cancel();throw new HttpError(413,'This update is too large.');}chunks.push(value);}const all=new Uint8Array(size);let i=0;for(const c of chunks){all.set(c,i);i+=c.length;}try{return JSON.parse(decoder.decode(all));}catch{throw new HttpError(400,'Invalid JSON request.');}}
async function readFile(env,token,path,ref){const file=await github(env,token,repoPath(env,'/contents/'+encodeURIComponent(path))+'?ref='+encodeURIComponent(ref));if(file.encoding!=='base64')throw new HttpError(502,'The repository file is too large or unavailable: '+path);return {text:decoder.decode(unbase64(file.content.replace(/\s/g,''))),sha:file.sha};}
const valid=p=>{if(!p||!Array.isArray(p.chapters)||!Array.isArray(p.layers)||!p.topicTitles)throw new HttpError(422,'The draft structure is invalid.');const errors=Core.validate(p);if(errors.length)throw new HttpError(422,errors.join('\n'));if(encoder.encode(JSON.stringify(p)).length>1024*1024)throw new HttpError(413,'The draft text is too large. Use uploaded map layers for geometry.');};
async function head(env){return env.DB.prepare('SELECT * FROM story_head WHERE id=1').first();}
async function version(env,n){const row=await env.DB.prepare('SELECT * FROM story_versions WHERE revision=?').bind(n).first();if(!row)throw new HttpError(409,'This draft is too old to merge automatically. Keep your local backup and reload the shared draft.');return {...row,project:JSON.parse(row.project)};}
export async function ensureDraft(env,s){if(await head(env))return;const live=await readFile(env,s.token,'editor-data.json',env.GITHUB_BRANCH);const p=JSON.parse(live.text);valid(p);await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO story_versions(revision,project,updated_by,updated_at) VALUES(1,?,?,?)').bind(JSON.stringify(p),s.login,new Date().toISOString()),env.DB.prepare('INSERT OR IGNORE INTO story_head(id,revision,published_project,published_sha) SELECT 1,1,project,? FROM story_versions WHERE revision=1').bind(live.sha)]);}
export async function current(env){const h=await head(env);return version(env,h.revision);}
const view=v=>({revision:v.revision,project:v.project,updatedBy:v.updated_by,updatedAt:v.updated_at});
async function storeAsset(env,bytes,mime,extension){if(bytes.length>MAX_ASSET)throw new HttpError(413,'New uploads in shared mode must be smaller than 8 MB. Your browser draft is still available.');const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(v=>v.toString(16).padStart(2,'0')).join('');const name='media-shared-'+hash+'.'+extension;const existing=await env.DB.prepare('SELECT name FROM story_assets WHERE name=?').bind(name).first();if(existing)return name;const statements=[];for(let i=0;i<bytes.length;i+=CHUNK)statements.push(env.DB.prepare('INSERT OR IGNORE INTO story_asset_chunks(name,chunk,data) VALUES(?,?,?)').bind(name,i/CHUNK,bytes.slice(i,i+CHUNK).buffer));statements.push(env.DB.prepare('INSERT OR IGNORE INTO story_assets(name,mime,size) VALUES(?,?,?)').bind(name,mime,bytes.length));await env.DB.batch(statements);return name;}
async function extractMedia(env,p){async function images(o){if(!o||typeof o!=='object')return;for(const [k,v]of Object.entries(o)){if(typeof v==='object')await images(v);else if(['image','mapFigure'].includes(k)&&typeof v==='string'&&v.startsWith('data:')){const m=v.match(/^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/=\r\n]+)$/);if(!m)throw new HttpError(422,'Unsupported image upload.');o[k]=await storeAsset(env,unbase64(m[2]),'image/'+m[1],m[1]==='jpeg'?'jpg':m[1]);}}}await images(p.chapters);for(const l of p.layers)if(l.data){l.path=await storeAsset(env,encoder.encode(JSON.stringify(l.data)),'application/geo+json','geojson');delete l.data;}return p;}
async function appendVersion(env,previous,p,login){const next=previous+1,now=new Date().toISOString();await env.DB.batch([env.DB.prepare('INSERT INTO story_versions(revision,project,updated_by,updated_at) VALUES(?,?,?,?)').bind(next,JSON.stringify(p),login,now),env.DB.prepare('UPDATE story_head SET revision=? WHERE id=1 AND revision=?').bind(next,previous),env.DB.prepare('DELETE FROM story_versions WHERE revision < ?').bind(Math.max(1,next-100))]);return {revision:next,project:p,updated_by:login,updated_at:now};}
export async function save(env,s,input){if(!Number.isInteger(input.baseRevision)||input.baseRevision<1)throw new HttpError(400,'A draft revision is required.');const candidate=await extractMedia(env,clone(input.project));valid(candidate);const base=await version(env,input.baseRevision);for(let attempt=0;attempt<4;attempt++){const remote=await current(env);const merged=mergeProject(base.project,candidate,remote.project);if(merged.conflicts.length)throw new HttpError(409,'Another person changed the same content. Your local edits are preserved.',{conflicts:merged.conflicts,current:view(remote)});valid(merged.project);if(equal(merged.project,remote.project))return view(remote);try{return view(await appendVersion(env,remote.revision,merged.project,s.login));}catch(e){if(!String(e.message).includes('UNIQUE constraint'))throw e;}}throw new HttpError(409,'The draft changed repeatedly while saving. Your local draft is preserved; try again.');}
async function assetBytes(env,name){const rows=await env.DB.prepare('SELECT data FROM story_asset_chunks WHERE name=? ORDER BY chunk').bind(name).all();const parts=rows.results.map(r=>new Uint8Array(r.data)),out=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let at=0;for(const p of parts){out.set(p,at);at+=p.length;}return out;}
function mediaNames(p){const names=new Set();function walk(o){if(!o||typeof o!=='object')return;for(const v of Object.values(o)){if(typeof v==='object')walk(v);else if(typeof v==='string'&&/^media-shared-[a-f0-9]{64}\.(png|jpg|webp|gif|geojson)$/.test(v))names.add(v);}}walk(p);return [...names];}
export async function publish(env,s,input){if(!Number.isInteger(input.revision)||!/^[-a-zA-Z0-9]{16,80}$/.test(input.requestId||''))throw new HttpError(400,'A saved revision and request ID are required.');const existing=await env.DB.prepare('SELECT * FROM publish_jobs WHERE request_id=?').bind(input.requestId).first();if(existing){if(existing.user_login!==s.login)throw new HttpError(403,'This publish request belongs to another person.');if(existing.status==='success')return {status:'success',commit:existing.commit_sha};return recoverPublish(env,s,existing);}
 const h=await head(env),draft=await version(env,input.revision);if(h.revision!==input.revision)throw new HttpError(409,'The shared draft changed. Reload it before publishing.');
 const ref=await github(env,s.token,repoPath(env,'/git/ref/heads/'+env.GITHUB_BRANCH)),parent=ref.object.sha;
 const live=await readFile(env,s.token,'editor-data.json',parent),base=JSON.parse(h.published_project),remote=JSON.parse(live.text);const result=mergeProject(base,draft.project,remote);if(result.conflicts.length)throw new HttpError(409,'The published story changed outside this editor. Resolve these conflicts before publishing.',{conflicts:result.conflicts});valid(result.project);
 const p=result.project;p.buildId='shared-'+input.revision+'-'+input.requestId;p.schemaVersion=1;
 await env.DB.prepare('INSERT INTO publish_jobs(request_id,user_login,revision,build_id,status,created_at) VALUES(?,?,?,?,?,?)').bind(input.requestId,s.login,input.revision,p.buildId,'pending',new Date().toISOString()).run();
 try{
  const template=await readFile(env,s.token,'index.html',parent),commit=await github(env,s.token,repoPath(env,'/git/commits/'+parent));
  const files={'index.html':encoder.encode(Core.website(template.text,p)),'editor-data.json':encoder.encode(JSON.stringify(p))};
  for(const name of mediaNames(p)){const stored=await env.DB.prepare('SELECT name FROM story_assets WHERE name=?').bind(name).first();if(stored)files[name]=await assetBytes(env,name);}
  const tree=[];for(const [path,bytes]of Object.entries(files)){const blob=await github(env,s.token,repoPath(env,'/git/blobs'),'POST',{content:base64(bytes),encoding:'base64'});tree.push({path,mode:'100644',type:'blob',sha:blob.sha});}
  const nextTree=await github(env,s.token,repoPath(env,'/git/trees'),'POST',{base_tree:commit.tree.sha,tree});
  const next=await github(env,s.token,repoPath(env,'/git/commits'),'POST',{message:'Publish story draft '+input.revision+' ['+input.requestId+']',tree:nextTree.sha,parents:[parent]});
  if((await head(env)).revision!==input.revision)throw new HttpError(409,'Someone saved another change during publication. Nothing was published; refresh and publish the new revision.');
  await github(env,s.token,repoPath(env,'/git/refs/heads/'+env.GITHUB_BRANCH),'PATCH',{sha:next.sha,force:false});
  await finishPublish(env,input.requestId,next.sha,p,live.sha);
  return {status:'success',commit:next.sha,url:env.PUBLIC_STORY_URL,revision:input.revision};
 }catch(e){await env.DB.prepare('UPDATE publish_jobs SET error=? WHERE request_id=?').bind(e.message,input.requestId).run();throw new HttpError(e.status||502,'Publication was not confirmed. Check its status before trying again.',{requestId:input.requestId});}
}
async function finishPublish(env,id,sha,p,publishedSha){await env.DB.batch([env.DB.prepare('UPDATE publish_jobs SET status=?,commit_sha=?,error=NULL WHERE request_id=?').bind('success',sha,id),env.DB.prepare('UPDATE story_head SET published_project=?,published_sha=? WHERE id=1').bind(JSON.stringify(p),publishedSha)]);}
async function recoverPublish(env,s,job){const commits=await github(env,s.token,repoPath(env,'/commits')+'?path=editor-data.json&per_page=30');const found=commits.find(c=>c.commit?.message?.includes('['+job.request_id+']'));if(found){const file=await readFile(env,s.token,'editor-data.json',found.sha),p=JSON.parse(file.text);if(p.buildId===job.build_id){await finishPublish(env,job.request_id,found.sha,p,file.sha);return {status:'success',commit:found.sha,recovered:true};}}
 return {status:'unconfirmed',requestId:job.request_id,message:'No matching publication was found. The shared draft is safe. Refresh the story and create a new publish request only after checking.'};}
async function oauth(req,env,url){const callback=url.origin+'/auth/callback';if(url.pathname==='/auth/login'){const state=random(),verifier=random(),challenge=b64url(new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(verifier)))),payload=await seal({state,verifier,expiresAt:Date.now()+600000},env);const target=new URL('https://github.com/login/oauth/authorize');target.search=new URLSearchParams({client_id:env.GITHUB_CLIENT_ID,redirect_uri:callback,state,code_challenge:challenge,code_challenge_method:'S256'});return new Response(null,{status:302,headers:{Location:target.href,'Set-Cookie':setCookie('__Host-story-oauth',payload,600),'Cache-Control':'no-store'}});}
 const stateCookie=cookie(req,'__Host-story-oauth');if(!stateCookie)throw new HttpError(400,'Sign-in could not be verified. Start again.');const state=await unseal(stateCookie,env);if(state.expiresAt<Date.now()||state.state!==url.searchParams.get('state')||!url.searchParams.get('code'))throw new HttpError(400,'Sign-in could not be verified. Start again.');
 const response=await (env.FETCH||fetch)('https://github.com/login/oauth/access_token',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({client_id:env.GITHUB_CLIENT_ID,client_secret:env.GITHUB_CLIENT_SECRET,code:url.searchParams.get('code'),redirect_uri:callback,code_verifier:state.verifier})});const token=await response.json();if(!response.ok||!token.access_token)throw new HttpError(401,'GitHub sign-in failed. Check the app callback and installation.');const user=await github(env,token.access_token,'/user'),repo=await github(env,token.access_token,repoPath(env,''));if(!repo.permissions?.push)throw new HttpError(403,'Install the GitHub App on this repository and grant this user repository write access.');const session={token:token.access_token,login:user.login,userId:user.id,csrf:random(),expiresAt:Date.now()+Math.min(Number(token.expires_in)||7200,7200)*1000};const headers=new Headers({Location:'/', 'Cache-Control':'no-store'});headers.append('Set-Cookie',setCookie('__Host-story-session',await seal(session,env),7200));headers.append('Set-Cookie',setCookie('__Host-story-oauth','',0));return new Response(null,{status:302,headers});}
export default{async fetch(req,env){try{const url=new URL(req.url),path=url.pathname,ready=!!env.DB&&!!env.SESSION_SECRET&&!!env.GITHUB_CLIENT_SECRET&&env.GITHUB_CLIENT_ID!=='SET_AFTER_APP_CREATION';if(path==='/shared-mode.json')return json({enabled:true,ready});
 if(path.startsWith('/auth/')){if(!ready)throw new HttpError(503,'Complete the GitHub App and Cloudflare setup first.');return oauth(req,env,url);}
 if(path.startsWith('/api/')){if(!ready)throw new HttpError(503,'Shared saving is not configured yet.');const s=await authenticate(req,env);if(!['GET','HEAD'].includes(req.method))protectWrite(req,s);
  if(path==='/api/session'&&req.method==='GET')return json({login:s.login,csrf:s.csrf});
  if(path==='/api/logout'&&req.method==='POST')return json({ok:true},200,{'Set-Cookie':setCookie('__Host-story-session','',0)});
  await ensureDraft(env,s);
  if(path==='/api/draft'&&req.method==='GET')return json(view(await current(env)));
  if(path==='/api/draft'&&req.method==='PUT')return json(await save(env,s,await body(req)));
  if(path==='/api/publish'&&req.method==='POST')return json(await publish(env,s,await body(req)));
  if(path.startsWith('/api/publish/')&&req.method==='GET'){const job=await env.DB.prepare('SELECT * FROM publish_jobs WHERE request_id=?').bind(path.split('/').at(-1)).first();if(!job)throw new HttpError(404,'Publication not found.');if(job.user_login!==s.login)throw new HttpError(403,'This publication belongs to another person.');return json(job.status==='success'?{status:'success',commit:job.commit_sha}:await recoverPublish(env,s,job));}
  throw new HttpError(404,'Unknown editor action.');
 }
 if(!['GET','HEAD'].includes(req.method))throw new HttpError(405,'Method not allowed.');
 if(/^\/media-shared-[a-f0-9]{64}\.(png|jpg|webp|gif|geojson)$/.test(path)&&env.DB){const name=path.slice(1),asset=await env.DB.prepare('SELECT * FROM story_assets WHERE name=?').bind(name).first();if(asset){await authenticate(req,env);return new Response(req.method==='HEAD'?null:await assetBytes(env,name),{headers:{'Content-Type':asset.mime,'Cache-Control':'private, max-age=600','X-Content-Type-Options':'nosniff'}});}}
 const file=path==='/'?'editor.html':path.slice(1);if(!['editor.html','index.html','editor-data.json'].includes(file)&&!/^((media-|map-)[a-zA-Z0-9_.-]+\.(png|jpg|jpeg|webp|gif|geojson))$/.test(file))throw new HttpError(404,'Not found.');const upstream=await (env.FETCH||fetch)(new URL(file,env.PUBLIC_STORY_URL),{headers:{'Cache-Control':'no-cache'}});const headers=new Headers(upstream.headers);headers.delete('Set-Cookie');headers.set('Referrer-Policy','same-origin');headers.set('X-Content-Type-Options','nosniff');headers.set('Cache-Control',['editor.html','editor-data.json','index.html'].includes(file)?'no-store':'public, max-age=600');return new Response(req.method==='HEAD'?null:upstream.body,{status:upstream.status,headers});
 }catch(e){return json({error:e.status?e.message:'The shared editor encountered an error. Your local draft remains available.',...(e.details||{})},e.status||500);}}};
