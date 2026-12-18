// Crawls the running site (default http://localhost:3111) using sitemap.xml and checks core on-page SEO.
const base = process.argv[2] || "http://localhost:3111";
const banned = /\b(amazon|walmart|ebay|etsy|temu|shein|aliexpress|best buy|target\.com|paypal|google|apple)\b/i;
const get = async (p) => { const r = await fetch(base + p, { redirect: "manual" }); return { status: r.status, text: await r.text() }; };
const attr = (html, re) => (html.match(re) || [])[1]?.trim();

const sm = await get("/sitemap.xml");
const urls = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const titles = new Map(), descs = new Map();
let problems = 0, warnings = 0;
const bad = (u, m) => { problems++; console.log(`  ✗ ${u}: ${m}`); };
const warn = (u, m) => { warnings++; console.log(`  ! ${u}: ${m}`); };

for (const u of urls) {
  const { status, text: h } = await get(u === "/" ? "/" : u);
  if (status !== 200) { bad(u, `status ${status}`); continue; }
  const title = attr(h, /<title>([^<]*)<\/title>/);
  const desc = attr(h, /<meta name="description" content="([^"]*)"/);
  const canon = attr(h, /<link rel="canonical" href="([^"]*)"/);
  const h1s = (h.match(/<h1[\s>]/g) || []).length;
  if (!title) bad(u, "missing title"); else { if (title.length > 65) warn(u, `title ${title.length} chars`); (titles.get(title) ?? titles.set(title, []).get(title)).push(u); }
  if (!desc) bad(u, "missing description"); else { if (desc.length < 70 || desc.length > 165) warn(u, `description ${desc.length} chars`); (descs.get(desc) ?? descs.set(desc, []).get(desc)).push(u); }
  const want = "https://shoppinghelpdesk.online" + (u === "/" ? "" : u);
  if (canon !== want && canon !== want + "/") bad(u, `canonical ${canon} != ${want}`);
  if (h1s !== 1) bad(u, `${h1s} h1 tags`);
  for (const t of ["og:title", "og:description", "og:url", "og:image", "twitter:card", "twitter:image"]) if (!h.includes(`"${t}"`)) bad(u, `missing ${t}`);
  if (!/<html[^>]*lang="en/.test(h)) bad(u, "missing html lang");
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { bad(u, "invalid JSON-LD"); } }
  if (!h.includes("application/ld+json")) warn(u, "no JSON-LD");
  const visible = h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
  const b = visible.match(banned); if (b) bad(u, `third-party name in content: ${b[0]}`);
  const imgNoAlt = (h.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length; if (imgNoAlt) bad(u, `${imgNoAlt} img without alt`);
}
for (const [t, us] of titles) if (us.length > 1) bad(us.join(","), `duplicate title "${t}"`);
for (const [d, us] of descs) if (us.length > 1) bad(us.join(","), `duplicate description`);
const robots = await get("/robots.txt"); if (!/Sitemap:/i.test(robots.text)) bad("/robots.txt", "no sitemap line");
const nf = await get("/definitely-missing"); if (nf.status !== 404) bad("/404", `status ${nf.status}`);
for (const p of ["/manifest.webmanifest", "/og-image.png", "/icon.svg", "/apple-touch-icon.png"]) { const r = await get(p); if (r.status !== 200) bad(p, `status ${r.status}`); }
console.log(`\nChecked ${urls.length} URLs. Problems: ${problems}. Warnings: ${warnings}.`);
process.exit(problems ? 1 : 0);
