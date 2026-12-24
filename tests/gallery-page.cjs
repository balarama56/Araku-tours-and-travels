const {chromium}=require('playwright'),assert=require('node:assert/strict'),sharp=require('sharp')
;(async()=>{
const b=await chromium.launch({channel:process.env.TEST_BROWSER||"msedge",args:["--disable-gpu"]})
try{
const base=process.env.TEST_URL||'http://127.0.0.1:3001',p=await b.newPage({reducedMotion:'reduce',hasTouch:true})
p.setDefaultTimeout(5000)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
for(const width of [1366,390,320,950]){
await p.setViewportSize({width,height:840})
await p.goto(base+'/about-us')
if(width<=950)await p.locator('header .mobile').click()
await p.locator('header a[href="/gallery"]').click()
await p.waitForURL(base+'/gallery')
await p.locator('.vz-hero a[href="#gallery"]').click()
await p.evaluate(()=>document.fonts.ready)
const tiles=p.locator('.album button'),filters=p.locator('.filters button'),pic=p.locator('dialog.viewer img')
assert.equal(await filters.count(),6)
assert.equal(await tiles.count(),14)
await p.evaluate(()=>Promise.all([...document.querySelectorAll('main img')].map(i=>{i.loading='eager';return i.decode()})))
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
if([390,1366].includes(width))await sharp(await p.screenshot()).resize(width>800?640:210).toFile('tests/qdestgallery'+width+'.png')
if(width===1366||width===390){
for(const [i,count] of [14,3,4,2,3,2].entries()){
await filters.nth(i).click()
assert.equal(await tiles.count(),count)
await tiles.first().click()
await pic.evaluate(i=>i.decode())
const first=await pic.getAttribute('src')
if(width===390){
await p.locator('.picture').evaluate(el=>{
for(const [type,x] of [['touchstart',260],['touchend',40]]){
const point=new Touch({identifier:1,target:el,clientX:x,clientY:200})
el.dispatchEvent(new TouchEvent(type,{touches:type==='touchstart'?[point]:[],changedTouches:[point],bubbles:true}))
}})
}else await p.keyboard.press("ArrowRight")
await p.waitForFunction(s=>document.querySelector('dialog.viewer img').getAttribute('src')!==s,first)
await pic.evaluate(i=>i.decode())
await p.getByLabel('Previous photo').click()
assert.equal(await pic.getAttribute('src'),first)
if(width===390)await p.getByLabel('Close photo').click()
else await p.keyboard.press('Escape')
assert(!await p.locator('dialog.viewer').isVisible())
}}
console.log(width,'passed')
}
await p.goto(base+'/')
assert.equal(await p.locator('#gallery .print').count(),8)
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
