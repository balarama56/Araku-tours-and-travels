import { site } from "./data";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: site + "/sitemap.xml",
  };
}
