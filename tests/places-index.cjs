const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
(async () => {
  const browser = await chromium.launch({
    channel: process.env.TEST_BROWSER || "chrome",
    args: ["--disable-gpu"],
  });
  try {
    const base = process.env.TEST_URL || "http://127.0.0.1:3186";
    const p = await browser.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(6000);
    await p.goto(base + "/");
    await p.locator('button[aria-controls="places-menu"]').click();
    await p.locator("#places-menu .pm-all").click();
    await p.waitForURL(base + "/places-to-visit");
    const cards = p.locator(".guide-tile");
    const urls = await cards.evaluateAll((a) => a.map((l) => l.pathname));
    assert.equal(new Set(urls).size, 11);
    const graph = await p
      .locator('main script[type="application/ld+json"]')
      .evaluate((el) => JSON.parse(el.textContent)["@graph"]);
    assert.deepEqual(
      graph[0].mainEntity.itemListElement.map(
        (x) => new URL(x.item.url).pathname,
      ),
      urls,
    );
    assert.equal(graph[2].mainEntity.length, 4);
    await p.evaluate(() => document.fonts.ready);
    for (const width of [1366, 810, 390, 320]) {
      await p.setViewportSize({ width, height: 844 });
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.locator("main img").evaluateAll((images) =>
        Promise.all(
          images.map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        ),
      );
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      await p.locator('.vz-hero a[href="#guides"]').click();
      await p.waitForTimeout(200);
      await sharp(await p.screenshot())
        .resize(width > 800 ? 640 : 210)
        .toFile("tests/places-index" + width + ".png");
    }
    await p.locator("#questions summary").last().click();
    await cards.last().click();
    await p.waitForURL(base + urls.at(-1));
    await p.locator('.stay-links a[href="/places-to-visit"]').click();
    await p.waitForURL(base + "/places-to-visit");
    assert.equal(
      await p.locator('footer a[href="/places-to-visit"]').count(),
      1,
    );
    console.log(
      "Places directory passed at four widths, 11 cards, schema, photos and navigation",
    );
  } finally {
    await browser.close();
  }
})();
