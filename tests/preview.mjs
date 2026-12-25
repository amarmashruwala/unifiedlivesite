import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  cpSync,
  readdirSync,
  existsSync,
} from "node:fs";
import { dirname } from "node:path";
const dir = ".next/server/app/",
  out = "preview/";
mkdirSync(out, { recursive: true });
cpSync("public", out, { recursive: true });
cpSync("src/app/style.css", out + "style.css");
writeFileSync(
  out + "style.css",
  readFileSync(out + "style.css", "utf8").replace("/dm.woff2", "dm.woff2"),
);
let paths = readdirSync(dir, { recursive: true }).filter(
  (p) => p.endsWith(".html") && !p.startsWith("_"),
);
let errors = [];
for (let p of paths) {
  const rel = "../".repeat(p.split("/").length - 1) || "./";
  let h = readFileSync(dir + p, "utf8")
    .replace(/ (srcSet|sizes)="[^"]*"/gi, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<link[^>]+>/g, "")
    .replace(
      "</head>",
      '<link href="' + rel + 'style.css" rel="stylesheet"></head>',
    )
    .replace("</body>", '<script src="' + rel + 'site.js"></script></body>')
    .replace(/(href|src)="\/([^"#?]*)([^"]*)"/g, (_, a, q, s) => {
      let target = a === "src" ? q : (q || "index") + ".html";
      if (
        a === "href" ? !paths.includes(target) : !existsSync("public/" + target)
      )
        errors.push(p + " " + target);
      return a + '="' + rel + target + s + '"';
    });
  mkdirSync(dirname(out + p), { recursive: true });
  writeFileSync(out + p, h);
}
console.log(paths.length, errors.slice(0, 10));
if (errors.length) process.exitCode = 1;
