// Minimalny serwer lokalny – bez dodatkowych bibliotek npm.
const http = require("http");
const fs = require("fs");
const path = require("path");
const root = __dirname;
const mime = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json"};
const server = http.createServer((req,res)=>{
  let pathname = decodeURIComponent((req.url||"/").split("?")[0]);
  if(pathname==="/") pathname="/index.html";
  const file = path.join(root,pathname);
  if(!file.startsWith(root)){res.writeHead(403);return res.end("Forbidden");}
  fs.readFile(file,(err,data)=>{
    if(err){res.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"});return res.end("Nie znaleziono pliku.");}
    res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream","Cache-Control":"no-store"});
    res.end(data);
  });
});
const PORT=3000;
server.listen(PORT,"0.0.0.0",()=>console.log(`Smart Home działa: http://localhost:${PORT}\nTelefon: http://ADRES-IP-LAPTOPA:${PORT}`));
