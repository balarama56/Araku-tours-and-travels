const {chromium}=require("playwright"),assert=require("node:assert/strict"),sharp=require("sharp")
;(async()=>{
const b=await chromium.launch({channel:"chrome"})
try{
const base="http://127.0.0.1:3001",url=base+"/lambasingi-tour-packages",p=await b.newPage({reducedMotion:'reduce'})
const errors=[]
p.on("pageerror",e=>errors.push(e.message))
await p.goto(url)
const cards=p.locator(".vz-card")
assert.deepEqual(await cards.locator("h2").allTextContents(),["Araku Lambasingi Tour: 1N/2D","Araku Lambasingi Tour: 3D/2N","Araku Lambasingi Tour: 3N/4D","Vizag, Araku & Lambasingi Tour 3D/2N","Vizag, Araku & Lambasingi Tour 4D/3N","Vizag, Araku & Lambasingi Tour 5D/4N"])
assert.deepEqual(await cards.locator(".vz-fare strong").allTextContents(),["₹15,000","₹22,500","₹26,000","₹22,500","₹27,500","₹34,500"])
for(const width of [1366,390,320,890]){
await p.setViewportSize({width,height:840})
await p.locator("#packages").evaluate(el=>el.scrollIntoView({behavior:"instant"}))
await cards.locator('img').evaluateAll(els=>Promise.all(els.map(el=>{el.loading="eager";return el.decode()})))
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
if(width===1366||width===320)await sharp(await p.screenshot()).resize(width===1366?600:200).toFile("tests/qlam"+width+".png")
if(width!==1366&&width!==390)continue
for(let i=0;i<6;i++){
 const c=cards.nth(i),name=await c.locator("h2").innerText(),fare=await c.locator(".vz-fare").innerText()
 await c.locator("summary").click()
 const stay=await c.locator('details p').first().innerText()
 assert(new URL(await c.locator(".tour-chat").getAttribute("href")).searchParams.get("text").includes(name))
 await c.locator(".tour-book").click()
 const days=[2,3,4,3,4,5][i]
 const title=i<3?"Araku Lambasingi "+days+"D/"+(days-1)+"N":name
 assert.equal(await p.locator("h1").innerText(),title)
 assert.equal(await p.locator(".vi-facts strong").innerText(),fare)
 assert(stay.includes(await p.locator(".vi-facts span").nth(1).innerText()))
 assert.equal(await p.locator("#itinerary article").count(),days)
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 assert(new URL(await p.locator(".vz-whatsapp").getAttribute("href")).searchParams.get("text").includes(title))
 await p.getByText("All Lambasingi packages").click()
 await p.waitForURL(url+"#packages")
}
}
assert.deepEqual(errors,[])
console.log("All six packages passed")
}finally{await b.close()}
})()
