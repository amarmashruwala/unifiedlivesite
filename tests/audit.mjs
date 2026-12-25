import fs from "node:fs";
const root = "preview/",
  temp = ".audit/";
fs.cpSync(root, temp, { recursive: true });
fs.copyFileSync("node_modules/axe-core/axe.min.js", temp + "axe.js");
const pages = fs
  .readdirSync(root, { recursive: true })
  .filter((p) => p.endsWith(".html"));
const cases = pages.map((n) => [n, 390]);
for (let n of [
  "index",
  "contact",
  "technology-ecosystem",
  "solutions",
  "open-source-solutions",
  "services/managed-services-operations",
  "industries",
  "solutions/meeting-rooms",
])
  for (let w of [320, 375, 430, 768, 1024, 1120, 1280, 1440, 1920, 2400])
    cases.push([n + ".html", w]);
for (let n of pages) {
  let extra =
    '<script src="' +
    "../".repeat(n.split("/").length - 1) +
    'axe.js"></script>';
  fs.writeFileSync(
    temp + n,
    fs.readFileSync(root + n, "utf8").replace(
      "</body>",
      (n === "index.html" || n === "contact.html" ? extra : "") +
        `<script>
onload=async()=>{
const issues=[],check=(b,s)=>{if(!b)issues.push(s)},q=s=>document.querySelector(s);
try{
await document.fonts.ready;
check(document.documentElement.scrollWidth<=innerWidth+1,'overflow '+document.documentElement.scrollWidth)
if(q('.model')){
check(document.querySelectorAll('.pin').length===4,'workplace layers')
q('.orbit button:last-of-type').click();check(q('.eco>div:last-child>div:last-child').hidden===false,'orb')
q('#status').selectedIndex=2;q('#status').dispatchEvent(new Event('change'));check(document.querySelectorAll('.stat:not([hidden])').length===2,'dash')
if(innerWidth<760){q('#hamb').click();check(q('nav').classList.contains('visible'),'mobile');q('#hamb').click()}
}
if(q('#finder')){document.querySelectorAll('#finder select').forEach(s=>s.selectedIndex=1);q('#finder').requestSubmit();check(!q('#matches').hidden&&q('#matches .btn').href.includes('Business'),'finder')}
if(q('#filters')){q('#filters input').value='Zabbix';q('#filters input').dispatchEvent(new Event('input',{bubbles:true}));check(document.querySelectorAll('[data-cat]:not([hidden])').length===1,'filter')}
if(q('#tco')){q('fieldset label:nth-of-type(3) input').value=10;q('#tco').oninput();check(q('output').value==='360','cost')}
if(window.axe&&[390,1440].includes(innerWidth)){const a=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});issues.push(...a.violations.map(v=>v.id+v.nodes[0].target))}
}catch(e){issues.push(e.message)}
parent.postMessage([location.pathname.split('/').pop(),innerWidth,issues],'*')}
</script></body>`,
    ),
  );
}
fs.writeFileSync(
  temp + "audit.html",
  `<body><pre id="report"></pre><script>let jobs=${JSON.stringify(cases)},done=0,issues=[];function next(){if(!jobs.length)return;let [n,w]=jobs.shift(),f=document.createElement('iframe');f.style='position:absolute;left:0;top:0;opacity:0;width:'+w+'px;height:850px;border:none';f.src=n;document.body.append(f)}
onmessage=e=>{let f=[...document.querySelectorAll('iframe')].find(i=>i.contentWindow===e.source);if(!f)return;f.remove();done++;if(e.data[2].length)issues.push(e.data);report.textContent=done+' / ${cases.length} '+JSON.stringify(issues);next()};for(let i=0;i<4;i++)next()</script></body>`,
);
