const {chromium}=require("playwright"),assert=require("node:assert/strict"),sharp=require("sharp")
;(async()=>{
 const browser=await chromium.launch({channel:process.env.TEST_BROWSER||"msedge",args:["--disable-gpu"]})
 try{
 const base=process.env.TEST_URL||"http://127.0.0.1:3001",page=await browser.newPage({reducedMotion:"reduce"})
 page.setDefaultTimeout(5000)
 for(const width of [1366,390,320,950]){
 await page.setViewportSize({width,height:840})
 await page.goto(base+"/destinations")
 if(width<=950)await page.locator("header .mobile").click()
 await page.locator('header a[href="/about-us"]').click()
 await page.waitForURL(base+"/about-us")
 await page.evaluate(()=>document.fonts.ready)
 await page.evaluate(()=>Promise.all([...document.querySelectorAll("main img")].map(i=>{i.loading="eager";return i.decode()})))
 assert.equal(await page.locator("h1").innerText(),"About Us")
 const graph=await page.locator('main script[type="application/ld+json"]').evaluate(e=>JSON.parse(e.textContent)['@graph'])
 assert.equal(graph[0].mainEntity['@type'],'TravelAgency')
 assert.equal(graph[2].mainEntity.length,await page.locator('#questions summary').count())
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
 assert.match(await page.locator('.vz-whatsapp').getAttribute('href'),/wa.me/)
 if(width===1366||width===390)await sharp(await page.screenshot({fullPage:true})).resize(width>950?480:155).toFile('tests/qdestabout'+width+'.png')
 await page.locator('.vg-links a[href="#questions"]').click()
 await page.locator('#questions summary').last().click()
 assert(await page.locator('#questions details').last().evaluate(el=>el.open))
 console.log('About Us passed',width)
 }
 }finally{await browser.close()}
})()
