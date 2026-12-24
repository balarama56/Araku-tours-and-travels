const {chromium}=require('playwright'),assert=require('node:assert/strict'),sharp=require('sharp')
const slugs={20:'vizag-local-araku-vanjangi-lambasingi-5-days-tour-package',24:'vizag-and-araku-tour'}
;(async()=>{
 const b=await chromium.launch({channel:'msedge',args:['--disable-gpu']})
 try{
 const p=await b.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 for(const width of [1366,390,320,840]){
 await p.setViewportSize({width,height:840})
 for(const i of [20,24,'araku-tour-packages','tour-packages']){
 await p.goto('http://127.0.0.1:3001/'+(slugs[i]||i))
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(1030)
 const shot=async n=>sharp(await p.screenshot()).resize(width>800?680:260).png().toFile('tests/qp'+width+n+'.png')
 await shot(i)
 if(await p.evaluate(()=>document.documentElement.scrollWidth)>width) errors.push([i,width])
 if(i===20&&width===1366){
 await p.locator('.vz-hero .pill').first().click()
 await p.waitForTimeout(1150)
 await shot("days")
 await p.locator('.day-links a').last().click()
 await p.waitForTimeout(1250)
 console.log('Day five',await p.locator('#day-5').boundingBox())
 }
 }
 console.log(width)
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
