const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
const { audiences } = require("../app/choices.json");
(async () => {
  const b = await chromium.launch({
    channel: process.env.TEST_BROWSER || "chrome",
    args: ["--disable-gpu"],
  });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" }),
      questions = new Set(),
      titles = new Set(),
      errors = [];
    p.setDefaultTimeout(6000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    for (const [slug, offers] of Object.entries(audiences)) {
      await p.goto(
        (process.env.TEST_URL || "http://127.0.0.1:3186") + "/" + slug,
      );
      titles.add(await p.title());
      const m = p.locator("main.group-trips");
      const graph = await m
        .locator("script")
        .evaluate((el) => JSON.parse(el.textContent)["@graph"]);
      const faq = graph[2].mainEntity;
      assert.deepEqual(
        await m.locator("summary").allTextContents(),
        faq.map((q) => q.name),
      );
      assert.deepEqual(
        await m.locator("details p").allTextContents(),
        faq.map((q) => q.acceptedAnswer.text),
      );
      faq.forEach((q) => questions.add(q.name));
      assert.equal(await m.locator(".stay-related a").count(), 3);
      assert.equal(await m.locator("article").count(), offers.length);
      const unit = slug.includes("group")
        ? "group of 8+"
        : slug.includes("family")
          ? "family of 4–6"
          : "couple";
      const routes = [
        "araku-one-day-tour-package",
        "2-days-araku-tour-package",
        "araku-lambasingi-2-days-tour-package",
        "araku-lambasingi-3-days-tour-package",
        unit === "couple"
          ? "araku-lambasingi-4-days-tour-package"
          : "vizag-and-araku-3-days-tour-package",
        "vizag-araku-lambasingi-5-days-tour-package",
      ];
      for (const [i, o] of offers.entries()) {
        const card = m.locator("article").nth(i);
        assert.equal(await card.locator("h3").textContent(), o.name);
        assert.equal(
          await card.locator("strong").textContent(),
          "From ₹" + o.price.toLocaleString("en-IN") + " / " + unit,
        );
        assert.equal(
          graph[0].mainEntity.itemListElement[i].item.offers.price,
          o.price,
        );
        assert.equal(
          await card.locator("a").first().getAttribute("href"),
          "/" + routes[i],
        );
        const wa = new URL(await card.locator("a").last().getAttribute("href"));
        assert.equal(wa.origin + wa.pathname, "https://wa.me/918374832456");
        assert(wa.searchParams.get("text").includes(o.name));
      }
      for (const width of [1366, 810, 390, 320]) {
        await p.setViewportSize({ width, height: 844 });
        await m.locator("img").evaluateAll((images) =>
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
        if (slug.includes("family") && [1366, 390].includes(width)) {
          await p.evaluate(() => scrollTo(0, 0));
          await sharp(await p.screenshot())
            .resize(width > 800 ? 650 : 235)
            .toFile("tests/group-hero" + width + ".png");
          await m
            .locator("article")
            .first()
            .evaluate((el) => el.scrollIntoView());
          await sharp(await p.screenshot())
            .resize(width > 800 ? 650 : 235)
            .toFile("tests/group-card" + width + ".png");
        }
      }
      await m.locator("summary").last().click();
      assert(await m.locator("details[open] p").isVisible());
    }
    assert.equal(questions.size, 16);
    assert.equal(titles.size, 4);
    assert.deepEqual(errors, []);
    console.log(
      "4 pages at 4 widths, 16 distinct FAQs, 24 names, fares, units, itineraries and WhatsApp links passed",
    );
  } finally {
    await b.close();
  }
})();
