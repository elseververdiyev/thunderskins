const {chromium}=require(process.env.PLAYWRIGHT_PATH||"playwright-core"),fs=require("fs"),assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1450,height:860}});p.setDefaultTimeout(3200);
const errors=[];p.on("pageerror",e=>errors.push(e.message));
const read=f=>fs.readFileSync(f,"utf8");
const tpl=read("tests/card.html");
await p.setContent('<style>body{display:flex} #folderPane{width:220px} #threadPane{height:700px;flex:1;display:flex;flex-direction:column;contain:strict;container:threadPane/inline-size}#threadTree{overflow:auto;flex:1}table{table-layout:fixed;width:100%}.card-container{display:grid;grid-template-columns:20px 1fr}.thread-card-column{position:relative;min-width:0}.thread-card-row{display:flex;gap:6px}.sender{flex:1}.thread-card-dynamic-row{display:flex}.thread-card-icon-info,.tree-button-more,.twisty{display:none}</style><aside id="folderPane"><button id="folderPaneWriteMessage">Write</button></aside><div id="threadPane"><div id="threadPaneHeaderBar"><div class="list-header-bar-container-end"></div></div><div id="material-inbox-tabs">Categories</div><div id="threadTree"><table><tr is="thread-card" class="card-layout"><td><div class="card-container">'+tpl+'</td></tr></table></div></div>');
await p.evaluate(({code,actions})=>{
 const state={},store=new Map(),folder={URI:"imap://test",server:{},msgDatabase:{getMsgHdrForKey:()=>h}};
 const h={messageId:"abc",messageKey:2,dateInSeconds:Date.now()/1000,mime2DecodedSubject:"Example",folder,getStringProperty:k=>state[k]||"",setStringProperty:(k,v)=>state[k]=v};
 const m={id:7,subject:"Project",author:"Demo <d@test>",recipients:["me@test"],read:true,folder:{id:"in",accountId:"A"}};
 window.Services={prefs:{getStringPref:(k,d)=>store.get(k)||d,setStringPref:(k,v)=>store.set(k,v),clearUserPref:k=>store.delete(k)}};
 window.Ci={nsMsgSearchAttrib:{HdrProperty:1},nsMsgSearchOp:{Is:1,Isnt:0}};
 window.ChromeUtils={importESModule:()=>({ExtensionCommon:{ExtensionAPI:class{}},MailServices:{accounts:{findAccountForServer:()=>({key:"A"})}}})};
 window.browser={messages:{listInlineTextParts:async id=>[{contentType:"text/plain",content:"logo-1 https://example.invalid/key Hello "+id}],listAttachments:async()=>[{name:"Report.pdf",contentType:"application/pdf",size:5,partName:"1"}]},storage:{local:{get:async()=>({})}},accounts:{list:async()=>[{identities:[{name:"Test",email:"me@test",id:"me",accountId:"A"}]}]},materialPane:{onCommand:{addListener:fn=>window.dispatch=fn}},compose:{beginNew:async d=>{window.newMail=d;return {id:2}},getComposeDetails:async()=>({isPlainText:true,plainTextBody:""}),setComposeDetails:async(id,d)=>window.out=d}};
 const plain=browser.messages.listInlineTextParts;
 browser.messages.listInlineTextParts=async id=>{
  const parts=await plain(id);
  if(id===8)parts.push({contentType:"text/html",content:'<table width="900"><tr><td><h2>Survey</h2><p>Hello there</p><img src="https://example.invalid/pixel" alt="logo-white-1"><a href="https://example.invalid/form">Share feedback</a><a href="javascript:void(0)">unsafe</a><script>bad()</script></td></tr></table>'});
  return parts;
 };
 eval(actions);
 window.gFolder=folder;window.paneLayout=document.body;window.gViewWrapper={search:{}};window.gDBView={findIndexOfMsgHdr:()=>0,rowCount:1,getMsgHdrAt:()=>h};
 window.quickFilterBar={filterer:{createSearchTerms:()=>[[{category:true}],[]]},updateSearch(){window.terms=this.filterer.createSearchTerms({createTerm:()=>({value:{}})})[0]}};
 class Card extends HTMLTableRowElement{fillRow(){this.view=window.gDBView;this.index=0;this.querySelector(".sender").textContent=m.author;this.querySelector(".subject").textContent=m.subject}}
 customElements.define("thread-card",Card,{extends:"tr"});
 const tree=document.getElementById("threadTree");tree.reset=()=>tree.querySelector("tr").fillRow();
 window.threadPane={async densityChange(){Card.ROW_HEIGHT=60},async updateThreadItemSize(){await this.densityChange();tree.reset()}};
 window.stopTest=eval(code+";mount")(document,{messageManager:{convert:()=>({...m})}},async data=>{const r=await dispatch(data);if(!r.ok)throw Error(r.error);return r.value});
 window.reuse=()=>{m.id=8;tree.reset()};
},{code:read("dist/extension/pane.js"),actions:read("dist/extension/actions.js")});
await p.waitForSelector(".mm-snippet");assert.equal(await p.textContent(".sender"),"Demo");assert.equal(await p.textContent(".mm-snippet"),"Hello 7");
await p.click(".subject");await p.waitForFunction(()=>document.querySelector(".mm-textbody")?.textContent.includes("Hello 7"));
await p.click(".mm-back");
await p.evaluate(()=>reuse());await p.waitForFunction(()=>document.querySelector(".mm-snippet")?.textContent==="Hello 8");
await p.hover(".subject");
assert.equal(await p.getAttribute(".mm-trash","title"),"Move to Trash");
await p.selectOption(".mm-tools select:nth-child(2)","ru");
assert.match(await p.textContent(".mm-toast"),/Перезапустите/);
assert.equal(await p.locator(".mm-actions svg path").count(),4);
assert.equal((await p.locator(".mm-trash").boundingBox()).width,36);
await p.click(".subject");await p.waitForSelector(".mm-textbody");assert(await p.isVisible(".mm-reader"));
await p.waitForSelector(".mm-rich h2");
assert.equal(await p.textContent(".mm-rich a"),"Share feedback");
assert.equal(await p.locator(".mm-rich a").count(),1);
assert.equal(await p.locator(".mm-rich :is(img,script,[href],[width])").count(),0);
assert.doesNotMatch(await p.textContent(".mm-rich"),/logo|https:|bad\(/);
await p.click(".mm-expand");assert(await p.isVisible(".mm-focus .mm-reader"));
await p.keyboard.press("Escape");assert(await p.isVisible(".mm-reader"));
await p.click(".mm-back");
await p.evaluate(source=>{
 const tpl=document.createElement("template");
 tpl.id="conversationViewMessageBrowserTemplate";
 // Chromium's HTML parser does not resolve the XUL namespace.
 tpl.innerHTML=source.split('id="conversationViewMessageBrowserTemplate"')[1].split("</template>")[0].split(">").slice(1).join(">").replace("xul:browser","browser");
 document.body.append(tpl);
 gFolder.getUriForMsg=h=>"mailbox-message://test#"+h.messageKey;
},'<template id="conversationViewMessageBrowserTemplate"><article><xul:browser hidden src="about:message"/></article></template>');
await p.click(".subject");
async function simulateLoad(fail){
 await p.locator(".mm-view browser").evaluate(b=>{
  b.contentDocument={documentURI:"about:message",getElementById:()=>null};
 });
 await p.locator(".mm-view browser").evaluate((b,fail)=>{
  b.contentWindow={displayMessage(uri,view){
   if(fail)throw Error("Unavailable");
   window.shown=[uri,view===gViewWrapper];
  }};
  b.dispatchEvent(new Event("load"));
 },fail);
}
await simulateLoad(false);
assert.deepEqual(await p.evaluate(()=>window.shown),["mailbox-message://test#2",true]);
const frame=await p.locator(".mm-view browser").boundingBox();
assert(frame.height>300&&frame.width>350);
assert.equal(await p.locator(".mm-rich").count(),0);
await p.click(".mm-expand");
assert((await p.locator(".mm-view browser").boundingBox()).width>frame.width);
await p.click(".mm-back");assert.equal(await p.locator(".mm-view").count(),0);
await p.click(".subject");await simulateLoad(true);await p.waitForSelector(".mm-rich h2");
await p.click(".mm-reader button");await p.click(".sender",{button:"right"});await p.locator(".mm-menu button").first().click();await p.waitForSelector(".mm-pins button");
await p.selectOption(".mm-tools select:first-child","pin");assert.equal(await p.evaluate(()=>window.terms.length),2);
await p.click("#folderPaneWriteMessage");await p.waitForSelector(".mm-draft");
await p.fill(".mm-draft input:first-of-type","demo@test.invalid");await p.fill(".mm-draft textarea","Demo mail");
await p.setInputFiles('.mm-draft input[type=file]',{name:"demo.txt",mimeType:"text/plain",buffer:Buffer.from("test")});
await p.locator(".mm-draft .mm-head:last-child button").first().click();
assert.equal(await p.evaluate(()=>window.newMail.attachments[0].name),"demo.txt");assert.match(await p.evaluate(()=>window.out.plainTextBody),/^Demo mail/);
assert.equal(p.context().pages().length,1);
await p.evaluate(()=>stopTest());assert.equal(await p.locator(".mm-box,.mm-tools,.mm-preview").count(),0);
assert.deepEqual(errors,[]);console.log("Native pane simulation passed: preview reuse, sender, reader, pin, combined filter, compose, attachment, cleanup.");
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
