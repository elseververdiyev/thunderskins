var { ExtensionCommon } = ChromeUtils.importESModule("resource://gre/modules/ExtensionCommon.sys.mjs");
var { MailServices } = ChromeUtils.importESModule("resource:///modules/MailServices.sys.mjs");

var contactPhotos = class extends ExtensionCommon.ExtensionAPI {
  listeners = new Map();

  onStartup() {
    Services.obs.addObserver(this, "document-element-inserted");
    for (const win of Services.wm.getEnumerator("mail:3pane")) {
      for (const bc of win.browsingContext.getAllBrowsingContextsInSubtree()) {
        if (bc.currentURI?.spec === "about:3pane") this.attach(bc.window.document);
      }
    }
  }

  observe(doc) {
    if (doc.documentURI === "about:3pane") {
      doc.addEventListener("DOMContentLoaded", () => {
        if (!this.stopped) this.attach(doc);
      }, { once: true });
    }
  }

  attach(doc) {
    const tree = doc.getElementById("threadTree");
    if (!tree || this.listeners.has(doc)) return;
    const win = doc.defaultView;
    const paint = row => {
      const column = row.querySelector(".card-container > .thread-card-column:last-child");
      if (!column) return;
      column.style.removeProperty("--contact-photo");
      if (row.matches('[data-properties~="dummy"]') || !row.view) return;
      try {
        const msg = row.view.getMsgHdrAt(row.index);
        const kind = win.threadPane.cardColumns[1];
        const outgoing = kind === "recipientCol" ||
          (kind === "correspondentCol" && row.matches('[data-properties~="outgoing"]'));
        const addresses = MailServices.headerParser.parseEncodedHeader(
          outgoing ? msg.recipients : msg.author, msg.effectiveCharset, false
        );
        if (addresses.length !== 1 || !addresses[0].email) return;
        const url = MailServices.ab.cardForEmailAddress(addresses[0].email)?.photoURL;
        if (!url || !/^(file:\/\/\/|data:image\/(jpeg|png|gif|webp|avif);base64,)/i.test(url)) return;
        column.style.setProperty("--contact-photo", 'url("' + url.replace(/"/g, "%22") + '")');
      } catch {
        // A row may have left the view during a folder change.
      }
    };
    const observer = new win.MutationObserver(records => {
      const rows = new Set();
      for (const record of records) {
        const row = record.target.closest(".card-layout");
        if (row) rows.add(row);
        for (const node of record.addedNodes) {
          if (node.matches?.(".card-layout")) rows.add(node);
        }
      }
      for (const row of rows) if (row.isConnected) paint(row);
    });
    observer.observe(tree, { childList: true, subtree: true, attributes: true, attributeFilter: ["title", "data-properties"] });
    tree.querySelectorAll(".card-layout").forEach(paint);
    const cleanup = () => {
      observer.disconnect();
      win.removeEventListener("unload", cleanup);
      tree.querySelectorAll(".thread-card-column").forEach(el => el.style.removeProperty("--contact-photo"));
      this.listeners.delete(doc);
    };
    this.listeners.set(doc, cleanup);
    win.addEventListener("unload", cleanup, { once: true });
  }

  onShutdown() {
    this.stopped = true;
    Services.obs.removeObserver(this, "document-element-inserted");
    for (const cleanup of this.listeners.values()) cleanup();
  }
};
