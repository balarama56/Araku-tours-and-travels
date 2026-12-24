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
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
      viewport: { width: 390, height: 844 },
    });
    const errors = new Set(),
      imgs = new Set();
    p.on("pageerror", (e) => errors.add(e.message));
    p.on("console", (m) => {
      if (m.type() === "error" || /INVALID_|WebGL: GL/.test(m.text()))
        errors.add(m.text().slice(0, 240));
    });
    p.on("request", (r) => {
      if (r.resourceType() === "image") imgs.add(new URL(r.url()).pathname);
    });
    await p.goto(process.env.TEST_URL || "http://127.0.0.1:3001/", {
      timeout: 90000,
    });
    await p.waitForSelector(".flight.ready", { timeout: 40000 });
    console.log(
      "hero",
      [...imgs].filter((x) => x.includes("hero")),
    );
    assert(!imgs.has("/hero.webp"));
    let i = 0;
    async function check(s) {
      await p.evaluate(
        (s) =>
          scrollTo({
            top: s * document.querySelector(".stage").clientHeight,
            behavior: "instant",
          }),
        s,
      );
      await p.waitForTimeout(1050);
      const snap = await p.screenshot({ scale: "css" });
      await sharp(snap)
        .resize({ height: 260 })
        .toFile("tests/qm" + i++ + ".png");
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        p.viewportSize().width,
      );
    }
    for (const s of [0, 1.3, 2.8, 4.25, 6.2, 9.5, 10.9, 12.3, 14.6])
      await check(s);
    await p.setViewportSize({ width: 844, height: 390 });
    await p.waitForTimeout(550);
    await check(6.3);
    await p.setViewportSize({ width: 320, height: 568 });
    await p.waitForTimeout(550);
    await check(14.6);
    console.log("errors", [...errors]);
    assert.equal(errors.size, 0);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForSelector("#home:not(.flight)");
  } finally {
    await b.close();
  }
})();
