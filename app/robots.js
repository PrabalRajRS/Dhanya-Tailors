import { shop } from "./data";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${shop.url}/sitemap.xml` };
}
