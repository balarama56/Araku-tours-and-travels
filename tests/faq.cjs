const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
(async () => {
  const browser = await chromium.launch({
    channel: process.env.TEST_BROWSER || "chrome",
    args: ["--disable-gpu"],
  });
  try {
    const p = await browser.newPage({ reducedMotion: "reduce" }),
      errors = [];
    p.setDefaultTimeout(5500);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await p.goto((process.env.TEST_URL || "http://127.0.0.1:3186") + "/faqs");
    const m = p.locator("main.faq-page");
    const data = await m
      .locator("script")
      .evaluate((el) => JSON.parse(el.textContent)["@graph"]);
    const faqs = data.find((x) => x["@type"] === "FAQPage").mainEntity;
    assert.equal(new Set(faqs.map((q) => q.name)).size, 30);
    assert.deepEqual(
      await m.locator("summary").allTextContents(),
      faqs.map((q) => q.name),
    );
    assert.deepEqual(
      await m.locator("details p").allTextContents(),
      faqs.map((q) => q.acceptedAnswer.text),
    );
    assert.equal(await m.locator(".faq-topic").count(), 6);
    assert.match(
      await m.locator(".vz-whatsapp").getAttribute("href"),
      /^https:\/\/wa.me\/918374832456/,
    );
    const search = m.locator("input");
    for (const width of [1366, 810, 390, 320]) {
      await p.setViewportSize({ width, height: 844 });
      await p.evaluate(() => window.scrollTo(0, 0));
      await m.locator("img").evaluateAll((images) =>
        Promise.all(
          images.map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        ),
      );
      await m.locator('.vz-hero a[href="#answers"]').click();
      await p.waitForTimeout(200);
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      if ([390, 1366].includes(width))
        await sharp(await p.screenshot())
          .resize(width === 390 ? 240 : 680)
          .toFile("tests/faq" + width + ".png");
      await m.locator('.faq-shortcuts a[href="#cabs"]').click();
      await m.locator("#cabs summary").first().click();
      assert(await m.locator("#cabs details[open] p").isVisible());
      await m.locator("#cabs .faq-back").click();
      await search.fill("kakinada port");
      assert.equal(await m.locator("details").count(), 1);
      await search.fill("zzzzzz");
      assert.equal(await m.locator("details").count(), 0);
      await m.locator('button[aria-label="Clear search"]').click();
      assert.equal(await m.locator("details").count(), 30);
    }
    assert.deepEqual(errors, []);
    console.log(
      "FAQ checks passed: 30 questions, schema, images, links, search, accordion and four widths",
    );
  } finally {
    await browser.close();
  }
})();
