const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1366, height: 820 },
      reducedMotion: "reduce",
    });
    const base = process.env.TEST_URL || "http://127.0.0.1:3001";
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(base, { timeout: 60000 });
    const links = await p
      .locator(".tour")
      .evaluateAll((cards) =>
        cards.map((el) => [
          el.querySelector("h3 a").href,
          el.querySelector("h3").textContent,
          el.querySelector(".tour-rate").textContent,
        ]),
      );
    assert.equal(links.length, 11);
    for (const [url, name, price] of links) {
      if (url.endsWith("/vizag-tour-packages")) {
        await p.goto(url);
        assert.equal(await p.locator(".vz-card").count(), 3);
        continue;
      }
      await p.goto(url, { timeout: 60000 });
      assert.equal(await p.locator("h1").textContent(), name);
      assert.equal(await p.locator(".detail-price").textContent(), price);
      assert.equal(await p.locator(".tour:visible").count(), 3);
      assert(!(await p.locator(".tour h3").allTextContents()).includes(name));
      const a = p.locator(".detail-book a");
      assert(
        new URL(await a.getAttribute("href")).searchParams
          .get("text")
          .includes(name),
      );
      await p.locator(".detail-photo img").evaluate((img) => img.decode());
      for (const width of [1366, 390, 320]) {
        await p.setViewportSize({ width, height: 820 });
        await p.evaluate(() => scrollTo(0, 0));
        if (name === "Vizag and Araku Tour")
          await sharp(await p.screenshot())
            .resize(width === 1366 ? 710 : 240)
            .toFile("tests/qdetail" + width + ".png");
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
          name,
        );
        await p
          .locator("#packages")
          .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
        assert(
          await a.evaluate((el) => {
            const r = el.getBoundingClientRect();
            return (
              r.top >= 0 &&
              r.bottom <= innerHeight &&
              document
                .elementFromPoint(r.x + r.width / 2, r.y + 10)
                ?.closest("a") === el
            );
          }),
          name,
        );
      }
    }
    console.log("Verified", links.length, "packages. Errors", errors);
    assert.equal(errors.length, 0);
  } finally {
    await b.close();
  }
})();
