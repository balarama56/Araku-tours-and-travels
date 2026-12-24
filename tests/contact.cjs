const {chromium}=require('playwright'),assert=require('node:assert/strict'),sharp=require('sharp')
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),ts=require('typescript')
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file)
delete process.env.RESEND_API_KEY
const {POST}=require('../app/api/enquire/route.ts')
;(async()=>{
const b=await chromium.launch({channel:process.env.TEST_BROWSER||"msedge",args:["--disable-gpu"]})
const cwd=process.cwd(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'contact-test-'))
try{
const base=process.env.TEST_URL||'http://127.0.0.1:3001',p=await b.newPage({reducedMotion:'reduce'})
p.setDefaultTimeout(5000)
p.on('response',r=>{if(r.url().includes('google.com/maps?')&&r.request().resourceType()==='document')console.log('map',r.status())})
let fail=false
await p.route('**/api/enquire',async route=>{
 if(fail)return route.fulfill({status:503})
 process.chdir(tmp)
 let response
 try{response=await POST(new Request(route.request().url(),{method:'POST',headers:{'content-type':'application/json'},body:route.request().postData()}))}finally{process.chdir(cwd)}
 await route.fulfill({status:response.status,body:await response.text()})
})
for(const width of [1366,390,320,950]){
 await p.setViewportSize({width,height:840})
 await p.goto(base+'/gallery',{waitUntil:'domcontentloaded'})
 if(width<=950)await p.locator('header .mobile').click()
 await p.locator('header a[href="/contact-us"]').click()
 await p.waitForURL(base+'/contact-us',{waitUntil:'domcontentloaded'})
 await p.locator('.vz-hero a[href="#enquiry"]').click()
 await p.evaluate(()=>document.fonts.ready)
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 assert.match(await p.locator('iframe').first().getAttribute('src'),/google.com\/maps/)
 if(width===1366||width===390)await sharp(await p.screenshot()).resize(width>800?600:220).toFile(path.join(cwd,'tests/qdestcontact'+width+'.png'))
 if(width===1366){
 const form=p.locator('.contact-form'),send=form.locator('button[type=submit]')
 await form.locator('[name=Name]').fill('Browser Sample')
 await form.locator('[name=Phone]').fill('abc')
 await form.locator('select').selectOption('Vanjangi')
 await form.locator('textarea').fill('Sample & test')
 await send.click()
 await form.locator('[role=alert]').waitFor()
 await form.locator('[name=Phone]').fill('+1 202 555 0100')
 fail=true
 await send.click()
 await form.getByText(/couldn’t confirm/).waitFor()
 fail=false
 await send.click()
 await form.getByText(/Enquiry received/).waitFor()
 const draft=new URL(await form.locator('a[href*="wa.me"]').getAttribute('href'))
 assert(draft.searchParams.get('text').includes('Sample & test'))
 assert.equal(JSON.parse(fs.readFileSync(path.join(tmp,'private/enquiries.jsonl'),'utf8')).destinations,'Vanjangi')
 await form.getByText('New enquiry').click()
 assert.equal(await form.locator('textarea').inputValue(),'')
 await p.locator('#office').scrollIntoViewIfNeeded()
 await p.waitForTimeout(3400)
 await sharp(await p.screenshot()).resize(500).toFile(path.join(cwd,'tests/qdestmap.png'))
 console.log('map frame',p.frames().map(f=>f.url().slice(0,55)))
 }
 console.log(width,'passed')
}
}finally{await b.close()}
})()
