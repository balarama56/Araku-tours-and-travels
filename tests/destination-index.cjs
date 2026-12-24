const {chromium}=require('playwright'),assert=require('node:assert/strict'),sharp=require('sharp')
;(async()=>{
const b=await chromium.launch({channel:process.env.TEST_BROWSER||'msedge',args:['--disable-gpu']})
try{
const base=process.env.TEST_URL||'http://127.0.0.1:3001',p=await b.newPage({reducedMotion:'reduce'})
p.setDefaultTimeout(5000)
await p.goto(base+'/destinations')
await p.evaluate(()=>document.fonts.ready)
const paths=['/vizag','/araku','/lambasingi','/maredumilli','/vanjangi']
assert.deepEqual(await p.locator('.guide-tile').evaluateAll(a=>a.map(l=>l.pathname)),paths)
const graph=await p.locator('main script[type="application/ld+json"]').evaluate(el=>JSON.parse(el.textContent)['@graph'])
assert.deepEqual(graph[0].mainEntity.itemListElement.map(x=>new URL(x.item.url).pathname),paths)
assert.equal(graph[2].mainEntity.length,await p.locator('#questions summary').count())
for(const path of paths)assert.equal((await p.request.get(base+path)).status(),200)
await p.evaluate(()=>Promise.all([...document.querySelectorAll('main img')].map(i=>{i.loading='eager';return i.decode()})))
for(const width of [1366,850,390,320]){
await p.setViewportSize({width,height:840})
await p.evaluate(()=>scrollTo(0,0))
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
await p.locator('a[href="#guides"]').first().click()
await p.waitForTimeout(150)
assert(await p.locator('#guides').evaluate(e=>e.getBoundingClientRect().top<180))
await sharp(await p.screenshot()).resize(width>800?640:210).toFile('tests/qdesthub'+width+'.png')
}
await p.locator('#questions summary').last().click()
await p.locator('.guide-tile').last().click()
await p.waitForURL(base+'/vanjangi')
await p.locator('.vg-links a[href="/destinations"]').click()
await p.waitForURL(base+'/destinations')
console.log('Five guides, schema, FAQ, responsive layouts and round trip passed')
}finally{await b.close()}
})()
