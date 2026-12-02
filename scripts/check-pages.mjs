import fs from 'node:fs';import path from 'node:path';
const root=path.resolve('dist');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const files=walk(root).filter(f=>f.endsWith('.html'));const errors=[];
for(const file of files){
 const html=fs.readFileSync(file,'utf8'),route='/'+path.relative(root,file).replaceAll('\\','/');
 if(/https?:\/\/ashishupadhyaya\.com\.np/i.test(html))errors.push(route+': old-site URL');
 if((html.match(/<h1[\s>]/g)||[]).length!==1)errors.push(route+': expected one main heading');
 for(const [,raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const url=new URL(raw,'http://local'+route);
  if(url.origin!=='http://local')continue;
  let target=path.join(root,decodeURIComponent(url.pathname));if(url.pathname.endsWith('/'))target=path.join(target,'index.html');
  if(!fs.existsSync(target)){errors.push(`${route}: missing ${raw}`);continue;}
  if(url.hash&&target.endsWith('.html')){
   const destination=fs.readFileSync(target,'utf8');const id=decodeURIComponent(url.hash.slice(1));
   if(!destination.includes(`id="${id}"`))errors.push(`${route}: missing anchor ${raw}`);
  }
 }
}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
const article=fs.readFileSync(path.join(root,'insights/starting-a-career-in-it.html'),'utf8');
const sections=(article.match(/<section id=/g)||[]).length;if(sections!==19)throw new Error('Article content incomplete');
console.log(`Checked ${files.length} local pages: all internal links, assets and anchors resolve; all 19 article sections retained; no old-site links.`);
