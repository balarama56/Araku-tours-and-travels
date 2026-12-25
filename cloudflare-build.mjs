import { redirects } from "./travel-redirects.mjs";
import { cp, mkdir, readFile, copyFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://araku-tours-and-travels.araku-tour-packages.workers.dev";
execFileSync(process.execPath, ["node_modules/next/dist/bin/next", "build", "--webpack"], {
  stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_SITE_URL: origin },
});

// Publish only the prerendered pages and their browser assets, never server bundles.
const output = resolve(".next/cloudflare");
const server = ".next/server/app";
await mkdir(output, {recursive:true});
await cp("public",output,{recursive:true});
await cp(".next/static",output+"/_next/static",{recursive:true});
for(const file of ["robots.txt","sitemap.xml","contact.vcf","icon.svg"]){
  await copyFile(server+"/"+file+".body",output+"/"+file);
}
const xml=await readFile(output+"/sitemap.xml","utf8");
const pages=Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), ([,href])=>new URL(href));
if (!pages.length || pages.some(p=>p.origin!==new URL(origin).origin)) throw Error("Unexpected sitemap origin");
for(const page of pages){
  const name=page.pathname==="/"?"index":page.pathname.slice(1);
  await copyFile(server+"/"+name+".html",output+"/"+name+".html");
}
await copyFile(server+"/_not-found.html",output+"/404.html");
await writeFile(output+"/_redirects", [
  ...redirects.map(({source,destination})=>source+" "+destination+" 301"),
  ...["Vizag","Araku","Lambasingi","Maredumilli","Vanjangi"].map(n=>"/"+n+" /"+n.toLowerCase()+" 301"),
].join("\n")+"\n");
await writeFile(output+"/_headers","/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n/contact.vcf\n  Content-Type: text/vcard; charset=utf-8\n  Content-Disposition: attachment; filename=Araku-Tours.vcf\n");
console.log("Cloudflare assets ready:", pages.length, "pages at",origin);
