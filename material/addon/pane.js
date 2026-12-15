var {ExtensionCommon}=ChromeUtils.importESModule("resource://gre/modules/ExtensionCommon.sys.mjs");
var {MailServices}=ChromeUtils.importESModule("resource:///modules/MailServices.sys.mjs");
var materialPane=class extends ExtensionCommon.ExtensionAPI {
 onStartup(){
  // Icons are served from resource://thunderskins-material/ because Gecko applies context-fill/stroke
  // only to SVGs from chrome:, resource: and similar trusted URLs, not to data: URIs.
  Services.io.getProtocolHandler("resource").QueryInterface(Ci.nsIResProtocolHandler)
   .setSubstitution("thunderskins-material",this.extension.rootURI);
  const sheets=Cc["@mozilla.org/content/style-sheet-service;1"].getService(Ci.nsIStyleSheetService);
  this.sheet=Services.io.newURI(this.extension.rootURI.resolve("theme.css"));
  if(!sheets.sheetRegistered(this.sheet,sheets.USER_SHEET))sheets.loadAndRegisterSheet(this.sheet,sheets.USER_SHEET);
 }
 onShutdown(){
  const sheets=Cc["@mozilla.org/content/style-sheet-service;1"].getService(Ci.nsIStyleSheetService);
  if(this.sheet&&sheets.sheetRegistered(this.sheet,sheets.USER_SHEET))sheets.unregisterSheet(this.sheet,sheets.USER_SHEET);
  Services.io.getProtocolHandler("resource").QueryInterface(Ci.nsIResProtocolHandler).setSubstitution("thunderskins-material",null);
 }
 getAPI(context){
  const ext=context.extension;
  return {materialPane:{async getLanguage(){return mmLang},onCommand:new ExtensionCommon.EventManager({
   context,name:"materialPane.onCommand",
   register:fire=>{
    const live=new Map();
    let stopped=false;
    const request=async data=>{
     const response=await fire.async(data);
     if(!response?.ok)throw Error(response?.error||t("error"));
     return response.value;
    };
    const attach=async doc=>{
     if(stopped||live.has(doc)||doc.documentURI!=="about:3pane")return;
     const w=doc.defaultView;
     if(!w)return;
     if(doc.readyState==="loading"){
      doc.addEventListener("DOMContentLoaded",()=>attach(doc),{once:true});return;
     }
     live.set(doc,null);
     const cleanup=()=>{const stop=live.get(doc);live.delete(doc);w.removeEventListener("unload",cleanup);stop?.()};
     w.addEventListener("unload",cleanup,{once:true});
     try{
      await w.customElements.whenDefined("thread-card");
      await new Promise(resolve=>w.setTimeout(resolve,0));
      if(!live.has(doc)||stopped)return;
      const stop=mount(doc,ext,request);
      live.set(doc,()=>{w.removeEventListener("unload",cleanup);stop()});
     }catch(e){console.error("Thunderskins",e);cleanup()}
    };
    const observe=doc=>{if(doc.documentURI==="about:3pane")attach(doc)};
    Services.obs.addObserver(observe,"document-element-inserted");
    for(const w of Services.wm.getEnumerator("mail:3pane")){
     for(const bc of w.browsingContext.getAllBrowsingContextsInSubtree()){
      if(bc.currentURI?.spec==="about:3pane"&&bc.window)attach(bc.window.document);
     }
    }
    return ()=>{
     stopped=true;Services.obs.removeObserver(observe,"document-element-inserted");
     for(const stop of live.values())stop?.();
     live.clear();
    };
   }
  }).api()}};
 }
};

function mount(doc,ext,request){
 const w=doc.defaultView, $=id=>doc.getElementById(id);
 const tree=$("threadTree"),pane=$("threadPane"),bar=$("threadPaneHeaderBar"),q=w.quickFilterBar;
 const Card=w.customElements.get("thread-card"), tp=w.threadPane;
 const nodes=[],cleanup=[],styles=doc.createElement("style");
 const labelNames=["urgent","waiting","done","work"].map(t);
 const labels=["Acil","Bekliyor","Tamamlandı","İş"],colors=["#b83549","#936300","#107653","#295ec6"];
 let dead=false,setup={identities:[],trash:{},flags:{}},timer,selected,status="",draft,opening=0;
 const replies=new Map(),queue=[], visible=new WeakMap();
 let busy=0;
 function el(tag,cls="",text){
  const n=doc.createElementNS("http://www.w3.org/1999/xhtml",tag);
  if(cls)n.className=cls;
  if(text!=null)n.textContent=text;
  return n;
 }
 function add(parent,node){parent.append(node);nodes.push(node);return node}
 function listen(node,type,fn,capture=false){
  node.addEventListener(type,fn,capture);cleanup.push(()=>node.removeEventListener(type,fn,capture));
 }
 function btn(text,title,fn){
  const b=el("button","mm-btn",text);b.type="button";b.title=title;b.setAttribute("aria-label",title);
  b.addEventListener("mousedown",e=>e.stopPropagation());
  b.onclick=e=>{e.stopPropagation();menu.hidden=true;Promise.resolve().then(()=>fn(e)).catch(report)};
  return b;
 }
 const icons={
  archive:"M3 4h18v4H3z M4.5 8v12h15V8 M12 10.5v6m-3-3 3 3 3-3",
  trash:"M3.5 6h17M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  back:"M20 12H4m7-7-7 7 7 7",
  unread:"M3 5h18v14H3z M3 6l9 7 9-7",
  read:"M3 9l9-6 9 6v11H3z M3 9l9 6 9-6",
  more:"M5 12h.1M12 12h.1M19 12h.1",
  expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
  shrink:"M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5",
  original:"M11 5H4v15h15v-7M14 4h6v6m0-6L10 14",
  folders:"M3 5h18v14H3z M9 5v14",
  pin:"M8 3h8m-7 0v7l-4 5h14l-4-5V3m-3 12v6",
  clock:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2",
  chat:"M4 4h16v13H9l-5 4zM8 9h8m-8 4h5",
  theme:"M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z",
  language:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3.6 9h16.8M3.6 15h16.8M12 3c-2.4 2.5-3.6 5.5-3.6 9s1.2 6.5 3.6 9m0-18c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9",
  close:"M6 6l12 12M18 6 6 18",minimize:"M5 12h14"
 };
 function glyph(name){
  const ns="http://www.w3.org/2000/svg";
  const svg=doc.createElementNS(ns,"svg"),path=doc.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");
  path.setAttribute("d",icons[name]);svg.append(path);return svg;
 }
 function icon(name,title,fn){
  const b=btn("",title,fn);
  b.classList.add("mm-icon","mm-"+name);
  b.append(glyph(name));return b;
 }
 function popup(cls){
  const n=add(doc.body,el("div","mm-box "+cls));n.hidden=true;return n;
 }
 const note=popup("mm-toast"),menu=popup("mm-menu"),picture=popup("mm-picture");
 function report(err){
  if(dead)return;
  note.textContent=err.message||String(err);note.hidden=false;
  w.clearTimeout(timer);timer=w.setTimeout(()=>note.hidden=true,4800);
 }
 function convert(h){return ext.messageManager.convert(h)}
 function hdr(row){try{return row.view.getMsgHdrAt(row.index)}catch{return null}}
 function day(d){return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
 function group(d){
  const now=new Date(),delta=day(now)-day(d);
  return delta<=0?t("today"):delta===1?t("yesterday"):delta<=(now.getDay()+6)%7?t("week"):t("earlier");
 }
 function dateText(d){
  const now=new Date();
  return d.toLocaleString(mmLang,day(d)===day(now)?{hour:"2-digit",minute:"2-digit"}:{day:"numeric",month:"short",year:d.getFullYear()===now.getFullYear()?undefined:"numeric"});
 }
 function time(h){return new Date(h.dateInSeconds*1000)}
 const styleText=`:root[data-mm-theme=dark]{color-scheme:dark!important}
:root[data-mm-theme=light]{color-scheme:light!important}
body.mm-icons{--folderPaneSplitter-width:72px!important}
.mm-icons #folderPane{min-width:0!important}
.mm-icons #folderPane :is(.name,.unread-count,.total-count,#folderPaneMoreButton,#folderPaneGetMessages,#folderPaneWriteMessage .button-label){display:none!important}
.mm-icons #folderTree .container{padding-inline:4px!important;justify-content:center!important}
.mm-icons #folderPaneWriteMessage{min-width:0!important;padding:6px!important;font-size:0!important}
#threadPane{position:relative;--mm-width:clamp(390px,47%,830px)}
#threadPane.mm-reading>#threadTree{margin-inline-end:var(--mm-width)!important;inline-size:auto!important}
#threadPane .mm-reader{position:absolute;inset:0 0 0 auto;width:var(--mm-width);border-radius:0;z-index:6;padding:12px;box-sizing:border-box}
#threadPane.mm-focus .mm-reader{width:100%;padding-inline:clamp(15px,9vw,160px)}
@container threadPane (max-width:820px){#threadPane .mm-reader{width:100%}#threadPane.mm-reading>#threadTree{margin:0!important}}
#threadTree .mm-preview{display:flex;height:calc(var(--mm-height,26px) - var(--thread-pane-container-gap,3px));gap:6px;align-items:center;font-size:.87rem;color:var(--m-on-surface-muted,GrayText);overflow:hidden;min-width:0;padding-inline:3px 10px}
.mm-snippet,.mm-head b,.mm-file,.mm-pins button,.mm-files button{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
.mm-snippet{flex:1}
.mm-day{font-size:.8rem;color:var(--m-primary,LinkText);white-space:nowrap}
.mm-tag{padding:1px 6px;border-radius:8px;color:white}
.mm-actions,.mm-head,.mm-tools,.mm-pins{display:flex;align-items:center;gap:4px}
.mm-tools,.mm-pins{flex:none}
.mm-pins{overflow:auto;max-height:44px;padding:3px 8px}
.mm-pins button:nth-child(odd){max-width:18rem;color:var(--m-primary,LinkText)}
.mm-actions{position:absolute;inset-inline-end:25px;top:0;background:var(--m-surface,Canvas);border-radius:16px;visibility:hidden;box-shadow:0 1px 5px #14234222;z-index:5}
.card-layout:is(:hover,:focus-within) .mm-actions{visibility:visible}
.card-layout:is(:hover,:focus-within):has(.mm-actions) :is(.date,.mm-day,.mm-tag){visibility:hidden}
.mm-btn,.mm-select,#threadTree .mm-btn{background:transparent;color:var(--m-on-surface,CanvasText);border:none;border-radius:14px;padding:6px 9px!important;font:500 .9rem/1.25 "Segoe UI",sans-serif;cursor:pointer;transition:background .14s ease}
.mm-select,.mm-btn:hover,#threadTree .mm-btn:hover{background-color:var(--m-surface-container-high,ButtonFace)}
.mm-lang{display:inline-flex;align-items:center;gap:2px;padding-inline-start:9px;border-radius:14px;color:var(--m-on-surface-variant,CanvasText);background-color:var(--m-surface-container-high,ButtonFace)}
.mm-lang svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.mm-lang .mm-select{background-color:transparent;padding-inline-start:4px!important}
.mm-btn:focus-visible{outline:2px solid var(--m-primary,LinkText)}
.mm-actions{gap:1px;padding:2px;border-radius:22px}
#threadTree .mm-actions .mm-icon,.mm-box .mm-icon,.mm-tools .mm-icon,.mm-pins .mm-icon{
 display:inline-grid!important;place-items:center;flex:0 0 36px;box-sizing:border-box;
 width:36px!important;min-width:36px!important;height:36px!important;padding:0!important;margin:0!important;
 border-radius:50%!important;color:var(--m-on-surface-variant,CanvasText)!important;opacity:1!important}
.mm-icon svg,.mm-menu svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.mm-more svg{stroke-width:3.4}
#threadTree .mm-actions .mm-icon:hover,.mm-box .mm-icon:hover,.mm-tools .mm-icon:hover{
 color:var(--m-primary,LinkText)!important;background:var(--m-surface-container-high,ButtonFace)!important}
#threadTree .mm-actions .mm-trash:hover{color:#b3261e!important;background:#fce8e6!important}
#threadTree .mm-file,.mm-box .mm-file{border:1px solid var(--m-divider,GrayText);color:var(--m-primary,LinkText);max-width:26%;font-size:.79rem;padding:2px 9px!important;flex:0 1 auto}
.mm-box{position:fixed;z-index:70;background:var(--m-surface,Canvas);color:var(--m-on-surface,CanvasText);padding:12px;box-shadow:0 4px 26px #16274730;border:1px solid var(--m-divider,GrayText);border-radius:16px;font:normal .94rem/1.5 "Segoe UI",sans-serif}
.mm-box:not([hidden]){display:flex;flex-direction:column;gap:8px}
.mm-box[hidden],.mm-pins[hidden],.mm-draft.mm-mini>:not(:first-child){display:none!important}
.mm-toast{bottom:30px;left:30%;z-index:100;max-width:50%;overflow-wrap:anywhere}
.mm-menu{z-index:90;max-height:90vh;overflow:auto}
.mm-menu:not([hidden]){min-width:190px;padding:6px;gap:2px}
.mm-menu button{text-align:start;display:flex;align-items:center;gap:12px;min-height:36px;border-radius:9px}
.mm-menu svg{width:18px;height:18px}
.mm-picture,.mm-plan{inset:50% auto auto 50%;transform:translate(-50%,-50%);z-index:95}
.mm-picture img{max-width:80vw;max-height:65vh;object-fit:contain}
.mm-history{flex:1;overflow:auto;min-height:0;container-type:size}
.mm-history .mm-native{padding:0;border:0}
.mm-native>small,.mm-native:only-child>summary{display:none}
.mm-native:not(:only-child)>summary{padding:8px 6px}
.mm-native .mm-textbody{max-width:none;margin:0;white-space:normal}
.mm-native .mm-view{display:flex;height:100cqh;min-width:0}
.mm-native:not(:only-child) .mm-view{height:max(320px,calc(100cqh - 46px))}
.mm-view>browser{flex:1;min-width:0;min-height:0;width:100%;height:100%}
.mm-message{padding:12px 6px;border-bottom:1px solid var(--m-divider,GrayText);overflow-wrap:anywhere}
.mm-message summary{cursor:pointer;font-weight:600}
.mm-message small{color:var(--m-on-surface-muted,GrayText)}
.mm-textbody{white-space:pre-wrap;max-width:78ch;margin-block:12px;line-height:1.55}
.mm-textbody.mm-rich{white-space:normal}
.mm-rich :is(p,h1,h2,h3,h4){margin:.7em 0}
.mm-rich h1{font-size:1.45em}
.mm-rich h2{font-size:1.25em}
.mm-rich pre{white-space:pre-wrap}
.mm-rich blockquote{margin:8px 0;padding-inline-start:12px;border-inline-start:3px solid var(--m-divider,GrayText)}
.mm-rich a{color:var(--m-primary,LinkText);text-decoration:underline;cursor:pointer}
.mm-rich table{border-collapse:collapse;max-width:100%}
.mm-rich :is(td,th){padding:3px 6px;text-align:start}
.mm-head{flex-wrap:wrap}
.mm-head b{flex:1}
.mm-box :is(textarea,input,select){font:inherit;color:inherit;padding:8px;border:1px solid var(--m-divider,GrayText);background:var(--m-background,Canvas);border-radius:9px;min-width:0}
.mm-text{resize:vertical;min-height:54px;max-height:32vh}
.mm-draft{right:18px;bottom:4px;width:min(490px,88vw);max-height:88vh;overflow:auto}
.mm-draft textarea{height:26vh}
.mm-draft .mm-head:last-child button:first-child,.mm-reader .mm-head:last-child button:first-of-type{background:var(--m-primary,Highlight);color:var(--m-on-primary,HighlightText)}
.mm-drop{text-align:center;padding:8px;border-radius:9px;border:1px dashed var(--m-divider,GrayText)}
.mm-active{background:var(--m-primary-container,ButtonFace)}
.mm-files button{max-width:100%}
#folderTree li[data-server-type]>.container>.icon{border-radius:50%;background-color:color-mix(in srgb,var(--mm-account,#4b86c8) 22%,transparent)!important}
#folderTree li .unread-count:not(:empty){background:var(--m-primary,Highlight)!important;color:var(--m-on-primary,HighlightText)!important;padding:1px 7px!important;border-radius:12px!important}
@media(prefers-reduced-motion:reduce){.mm-btn{transition:none}}`;
 styles.textContent=styleText;add(doc.head,styles);
 const tools=add(bar.querySelector(".list-header-bar-container-end")||bar,el("div","mm-tools"));
 const choose=el("select","mm-select");choose.title=t("filter");
 for(const [key,name] of [["",t("status")],["later",t("later")],["pin",t("pinned")],...labels.map((l,i)=>[l,labelNames[i]])]){
  const opt=el("option","",name);opt.value=key;choose.append(opt);
 }
 const language=el("select","mm-select");
 language.title=t("language");language.setAttribute("aria-label",language.title);
 const languageNames={az:"Azərbaycan",en:"English",ru:"Русский",tr:"Türkçe"};
 for(const [code,name] of [["auto",t("auto")+" ("+languageNames[mmResolve("auto")]+")"],...Object.entries(languageNames)]){
  const option=el("option","",name);option.value=code;language.append(option);
 }
 const languageBox=el("label","mm-lang");languageBox.title=language.title;
 languageBox.append(glyph("language"),language);
 language.value=Services.prefs.getStringPref(mmPref,"auto");
 language.onchange=()=>{
  Services.prefs.setStringPref(mmPref,language.value);
  report(mmStrings[mmResolve(language.value)].restart);
 };
 tools.append(choose,languageBox,icon("folders",t("folders"),()=>{
   if(w.paneLayout.folderPaneSplitter?.isCollapsed)w.paneLayout.folderPaneVisible=true;
   doc.body.classList.toggle("mm-icons");
  }),
  icon("theme",t("theme"),()=>{
   const dark=doc.documentElement.dataset.mmTheme?doc.documentElement.dataset.mmTheme==="dark":w.matchMedia("(prefers-color-scheme:dark)").matches;
   doc.documentElement.dataset.mmTheme=dark?"light":"dark";
  }));
 const pins=el("div","mm-pins");tree.before(pins);nodes.push(pins);
 const saved=Services.prefs,store="extensions.material-mail.native.";
 function key(h){return String(h.messageKey)}
 function folderKey(f){return store+encodeURIComponent(f.URI)}
 function state(f){try{return JSON.parse(saved.getStringPref(folderKey(f),"{}"))}catch{return {}}}
 function save(f,data){
  if(Object.keys(data).length)saved.setStringPref(folderKey(f),JSON.stringify(data));
  else saved.clearUserPref(folderKey(f));
 }
 function field(h,type){return h.getStringProperty("materialmail"+type)}
 function set(h,type,value){
  const f=h.folder,s=state(f),k=key(h);
  h.setStringProperty("materialmail"+type,value);
  if(type!=="label"){
   const item={...s[k],mid:h.messageId,[type]:value};
   if(item.pin||item.later)s[k]=item;else delete s[k];save(f,s);
  }
  refresh(true);
 }
 function stored(f,k,entry){
  try{const h=f.msgDatabase.getMsgHdrForKey(Number(k));return h&&h.messageId===entry.mid?h:null}catch{return null}
 }
 // Version 1 keyed local markers by account and RFC Message-ID.
 const migrated=new Set();
 function migrate(f){
  if(!f||f.isServer||!setup.flags||migrated.has(f.URI))return;
  const entries=Object.entries(setup.flags);
  if(!entries.length)return;
  const account=MailServices.accounts.findAccountForServer(f.server)?.key;
  const data=state(f);
  let changed=false;
  for(const [id,flags] of entries){
   try{
    const [owner,mid]=JSON.parse(id);
    if(owner!==account||typeof mid!=="string"||!mid)continue;
    const h=f.msgDatabase.getMsgHdrForMessageID(mid);
    if(!h||field(h,"imported"))continue;
    const k=key(h);
    if(labels.includes(flags.label))h.setStringProperty("materialmaillabel",flags.label);
    if(flags.pin||flags.until>Date.now()){
     const item=data[k]||{mid:h.messageId};
     if(flags.pin){item.pin="1";h.setStringProperty("materialmailpin","1")}
     if(flags.until>Date.now()){item.later="1";item.until=flags.until;h.setStringProperty("materialmaillater","1")}
     data[k]=item;changed=true;
    }
    h.setStringProperty("materialmailimported","1");
   }catch{}
  }
  migrated.add(f.URI);
  if(changed)save(f,data);
 }
 let hasLater=false,applied=false;
 const update=q.updateSearch;
 function search(){
  const filter=this.filterer;
  if(!filter||!w.gFolder||(!status&&!hasLater))return update.call(this);
  const create=filter.createSearchTerms;
  filter.createSearchTerms=function(factory){
   const [base,listeners]=create.call(this,factory);
   const terms=base||[];
   function term(prop,match,value){
    const t=factory.createTerm();t.attrib=Ci.nsMsgSearchAttrib.HdrProperty;
    t.booleanAnd=true;t.op=match?Ci.nsMsgSearchOp.Is:Ci.nsMsgSearchOp.Isnt;
    const v=t.value;v.attrib=t.attrib;v.str=value;t.value=v;t.hdrProperty="materialmail"+prop;terms.push(t);
   }
   if(status==="later"||hasLater)term("later",status==="later","1");
   if(status==="pin")term("pin",true,"1");
   if(labels.includes(status))term("label",true,status);
   return [terms,listeners];
  };
  try{return update.call(this)}finally{filter.createSearchTerms=create}
 }
 q.updateSearch=search;
 function refresh(force=false,checkOnly=false){
  pins.replaceChildren();pins.hidden=true;
  const f=w.gFolder;
  if(!f||f.isServer||dead)return;
  let changed=false;hasLater=false;
  migrate(f);
  const data=state(f);
  for(const [k,item] of Object.entries(data)){
   const h=stored(f,k,item);if(!h)continue;
   if(item.later&&item.until<=Date.now()){
    h.setStringProperty("materialmaillater","");item.later="";changed=true;
    if(!item.pin)delete data[k];
   }
   if(item.later){hasLater=true;continue}
   if(item.pin&&!status){
    pins.hidden=false;
    pins.append(btn("◆ "+(h.mime2DecodedSubject||t("noSubject")),t("pinMessage"),()=>show(h)),
     icon("close",t("unpin"),()=>set(h,"pin","")));
   }
  }
  if(changed)save(f,data);
  if(force||changed||(!checkOnly&&(hasLater||status||applied))){
   applied=!!(status||hasLater);
   if(w.gViewWrapper?.search)q.updateSearch();
   tree.reset();
  }
 }
 choose.onchange=()=>{status=choose.value;refresh(true)};
 function snooze(h){
  const f=h.folder,k=key(h);
  if(field(h,"later")){set(h,"later","");return}
  const box=popup("mm-plan"),input=el("input");input.type="datetime-local";
  box.append(el("b","",t("snooze")),input,btn(t("save"),t("save"),()=>{
   const until=new Date(input.value).getTime();
   if(!(until>Date.now()))return report(t("future"));
   const data=state(f);data[k]={...data[k],until,mid:h.messageId,later:"1"};save(f,data);
   h.setStringProperty("materialmaillater","1");box.remove();refresh(true);
  }),btn(t("cancel"),t("cancel"),()=>box.remove()));box.hidden=false;
 }
 function options(h,e){
  const m=convert(h),pin=field(h,"pin"),later=field(h,"later");
  menu.replaceChildren(btn(pin?t("unpin"):t("pinTop"),t("pin"),()=>set(h,"pin",pin?"":"1")),
   btn(later?t("unsnooze"):t("snoozeMore"),t("snooze"),()=>snooze(h)),
   btn(t("conversation"),t("conversation"),()=>show(h)),
   btn(t("original"),t("original"),()=>request({op:"original",id:m.id})));
  ["pin","clock","chat","original"].forEach((name,i)=>menu.children[i].prepend(glyph(name)));
  labels.forEach((l,i)=>{
   const active=field(h,"label")===l;
   const b=btn((active?"✓ ":"")+labelNames[i],labelNames[i],()=>set(h,"label",active?"":l));
   b.style.borderInlineStart="4px solid "+colors[i];menu.append(b);
  });
  menu.hidden=false;
  const anchor=e.target.closest(".mm-more")?.getBoundingClientRect();
  const x=anchor?anchor.right-menu.offsetWidth:e.clientX;
  const y=anchor?(anchor.bottom+menu.offsetHeight+14<w.innerHeight?anchor.bottom+4:anchor.top-menu.offsetHeight-4):e.clientY;
  menu.style.left=Math.max(0,Math.min(x,w.innerWidth-menu.offsetWidth-10))+"px";
  menu.style.top=Math.max(0,Math.min(y,w.innerHeight-menu.offsetHeight-10))+"px";
 }
 function fileButton(id,file){
  const name=file.name||file.contentType;
  const b=btn(name,name+" · "+Math.ceil(file.size/1024)+" KB",async()=>{
   const launch=()=>request({op:"file",id,part:file.partName});
   if(!/^image\/(png|jpeg|gif|webp|avif)$/i.test(file.contentType)||file.size>12000000)return launch();
   const source=await request({op:"image",id,part:file.partName});
   if(!/^data:image\/(png|jpeg|gif|webp|avif);base64,/i.test(source))return launch();
   const image=el("img");image.src=source;
   picture.replaceChildren(btn(t("close"),t("close"),()=>{picture.hidden=true;picture.replaceChildren()}),btn(t("open"),t("open"),launch),image);
   picture.hidden=false;
  });b.classList.add("mm-file");return b;
 }
 function pump(){
  while(!dead&&busy<3&&queue.length){
   const {row,line,id}=queue.shift();
   if(!line.isConnected||visible.get(row)!==id)continue;
   busy++;
   request({op:"snippet",id}).then(data=>{
    if(dead||!line.isConnected||visible.get(row)!==id)return;
    const txt=el("span","mm-snippet",data.text);line.append(txt);
    for(const f of data.files.slice(0,3))line.append(fileButton(id,f));
   }).catch(()=>{}).finally(()=>{busy--;pump()});
  }
 }
 const observer=new w.IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   const row=entry.target,line=row.querySelector(".mm-preview");
   observer.unobserve(row);
   if(line)queue.push({row,line,id:visible.get(row)});
  }
  pump();
 },{root:tree});
 function decorate(row){
  row.querySelectorAll(".mm-extra").forEach(n=>n.remove());
  if(row.matches('[data-properties~="dummy"]'))return;
  const h=hdr(row),col=row.querySelector(".card-container > .thread-card-column:last-child");
  if(!h||!col)return;
  const m=convert(h);if(!m)return;
  visible.set(row,m.id);
  const sender=row.querySelector(".sender"),date=row.querySelector(".date"),d=time(h);
  if(sender){
   const full=sender.textContent,short=full.replace(/\s*<[^<>]+>\s*$/,"").trim();
   if(short&&short!==full){sender.textContent=short;sender.title=full}
  }
  if(date){
   let prev;try{if(row.index>0)prev=row.view.getMsgHdrAt(row.index-1)}catch{}
   date.textContent=dateText(d);date.title=d.toLocaleString();
   if(!prev||group(time(prev))!==group(d))date.before(el("span","mm-extra mm-day",group(d)));
   const label=field(h,"label");
   if(labels.includes(label)){const tag=el("small","mm-extra mm-tag",labelNames[labels.indexOf(label)]);tag.style.backgroundColor=colors[labels.indexOf(label)];date.before(tag)}
  }
  const line=el("div","mm-extra mm-preview"),actions=el("div","mm-extra mm-actions");
  actions.append(icon("archive",t("archive"),()=>request({op:"archive",id:m.id})),
   icon(m.read?"unread":"read",m.read?t("unread"):t("read"),()=>request({op:"read",id:m.id,value:!m.read})),
   icon("trash",t("trash"),()=>{
    const dest=setup.trash[m.folder?.accountId];
    if(!dest||dest===m.folder.id)return report(t("trashError"));
    if(w.confirm(t("confirmTrash")+"\n"+m.subject))return request({op:"trash",id:m.id,dest});
   }),icon("more",t("more"),e=>options(h,e)));
  col.append(line,actions);observer.observe(row);
 }
 const fill=Card.prototype.fillRow,density=tp.densityChange;
 Card.prototype.fillRow=function(...args){
  const result=fill.apply(this,args);try{decorate(this)}catch(e){console.error(e)}return result;
 };
 tp.densityChange=async function(...args){
  await density.apply(this,args);
  if(!dead){
   const extra=Math.ceil(parseFloat(w.getComputedStyle(doc.documentElement).fontSize)*1.6)+4;
   Card.ROW_HEIGHT+=extra;
   tree.style.setProperty("--mm-height",extra+"px");
  }
 };

 const templates=Object.fromEntries(["thanks","confirm","remind","attach"].map(k=>[t(k),t(k+"Text")]));
 function template(box){
  const sel=el("select","mm-select");sel.title=t("templates");
  for(const k of [t("template"),...Object.keys(templates)])sel.append(el("option","",k));
  sel.onchange=()=>{
   if(!sel.selectedIndex)return;
   box.setRangeText(templates[sel.value]+"\n\n",box.selectionStart,box.selectionEnd,"end");
   sel.selectedIndex=0;box.dispatchEvent(new w.Event("input"));box.focus();
  };
  return sel;
 }
 // Use the same about:message browser as Thunderbird's conversation-view.mjs.
 // Only the native mail viewer receives the URI and renders the sender's HTML.
 function nativeMessage(h,box,body,token,fallback){
  const template=$("conversationViewMessageBrowserTemplate");
  if(!template||!h.folder?.getUriForMsg)return false;
  const uri=h.folder.getUriForMsg(h);
  const article=template.content.cloneNode(true).querySelector("article");
  const browser=article?.querySelector("browser");
  if(!browser||browser.getAttribute("src")!=="about:message")return false;
  article.classList.add("mm-view");
  let finished=false,timeout;
  const current=()=>!dead&&opening===token&&browser.isConnected;
  function fail(){
   if(finished||!current())return;
   finished=true;
   w.clearTimeout(timeout);
   browser.removeEventListener("load",loaded,true);
   box.classList.remove("mm-native");
   body.textContent=t("loading");
   fallback();
  }
  function loaded(){
   if(finished||!current()||browser.contentDocument?.documentURI!=="about:message")return;
   try{
    browser.contentWindow.displayMessage(uri,w.gViewWrapper);
    browser.contentDocument.getElementById("singleMessage")?.classList.add("in-conversation");
    browser.hidden=false;
    finished=true;
    w.clearTimeout(timeout);
    browser.removeEventListener("load",loaded,true);
   }catch{fail()}
  }
  browser.addEventListener("load",loaded,true);
  timeout=w.setTimeout(fail,10000);
  box.classList.add("mm-native");
  body.replaceChildren(article);
  if(browser.docShell)browser.docShell.allowDNSPrefetch=false;
  return true;
 }
 const safeTags=new Set("div p br hr h1 h2 h3 h4 strong b i em u s small ul ol li pre code blockquote table tbody thead tfoot tr td th".split(" "));
 function renderBody(body,result){
  function build(n){
   if(typeof n==="string")return doc.createTextNode(n);
   let url;
   if(n.tag==="a"&&/^https?:\/\//i.test(n.url)){
    try{url=new w.URL(n.url)}catch{}
   }
   const node=el(url?"a":safeTags.has(n.tag)?n.tag:"span");
   if(url){
    node.title=url.href;node.tabIndex=0;node.setAttribute("role","link");
    node.onclick=e=>{
     e.preventDefault();e.stopPropagation();
     ChromeUtils.importESModule("resource:///modules/LinkHelper.sys.mjs").openLinkExternally(url.href);
    };
    node.onkeydown=e=>{if(e.key==="Enter")node.click()};
   }
   for(const child of n.children)node.append(build(child));
   return node;
  }
  if(result.rich){
   const fragment=doc.createDocumentFragment();
   for(const child of result.rich)fragment.append(build(child));
   if(fragment.textContent.trim()){
    body.classList.add("mm-rich");body.replaceChildren(fragment);return;
   }
  }
  body.textContent=result.text||t("empty");
 }
 const reader=add(pane,el("section","mm-box mm-reader"));reader.hidden=true;
 function toggleFocus(){
  const active=pane.classList.toggle("mm-focus");
  reader.querySelector(".mm-expand path").setAttribute("d",active?icons.shrink:icons.expand);
  reader.querySelector(".mm-expand").setAttribute("aria-pressed",String(active));
 }
 function closeReader(){
  opening++;selected=null;reader.hidden=true;reader.replaceChildren();
  pane.classList.remove("mm-reading","mm-focus");
 }
 function show(h){
  if(!h)return;
  const m=convert(h),token=++opening;
  selected=h;reader.hidden=false;pane.classList.add("mm-reading");
  const header=el("div","mm-head"),list=el("div","mm-history"),reply=el("textarea","mm-text");
  reply.placeholder=t("quick");reply.value=replies.get(m.id)||"";
  reply.oninput=()=>replies.set(m.id,reply.value);
  header.append(icon("back",t("close"),closeReader),el("b","",m.subject||t("noSubject")),
   icon("original",t("openOriginal"),()=>request({op:"original",id:m.id})),
   icon("expand",t("focus"),toggleFocus));
  if(pane.classList.contains("mm-focus"))header.querySelector(".mm-expand path").setAttribute("d",icons.shrink);
  const bottom=el("div","mm-head");
  bottom.append(template(reply));
  for(const all of [false,true]){
   const title=all?t("replyAll"):t("reply");
   bottom.append(btn(title,title,async()=>{
    await request({op:"reply",id:m.id,text:reply.value,all});
    replies.delete(m.id);reply.value="";
   }));
  }
  reader.replaceChildren(header,list,reply,bottom);
  let messages=[h];
  try{
   const index=w.gDBView.findIndexOfMsgHdr(h,false);
   if(index>=0&&index<w.gDBView.rowCount){
    const thread=w.gDBView.getThreadContainingIndex(index);
    if(thread?.numChildren>1&&!w.gViewWrapper.showGroupedBySort){
     const children=Array.from({length:thread.numChildren},(_,i)=>thread.getChildHdrAt(i));
     if(children.some(x=>x.messageId===h.messageId))messages=children;
    }
   }
  }catch{}
  for(const x of messages){
   const item=convert(x),box=el("details","mm-message"),summary=el("summary","",item.author+" · "+dateText(time(x)));
   box.append(summary,el("small","",t("to")+": "+item.recipients.join(", ")+(item.ccList?.length? " · "+t("cc")+": "+item.ccList.join(", "):"")));
   const body=el("div","mm-textbody",t("loading"));box.append(body);
   const fallback=async()=>{
    try{
     const result=await request({op:"body",id:item.id});
     if(token!==opening)return;
     renderBody(body,result);
     for(const f of result.files)box.append(fileButton(item.id,f));
    }catch{body.textContent=t("preview")}
    box.append(btn(t("original"),t("original"),()=>request({op:"original",id:item.id})));
   };
   box.ontoggle=()=>{
    if(!box.open||box.dataset.loaded||token!==opening)return;
    box.dataset.loaded="1";
    if(item.id===m.id)list.scrollTop=box.offsetTop-list.offsetTop;
    try{if(nativeMessage(x,box,body,token,fallback))return}
    catch{box.classList.remove("mm-native")}
    fallback();
   };
   list.append(box);box.open=item.id===m.id;
  }
  if(!m.read)request({op:"read",id:m.id,value:true}).catch(report);
 }
 function compose(){
  if(draft){draft.hidden=false;draft.classList.remove("mm-mini");return}
  const node=draft=popup("mm-draft");node.hidden=false;
  const head=el("div","mm-head"),from=el("select","mm-select"),to=el("input"),subject=el("input"),body=el("textarea","mm-text");
  const account=w.gFolder&&MailServices.accounts.findAccountForServer(w.gFolder.server)?.key;
  for(const i of setup.identities){
   const opt=el("option","",i.email);opt.value=i.id;from.append(opt);
  }
  const first=setup.identities.find(i=>i.accountId===account);
  if(first)from.value=first.id;
  to.placeholder=t("to");subject.placeholder=t("subject");body.placeholder=t("write");
  const files=[],pick=el("input"),drop=el("div","mm-drop",t("drop")),fileList=el("div","mm-files");
  pick.type="file";pick.multiple=true;pick.hidden=true;
  function renderFiles(){
   fileList.replaceChildren(...files.map((f,i)=>btn(f.name+" ×",t("remove"),()=>{files.splice(i,1);renderFiles()})));
  }
  pick.onchange=()=>{files.push(...pick.files);pick.value="";renderFiles()};
  node.ondragover=e=>{e.preventDefault();e.stopPropagation();drop.classList.add("mm-active")};
  node.ondragleave=()=>drop.classList.remove("mm-active");
  node.ondrop=e=>{e.preventDefault();e.stopPropagation();drop.classList.remove("mm-active");files.push(...e.dataTransfer.files);renderFiles()};
  function discard(){node.remove();draft=null}
  head.append(el("b","",t("newMessage")),icon("minimize",t("minimize"),()=>node.classList.toggle("mm-mini")),
   icon("close",t("close"),()=>{if(!(to.value||subject.value||body.value||files.length)||w.confirm(t("discard")))discard()}));
  const foot=el("div","mm-head");
  foot.append(btn(t("continue"),t("review"),async()=>{
   const i=setup.identities.find(it=>it.id===from.value);
   if(!i||!to.value.trim())return report(t("choose"));
   node.inert=true;
   try{
    await request({op:"new",to:to.value,subject:subject.value,text:body.value,identity:i.id,name:i.name||i.email,files:files.slice()});
    discard();
   }finally{node.inert=false}
  }),btn(t("file"),t("addFile"),()=>pick.click()),template(body));
  node.append(head,from,to,subject,body,pick,fileList,drop,foot);to.focus();
 }
 listen($("folderPaneWriteMessage"),"click",e=>{
  if(e.shiftKey||e.ctrlKey||!setup.identities.length)return;
  e.preventDefault();e.stopImmediatePropagation();
  try{compose()}catch(err){report(err)}
 },true);
 listen(tree,"click",e=>{
  if(e.target.closest(".mm-extra button")){e.stopPropagation();e.target.closest("button").onclick?.(e);return}
  if(e.ctrlKey||e.shiftKey||e.altKey||e.button||e.detail>1||e.target.closest("button,.read-status,.thread-card-icon-info"))return;
  const row=e.target.closest(".card-layout:not([data-properties~='dummy'])");
  if(!row)return;
  if(w.paneLayout.messagePaneVisible){closeReader();return}
  const h=hdr(row);if(h)show(h);
 },true);
 listen(tree,"contextmenu",e=>{
  if(e.shiftKey)return;
  const row=e.target.closest(".card-layout:not([data-properties~='dummy'])"),h=row&&hdr(row);
  if(!h)return;
  e.preventDefault();e.stopImmediatePropagation();options(h,e);
 },true);
 listen(doc,"click",e=>{if(!menu.contains(e.target))menu.hidden=true},true);
 listen(doc,"keydown",e=>{
  if(e.key==="Escape"){
   if(!picture.hidden)picture.hidden=true;
   else if(!menu.hidden)menu.hidden=true;
   else if(pane.classList.contains("mm-focus"))toggleFocus();
   else if(selected)closeReader();
  }
 },true);
 listen(w,"folderURIChanged",()=>{
  closeReader();menu.hidden=true;status=choose.value="";hasLater=false;applied=false;
  w.setTimeout(()=>refresh(),0);
 });
 listen(w,"beforeunload",e=>{
  if(draft||Array.from(replies.values()).some(Boolean)){e.preventDefault();e.returnValue=""}
 });
 listen(doc.body,"request-message-display",closeReader);
 const clock=w.setInterval(()=>{if(hasLater)refresh(false,true)},15000);
 request({op:"setup"}).then(data=>{
  if(dead)return;
  setup=data;refresh();
  const accounts=()=>doc.querySelectorAll("#folderTree li[data-server-type]").forEach((n,i)=>n.style.setProperty("--mm-account","hsl("+((212+i*109)%360)+" 70% 50%)"));
  accounts();listen(w,"folderURIChanged",accounts);
  cleanup.push(()=>doc.querySelectorAll("#folderTree li[data-server-type]").forEach(n=>n.style.removeProperty("--mm-account")));
 }).catch(report);
 tp.updateThreadItemSize().catch(report);
 return ()=>{
  dead=true;w.clearInterval(clock);w.clearTimeout(timer);observer.disconnect();
  cleanup.forEach(fn=>fn());closeReader();
  Card.prototype.fillRow=fill;tp.densityChange=density;q.updateSearch=update;
  tree.querySelectorAll(".mm-extra").forEach(n=>n.remove());
  doc.body.classList.remove("mm-icons");
  tree.style.removeProperty("--mm-height");delete doc.documentElement.dataset.mmTheme;
  nodes.forEach(n=>n.remove());
  if(!w.closed&&w.gViewWrapper?.search&&applied)q.updateSearch();
  if(!w.closed)tp.updateThreadItemSize().catch(()=>{});
 };
}
