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
    await p.locator('button[aria-controls="services-menu"]').click();
    await p.locator("#services-menu .pm-all").click();
    await p.waitForURL(base + "/services");
    const cards = p.locator(".guide-tile");
    const urls = await cards.evaluateAll((a) => a.map((l) => l.pathname));
    assert.deepEqual(urls.slice().sort(),[
      "/bus-travels-in-vizag",
      "/cab-service-in-vizag",
      "/cab-services-in-kakinada",
      "/travel-desk",
    ]);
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
        .toFile("tests/services-index" + width + ".png");
    }
    await p.locator("#questions summary").last().click();
    await cards.last().click();
    await p.waitForURL(base + urls.at(-1));
    await p.locator('.stay-links a[href="/services"]').click();
    await p.waitForURL(base + "/services");
    assert.equal(
      await p.locator('footer a[href="/services"]').count(),
      1,
    );
    console.log(
      "Services directory passed at four widths, 4 cards, schema, photos and navigation",
    );
  } finally {
    await browser.close();
  }
})();
