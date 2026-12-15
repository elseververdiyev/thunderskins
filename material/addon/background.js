// A pending send belongs to its own compose tab and confirmation window.
// Thunderbird keeps the editor locked until this listener settles.
const pending = new Map();
browser.compose.onBeforeSend.addListener((tab,details)=>new Promise(resolve=>{
  const token = crypto.randomUUID();
  const item={tab:tab.id,subject:details.subject,to:details.to,token};
  pending.set(token,item);
  item.finish = cancel=>{
    if(!pending.delete(token)) return;
    clearTimeout(item.watch);
    clearInterval(item.clock);
    resolve({cancel});
    if(item.win!=null) browser.windows.remove(item.win).catch(()=>{});
  };
  item.watch=setTimeout(()=>item.finish(true),30000);
  browser.windows.create({type:"popup",width:495,height:382,
    url:browser.runtime.getURL("hold.html")+"#"+token}).then(w=>{
      item.win=w.id;
      if(!pending.has(token)) browser.windows.remove(w.id).catch(()=>{});
    },()=>item.finish(true));
}));
browser.windows.onRemoved.addListener(id=>{
  for(const item of pending.values()) if(item.win===id) item.finish(true);
});
browser.tabs.onRemoved.addListener(id=>{
  for(const item of pending.values()) if(item.tab===id) item.finish(true);
});
browser.runtime.onConnect.addListener(port=>{
  const item=pending.get(port.name);
  if(!item || port.sender.url?.split("#")[0]!==browser.runtime.getURL("hold.html") || item.connected) return;
  item.connected=true;
  clearTimeout(item.watch);
  port.onDisconnect.addListener(()=>item.finish(true));
  let deadline=Date.now()+10000;
  let lastSecond;
  const tick=()=>{
    if(!pending.has(item.token)) return;
    if(deadline && Date.now()>=deadline) return item.finish(false);
    const second=Math.ceil((deadline-Date.now())/1000);
    if(lastSecond===second)return;
    lastSecond=second;
    try { port.postMessage({deadline,subject:item.subject,to:item.to}); }
    catch { item.finish(true); }
  };
  port.onMessage.addListener(({action,when})=>{
    if(action==="cancel") return item.finish(true);
    if(action==="pause") deadline=0;
    if(action==="schedule" && !deadline && Number.isFinite(when) && when>Date.now()+9000) deadline=when;
    tick();
  });
  item.clock=setInterval(tick,250);
  tick();
});
