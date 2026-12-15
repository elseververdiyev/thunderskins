const el=id=>document.getElementById(id);
const port=browser.runtime.connect({name:location.hash.slice(1)});
let lang=browser.i18n.getUILanguage().split("-")[0],latest;
const t=key=>(mmStrings[lang]||mmStrings.en)[key];
function localize(){
 document.documentElement.lang=mmStrings[lang]?lang:"en";
 document.title="Material Mail · "+t("pending");
 for(const id of ["keep","plan","undo"])el(id).textContent=t(id);
 el("later").textContent=t("schedule");
 el("timer").textContent=t("pending");
 if(latest)render(latest);
}
localize();
browser.materialPane.getLanguage().then(value=>{lang=value;localize()}).catch(()=>{});
port.onMessage.addListener(data=>{latest=data;render(data)});
function render({deadline,subject,to}){
  const secs=Math.ceil((deadline-Date.now())/1000);
  el("timer").textContent=!deadline?t("date"):secs>60?new Date(deadline).toLocaleString(lang):t("seconds").replace("{n}",Math.max(0,secs));
  el("subject").textContent=subject||t("noSubject");
  el("to").textContent=(to||[]).join(", ");
}
el("undo").onclick=()=>port.postMessage({action:"cancel"});
el("later").onclick=()=>{
  port.postMessage({action:"pause"});
  el("when").hidden=false;
  el("date").focus();
};
el("when").onsubmit=e=>{
  e.preventDefault();
  const when=new Date(el("date").value).getTime();
  if(!(when>Date.now()+10000)) return alert(t("limit"));
  port.postMessage({action:"schedule",when});
  el("when").hidden=true;
};
