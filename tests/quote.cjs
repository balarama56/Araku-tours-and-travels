const { chromium } = require("playwright"),
  assert = require("node:assert");
(async () => {
  let b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (let width of [1366, 390]) {
      const p = await b.newPage({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
      });
      p.setDefaultTimeout(4500);
      p.on("pageerror", (e) => console.log(e.message.slice(0, 140)));
      const base = process.env.TEST_URL || "http://127.0.0.1:3001";
      await p.route("**/api/enquire", (r) =>
        r.fulfill({ json: { saved: true } }),
      );
      await p.goto(
        base + (width === 390 ? "/#plan-vizag-and-araku-tour" : "/#plan"),
        { timeout: 60000 },
      );
      await p.waitForTimeout(1000);
      let f = p.locator("#plan");
      const next = () => f.locator("[type=submit]").click();
      const fill = (k, v) => f.locator('[name="' + k + '"]').fill(v);

      if (width === 390) {
        assert.equal(await f.locator("input:checked").count(), 2);
      } else {
        await next();
        await f.locator("[role=alert]").waitFor();
        await f.locator(".trip-place").first().click();
      }
      await next();
      await fill("Travel date", "2030-02-03");
      await fill("Return date", "2030-02-02");
      await fill("Pickup location", "Vizag");
      await next();
      assert(await f.locator("[name=Adults]").isVisible());
      await fill("Return date", "2030-02-05");
      await f.getByRole("button", { name: "Increase Children" }).click();
      await next();
      await f.locator("select").first().selectOption("SUV");
      await f.locator("select").nth(1).selectOption("Resort");
      await f.locator("select").last().selectOption({ index: 2 });
      await next();
      await f.getByRole("button", { name: "Edit Preferences" }).click();
      assert.equal(await f.locator("select").first().inputValue(), "SUV");
      await next();
      await fill("Name", "LOCAL TRIP QA " + width);
      await fill("Phone", "0000000000");

      const pending = p.waitForRequest("**/api/enquire");
      await next();
      let body = (await pending).postDataJSON();
      const link = await f.locator(".trip-share a").getAttribute("href");
      const msg = new URL(link).searchParams.get("text");
      for (const v of Object.values(body)) assert(msg.includes(v));
      assert.equal(body.Children, "1");
      assert.equal(
        (
          await p.request.post(base + "/api/enquire", {
            data: { ...body, "Return date": "2030-02-01" },
          })
        ).status(),
        400,
      );
      console.log(
        width,
        await f.locator("[role=status]").innerText(),
        await p.evaluate(() => document.body.scrollWidth),
      );
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
