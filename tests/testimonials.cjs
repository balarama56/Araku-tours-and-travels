const {chromium}=require("playwright"), assert=require("node:assert/strict"),sharp=require("sharp");
(async()=>{
const browser=await chromium.launch({channel:"chrome",args:["--disable-gpu"]});
try{
const page=await browser.newPage({reducedMotion:"reduce"});
page.setDefaultTimeout(5000);
const base=process.env.TEST_URL||"http://127.0.0.1:3186";
await page.goto(base+"/testimonials");
const main=page.locator("main.testimonials");
assert.equal(await main.locator(".review-prompt").count(),5);
assert.equal(await main.locator("blockquote").count(),0);
assert.equal(await main.locator('[aria-label="No rating yet"]').count(),5);
assert.equal(await main.locator("script[type='application/ld+json']").count(),0);
assert.match(await main.locator(".vz-whatsapp").getAttribute("href"),/^https:\/\/wa.me\/918374832456/);
for(const width of [1366,810,390,320]){
await page.setViewportSize({width,height:844});
await main.locator("img").evaluateAll(images=>Promise.all(images.map(i=>{i.loading="eager";return i.decode()})));
await main.locator('a[href="#reviews"]').click();
await page.waitForTimeout(150);
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
for(const b of await main.locator(".review-places button").all()){
await b.click();
assert.equal(await main.locator('.review-card[aria-hidden="false"]').getAttribute("aria-label"),await b.textContent());
}
await main.locator('[aria-label="Next review"]').click();
assert.equal(await main.locator('.review-card[aria-hidden="false"]').getAttribute("aria-label"),"Vizag");
if([390,1366].includes(width))await sharp(await page.screenshot()).resize(width===390?245:660).toFile("tests/testimonials"+width+".png");
}
await page.goto(base+"/");
assert.equal(await page.locator("#reviews .review-card").count(),4);
console.log("Five review placeholders, four widths, carousel, WhatsApp link and home page passed");
}finally{await browser.close()}
})();
