import { openSync } from "fontkit";
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const font = openSync("public/dm.woff2").getVariation({ wght: 720 });
function lettering(str, x, y, size, ink, blue = ink) {
  const run = font.layout(str);
  const scale = size / font.unitsPerEm;
  return run.glyphs
    .map((g, i) => {
      const path =
        '<path fill="' +
        (i >= run.glyphs.length - 4 ? blue : ink) +
        '" transform="translate(' +
        x.toFixed(3) +
        " " +
        y +
        ") scale(" +
        scale +
        " " +
        -scale +
        ')" d="' +
        g.path.toSVG() +
        '"/>';
      x += run.positions[i].xAdvance * scale - size * 0.043;
      return path;
    })
    .join("");
}
const mark = readFileSync("public/mark.svg", "utf8").replace(
  "<svg ",
  '<svg width="52" height="44" ',
);
for (const mode of ["light", "dark"]) {
  const blue = mode === "light" ? "#007D78" : "#45E7CD";
  const lockup =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 242 48" width="242" height="48" role="img" aria-label="UnifiedLive">' +
    mark.replaceAll("#45E7CD", blue).replaceAll("#42BAFF",mode==="light"?"#045ED6":"#42BAFF") +
    lettering(
      "UnifiedLive",
      60,
      35,
      35,
      mode === "light" ? "#051728" : "white",
      blue,
    ) +
    "</svg>";
  writeFileSync("public/logo-" + mode + ".svg", lockup);
}
const title =
  '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">' +
  lettering("Connected", 54, 265, 76, "#ffffff") +
  lettering("technology.", 54, 342, 76, "#ffffff") +
  lettering("Intelligent", 54, 447, 76, "#45E7CD") +
  lettering("operations.", 54, 524, 76, "#45E7CD") +
  "</svg>";
const model = await sharp("public/workplace.webp").resize(660).png().toBuffer();
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#051728" },
})
  .composite([
    { input: model, left: 525, top: 100, blend: "screen" },
    { input: "public/logo-dark.svg", left: 52, top: 55 },
    { input: Buffer.from(title) },
  ])
  .jpeg({ quality: 90 })
  .toFile("public/social.jpg");
for (const name of [
  "workplace",
  "office",
  "studio",
  "desk",
  "team",
  "ops",
  "rack",
  "lobby",
]) {
  const src = sharp("public/" + name + ".webp");
  await src
    .resize(720)
    .webp({ quality: 80 })
    .toFile("public/" + name + "-720.webp");
}
