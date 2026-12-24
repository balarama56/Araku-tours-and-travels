const assert = require("node:assert/strict"),
  base = process.env.TEST_URL || "http://127.0.0.1:3001";
async function get(path) {
  let r = await fetch(base + path);
  assert.equal(r.status, 200, path);
  return r.text();
}
(async () => {
  const urls = [
    ...(await get("/sitemap.xml")).matchAll(/<loc>(.*?)<\/loc>/g),
  ].map((m) => new URL(m[1]).pathname);
  let titles = new Set(),
    desc = new Set(),
    links = new Set(),
    n = 0;
  for (const u of urls) {
    const h = await get(u);
    assert.equal((h.match(/<h1\b/g) || []).length, 1, u);
    titles.add(h.match(/<title>(.*?)<\/title>/)[1]);
    desc.add(h.match(/name="description" content="([^"]+)"/)[1]);
    assert(h.includes('rel="canonical"'), u);
    for (let m of h.matchAll(
      /<script type="application\/ld\+json">(.*?)<\/script>/gs,
    )) {
      JSON.parse(m[1]);
      n++;
    }
    for (let m of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g))
      if (!m[1].startsWith("/_next/")) links.add(m[1]);
  }
  for (let u of [...links, "/robots.txt", "/contact.vcf"])
    if (!urls.includes(u)) await get(u);
  console.log(urls.length, titles.size, desc.size, n, links.size);
  assert.equal(titles.size, urls.length);
  assert.equal(desc.size, urls.length);
})();
