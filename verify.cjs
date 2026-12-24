const { chromium } = require("playwright");
(async () => {
 const browser = await chromium.launch({channel:"chrome"});
 try {
 const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
 p.on("pageerror",err=>console.log(err.message.slice(0,130)));
 const base=process.argv[2]||"http://127.0.0.1:3000";
 await p.goto(base,{timeout:80000});
 await p.waitForTimeout(1200);
 await p.getByText("Book Now",{exact:true}).nth(1).click({timeout:5000});
 await p.waitForTimeout(800);
 console.log("package",await p.locator("select").inputValue(),"selected",await p.locator(":checked").count(),"width",await p.evaluate(()=>document.body.scrollWidth));
 for(const path of ["/araku","/vizag-and-araku-tour","/sitemap.xml","/robots.txt"]){
 console.log(path,(await p.request.get(base+path)).status());
 }
 console.log("invalid",(await p.request.post(base+"/api/enquire",{data:{}})).status());
 if(process.argv.includes("--save-test")){
 console.log("test save",(await p.request.post(base+"/api/enquire",{data:{Name:"LOCAL QA TEST",Phone:"0000000000",Adults:"2",Children:"0","Pickup location":"Vizag","Travel date":"2030-01-01",destinations:"Vizag"}})).status());
 }
 } finally {await browser.close()}
})();
