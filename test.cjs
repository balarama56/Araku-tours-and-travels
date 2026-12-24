const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    let p = await browser.newPage({ viewport: { width: 1366, height: 820 } });
    p.on("pageerror", (e) => console.log(e.message.slice(0, 250)));
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 200));
    });
    await p.goto(process.argv[2] || "http://127.0.0.1:3000", {
      timeout: 90000,
    });
    await p.waitForTimeout(2300);
    console.log(
      await p
        .locator("body")
        .innerText()
        .then((x) => x.slice(0, 140)),
      await p.locator("#home").getAttribute("class", { timeout: 2000 }),
    );
    await require("sharp")(await p.screenshot())
      .resize(820)
      .png()
      .toFile("sources/test.png");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.reload();
    await p.waitForTimeout(900);
    console.log(await p.evaluate(() => document.body.scrollWidth));
    await require("sharp")(await p.screenshot())
      .resize(280)
      .png()
      .toFile("sources/mobile.png");
  } finally {
    await browser.close();
  }
})();
