import { root } from "../data/site";
export default function robots() {
  return {
    rules: process.env.SITE_URL
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: root + "/sitemap.xml",
  };
}
