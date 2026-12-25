const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
const base = process.env.TEST_URL || "http://127.0.0.1:3186";
const hotels = require("../app/choices.json").hotels;
const pages = [
  "travel-desk",
  "hotel-booking",
  ...Object.keys(hotels),
  "apple-resorts-araku",
  "hotel-rajadhani-grand-araku",
  "cab-service-in-vizag",
  "cab-services-in-kakinada",
  "bus-travels-in-vizag",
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
      const directory = slug === "hotel-booking";
      const main = p.locator(
        directory ? "main.destination-index" : "main.stay",
      );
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
      const options = main.locator(
        directory ? ".guide-tile" : ".stay-grid > *",
      );
      if (directory) {
        const paths = await options.evaluateAll((links) =>
          links.map((a) => a.pathname),
        );
        assert.deepEqual(
          paths.slice().sort(),
          [
            "/apple-resorts-araku",
            "/hotel-rajadhani-grand-araku",
            ...Object.keys(hotels).map((s) => "/" + s),
          ].sort(),
        );
        assert.deepEqual(
          paths,
          data[0].mainEntity.itemListElement.map(
            (x) => new URL(x.item.url).pathname,
          ),
        );
        for (const [key, rates] of Object.entries(hotels)) {
          const label = await options
            .nth(paths.indexOf("/" + key))
            .locator(".guide-photo span")
            .textContent();
          assert(
            label.includes(
              Math.min(...rates.map((r) => r.price)).toLocaleString("en-IN"),
            ),
          );
        }
      }
      assert.equal(
        await options.count(),
        (directory
          ? data[0].mainEntity
          : data.find((o) => o["@type"] === "ItemList")
        ).numberOfItems,
      );
      for (const [i, item] of (hotels[slug] || []).entries()) {
        const text = await options.nth(i).innerText();
        assert(
          text.includes(item.name) &&
            text.includes(item.price.toLocaleString("en-IN")),
          item.name,
        );
        assert(
          (await options.nth(i).locator("p").textContent()).length > 10,
          item.name,
        );
      }
      assert.match(
        await main.locator(".vz-whatsapp").getAttribute("href"),
        /^https:\/\/wa.me\/918374832456/,
      );
      for (const width of [1366, 390, 320]) {
        await p.setViewportSize({ width, height: 844 });
        await main.locator("img").evaluateAll((imgs) =>
          Promise.all(
            imgs.map((img) => {
              img.loading = "eager";
              return img.decode();
            }),
          ),
        );
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
          slug + " " + width,
        );
        if (
          width !== 320 &&
          [
            "cab-services-in-kakinada",
            "bus-travels-in-vizag",
            "araku-hotels",
            "hotel-booking",
            "hotel-rajadhani-grand-araku",
          ].includes(slug)
        )
          await sharp(await p.screenshot())
            .resize(width === 390 ? 240 : 650)
            .toFile("tests/" + slug + width + ".png");
      }
      await main.locator("summary").last().click();
      assert(await main.locator("details").last().locator("p").isVisible());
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
