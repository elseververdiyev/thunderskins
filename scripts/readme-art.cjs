// README images: hero banners (one per language), framed screenshots and the language strip.
//   node scripts/readme-art.cjs
// Drawn from HTML in Chromium with Playwright. The app images are the real screenshots
// in material/screenshots/; this script only crops, frames and places them.
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const SHOTS = path.join(ROOT, "material", "screenshots");
const img = file => "data:image/png;base64," + fs.readFileSync(path.join(SHOTS, file)).toString("base64");
const SHOT_W = 1782, SHOT_H = 1020;

// Same envelope as the add-on icon (material/addon/mail.svg), on a gradient.
const LOGO = `<svg viewBox="0 0 48 48" width="100%" height="100%"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4c8df6"/><stop offset="1" stop-color="#0b57d0"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#g)"/><path d="M11 15.5h26v17H11z M11 16.5l13 10 13-10" stroke="#fff" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

// Line icons (no emoji font needed).
const ic = {
  contrast: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor"/>',
  tabs: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 10h17M9.5 5v5"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z"/>',
};
const icon = (name, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic[name]}</svg>`;

const BASE = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { font-family: 'Inter', 'DejaVu Sans', sans-serif; -webkit-font-smoothing: antialiased; }
  .shot { display: block; width: 100%; height: auto; }
  .window { border-radius: 14px; overflow: hidden; background: #fff;
    box-shadow: 0 0 0 1px rgba(15, 23, 42, .10), 0 24px 60px rgba(15, 23, 42, .22), 0 6px 16px rgba(15, 23, 42, .10); }
  .window.dark { background: #131314; box-shadow: 0 0 0 1px rgba(255, 255, 255, .10), 0 24px 60px rgba(0, 0, 0, .35), 0 6px 16px rgba(0, 0, 0, .2); }
`;

// ---------- 1. Hero, one per README language ----------
const HERO_TEXT = {
  en: { h1: ["Thunderbird,", "redesigned."], lead: "Design skins for Thunderbird. The Material skin brings a clean Material Design look, inbox categories, contact photos and undo send, all in one add-on.", chips: ["Light &amp; dark", "Inbox categories", "Undo send", "4 languages"] },
  az: { h1: ["Thunderbird,", "yeni görünüşdə."], lead: "Thunderbird üçün dizayn skinləri. Material skini səliqəli Material Design görünüşü, gələn qutusu kateqoriyaları, kontakt şəkilləri və göndərməni geri almanı bir əlavədə gətirir.", chips: ["Açıq və tünd", "Kateqoriyalar", "Göndərməni geri al", "4 dil"] },
  ru: { h1: ["Thunderbird", "в новом облике."], lead: "Скины для Thunderbird. Скин Material — это аккуратный Material Design, категории входящих, фото контактов и отмена отправки в одном дополнении.", chips: ["Светлая и тёмная", "Категории", "Отмена отправки", "4 языка"] },
  tr: { h1: ["Thunderbird,", "yeniden tasarlandı."], lead: "Thunderbird için tasarım skinleri. Material skini sade bir Material Design görünümü, gelen kutusu kategorileri, kişi fotoğrafları ve gönderimi geri almayı tek eklentide sunar.", chips: ["Açık ve koyu", "Kategoriler", "Gönderimi geri al", "4 dil"] },
};
const CHIP_ICONS = ["contrast", "tabs", "undo", "globe"];

const hero = t => `
<style>
  body { width: 1280px; height: 640px; overflow: hidden; color: #fff; position: relative;
    background: radial-gradient(640px 460px at 100% 0%, rgba(168, 199, 250, .22), transparent 60%),
                radial-gradient(900px 700px at 0% 100%, rgba(76, 141, 246, .45), transparent 60%),
                linear-gradient(135deg, #061a40 0%, #0a2f7a 55%, #0b57d0 100%); }
  .left { position: absolute; left: 72px; top: 66px; width: 540px; }
  .logo { display: flex; align-items: center; gap: 16px; }
  .logo i { width: 56px; height: 56px; display: block; filter: drop-shadow(0 8px 20px rgba(0, 0, 0, .3)); }
  .logo b { font-size: 30px; font-weight: 800; letter-spacing: -.01em; }
  h1 { font-size: 58px; line-height: 1.06; font-weight: 800; letter-spacing: -.03em; margin-top: 40px; }
  h1 span { display: block; color: #a8c7fa; }
  .lead { font-size: 19px; line-height: 1.55; color: rgba(255, 255, 255, .82); margin-top: 22px; }
  .chips { display: grid; grid-template-columns: auto auto; gap: 12px; margin-top: 30px; justify-content: start; }
  .chip { display: flex; align-items: center; gap: 10px; padding: 10px 18px; border-radius: 999px; white-space: nowrap;
    background: rgba(255, 255, 255, .08); border: 1px solid rgba(255, 255, 255, .18); font-size: 16px; font-weight: 600; }
  .chip svg { color: #a8c7fa; }
  .back, .front { position: absolute; width: 640px; }
  .back { left: 720px; top: 60px; }
  .front { left: 650px; top: 236px; }
  .back .window, .front .window { box-shadow: 0 0 0 1px rgba(255, 255, 255, .14), 0 30px 80px rgba(0, 0, 0, .45); }
</style>
<div class="left">
  <div class="logo"><i>${LOGO}</i><b>Thunderskins</b></div>
  <h1>${t.h1[0]}<span>${t.h1[1]}</span></h1>
  <p class="lead">${t.lead}</p>
  <div class="chips">${t.chips.map((c, i) => `<div class="chip">${icon(CHIP_ICONS[i])}${c}</div>`).join("")}</div>
</div>
<div class="back"><div class="window dark"><img class="shot" src="${img("dark-en.png")}"></div></div>
<div class="front"><div class="window"><img class="shot" src="${img("inbox-en.png")}"></div></div>`;

// ---------- 2. Framed screenshot on a soft background ----------
const framed = (file, dark) => `
<style>
  body { width: 1000px; padding: 44px 50px 56px; background: ${dark
    ? "radial-gradient(700px 400px at 50% 0%, #1d2a44, transparent 70%), #0e1116"
    : "radial-gradient(700px 400px at 50% 0%, #e3ecfd, transparent 70%), #f4f7fc"}; }
</style>
<div class="window${dark ? " dark" : ""}"><img class="shot" src="${img(file)}"></div>`;

// ---------- 3. Language strip: the category tabs from each screenshot ----------
// The tabs row sits at y=110..160 in every screenshot, x=320..1782.
const LANGS = [["English", "inbox-en.png"], ["Azərbaycanca", "inbox-az.png"], ["Русский", "inbox-ru.png"], ["Türkçe", "inbox-tr.png"]];
const CROP = { x: 320, y: 110, w: SHOT_W - 320, h: 50 };
const languages = () => {
  const scale = 780 / CROP.w;
  return `
<style>
  body { width: 1000px; padding: 40px 50px 44px; background: radial-gradient(700px 400px at 50% 0%, #e3ecfd, transparent 70%), #f4f7fc; }
  .row { display: flex; align-items: center; gap: 0; margin-top: 14px; }
  .row:first-child { margin-top: 0; }
  .name { width: 120px; flex: none; font-size: 15px; font-weight: 700; color: #1f1f1f; }
  .crop { flex: none; width: ${CROP.w * scale}px; height: ${CROP.h * scale}px; overflow: hidden; position: relative; border-radius: 10px; background: #fff;
    box-shadow: 0 0 0 1px rgba(15, 23, 42, .10), 0 8px 22px rgba(15, 23, 42, .10); }
  .crop img { position: absolute; width: ${SHOT_W * scale}px; left: ${-CROP.x * scale}px; top: ${-CROP.y * scale}px; }
</style>
${LANGS.map(([name, file]) => `<div class="row"><div class="name">${name}</div><div class="crop"><img src="${img(file)}"></div></div>`).join("")}`;
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 2 });
  const shoot = async (html, out) => {
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${BASE}</style>${html}`);
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
    const box = await page.evaluate(() => { const r = document.body.getBoundingClientRect(); return { w: Math.ceil(r.width), h: Math.ceil(r.height) }; });
    await page.setViewportSize({ width: box.w, height: box.h });
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width: box.w, height: box.h } });
    console.log(path.relative(ROOT, out));
  };
  for (const [lang, text] of Object.entries(HERO_TEXT)) {
    await shoot(hero(text), path.join(ROOT, "docs", "images", lang === "en" ? "hero.png" : `hero-${lang}.png`));
  }
  await shoot(framed("inbox-en.png", false), path.join(SHOTS, "framed-light.png"));
  await shoot(framed("dark-en.png", true), path.join(SHOTS, "framed-dark.png"));
  await shoot(languages(), path.join(SHOTS, "languages.png"));
  await browser.close();
})();
