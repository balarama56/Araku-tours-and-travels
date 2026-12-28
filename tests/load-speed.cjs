// Cold-cache comparison of production assets. Exclude analytics to avoid test hits.
const { chromium } = require("playwright");
const fs = require("node:fs"),
  zlib = require("node:zlib"),
  http = require("node:http");
const path = require("node:path");
const root = path.resolve(".next/cloudflare");
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost").pathname;
  const file = path.resolve(
    root,
    "." +
      (url === "/" ? "/index.html" : path.extname(url) ? url : url + ".html"),
  );
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file))
    return res.writeHead(404).end();
  const ext = path.extname(file).slice(1);
  const type = {
    html: "text/html",
    css: "text/css",
    js: "text/javascript",
    woff2: "font/woff2",
    svg: "image/svg+xml",
    webp: "image/webp",
    avif: "image/avif",
    png: "image/png",
  }[ext];
  const data = fs.readFileSync(file);
  res.setHeader("Content-Type", type || "application/octet-stream");
  if (type?.startsWith("text/")) {
    res.setHeader("Content-Encoding", "gzip");
    res.end(zlib.gzipSync(data));
  } else res.end(data);
});
server.listen(0, "127.0.0.1", async () => {
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome" });
    const origin =
      process.env.TEST_URL || "http://127.0.0.1:" + server.address().port;
    for (const mobile of [true, false]) {
      const page = await browser.newPage({
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
        viewport: mobile
          ? { width: 390, height: 844 }
          : { width: 1440, height: 900 },
      });
      await page.route("**/*", (r) =>
        new URL(r.request().url()).origin === origin ? r.continue() : r.abort(),
      );
      page.on("pageerror", (e) => console.error(e.message));
      const client = await page.context().newCDPSession(page);
      await client.send("Network.enable");
      await client.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: mobile ? 100 : 40,
        downloadThroughput: mobile ? 500000 : 1500000,
        uploadThroughput: 500000,
      });
      await client.send("Emulation.setCPUThrottlingRate", {
        rate: mobile ? 3 : 1,
      });
      await page.addInitScript(() => {
        window.metrics = { blocking: 0, cls: 0 };
        for (const type of [
          "largest-contentful-paint",
          "longtask",
          "layout-shift",
        ])
          new PerformanceObserver((list) => {
            for (const e of list.getEntries()) {
              if (type === "longtask")
                window.metrics.blocking += Math.max(0, e.duration - 50);
              if (type === "layout-shift" && !e.hadRecentInput)
                window.metrics.cls += e.value;
              if (type === "largest-contentful-paint")
                Object.assign(window.metrics, {
                  lcp: Math.round(e.startTime),
                  element: e.url || e.element?.tagName,
                });
            }
          }).observe({ type, buffered: true });
      });
      for (const route of process.argv.slice(2).length
        ? process.argv.slice(2)
        : ["/", "/tour-packages"]) {
        await page.goto(origin + route, { timeout: 60000 });
        await page.waitForTimeout(3500);
        console.log(
          mobile ? "mobile" : "desktop",
          route,
          await page.evaluate(() => {
            const entries = performance
              .getEntries()
              .filter(
                (e) =>
                  ["resource", "navigation"].includes(e.entryType) &&
                  e.transferSize,
              );
            return {
              ...window.metrics,
              scene: document.getElementById("home")?.className,
              overflow: document.documentElement.scrollWidth > innerWidth,
              fcp: Math.round(
                performance.getEntriesByName("first-contentful-paint")[0]
                  ?.startTime,
              ),
              kb: Math.round(
                entries.reduce((a, e) => a + e.transferSize, 0) / 1024,
              ),
              requests: entries.length,
              largest: entries
                .sort((a, b) => b.transferSize - a.transferSize)
                .slice(0, 5)
                .map(
                  (e) =>
                    e.name.split("/").pop().slice(0, 14) +
                    ":" +
                    Math.round(e.transferSize / 1024),
                ),
            };
          }),
        );
      }
      await page.close();
    }
  } finally {
    await browser?.close();
    server.close();
  }
});
