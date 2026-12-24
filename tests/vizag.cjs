const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    const base = process.env.TEST_URL || "http://127.0.0.1:3001";
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(base + "/vizag-city-tour", { timeout: 65000 });
    assert.equal(p.url(), base + "/vizag-tour-packages");
    assert.equal(await p.locator("h1").innerText(), "Vizag Tour Packages");
    assert(!(await p.locator("main").innerText()).match(/itinerary|araku/i));
    assert.equal(await p.locator("main article").count(), 3);
    assert.deepEqual(
      await p.locator(".vz-content .vz-fare").allTextContents(),
      ["6,000", "9,000", "14,000"].map(
        (f) => "Starting from ₹" + f + "/couple",
      ),
    );
    for (const width of [1366, 390, 320, 890]) {
      await p.setViewportSize({ width, height: 855 });
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(400);
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      await p.locator("#packages").evaluate(el=>el.scrollIntoView({behavior:"instant"}));
      await sharp(await p.screenshot())
        .resize(width > 800 ? 700 : 240)
        .toFile("tests/qvz" + width + ".png");
      for (let i = 0; i < 3; i++) {
        const c = p.locator(".vz-card").nth(i);
        assert.equal(await c.locator(".tour-services li").count(),i===0?2:3);
        await c.locator("summary").click();
        assert(await c.locator("details p").first().isVisible());
        await c.locator("summary").click();
        const name = await c.locator("h2").innerText();
        const fare = await c.locator(".vz-fare").innerText();
        const a = c.locator(".vz-buttons a").last();
        assert(
          new URL(await a.getAttribute("href")).searchParams
            .get("text")
            .includes(name),
        );
        await c
          .getByRole("link", { name: "View full package" })
          .click({ timeout: 6000 });
        const slug = ["one-day", "2-days", "3-days"][i];
        assert.equal(p.url(), base + "/vizag-" + slug + "-tour-package");
        assert.equal(await p.locator("h1").innerText(), name);
        assert.equal(await p.locator(".vi-facts strong").innerText(), fare);
        assert.equal(await p.locator("#itinerary article").count(), i + 1);
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
        );
        if (i === 2 && [1366, 390].includes(width)) {
          await p.locator(".vz-hero img").evaluate((img) => img.decode());
          await sharp(await p.screenshot())
            .resize(width === 1366 ? 720 : 240)
            .toFile("tests/qit" + width + ".png");
        }
        const wa = p.locator(".vz-whatsapp");
        assert(
          new URL(await wa.getAttribute("href")).searchParams
            .get("text")
            .includes(name),
        );
        await p.evaluate(() =>
          window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "instant",
          }),
        );
        assert(
          await wa.evaluate(
            (el) =>
              getComputedStyle(el).position === "fixed" &&
              el.getBoundingClientRect().bottom <= innerHeight,
          ),
        );
        await p.locator(".vz-back").click();
        await p.waitForURL("**/vizag-tour-packages#packages");
      }
    }
    console.log("Vizag cards passed", errors);
    assert.equal(errors.length, 0);
  } finally {
    await b.close();
  }
})();
