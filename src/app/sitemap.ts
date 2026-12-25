import { routes, root } from "../data/site";
export default function sitemap() {
  return ["", ...routes].map((s) => ({ url: root + "/" + s }));
}
