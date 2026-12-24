const {chromium}=require("playwright"),assert=require("node:assert/strict"),sharp=require("sharp");
(async()=>{
const b=await chromium.launch({channel:"msedge",args:["--disable-gpu","--enable-unsafe-swiftshader"]})
try {
const errors=[],url=process.env.TEST_URL||"http://127.0.0.1:3001";
for(const [width,height,reduce] of [[1366,820,false],[390,844,false],[320,667,true],[844,390,true],[960,740,true]]){
const p=await b.newPage({viewport:{width,height},isMobile:width<=844,hasTouch:width<=844,reducedMotion:reduce?"reduce":"no-preference"})
p.on("pageerror",e=>errors.push(e.message))
await p.goto(url)
await p.evaluate(()=>document.fonts.ready)
await p.waitForTimeout(1250)
const shot=async name=>sharp(await p.screenshot({scale:"css"})).resize(Math.min(720,width)).png().toFile("tests/qp"+name+".png")
await shot(width)
console.log(width,await p.evaluate(()=>[document.documentElement.className,document.querySelector("#home").className,document.documentElement.scrollWidth]))
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
assert.equal(await p.locator("html.lenis").count(),width===1366?1:0)
if(width===1366){
await p.mouse.wheel(0,600)
await p.waitForTimeout(70)
const start=await p.evaluate(()=>scrollY)
await p.waitForFunction(()=>Math.abs(scrollY-600)<3,null,{timeout:6500}).catch(()=>{})
const end=await p.evaluate(()=>scrollY)
console.log({start,end})
if(!(start<end && Math.abs(end-600)<3))errors.push("wheel easing")
await shot("scroll")
await p.waitForSelector("#home.expanded",{state:"attached",timeout:8000})
await p.locator("header .white").click()
await p.waitForFunction(()=>Math.abs(document.querySelector("#plan").getBoundingClientRect().top)<110,null,{timeout:10000})
console.log("Booking section reached")
}
if(width===390||width===1366){
await p.goto(url+"/tour-packages")
await p.waitForTimeout(1100)
await shot("catalog"+width)
assert.equal(await p.locator(".vz-card").count(),34)
}
await p.close()
}
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
