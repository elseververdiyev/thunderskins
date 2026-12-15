var { ExtensionCommon } = ChromeUtils.importESModule("resource://gre/modules/ExtensionCommon.sys.mjs");

// Priority resolves overlaps. Primary is the complement of these three sets.
const groups = [
  { id: "updates", sender: ["security@", "security-noreply", "accounts.google.com", "billing@", "receipts@", "orders@"],
    subject: ["код подтверждения", "сброс пароля", "уведомление о входе", "verification code", "security alert", "sign-in", "login code", "doğrulama kod", "təsdiq kod", "güvenlik uyar", "вход с", "пытаются войти", "номер телефона", "invoice", "receipt", "qəbz", "fatura", "sifariş", "sipariş", "kargo", "dekont", "password reset"] },
  { id: "social", sender: ["facebookmail.com", "linkedin.com", "instagram.com", "twitter.com", "tiktok.com", "pinterest.com", "redditmail.com", "youtube.com", "discord.com"],
    subject: ["заявка в друзья", "упомянул", "dostluq sorğusu", "friend request", "mentioned you", "arkadaşlık isteği"] },
  { id: "promo", sender: ["newsletter@", "offers@", "marketing@", "promo@", "deals@"],
    subject: ["discount", "special offer", "flash sale", "indirim", "endirim", "kampanya", "kampaniya", "kupon", "скидк", "распродаж", "unsubscribe", "newsletter", "fırsat"] },
];
function categoryTerms(factory, id) {
  const terms = [];
  for (const group of groups) {
    const positive = group.id === id;
    const start = terms.length;
    for (const field of ["sender", "subject"]) {
      for (const word of group[field]) {
        const t = factory.createTerm();
        t.attrib = field === "sender" ? Ci.nsMsgSearchAttrib.Sender : Ci.nsMsgSearchAttrib.Subject;
        const v = t.value;
        v.attrib = t.attrib;
        v.str = word;
        t.value = v;
        t.op = positive ? Ci.nsMsgSearchOp.Contains : Ci.nsMsgSearchOp.DoesntContain;
        t.booleanAnd = !positive || terms.length === start;
        terms.push(t);
      }
    }
    if (positive) {
      terms[start].beginsGrouping = true;
      terms[terms.length - 1].endsGrouping = true;
      break;
    }
  }
  return terms;
}
const tabs = [
  ["all", t("all"), "M3 4h18v16H3z M3 13h5l2 3h4l2-3h5"],
  ["primary", t("main"), "M3 14l3-10h12l3 10v6H3z M3 14h5l2 3h4l2-3h5"],
  ["promo", t("promo"), "M3 3h9l10 10-9 9L3 12z M8 8h.1"],
  ["social", t("social"), "M9 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8 M2 20v-2q7-9 14 0v2z M16 4q6 3 0 7 M18 14q4 1 4 6h-3"],
  ["updates", t("updates"), "M12 21a9 9 0 1 0 0-18 9 9 0 1 0 0 18 M12 11v6 M12 7v.5"],
];
var inboxCategories = class extends ExtensionCommon.ExtensionAPI {
  active = new Map();
  onStartup() {
    Services.obs.addObserver(this, "document-element-inserted");
    for (const w of Services.wm.getEnumerator("mail:3pane")) {
      for (const bc of w.browsingContext.getAllBrowsingContextsInSubtree()) {
        if (bc.currentURI?.spec === "about:3pane") this.attach(bc.window.document);
      }
    }
  }
  observe(doc) {
    if (doc.documentURI === "about:3pane") doc.addEventListener("DOMContentLoaded", () => {
      if (!this.stopped) this.attach(doc);
    }, {once:true});
  }
  attach(doc) {
    const w = doc.defaultView, q = w.quickFilterBar;
    const header = doc.getElementById("threadPaneHeaderBar");
    if (!header || !q || this.active.has(doc)) return;
    const el = tag => doc.createElementNS("http://www.w3.org/1999/xhtml", tag);
    const bar = el("div");
    bar.id = "material-inbox-tabs";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", t("categories"));
    const style = el("style");
    style.textContent = `
      #material-inbox-tabs:not([hidden]) { display:flex; flex:none; background:var(--m-surface,Canvas); border-bottom:1px solid var(--m-divider,GrayText); }
      #material-inbox-tabs button { display:flex; flex:1 1 0; min-width:0; max-width:220px; align-items:center; justify-content:center; gap:9px; padding:11px 2px 8px; margin:0; border:0; border-bottom:3px solid transparent; border-radius:0; background:none; color:var(--m-on-surface-variant,CanvasText); font:500 .95rem system-ui; cursor:pointer; }
      #material-inbox-tabs button:hover { background:var(--m-surface-container,ButtonFace); }
      #material-inbox-tabs button[aria-pressed=true] { color:var(--m-primary,LinkText); border-bottom-color:currentColor; font-weight:600; }
      #material-inbox-tabs button:focus-visible { outline:2px solid currentColor; outline-offset:-4px; }
      #material-inbox-tabs span {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #material-inbox-tabs svg { width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:2; stroke-linejoin:round; stroke-linecap:round; }
      @container threadPane (max-width: 735px) { #material-inbox-tabs svg { display:none; } #material-inbox-tabs button {font-size:.82rem} }
      @container threadPane (max-width: 510px) { #material-inbox-tabs span {display:none} #material-inbox-tabs svg {display:block} }
    `;
    bar.append(style);
    let selected = "all", folder, undo = () => {};
    const mark = () => {
      for (const b of bar.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.value === selected));
    };
    const reset = () => {
      undo();
      selected = "all";
      folder = w.gFolder;
      bar.hidden = !folder?.getFlag(Ci.nsMsgFolderFlags.Inbox);
      mark();
    };
    for (const [id, label, path] of tabs) {
      const b = el("button");
      b.type = "button";
      b.value = id;
      b.title = label;
      b.setAttribute("aria-label",label);
      const svg = doc.createElementNS("http://www.w3.org/2000/svg","svg");
      svg.setAttribute("viewBox","0 0 24 24");
      const p = doc.createElementNS(svg.namespaceURI,"path");
      p.setAttribute("d",path);
      svg.append(p);
      const span = el("span");
      span.textContent = label;
      b.append(svg,span);
      b.addEventListener("click", () => {
        if (!q.filterer || !w.gViewWrapper?.search) return;
        undo();
        selected = id;
        if (id !== "all") {
          const filter = q.filterer, original = filter.createSearchTerms;
          const wrapped = function(factory) {
            const [base, listeners] = original.call(this,factory);
            if (w.gFolder !== folder) return [base,listeners];
            return [[...(base || []), ...categoryTerms(factory,id)],listeners];
          };
          filter.createSearchTerms = wrapped;
          undo = () => {
            if (filter.createSearchTerms === wrapped) filter.createSearchTerms = original;
            undo = () => {};
          };
        }
        mark();
        q.updateSearch();
      });
      bar.append(b);
    }
    header.after(bar);
    reset();
    w.addEventListener("folderURIChanged",reset);
    const cleanup = event => {
      const refresh = selected !== "all" && !event;
      undo();
      bar.remove();
      this.active.delete(doc);
      w.removeEventListener("folderURIChanged",reset);
      w.removeEventListener("unload",cleanup);
      if (refresh) q.updateSearch();
    };
    this.active.set(doc,cleanup);
    w.addEventListener("unload",cleanup,{once:true});
  }
  onShutdown() {
    this.stopped = true;
    Services.obs.removeObserver(this,"document-element-inserted");
    for (const cleanup of this.active.values()) cleanup();
  }
};
