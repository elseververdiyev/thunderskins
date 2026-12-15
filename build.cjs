// Builds dist/Thunderskins.xpi. Node 22.2+ (built-in crc32), no dependencies.
// Usage: node build.cjs [theme]   (default theme: material, from themes/<theme>/)
const fs=require("node:fs"), z=require("node:zlib"), vm=require("node:vm"), assert=require("node:assert/strict");
const path=require("node:path");
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,"utf8").replace(/\r\n/g,"\n");
const themeName=process.argv[2]||"material", themeDir="themes/"+themeName+"/";
assert(fs.existsSync(themeDir+"index.css"),"Unknown theme: "+themeName);

// Locales: every language must have the same keys as English.
const languages=fs.readdirSync("locales").map(f=>f.replace(/\.json$/,""));
const strings=Object.fromEntries(languages.map(k=>[k,JSON.parse(read("locales/"+k+".json"))]));
const files={};
for(const [lang,values] of Object.entries(strings)){
 assert.deepEqual(Object.keys(values).sort(),Object.keys(strings.en).sort(),"locales/"+lang+".json keys");
 assert(Object.values(values).every(s=>s.trim().length),"empty string in "+lang);
 assert(values.seconds.includes("{n}"));
 files["_locales/"+lang+"/messages.json"]=JSON.stringify({description:{message:values.description}});
}

// Add-on code. pane.js and categories.js get the strings and language helpers prepended.
files["strings.js"]="var mmStrings="+JSON.stringify(strings)+";\n";
const prefix=files["strings.js"]+read("addon/language.js")+"\n";
for(const name of fs.readdirSync("addon")){
 if(name==="language.js")continue;
 const source=read("addon/"+name);
 for(const [,key] of source.matchAll(/\bt\("([^"]+)"\)/g))assert(strings.en[key],"missing string: "+key);
 files[name]=(["pane.js","categories.js"].includes(name)?prefix:"")+source;
 if(name.endsWith(".js"))new vm.Script(files[name],{filename:name});
 if(name.endsWith(".json"))JSON.parse(source);
}
// Thunderbird loads all experiment scripts of one add-on into a shared global,
// so a top-level const/let declared in two of them stops the second from loading.
new vm.Script(["pane.js","categories.js","photos.js"].map(f=>files[f]).join("\n;\n"),{filename:"experiments"});

// Theme: inline the @imports and point icons at resource://thunderskins/ (registered in pane.js),
// then scope it to Thunderbird's windows.
const theme=read(themeDir+"index.css")
 .replace(/@import url\("([\w-]+\.css)"\);/g,(_,file)=>read(themeDir+file))
 .replace(/url\("icons\/([\w-]+\.svg)"\)/g,(_,name)=>{
  files["icons/"+name]=read(themeDir+"icons/"+name);
  return 'url("resource://thunderskins/icons/'+name+'")';
 });
assert(!/@import|file:\/\/|url\("icons\//.test(theme));
files["theme.css"]='@-moz-document url-prefix("chrome://messenger/"), url-prefix("chrome://calendar/"), url("about:3pane"), url("about:message"), url-prefix("about:addressbook"), url-prefix("about:preferences"), url-prefix("about:accountsettings") {\n'+
 '@media (forced-colors: none) and (prefers-contrast: no-preference) {\n'+theme+'\n}\n}\n'+
 (fs.existsSync(themeDir+"content.css")?read(themeDir+"content.css"):"");
files["LICENSE"]=read("LICENSE");
for(const name of ["NOTICE.md","LICENSE.txt"]){
 if(fs.existsSync(themeDir+"icons/"+name))files["icons/"+name]=read(themeDir+"icons/"+name);
}

fs.rmSync("dist",{recursive:true,force:true});
for(const [name,data] of Object.entries(files)){
 const dest=path.join("dist","extension",name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.writeFileSync(dest,data);
}

// Small deterministic ZIP archive. All entry names are ASCII, sizes below 4 GiB.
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
 console.log("dist/"+name,parts.length,"files");
}
zip("Thunderskins.xpi",files);
