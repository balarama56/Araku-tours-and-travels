const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const base = "http://127.0.0.1:3001",
      url = base + "/araku-lambasingi-tour-packages",
      p = await b.newPage({ reducedMotion: "reduce" });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(url);
    assert.equal(
      await p.locator("h1").innerText(),
      "Araku Lambasingi Tour Packages",
    );
    await p.locator(".vz-hero img").evaluate((img) => img.decode());
    const cards = p.locator(".vz-card");
    assert.deepEqual(await cards.locator("h2").allTextContents(), [
      "Araku Lambasingi 2D/1N",
      "Araku Lambasingi 3D/2N",
      "Araku Lambasingi 4D/3N",
    ]);
    assert.deepEqual(await cards.locator(".vz-fare strong").allTextContents(), [
      "₹15,000",
      "₹22,500",
      "₹26,000",
    ]);
    assert(await cards.nth(1).locator("b").isVisible());
    for (const width of [1366, 390, 320, 890]) {
      await p.setViewportSize({ width, height: 840 });
      await p
        .locator("#packages")
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await cards.locator("img").evaluateAll((els) =>
        Promise.all(
          els.map((el) => {
            el.loading = "eager";
            return el.decode();
          }),
        ),
      );
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      if (width === 1366 || width === 320)
        await sharp(await p.screenshot())
          .resize(width === 1366 ? 600 : 200)
          .toFile("tests/qal" + width + ".png");
      if (width !== 1366 && width !== 390) continue;
      for (let i = 0; i < 3; i++) {
        const c = cards.nth(i),
          name = await c.locator("h2").innerText(),
          fare = await c.locator(".vz-fare").innerText();
        await c.locator("summary").click();
        const stay = await c.locator("details p").first().innerText();
        assert(stay.includes("1 night in Lambasingi"));
        if (i)
          assert(
            stay.includes(i === 1 ? "1 night in Araku" : "2 nights in Araku"),
          );
        assert(
          new URL(
            await c.locator(".tour-chat").getAttribute("href"),
          ).searchParams
            .get("text")
            .includes(name),
        );
        await c.locator(".tour-book").click();
        assert.equal(await p.locator("h1").innerText(), name);
        assert.equal(await p.locator(".vi-facts strong").innerText(), fare);
        assert(
          stay.includes(await p.locator(".vi-facts span").nth(1).innerText()),
        );
        assert.equal(await p.locator("#itinerary article").count(), i + 2);
        assert.equal(await p.locator(".vi-other").count(), 2);
        assert.equal(
          await p
            .locator(".vz-whatsapp")
            .evaluate((el) => getComputedStyle(el).position),
          "fixed",
        );
        assert(
          new URL(
            await p.locator(".vz-whatsapp").getAttribute("href"),
          ).searchParams
            .get("text")
            .includes(name),
        );
        await p.locator(".vz-back").click();
        await p.waitForURL(url + "#packages");
      }
    }
    assert.deepEqual(errors, []);
    console.log("All three packages passed");
  } finally {
    await b.close();
  }
})();
