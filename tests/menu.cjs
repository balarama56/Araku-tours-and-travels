const {chromium}=require("playwright"),assert=require("node:assert/strict"),sharp=require("sharp")
;(async()=>{
const b=await chromium.launch({channel:process.env.TEST_BROWSER||"chrome",args:["--disable-gpu"]})
try{
const base=process.env.TEST_URL||"http://127.0.0.1:3001",p=await b.newPage({reducedMotion:"reduce"})
const errors=[]
p.on("pageerror",e=>errors.push(e.message))
await p.goto(base+"/tour-packages")
p.setDefaultTimeout(5000)
let trips=await p.locator(".vz-card .tour-book").evaluateAll(els=>els.map(el=>el.pathname).sort())
const btn=p.getByRole("button",{name:"Tour Packages",exact:true}),menu=p.locator("#package-menu"),mobile=p.locator("header .mobile")
const destinations=p.locator('#destination-menu'),trigger=p.locator('button[aria-controls="destination-menu"]')
const paths=['/destinations','/vizag','/araku','/lambasingi','/maredumilli','/vanjangi','/#map']
for(const path of paths.slice(0,-1))assert.equal((await p.request.get(base+path)).status(),200)
await p.goto(base+"/")
const servicePaths=['/services','/travel-desk','/cab-service-in-vizag','/cab-services-in-kakinada','/bus-travels-in-vizag','/faqs','/testimonials']
const hotelPaths=['/hotel-booking','/vizag-hotels','/araku-hotels','/lambasingi-hotels','/maredumilli-hotels','/apple-resorts-araku','/hotel-rajadhani-grand-araku']
const footerLinks=await p.locator('footer a').evaluateAll(links=>links.map(a=>a.pathname))
const sitemap=await (await p.request.get(base+'/sitemap.xml')).text()
for(const [,href] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)){
  const path=new URL(href).pathname
  assert(footerLinks.includes(path),'Missing footer link '+path)
}
assert(!footerLinks.includes('/blog'))
const sightPaths=["/araku-coffee-museum","/araku-pinery","/borra-caves-tour","/chaparai-waterfalls","/coffee-plantation-tour","/kailasagiri","/katiki-waterfalls","/padmapuram-gardens","/pets-and-wings-araku-valley","/rk-beach","/tribal-museum-araku"]
const directory=p.locator('footer details').filter({has:p.locator('.foot-sights')})
assert.deepEqual(await directory.locator('a').evaluateAll(links=>links.map(a=>a.pathname).sort()),sightPaths)
const groupPaths=['/trips-by-group',...Object.keys(require('../app/choices.json').audiences).map(slug=>'/'+slug)].sort()
assert.deepEqual(await p.locator('footer .foot-groups a').evaluateAll(links=>links.map(a=>a.pathname).sort()),groupPaths)
for(const width of [1366,390,320,950,1200,1201,1321,1481]){
await p.setViewportSize({width,height:width===950?390:850})
await p.waitForTimeout(500)
if(width<=1200)await mobile.click()
else assert(await p.locator('header nav').evaluate(nav=>{
  const logo=nav.previousElementSibling.getBoundingClientRect()
  const book=nav.nextElementSibling.getBoundingClientRect()
  const bounds=nav.getBoundingClientRect()
  return logo.right+8<=bounds.left && bounds.right+8<=book.left && book.right<=innerWidth
}),'Header overlap at '+width)
for(const [name,id,urls] of [['Trips by Group','group-menu',groupPaths],['Places to Visit','places-menu',['/places-to-visit',...sightPaths]],['Services','services-menu',servicePaths],['Hotel Bookings','hotel-menu',hotelPaths]]){
  const toggle=p.getByRole('button',{name,exact:true}),panel=p.locator('#'+id)
  await toggle.click()
  await panel.waitFor()
  assert.deepEqual(await panel.locator('a').evaluateAll(links=>links.map(a=>a.pathname).sort()),urls.slice().sort())
  assert.equal(await p.locator('header .nav-panel:visible').count(),1)
  assert(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth),'Overflow in '+id+' at '+width)
  if(id==='places-menu'||id==='group-menu'){
    await panel.locator('img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())))
    if([1366,390,1201].includes(width))await sharp(await p.screenshot()).resize(width>1200?750:250).toFile('tests/q'+id+width+'.png')
  }
  await panel.locator('a').last().click({trial:true})
  await p.keyboard.press('Escape')
  assert(await toggle.evaluate(el=>el===document.activeElement))
}
await trigger.click()
await destinations.locator('.pm-all').waitFor()
assert.deepEqual(await destinations.locator('a:not(details a)').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),paths)
await destinations.locator('img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())))
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
if([1366,390].includes(width))await sharp(await p.screenshot()).resize(width>1200?650:230).toFile('tests/qdestmenu'+width+'.png')
await destinations.locator('.pm-plan').click({trial:true})
await p.keyboard.press('Escape')
assert(await trigger.evaluate(el=>el===document.activeElement))
await trigger.press('ArrowDown')
await p.waitForTimeout(100)
assert(await destinations.locator('.pm-all').evaluate(el=>document.activeElement===el))
await btn.click()
assert(!await destinations.isVisible())
await menu.locator(".pm-all").waitFor()
await p.waitForTimeout(300)
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
assert.equal(await menu.locator('.pm-grid a[href$="-packages"]').count(),7)
if([1366,390,1201].includes(width))await sharp(await p.screenshot()).resize(width>1200?650:230).toFile('tests/qmenu'+width+'.png')
await menu.locator('summary').click()
assert.deepEqual(await menu.locator('.pm-more a').evaluateAll(els=>els.map(el=>el.pathname).sort()),trips)
await menu.locator('.pm-more a').last().click({trial:true})
await p.keyboard.press("Escape")
assert.equal(await btn.getAttribute("aria-expanded"),"false")
await btn.press("ArrowDown")
await p.waitForTimeout(100)
assert(await menu.locator(".pm-all").evaluate(el=>document.activeElement===el))
await p.keyboard.press("Escape")
if(width<=1200)await p.keyboard.press("Escape")
}
await p.locator('button[aria-controls="group-menu"]').press('ArrowDown')
await p.locator('#group-menu a').first().waitFor()
assert(await p.locator('#group-menu a').first().evaluate(el=>el===document.activeElement))
await p.keyboard.press('Escape')
await btn.click()
await p.mouse.click(10,600)
assert(!await menu.isVisible())
await btn.click()
await menu.locator('a[href="/maredumilli-tour-packages"]').click()
assert.equal(await p.locator("h1").innerText(),"Maredumilli Tour Packages")
assert.deepEqual(errors,[])
console.log('Menu checks passed',trips.length)
} finally{await b.close()}
})()
