const {chromium}=require('playwright'),assert=require('node:assert/strict'),sharp=require('sharp')
;(async()=>{
const b=await chromium.launch({channel:process.env.TEST_BROWSER||"msedge",args:["--disable-gpu"]})
try{
const base="http://127.0.0.1:3001",p=await b.newPage({reducedMotion:"reduce"}),errors=[],faq=new Set()
p.on("pageerror",e=>errors.push(e.message))
p.setDefaultTimeout(7000)
for (const alias of ["Vizag","Araku","Lambasingi","Maredumilli","Vanjangi"]){
const redirect=await p.request.get(base+'/'+alias+'?from=guide',{maxRedirects:0})
assert.equal(redirect.status(),308)
assert.equal(new URL(redirect.headers().location,base).pathname+new URL(redirect.headers().location,base).search,'/'+alias.toLowerCase()+'?from=guide')
}
for(const slug of ["vizag","araku","lambasingi","maredumilli","vanjangi"]){
await p.goto(base+"/"+slug)
await p.evaluate(()=>document.fonts.ready)
let data=await p.evaluate(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 const schema=all('main script[type="application/ld+json"]').flatMap(el=>JSON.parse(el.textContent)['@graph'])
 return {sights:all(".vg-stop").length,questions:all('#questions summary').map(s=>s.textContent),items:schema.find(el=>el['@type']==="ItemList").itemListElement.length,faqs:schema.find(el=>el['@type']==="FAQPage").mainEntity.map(q=>q.name),wa:$('.vz-whatsapp').href,links:all('.tour-book').map(a=>a.pathname),images:all('main img').length}
})
assert.equal(data.items,data.sights);assert(data.sights>=5)
assert.deepEqual(data.questions,data.faqs);data.questions.forEach(q=>faq.add(q))
assert(data.wa.includes('wa.me'));assert.equal(data.links.length,slug==='lambasingi'?6:slug==='vanjangi'?4:3)
await p.evaluate(()=>Promise.all([...document.querySelectorAll('main img')].map(i=>{i.loading="eager";return i.decode()})))
for(let width of [1366,890,390,320]){
await p.setViewportSize({width,height:840})
await p.evaluate(()=>scrollTo(0,0))
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
if(width===1366||width===390){
const capture=async id=>sharp(await p.screenshot()).resize(width>800?650:220).toFile("tests/qdest"+slug+width+id+".png")
await capture('hero')
for(let id of ["places",...(slug==='vizag'?['coast']:slug==='araku'?['valley']:slug==='lambasingi'?['sunrise']:slug==='vanjangi'?['ridge']:['forest']),"inclusions","packages","questions"]){
 await p.locator(".vg-links a[href='#"+id+"']").click()
 await p.waitForTimeout(90)
 assert(await p.locator('#'+id).evaluate(el=>el.getBoundingClientRect().top<200))
 if(id==='questions')await p.locator('#questions summary').nth(1).click()
 await capture(id)
}
}
}
await p.goto(base+'/'+slug+'-tour-packages')
assert.deepEqual(await p.locator('.tour-book').evaluateAll(a=>a.map(l=>l.pathname)),data.links)
console.log(slug,data.sights,data.links.length)
}
assert.equal(faq.size,40);assert.deepEqual(errors,[])
}finally{await b.close()}
})()
