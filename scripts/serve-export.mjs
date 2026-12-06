import {createServer} from "node:http";
import {createReadStream, statSync, readFileSync} from "node:fs";
import {resolve, sep, extname} from "node:path";

const root=resolve(process.argv[2]||"out");
const port=Number(process.argv[3]||4173);
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".txt":"text/plain; charset=utf-8",".xml":"application/xml",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".woff2":"font/woff2",".wasm":"application/wasm",".ico":"image/x-icon"};
const file=p=>{try{return statSync(p).isFile()}catch{return false}};
// Emulate the repository's path-only Cloudflare Pages header rules in tests.
const headerRules=[];
if(file(resolve(root,"_headers"))){
  let rule;
  for(const line of readFileSync(resolve(root,"_headers"),"utf8").split(/\r?\n/)){
    if(!line.trim()||line.trimStart().startsWith("#"))continue;
    if(!/^\s/.test(line)){
      rule={path:line.trim(),entries:[]};
      headerRules.push(rule);
    }else if(rule)rule.entries.push(line.trim());
  }
}
function securityHeaders(pathname){
  const result={};
  for(const rule of headerRules){
    const star=rule.path.indexOf("*");
    if(star<0?rule.path!==pathname:!pathname.startsWith(rule.path.slice(0,star)))continue;
    for(const entry of rule.entries){
      if(entry.startsWith("! ")){delete result[entry.slice(2).toLowerCase()];continue;}
      const colon=entry.indexOf(":");
      if(colon>0){
        const key=entry.slice(0,colon).toLowerCase();
        const value=entry.slice(colon+1).trim();
        result[key]=result[key]?result[key]+", "+value:value;
      }
    }
  }
  return result;
}
const server=createServer((req,res)=>{
  try{
    const u=new URL(req.url||"/","http://127.0.0.1");
    const pathname=decodeURIComponent(u.pathname);
    const p=resolve(root,"."+pathname);
    if(p!==root&&!p.startsWith(root+sep)){res.writeHead(403);res.end();return;}
    const found=[p,resolve(p,"index.html"),p+".html"].find(file);
    if(!found){res.writeHead(404);res.end("Not found");return;}
    const size=statSync(found).size;
    res.writeHead(200,{...securityHeaders(pathname),"Content-Type":types[extname(found)]||"application/octet-stream","Content-Length":size,"Cache-Control":"no-store"});
    if(req.method==="HEAD"){res.end();return;}
    createReadStream(found).pipe(res);
  }catch{res.writeHead(400);res.end("Bad request");}
});
server.listen(port,"127.0.0.1",()=>console.log("Static export "+root+" http://127.0.0.1:"+port));
