const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
const base = process.env.TEST_URL || "http://127.0.0.1:3186";
const pages = [
  "borra-caves-tour",
  "chaparai-waterfalls",
  "pets-and-wings-araku-valley",
  "katiki-waterfalls",
  "tribal-museum-araku",
  "padmapuram-gardens",
  "araku-pinery",
  "araku-coffee-museum",
  "coffee-plantation-tour",
  "kailasagiri",
  "rk-beach",
];
(async () => {
  const browser = await chromium.launch({
    channel: process.env.TEST_BROWSER || "chrome",
    args: ["--disable-gpu"],
  });
  try {
    const p = await browser.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(5000);
    const errors = [],
      questions = new Set(),
      titles = new Set();
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    for (const slug of pages) {
      const response = await p.goto(base + "/" + slug, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(response.status(), 200, slug);
      titles.add(await p.title());
      const main = p.locator("main.stay");
      assert.equal(await main.locator("h1").count(), 1, slug);
      const data = JSON.parse(
        await main.locator('script[type="application/ld+json"]').textContent(),
      )["@graph"];
      const faq = data.find((o) => o["@type"] === "FAQPage").mainEntity;
      assert.equal(faq.length, 4);
      assert.deepEqual(
        await main.locator("summary").allTextContents(),
        faq.map((f) => f.name),
      );
      assert.deepEqual(
        await main.locator("details p").allTextContents(),
        faq.map((f) => f.acceptedAnswer.text),
      );
      for (const q of faq) questions.add(q.name);
      assert.equal(await main.locator(".stay-grid article").count(), 3);
      assert.equal(await main.locator(".poi-link").count(), 3);
      assert.equal(
        await main.locator(".pill.glass").getAttribute("href"),
        await main.locator(".poi-tour a").first().getAttribute("href"),
      );
      assert.equal(
        data
          .find((o) => o["@type"] === "TouristAttraction")
          .image.split("/")
          .pop(),
        slug + ".webp",
      );
      assert.match(
        await main.locator(".vz-whatsapp").getAttribute("href"),
        /^https:\/\/wa.me\/918374832456/,
      );
      for (const width of [1366, 390, 320]) {
        await p.setViewportSize({ width, height: 844 });
        await main
          .locator("img")
          .evaluateAll((imgs) => Promise.all(imgs.map((img) => {
            img.loading = "eager";
            return img.decode();
          })));
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
          slug + " " + width,
        );
        if (
          width !== 320 &&
          ["borra-caves-tour", "coffee-plantation-tour", "rk-beach"].includes(
            slug,
          )
        )
          await sharp(await p.screenshot())
            .resize(width === 390 ? 240 : 650)
            .toFile("tests/" + slug + width + ".png");
      }
      await main.locator("summary").first().click();
      assert(await main.locator("details[open] p").isVisible());
    }
    assert.equal(questions.size, 44);
    assert.equal(titles.size, pages.length);
    assert.deepEqual(errors, []);
    console.log(
      pages.length,
      "pages at 3 widths,",
      questions.size,
      "unique questions and matching schema passed",
    );
  } finally {
    await browser.close();
  }
})();
