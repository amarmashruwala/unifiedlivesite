import { readFileSync as read, readdirSync, writeFileSync } from "node:fs";
const pages = {},
  files = {};
for (const p of readdirSync("preview", { recursive: true })) {
  if (p.endsWith(".html")) pages[p] = read("preview/" + p, "utf8");
  if (/\.(svg|webp|woff2)$/.test(p))
    files[p] =
      "data:" +
      (p.endsWith("woff2")
        ? "font/woff2"
        : p.endsWith("svg")
          ? "image/svg+xml"
          : "image/webp") +
      ";base64," +
      read("preview/" + p).toString("base64");
}
const style = read("preview/style.css", "utf8").replace(
  "dm.woff2",
  files["dm.woff2"],
);
const script = read("preview/site.js", "utf8")
  .replaceAll("location.search", "window.previewQuery")
  .replaceAll("location.protocol", '"file:"');
const data = JSON.stringify({ pages, files, style, script }).replaceAll(
  "<",
  "\\u003c",
);
writeFileSync(
  "UnifiedLive_Preview.html",
  `<!doctype html><html lang="en-AU"><meta charset=utf-8><title>UnifiedLive | Offline preview</title><meta name=viewport content="width=device-width,initial-scale=1"><style>body{margin:0}iframe{width:100%;height:100dvh;border:0;display:block}</style><iframe title="UnifiedLive website"></iframe><script>
let {pages,files,style,script}=${data}
const frame=document.querySelector('iframe')
function render(){
const u=new URL(location.hash.slice(1)||'index.html','https://preview.invalid/')
const path=u.pathname.slice(1),doc=frame.contentDocument
doc.open();doc.write((pages[path]||pages['index.html']).replace(/<link[^>]*>|<script[^>]*><.script>/g,'').replace(/ src="[^"]+"/g,m=>' data-img='+m.slice(5)));doc.close()
doc.querySelectorAll('img').forEach(im=>im.src=files[im.getAttribute('data-img').split('/').pop()])
doc.querySelector('link')?.remove()
const css=doc.createElement('style');css.textContent=style;doc.head.append(css)
frame.contentWindow.previewQuery=u.search
const js=doc.createElement('script');js.textContent=script;doc.body.append(js)
doc.addEventListener('click',e=>{const link=e.target.closest('a');if(!link||/^(mailto:|tel:)/i.test(link.getAttribute('href')))return
const raw=link.getAttribute('href');e.preventDefault()
if(raw.startsWith('https://')){window.open(raw,'_blank','noopener');return}
if(raw.startsWith('#')){doc.getElementById(raw.slice(1))?.focus();doc.getElementById(raw.slice(1))?.scrollIntoView();return}
const dest=new URL(raw,u);location.hash=dest.pathname+dest.search+dest.hash})
frame.contentWindow.scrollTo(0,0)
if(u.hash)requestAnimationFrame(()=>doc.getElementById(u.hash.slice(1))?.scrollIntoView())
}
onhashchange=render;render()
</script></html>`,
);
