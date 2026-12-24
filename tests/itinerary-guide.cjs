const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
(async () => {
  const base = process.env.TEST_URL || "http://127.0.0.1:3001";
  const b = await chromium.launch({
    channel: process.env.TEST_BROWSER || "chrome",
    args: ["--disable-gpu"],
  });
  try {
    const p = await b.newPage({
      reducedMotion: "reduce",
      javaScriptEnabled: process.argv.includes("--js"),
    });
    p.setDefaultTimeout(6000);
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    await p.goto(base + "/tour-packages");
    const items = await p
      .locator(".vz-card")
      .evaluateAll((cards) =>
        cards.map((c) => [
          c.querySelector(".tour-book").href,
          c.querySelector("h2").textContent,
          c.querySelector(".vz-fare strong").textContent,
        ]),
      );
    assert.equal(items.length, 34);
    const headings = new Set(),
      questions = new Set(),
      sights = new Set(),
      issues = [];
    for (const [i, [url, name, fare]] of items.entries()) {
      await p.goto(url, { waitUntil: "domcontentloaded" });
      const result = await p.evaluate(() => {
        const $ = (s) => document.querySelector(s),
          all = (s) => [...document.querySelectorAll(s)];
        const schema = all('main script[type="application/ld+json"]').flatMap(
          (s) => {
            let data = JSON.parse(s.textContent);
            return data["@graph"] || [data];
          },
        );
        const faq = schema.find((t) => t["@type"] === "FAQPage"),
          trip = schema.find((t) => t["@type"] === "TouristTrip");
        const questions = all(".trip-guide details").map((d) => [
          d.querySelector("summary").textContent,
          d.querySelector("p").textContent,
        ]);
        return {
          title: $("h1").textContent,
          price: $(".vi-facts strong,.detail-price").textContent,
          heading: $("#places h2").textContent,
          questions,
          answers: faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
          connected: faq.about["@id"] === trip["@id"],
          stops: all(".vg-stop p").map((el) => el.textContent),
          missing: all(".trip-links a").filter((a) => !$(a.hash)).length,
          quote: $("#questions .pill").href,
          days: trip.itinerary.itemListElement.every((d) =>
            $(new URL(d.url).hash),
          ),
        };
      });
      assert.equal(name, result.title);
      assert(result.price.includes(fare), name);
      assert(
        result.connected &&
          result.days &&
          !result.missing &&
          result.questions.length >= 4,
        name,
      );
      assert.deepEqual(result.questions, result.answers);
      assert(new URL(result.quote).searchParams.get("text").includes(name));
      headings.add(result.heading);
      questions.add(result.questions[0][0]);
      result.stops.forEach((s) => sights.add(s));
      await p.locator("#places img").evaluate((img) => {
        img.loading = "eager";
        return img.decode();
      });
      await p.evaluate(() => document.fonts.ready);
      for (let width of [1366, 890, 390, 320]) {
        await p.setViewportSize({ width, height: 840 });
        if (
          await p.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          )
        )
          issues.push([name, width]);
        if ([0, 20, 24, 32].includes(i) && [1366,320].includes(width)) {
          for (let id of ["itinerary", "places", "questions"]) {
            await p.evaluate(
              (id) =>
                document
                  .getElementById(id)
                  .scrollIntoView({ behavior: "instant" }),
              id,
            );
            if (id === "questions") {
              const first=p.locator(".trip-guide details").first();
              assert(await first.locator("p").isVisible());
              await first.locator("summary").click();
              assert(!(await first.locator("p").isVisible()));
              await first.locator("summary").click();
            }
            await sharp(await p.screenshot())
              .resize(width > 800 ? 640 : 220)
              .toFile("tests/qguide" + i + id + width + ".png");
          }
        }
      }
    }
    console.log({
      pages: items.length,
      headings: headings.size,
      uniqueQuestions: questions.size,
      uniqueSights: sights.size,
      issues,
    });
    assert.equal(headings.size, 34);
    assert.equal(questions.size, 34);
    assert.equal(sights.size, 102);
    assert.deepEqual(issues, []);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
