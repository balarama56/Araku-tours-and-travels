const {chromium}=require('playwright'),assert=require('node:assert/strict'),sharp=require('sharp'),fs=require('node:fs'),ts=require('typescript')
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file)
const {POST}=require('../app/api/enquire/route.ts')
;(async()=>{
const messages=[],saved=[]
const original=global.fetch,files=require('node:fs/promises'),append=files.appendFile,make=files.mkdir
process.env.RESEND_API_KEY='test'
process.env.ENQUIRY_FROM='test@example.com'
process.env.ENQUIRY_TO='requests@example.com'
try{
files.mkdir=async()=>{}
files.appendFile=async(_,data)=>saved.push(JSON.parse(data))
global.fetch=async(url,options)=>{messages.push(JSON.parse(options.body));return Response.json({id:'mock'})}
const submit=data=>POST(new Request('http://localhost/api/enquire',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}))
const contact={source:'contact',Name:'Sample',Phone:'1234567890',destinations:'Vanjangi',Message:'Test',to:'other@example.com'}
assert.equal((await submit(contact)).status,200)
assert.equal((await submit({Name:'Planner',Phone:'1234567890',destinations:'Vizag','Travel date':'2099-12-01','Pickup location':'Vizag',Adults:'2',Children:'0'})).status,200)
assert.equal((await submit({...contact,Phone:'x'})).status,400)
assert.equal(messages.length,2)
for(const m of messages)assert.deepEqual(m.to,['requests@example.com'])
assert.match(messages[1].text,/Planner/)
assert.equal(saved[0].emailStatus,'accepted')
global.fetch=async()=>new Response(null,{status:503})
await submit(contact)
assert.equal(saved[2].emailStatus,'failed')
delete process.env.RESEND_API_KEY
await submit(contact)
assert.equal(saved[3].emailStatus,'unconfigured')
console.log('Mail routing and fallback passed with simulated provider')
}finally{global.fetch=original;files.appendFile=append;files.mkdir=make}
const base='http://127.0.0.1:3001'
const b=await chromium.launch({channel:'msedge',args:['--disable-gpu']})
try{
const p=await b.newPage({reducedMotion:'reduce'})
await p.goto(base+'/about-us')
const paths=[...(await (await fetch(base+'/sitemap.xml')).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
const footer=p.locator('footer.agency')
const links=await footer.locator('a').evaluateAll(els=>els.map(a=>a.pathname))
assert.deepEqual(paths.filter(path=>!links.includes(path)),[])
assert.match(await footer.locator('.foot-chat').getAttribute('href'),/wa.me\/918374832456/)
assert(!(await p.content()).includes('requests@example.com'))
console.log(paths.length,'sitemap pages linked')
for(const width of [1366,1024,768,390,320]){
await p.setViewportSize({width,height:850})
await footer.evaluate(el=>el.scrollIntoView())
if([1366,390].includes(width))await sharp(await p.screenshot()).resize(width===1366?650:185).toFile('tests/qdestfooter'+width+'.png')
await footer.locator('summary').click()
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
await footer.locator('summary').click()
console.log(width,'passed')
}
}finally{await b.close()}
})()
