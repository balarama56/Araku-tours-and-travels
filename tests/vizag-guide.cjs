const { chromium } = require("playwright"),
  sharp = require("sharp"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    channel: process.env.TEST_BROWSER || "chrome",
    args: ["--disable-gpu"],
  });
  try {
    const base = process.env.TEST_URL || "http://127.0.0.1:3001";
    const lambasingi = process.argv.includes("--lambasingi");
    const forest = process.argv.includes("--forest");
    const vanjangi = process.argv.includes("--vanjangi");
    const catalogue = process.argv.includes("--catalogue");
    const valley = process.argv.includes("--valley"),
      count = catalogue ? 34 : vanjangi ? 4 : lambasingi ? 6 : valley ? 5 : 3;
    const araku = process.argv.includes("--araku");
    const sunrise = process.argv.includes("--sunrise");
    const p = await b.newPage({ javaScriptEnabled: false });
    for (const width of [390, 320, 890, 1366]) {
      await p.setViewportSize({ width, height: 880 });
      await p.goto(
        base +
          (catalogue ? "/tour-packages" : vanjangi ? "/vanjangi-tour-packages" : forest ? "/maredumilli-tour-packages" : lambasingi ? "/lambasingi-tour-packages" : sunrise ? "/araku-lambasingi-tour-packages" : araku
            ? "/araku-tour-packages"
            : valley
              ? "/vizag-araku-tour-packages"
              : "/vizag-tour-packages"),
      );
      await p.evaluate(() => document.fonts.ready);
      assert.equal(await p.locator("h1").count(), 1);
      assert.equal(await p.locator(".vg details").count(), 6);
      assert.equal(await p.locator(".vg-stop a").count(), catalogue ? 7 : count);
      assert.equal(await p.locator(".vz-card").count(), count);
      const hrefs = (selector) =>
        p
          .locator(selector)
          .evaluateAll((links) => links.map((a) => a.pathname));
      if (catalogue) assert.deepEqual(await hrefs(".vg-stop a"),["vizag","araku","vizag-araku","araku-lambasingi","lambasingi","vanjangi","maredumilli"].map(route=>"/"+route+"-tour-packages"));
      else assert.deepEqual(
        await hrefs(".vg-stop a"),
        await hrefs(".vz-card .tour-book"),
      );
      const graph = await p
        .locator('main script[type="application/ld+json"]')
        .evaluateAll((s) => s.map((e) => JSON.parse(e.textContent)));
      assert.equal(graph[0]["@id"], graph[1].mainEntity["@id"]);
      assert.equal(graph[0].numberOfItems, count);
      assert.equal(graph[1].name, await p.locator("h1").innerText());
      if(catalogue){
        assert.equal(graph[1].breadcrumb.itemListElement.length,2)
        assert.deepEqual(graph[0].itemListElement.map(o=>new URL(o.url).pathname),await hrefs(".vz-card .tour-book"))
      }
      if (araku || sunrise || lambasingi || forest || vanjangi) {
        if (vanjangi) assert.deepEqual(graph[1].about.map(place=>place.name),["Vanjangi","Araku Valley","Lambasingi","Visakhapatnam"]);
        else if (forest) assert.deepEqual(graph[1].about.map(place=>place.name),["Maredumilli","Rajahmundry","Lambasingi","Araku Valley","Visakhapatnam"]);
        else if (lambasingi) assert.deepEqual(graph[1].about.map(place=>place.name),["Lambasingi","Araku Valley","Visakhapatnam"]);
        else if (sunrise) assert.deepEqual(graph[1].about.map(place=>place.name),["Araku Valley","Lambasingi"]);
        else assert.equal(graph[1].about.name, "Araku Valley");
        const answer = await p.locator(".vg details p").first().textContent();
        for (const price of await p
          .locator(".vz-fare strong")
          .allTextContents())
          assert(answer.includes(price));
      }
      assert.equal(
        await p.locator("link[rel=canonical]").getAttribute("href"),
        graph[1].url,
      );
      if (width === 1366) console.log(graph[1].url);
      for (let s of ["places", "inclusions", "questions"]) {
        await p.locator('.vg-links a[href="#' + s + '"]').click();
        await p.waitForTimeout(600);
        await p.evaluate(
          (s) =>
            document.getElementById(s).scrollIntoView({ behavior: "instant" }),
          s,
        );
        if (s === "questions") await p.locator(".vg summary").first().click();
        if (width === 1366 || width === 390)
          await sharp(await p.screenshot())
            .resize(width > 800 ? 640 : 220)
            .toFile(
              "tests/qp" +
                (catalogue ? "cat" : vanjangi ? "vj" : forest ? "forest" : lambasingi ? "lam" : sunrise ? "al" : araku ? "ar" : valley ? "va" : "") +
                s +
                width +
                ".png",
            );
      }
      assert(await p.locator(".vg details p").first().isVisible());
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      console.log(width, "passed");
    }
  } finally {
    await b.close();
  }
})();
