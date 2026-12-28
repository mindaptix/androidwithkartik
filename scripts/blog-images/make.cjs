/**
 * Draws the cover and diagram for blog posts.
 *   node scripts/blog-images/make.cjs [slug ...]     (no slug = all)
 * Reads posts.json, writes public/blog/<slug>/cover.jpg (1200x630) and diagram.jpg.
 * Needs Playwright and network access for the fonts.
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const posts = JSON.parse(fs.readFileSync(path.join(__dirname, "posts.json"), "utf8"));
const out = path.join(__dirname, "../../public/blog");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const PALETTE = ["#4285F4", "#EA4335", "#F9AB00", "#34A853", "#9b5cf6"];

const css = `*{box-sizing:border-box;margin:0}body{font-family:Inter;color:#0f172a}
.mono{font-family:"JetBrains Mono"}.disp{font-family:"Space Grotesk";font-weight:700;letter-spacing:-.02em}
#c{width:1200px;height:630px;position:relative;overflow:hidden;color:#fff;padding:60px 64px;
 background:radial-gradient(circle at 88% 45%,var(--c) -40%,transparent 55%),linear-gradient(160deg,#0b1026,#1b1a46 60%,#33244a)}
.tag{display:inline-block;background:var(--c);color:#fff;font-weight:700;font-size:22px;padding:8px 18px;border-radius:99px}
.left{width:560px;height:100%;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
.left h1{line-height:1.06}.site{font-size:24px;font-weight:600;color:#cbd5e1}
.right{position:absolute;right:64px;top:0;bottom:0;width:460px;display:flex;align-items:center;justify-content:center}
.box{border:3px solid #0f172a;box-shadow:8px 8px 0 #0f172a;border-radius:24px;background:#fff;color:#0f172a}
.phone{width:310px;height:520px;border-radius:44px;border:10px solid #0f172a;background:#f8fafc;color:#0f172a;padding:26px 18px;rotate:3deg;box-shadow:0 30px 60px #0007}
.row{display:flex;justify-content:space-between;align-items:center;background:#fff;border:2px solid #e2e8f0;border-radius:16px;padding:16px 12px;margin-top:12px;font-weight:600;font-size:16px;white-space:nowrap}
.chip{font-size:13px;font-weight:700;padding:4px 9px;border-radius:99px;background:color-mix(in srgb,var(--c) 18%,#fff)}
.code{width:500px;margin-left:-40px;overflow:hidden;rotate:-2deg}.bar{background:#e2e8f0;padding:14px 20px;font-size:16px;font-weight:600}
.code pre{background:#0f172a;color:#e2e8f0;padding:26px 24px;font-size:20px;line-height:1.65;white-space:pre}
.layer{width:400px;padding:24px;font-size:25px;text-align:center;margin-top:-6px}
#d{width:1200px;background:#fff8e7;padding:52px 56px 60px}#d h1{font-size:42px;margin-bottom:34px}
.f{display:flex;gap:14px;align-items:stretch}.f .box{flex:1;min-width:0;padding:24px 18px;border-top:14px solid var(--k)}
.f h2{font-size:23px;overflow-wrap:anywhere}.f p,.s p{font-size:20px;line-height:1.35;color:#475569;margin-top:8px}.ar{align-self:center;font-size:34px;font-weight:700}
.s{display:flex;align-items:center;gap:24px;padding:18px 24px;margin-top:16px}.s b{width:52px;height:52px;border-radius:50%;background:var(--k);color:#fff;display:grid;place-items:center;font-size:24px;flex:none}
.s h2{font-size:26px;width:330px;flex:none}.s p{margin:0;font-size:23px}
.g{display:flex;gap:28px}.g .box{flex:1;min-width:0;overflow:hidden}.g h2{background:var(--k);color:#fff;padding:18px 22px;font-size:28px}.g li{font-size:23px;line-height:1.35;margin:14px 20px 14px 40px}.g ul{padding:8px 0}
.credit{margin-top:30px;font-size:18px;font-weight:600;color:#64748b}`;

const GLASSES = `<svg width="450" viewBox="0 0 450 200" fill="none" stroke="#0f172a" stroke-width="16"><rect x="16" y="45" width="180" height="125" rx="44" fill="#ffffff44" stroke="#fff"/><rect x="254" y="45" width="180" height="125" rx="44" fill="#ffffff44" stroke="#fff"/><path d="M196 88q29-26 58 0" stroke="#fff"/><circle cx="42" cy="62" r="11" fill="#3DDC84" stroke="none"/><circle cx="408" cy="62" r="11" fill="#fff" stroke="none"/><path d="M70 130l50-50M310 130l50-50" stroke="#ffffff77" stroke-width="8"/></svg>`;
function art(a) {
  if (a.type === "phone")
    return `<div class="phone"><p class="disp" style="font-size:25px">${esc(a.title)}</p>${a.rows.map(([t, s]) => `<div class="row"><span>${esc(t)}</span><span class="chip">${esc(s)}</span></div>`).join("")}</div>`;
  if (a.type === "code")
    return `<div class="box code"><p class="bar mono">${esc(a.file)}</p><pre class="mono">${a.lines.map(esc).join("\n")}</pre></div>`;
  if (a.type === "stack")
    return `<div>${a.layers.map((l, i) => `<div class="box layer disp" style="translate:${i * 14 - 20}px;background:${PALETTE[i]};color:#fff">${esc(l)}</div>`).join("")}</div>`;
  if (a.type === "glasses") return GLASSES;
  return `<div class="phone" style="background:linear-gradient(#7dd3fc,#fde68a 60%,#65a30d 61%);position:relative"><p class="mono" style="background:#0f172a;color:#fff;border-radius:99px;padding:6px 14px;display:inline-block;font-size:17px">● REC 00:12</p><div style="position:absolute;bottom:28px;left:105px;width:80px;height:80px;border:6px solid #fff;border-radius:50%;padding:10px"><div style="background:#EA4335;border-radius:50%;height:100%"></div></div></div>`;
}
function cover(p) {
  const size = p.cover.length > 38 ? 54 : 64;
  return `<div id="c" style="--c:${p.color}"><div class="left"><span class="tag">${esc(p.tag)}</span><h1 class="disp" style="font-size:${size}px">${esc(p.cover)}</h1><p class="site">AndroidWithKartik.com</p></div><div class="right">${art(p.art)}</div></div>`;
}
function diagram(d) {
  let body;
  if (d.type === "flow")
    body = `<div class="f">${d.items.map(([h, t], i) => `${i ? '<span class="ar">→</span>' : ""}<div class="box" style="--k:${PALETTE[i]}"><h2 class="disp">${esc(h)}</h2><p>${esc(t)}</p></div>`).join("")}</div>`;
  else if (d.type === "steps")
    body = d.items.map(([h, t], i) => `<div class="box s" style="--k:${PALETTE[i]}"><b>${i + 1}</b><h2 class="disp">${esc(h)}</h2><p>${esc(t)}</p></div>`).join("");
  else
    body = `<div class="g">${d.cols.map(([h, l], i) => `<div class="box" style="--k:${PALETTE[i]}"><h2 class="disp">${esc(h)}</h2><ul>${l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>`;
  return `<div id="d"><h1 class="disp">${esc(d.title)}</h1>${body}<p class="credit">AndroidWithKartik.com</p></div>`;
}

(async () => {
  const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(posts);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  for (const slug of slugs) {
    const p = posts[slug];
    if (!p) throw new Error(`No entry in posts.json for ${slug}`);
    const dir = path.join(out, slug);
    fs.mkdirSync(dir, { recursive: true });
    await page.setContent(
      `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500;600&display=block"><style>${css}</style>${cover(p)}${diagram(p.diagram)}`,
      { waitUntil: "load" },
    );
    await page.evaluate(() => document.fonts.ready);
    if (!(await page.evaluate(() => document.fonts.check('700 20px "Space Grotesk"')))) throw new Error("Fonts did not load");
    const clipped = await page.evaluate(() =>
      [...document.querySelectorAll(".row,.code pre,.f .box,.g .box,.s,.layer,.left")].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).map((e) => e.textContent.slice(0, 60)),
    );
    if (clipped.length) console.warn(`${slug}: text does not fit:`, clipped);
    await page.locator("#c").screenshot({ path: path.join(dir, "cover.jpg"), type: "jpeg", quality: 86 });
    await page.locator("#d").screenshot({ path: path.join(dir, "diagram.jpg"), type: "jpeg", quality: 88 });
  }
  await browser.close();
  console.log(`Drew ${slugs.length} post(s)`);
})();
