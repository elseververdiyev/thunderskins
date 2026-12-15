const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
const event=()=>({addListener(fn){this.fire=fn}});
const browser={runtime:{getURL:s=>"moz-extension://demo/"+s,onConnect:event(),onInstalled:event()},tabs:{onRemoved:event()},browserAction:{onClicked:event()},windows:{create:async opt=>{browser.token=opt.url.split("#")[1];return {id:100}},remove:async()=>{},onRemoved:event()},compose:{onBeforeSend:event()}};
let time=100000,clock,watch;
vm.runInNewContext(fs.readFileSync("dist/extension/background.js","utf8"),{browser,crypto:require("crypto"),Date:{now:()=>time},setInterval:f=>clock=f,clearInterval:()=>{},setTimeout:f=>watch=f,clearTimeout:()=>{}});
async function begin(){
const result=browser.compose.onBeforeSend.fire({id:1},{to:["test@invalid"],subject:"test"});
const port={name:browser.token,sender:{url:browser.runtime.getURL("hold.html#"+browser.token)},postMessage(d){port.deadline=d.deadline},onMessage:event(),onDisconnect:event()};
browser.runtime.onConnect.fire(port);assert.equal(port.deadline,time+10000);
return {port,result}}
(async()=>{
let a=await begin();time+=9999;clock();a.port.onMessage.fire({action:"cancel"});assert.equal((await a.result).cancel,true);
a=await begin();time+=10000;clock();assert.equal((await a.result).cancel,false);
a=await begin();a.port.onMessage.fire({action:"pause"});time+=50000;clock();assert.equal(a.port.deadline,0);
a.port.onMessage.fire({action:"schedule",when:time+60000});time+=60000;clock();assert.equal((await a.result).cancel,false);
a=await begin();browser.windows.onRemoved.fire(100);assert.equal((await a.result).cancel,true);
a=await begin();a.port.onDisconnect.fire();assert.equal((await a.result).cancel,true);
a=await begin();browser.tabs.onRemoved.fire(1);assert.equal((await a.result).cancel,true);
console.log("Undo, deadline, reschedule, popup close, disconnect, compose close passed");
})().catch(e=>{console.error(e);process.exitCode=1})
