const {chromium}=require('playwright'),assert=require('node:assert/strict'),sharp=require('sharp');
(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({reducedMotion:'reduce'})
 const base=process.env.TEST_URL||'http://127.0.0.1:3001', errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(base+"/tour-packages")
 const cards=p.locator('.vz-card')
 const entries=await cards.evaluateAll(cs=>cs.map(c=>[c.querySelector('h2').innerText,c.querySelector('.vz-fare strong').innerText,c.querySelector('.tour-book').href,c.querySelector('.tour-chat').href]))
 assert.equal(entries.length,34)
 assert.equal(new Set(entries.map(x=>x[2])).size,34)
 for(const [name,price,url,wa] of entries){
 assert(new URL(wa).searchParams.get('text').includes(name))
 const res=await p.request.get(url)
 assert.equal(res.status(),200,url)
 const [h,f]=await p.evaluate(html=>{const d=new DOMParser().parseFromString(html,'text/html');return [d.querySelector('h1').textContent,d.querySelector('.vi-facts,.detail-price')?.textContent]},await res.text())
 assert.equal(h,name)
 assert(f?.includes(price),[name,f,price].join(' '))
 }
 console.log('34 unique itinerary links with matching names and prices')
 const route=p.locator(".catalogue-tools select").first(),duration=p.locator(".catalogue-tools select").last()
 for(const width of [1366,390,320,890]){
 await p.setViewportSize({width,height:850})
 await p.locator('#packages').evaluate(el=>el.scrollIntoView({behavior:"instant"}))
 await p.waitForTimeout(350)
 await sharp(await p.screenshot()).resize(width>800?680:210).toFile("tests/qall"+width+".png")
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 await route.selectOption("Vanjangi")
 assert.equal(await cards.count(),4)
 await duration.selectOption("5")
 assert.equal(await cards.count(),1)
 assert((await cards.locator("h2").innerText()).includes("Vanjangi"))
 await duration.selectOption("1")
 assert(await p.locator(".catalogue-empty").isVisible())
 await p.locator(".catalogue-tools button").click()
 assert.equal(await cards.count(),34)
 }
 await cards.first().locator("summary").click()
 await cards.first().locator(".tour-book").click()
 assert.equal(await p.locator("h1").innerText(),entries[0][0])
 assert.deepEqual(errors,[])
 console.log("Filters and layouts passed")
 }finally{await b.close()}
})()
