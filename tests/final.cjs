const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
(async () => {
  let b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1080, height: 640 } }),
      errors = new Set();
    p.setDefaultTimeout(9000);
    p.on("console", (m) => {
      if (m.type() === "error" || /INVALID_|WebGL: GL/.test(m.text()))
        errors.add(m.text().slice(0, 160));
    });
    p.on("pageerror", (e) => errors.add(e.message));
    const wait = (ms) => p.waitForTimeout(ms),
      l = (s) => p.locator(s);
    await p.goto((process.env.TEST_URL || "http://127.0.0.1:3001") + "/", {
      timeout: 60000,
    });
    await p.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
    await l(".flight.ready").waitFor({ timeout: 20000 });
    let i = 0;
    async function shot() {
      await wait(1200);
      await sharp(await p.screenshot())
        .resize(240)
        .png()
        .toFile("tests/q" + i++ + ".png");
    }
    for (let s of [0, 1.5, 3, 5, 8.5, 11.5, 14, 9.8]) {
      await p.evaluate((s) => scrollTo(0, innerHeight * s), s);
      await shot();
    }
    console.log("journey", Array.from(errors));
    await l(".relief").scrollIntoViewIfNeeded();
    await l(".live").first().waitFor();
    await shot();
    assert.equal(await l(".pin:visible").count(), 4);
    await l(".pin").nth(1).click();
    await wait(1400);
    console.log(await l("#map h2").innerText());
    await l(".overview").click();
    assert.equal(await l(".tour:visible").count(), 4);
    assert.deepEqual(await l(".tour:visible figcaption").allTextContents(), [
      "Day Trip",
      "1N / 2D",
      "1N / 2D",
      "2N / 3D",
    ]);
    await l(".more-tours").click();
    assert.equal(await l(".tour:visible").count(), 11);
    for (let a of await l(".tour-chat").all())
      assert((await a.getAttribute("href")).includes("918374832456"));
    await l(".tour summary").first().click();
    await l(".tour .suggestions li").first().waitFor();
    assert((await l(".benefit").count()) > 2);
    await l(".filters button").nth(2).click();
    await l(".print").first().click();
    await l(".viewer").waitFor();
    await l('[aria-label="Previous photo"]').click();
    await p.keyboard.press("Escape");
    await p.getByRole("button", { name: "Next review" }).click();
    await wait(850);
    await p.getByRole("button", { name: "Previous review" }).click();
    await l("#contact").scrollIntoViewIfNeeded();
    await l("#contact canvas").waitFor();
    await shot();
    assert.equal(
      await l("#contact .pill").first().getAttribute("href"),
      "#plan",
    );
    assert(await l('footer a[href*="918374832456"]').count());
    for (let [width, height] of [
      [320, 650],
      [390, 844],
      [740, 800],
      [844, 390],
      [1024, 740],
      [1366, 900],
    ]) {
      await p.setViewportSize({ width, height });
      await wait(800);
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
    }
    console.log("done", Array.from(errors));
    assert(!errors.size);
  } finally {
    await b.close();
  }
})();
