import {createServer} from "node:http";
import {createReadStream, statSync} from "node:fs";
import {resolve, sep, extname} from "node:path";

const root=resolve(process.argv[2]||"out");
const port=Number(process.argv[3]||4173);
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".txt":"text/plain; charset=utf-8",".xml":"application/xml",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".woff2":"font/woff2",".wasm":"application/wasm",".ico":"image/x-icon"};
const file=p=>{try{return statSync(p).isFile()}catch{return false}};
const server=createServer((req,res)=>{
  try{
    const u=new URL(req.url||"/","http://127.0.0.1");
    const pathname=decodeURIComponent(u.pathname);
    const p=resolve(root,"."+pathname);
    if(p!==root&&!p.startsWith(root+sep)){res.writeHead(403);res.end();return;}
    const found=[p,resolve(p,"index.html"),p+".html"].find(file);
    if(!found){res.writeHead(404);res.end("Not found");return;}
    const size=statSync(found).size;
    res.writeHead(200,{"Content-Type":types[extname(found)]||"application/octet-stream","Content-Length":size,"Cache-Control":"no-store"});
    if(req.method==="HEAD"){res.end();return;}
    createReadStream(found).pipe(res);
  }catch{res.writeHead(400);res.end("Bad request");}
});
server.listen(port,"127.0.0.1",()=>console.log("Static export "+root+" http://127.0.0.1:"+port));
