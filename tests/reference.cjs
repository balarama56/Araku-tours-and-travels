const {chromium}=require('playwright'),sharp=require('sharp');
(async()=>{const b=await chromium.launch({channel:'msedge',args:['--disable-gpu']});try{
const p=await b.newPage({viewport:{width:1100,height:720}})
const res=await p.goto('https://pickyour.vercel.app/',{waitUntil:"domcontentloaded",timeout:32000})
console.log(res.status(),await p.title())
await p.waitForTimeout(8500)
const shot=async i=>sharp(await p.screenshot()).resize(700).toFile("tests/qref"+i+".png")
console.log(await p.evaluate(()=>[document.body.innerText.slice(0,200),getComputedStyle(document.body).backgroundColor]))
await shot(0)
await p.mouse.wheel(0,820)
let m=[];for(let t of [20,60,120,240,500]){await p.waitForTimeout(t);m.push(await p.evaluate(()=>scrollY))}console.log(m)
await shot(1)
await p.mouse.wheel(0,1350);await p.waitForTimeout(1200);await shot(2)
}finally{await b.close()}})()
