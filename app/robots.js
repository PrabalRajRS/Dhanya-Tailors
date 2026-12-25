import { shop } from "./data";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${shop.websiteUrl}/sitemap.xml` };
}
