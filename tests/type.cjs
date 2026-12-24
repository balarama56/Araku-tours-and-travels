const { chromium } = require("playwright"),
  sharp = require("sharp"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1366, 390, 320]) {
      const p = await b.newPage({
        viewport: { width, height: width === 1366 ? 820 : 812 },
        reducedMotion: "reduce",
      });
      await p.goto(process.env.TEST_URL || "http://127.0.0.1:3001/", {
        timeout: 60000,
      });
      await p.waitForTimeout(900);
      await p.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
      const shot = async (k) =>
        sharp(await p.screenshot())
          .resize(width > 500 ? 620 : 200)
          .toFile("tests/qtype" + width + k + ".png");
      await shot(0);
      await p.locator("#packages").evaluate((el) => el.scrollIntoView());
      await p
        .locator(".tour:visible img")
        .evaluateAll((images) =>
          Promise.all(images.map((image) => image.decode())),
        );
      await shot(1);
      const cards = p.locator(".tour:visible");
      console.log(
        width,
        await cards.locator("figcaption").allTextContents(),
        await p.evaluate(() => document.documentElement.scrollWidth),
      );
      assert.equal(await cards.count(), 4);
      await p.locator(".more-tours").click({ timeout: 5000 });
      assert.equal(await cards.count(), 11);
      await cards.locator("img").evaluateAll((images) =>
        Promise.all(
          images.map((image) => {
            image.loading = "eager";
            return image.decode();
          }),
        ),
      );
      const services = await cards.evaluateAll((items) =>
        items.map((card) =>
          [...card.querySelectorAll(".tour-services li")].map(
            (el) => el.textContent,
          ),
        ),
      );
      assert.deepEqual(services[0], ["Cab", "Sightseeing"]);
      assert.deepEqual(services[2], ["Cottage", "Cab", "Meals", "Sightseeing"]);
      assert.equal(services.filter((row) => row.includes("Meals")).length, 1);
      assert.equal(services.filter((row) => row.length === 0).length, 3);
      assert(
        await cards.evaluateAll((items) =>
          items.every((el) => el.scrollWidth <= el.clientWidth + 1),
        ),
      );
      await cards.nth(2).locator("summary").click();
      assert(await cards.nth(2).locator(".suggestions").isVisible());
      await p.locator(".more-tours").click();
      assert.equal(await cards.count(), 4);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
