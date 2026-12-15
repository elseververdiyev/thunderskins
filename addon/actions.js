// Only Thunderbird's native mail pane requests these actions.
const M=browser.messages, C=browser.compose;
const cache=new Map();
function make(tag,text){const el=document.createElement(tag);el.textContent=text;return el}
async function prepend(tab,text){
 const d=await C.getComposeDetails(tab.id);
 if(d.isPlainText)return C.setComposeDetails(tab.id,{plainTextBody:text+"\n\n"+d.plainTextBody});
 const block=make("div",text);
 const escaped=block.innerHTML.replace(/\r?\n/g,"<br>")+"<br><br>";
 const body=d.body||"";
 return C.setComposeDetails(tab.id,{body:/<body\b[^>]*>/i.test(body)?body.replace(/<body\b[^>]*>/i,s=>s+escaped):escaped+body});
}

// Parse in an inert template. Send only reading data to the privileged pane.
function readingTree(html){
 const template=document.createElement("template");
 template.innerHTML=html;
 let count=0;
 function visit(node,depth){
  if(++count>24000||depth>100)throw Error("Large message");
  if(node.nodeType===3)return node.data;
  if(node.nodeType!==1)return null;
  const tag=node.localName;
  if(node.hidden||node.style?.display==="none"||node.style?.visibility==="hidden"||
     /^(script|style|title|meta|link|iframe|object|svg|noscript|template|input|select|textarea|audio|video)$/.test(tag))return null;
  if(tag==="img"){
   const alt=node.getAttribute("alt")?.trim();
   return alt&&!/^logo\b/i.test(alt)?alt:null;
  }
  const children=Array.from(node.childNodes,n=>visit(n,depth+1)).filter(Boolean);
  if(!children.length&&tag!=="br"&&tag!=="hr")return null;
  return {tag,children,url:tag==="a"?node.getAttribute("href"):null};
 }
 return Array.from(template.content.childNodes,n=>visit(n,0)).filter(Boolean);
}

async function content(m){
 if(!cache.has(m.id)){
  if(cache.size>180)cache.delete(cache.keys().next().value);
  cache.set(m.id,(async()=>{
   const parts=await M.listInlineTextParts(m.id);
   const plain=parts.filter(p=>p.contentType==="text/plain").map(p=>p.content).join("\n");
   const html=parts.filter(p=>p.contentType==="text/html").map(p=>p.content).join("<hr>");
   let text=plain.trim();
   if(!text&&html)try{text=await browser.messengerUtilities.convertToPlainText(html)}catch{}
   const attachments=await M.listAttachments(m.id).catch(()=>[]);
   return {text,html,attachments};
  })().catch(e=>{cache.delete(m.id);throw e}));
 }
 return cache.get(m.id);
}

async function command(r){
 switch(r.op){
 case "setup":{
  const accounts=await browser.accounts.list(true), trash={};
  function collect(list){
   for(const f of list||[]){
    if(f.specialUse?.includes("trash")||f.type==="trash")trash[f.accountId]=f.id;
    collect(f.subFolders);
   }
  }
  for(const a of accounts)collect(a.rootFolder?.subFolders||a.folders);
  return {trash,identities:accounts.flatMap(a=>a.identities.map(i=>({id:i.id,email:i.email,name:i.name,accountId:i.accountId}))),
   flags:(await browser.storage.local.get("settings")).settings?.flags||{}};
 }
 case "snippet":
 case "body":{
  const data=await content(r);
  let rich=null;
  if(r.op==="body"&&data.html)try{rich=readingTree(data.html)}catch{}
  return {rich,text:r.op==="body"?data.text:data.text.slice(0,3000).replace(/https?:\/\/\S+|\blogo[-_\d]*\b|\(\s*\)/gi," ").replace(/\s+/g," ").trim().slice(0,240),
    files:data.attachments.map(({name,partName,contentType,size})=>({name,partName,contentType,size}))};
 }
 case "read":return M.update(r.id,{read:r.value});
 case "archive":return M.archive([r.id]);
 case "trash":return M.move([r.id],r.dest,{isUserAction:true});
 case "original":return M.get(r.id).then(()=>browser.messageDisplay.open({messageId:r.id,location:"tab"})).then(()=>true);
 case "file":{
  const [tab]=await browser.mailTabs.query({active:true,currentWindow:true});
  await M.openAttachment(r.id,r.part,tab.id);return true;
 }
 case "image":{
  const file=await M.getAttachmentFile(r.id,r.part);
  return new Promise((resolve,reject)=>{
   const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);
   reader.readAsDataURL(file);
  });
 }
 case "reply":{
  const tab=await C.beginReply(r.id,r.all?"replyToAll":"replyToSender");
  if(r.text.trim())await prepend(tab,r.text);
  return true;
 }
 case "new":{
  const attachments=r.files.map(file=>({file,name:file.name}));
  const tab=await C.beginNew({identityId:r.identity,to:r.to,subject:r.subject,attachments});
  const d=await C.getComposeDetails(tab.id);
  const signature=d.plainTextBody.trim()?"":"\n\n-- \n"+r.name;
  await prepend(tab,r.text+signature);
  return true;
 }
 default:throw Error("Invalid command");
 }
}
browser.materialPane.onCommand.addListener(async request=>{
 try{return {ok:true,value:await command(request)}}
 catch(e){return {ok:false,error:e.message||String(e)}}
});
