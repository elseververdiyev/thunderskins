// Node 22.2+ with built-in crc32. No downloads or profile access.
const fs=require("node:fs"), z=require("node:zlib"), assert=require("node:assert/strict");
const path=require("node:path");
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,"utf8").replace(/\r\n/g,"\n");
const strings=Object.fromEntries(["en","az","ru","tr"].map(k=>[k,JSON.parse(read("locales/"+k+".json"))]));
const files={};
for(const [lang,values] of Object.entries(strings)){
 assert.deepEqual(Object.keys(values).sort(),Object.keys(strings.en).sort());
 assert(Object.values(values).every(s=>s.trim().length));
 assert(values.seconds.includes("{n}"));
 files["_locales/"+lang+"/messages.json"]=JSON.stringify({description:{message:values.description}});
}
files["strings.js"]="var mmStrings="+JSON.stringify(strings)+";\n";
const prefix=files["strings.js"]+read("src/language.js")+"\n";
for(const name of ["manifest.json","pane.json","categories.json","photos.json","pane.js","categories.js",
 "photos.js","background.js","actions.js","hold.js","hold.html","mail.css","mail.svg"]){
 const source=read("src/"+name);
 for(const [,key] of source.matchAll(/\bt\("([^"]+)"\)/g))assert(strings.en[key],key);
 files[name]=(["pane.js","categories.js"].includes(name)?prefix:"")+source;
 if(name.endsWith(".js"))new (require("node:vm").Script)(files[name],{filename:name});
 if(name.endsWith(".json"))JSON.parse(source);
}
// Thunderbird loads all experiment scripts of one add-on into a shared global,
// so a top-level const/let declared in two of them stops the second from loading.
new (require("node:vm").Script)(["pane.js","categories.js","photos.js"].map(f=>files[f]).join("\n;\n"),{filename:"experiments"});
const theme=read("theme/index.css")
 .replace(/@import url\("([\w-]+\.css)"\);/g,(_,file)=>read("theme/"+file))
 .replace(/\.\.\/icons\/([\w-]+\.svg)/g,(_,name)=>
  "data:image/svg+xml;base64,"+Buffer.from(read("icons/"+name)).toString("base64"));
assert(!/@import|file:\/\/|\.\.\/icons/.test(theme));
files["theme.css"]='@-moz-document url-prefix("chrome://messenger/"), url-prefix("chrome://calendar/"), url("about:3pane"), url("about:message"), url-prefix("about:addressbook"), url-prefix("about:preferences"), url-prefix("about:accountsettings") {\n'+
 '@media (forced-colors: none) and (prefers-contrast: no-preference) {\n'+theme+'\n}\n}\n'+read("theme/content.css");
for(const name of ["LICENSE","APACHE-2.0.txt","NOTICE.md"])files[name]=read(name);
for(const [name,data] of Object.entries(files)){
 const dest=path.join("dist","extension",name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.writeFileSync(dest,data);
}

// Small deterministic ZIP archives. All entry names are ASCII, sizes below 4 GiB.
function zip(name,entries){
 const parts=[],directory=[];
 let offset=0;
 const u16=n=>{const b=Buffer.alloc(2);b.writeUInt16LE(n);return b};
 const u32=n=>{const b=Buffer.alloc(4);b.writeUInt32LE(n);return b};
 for(const key of Object.keys(entries).sort()){
  const data=Buffer.from(entries[key]),compressed=z.deflateRawSync(data),filename=Buffer.from(key);
  const info=Buffer.concat([u16(20),u16(0),u16(8),u16(0),u16(33),u32(z.crc32(data)),
   u32(compressed.length),u32(data.length),u16(filename.length),u16(0)]);
  const local=Buffer.concat([u32(0x04034b50),info,filename,compressed]);
  parts.push(local);
  directory.push(Buffer.concat([u32(0x02014b50),u16(20),info,Buffer.alloc(10),u32(offset),filename]));
  offset+=local.length;
 }
 const central=Buffer.concat(directory);
 fs.writeFileSync("dist/"+name,Buffer.concat([...parts,central,u32(0x06054b50),u32(0),
  u16(parts.length),u16(parts.length),u32(central.length),u32(offset),u16(0)]));
 console.log(name,parts.length,"entries");
}
zip("Material-Mail.xpi",files);
const source={};
function include(f){
 assert(fs.lstatSync(f).isFile());
 source["Material-Mail-Suite/"+f]=read(f);
}
for(const file of ["README.md","LICENSE","NOTICE.md","APACHE-2.0.txt","build.cjs",".gitignore"])include(file);
for(const folder of ["src","theme","icons","locales","tests"]){
 for(const name of fs.readdirSync(folder)){
  if(/^[a-z0-9_-]+\.(?:js|cjs|json|css|html|svg)$/i.test(name))include(folder+"/"+name);
 }
}
zip("Material-Mail-source.zip",source);
