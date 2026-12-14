// Genera public/cv-julian-briseno.pdf a partir de data/cv.ts
// Uso: node --experimental-strip-types scripts/cv-pdf.mts  (requiere: npm i -D playwright && npx playwright install chromium)
import { writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { person, experience, skills, projects, education, languages, SITE_URL } from "../data/cv.ts";

const root = resolve(import.meta.dirname, "..");
const font = (p: string) => readFileSync(resolve(root, "node_modules", p)).toString("base64");
const site = SITE_URL.replace(/^https?:\/\//, "");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>CV ${person.name}</title>
<style>
@font-face{font-family:Unb;src:url(data:font/woff2;base64,${font("@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2")})}
@font-face{font-family:Plex;font-weight:400;src:url(data:font/woff2;base64,${font("@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2")})}
@font-face{font-family:Plex;font-weight:600;src:url(data:font/woff2;base64,${font("@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2")})}
@page{size:A4;margin:14mm 15mm 14mm}
*{box-sizing:border-box}
body{margin:0;font-family:Plex,Arial,sans-serif;font-size:10.4pt;line-height:1.42;color:#18233A}
a{color:inherit;text-decoration:none}
header{display:flex;gap:16px;align-items:center;padding-bottom:11px;border-bottom:2px solid #0C1628}
h1{font-family:Unb;font-weight:700;font-size:23pt;letter-spacing:-.5px;margin:0;line-height:1.05;color:#0C1628}
.role{font-size:12pt;color:#13798A;font-weight:600;margin-top:3px}
.contact{font-size:9.2pt;color:#3D4B66;margin-top:5px}
.contact span{white-space:nowrap;margin-right:12px}
h2{font-family:Unb;font-weight:600;font-size:11pt;color:#0C1628;margin:13px 0 6px;padding-bottom:3px;border-bottom:1px solid #C9D3E3}
p{margin:0}
.job{margin-bottom:8px;break-inside:avoid}
.jh{display:flex;justify-content:space-between;gap:10px}
.jt{font-weight:600;color:#0C1628}
.jd{color:#3D4B66;white-space:nowrap;font-size:9.6pt}
.jc{color:#13798A;font-weight:600;font-size:9.8pt}
.ctx{color:#56637D;font-size:9.6pt}
ul{margin:3px 0 0;padding-left:15px}
li{margin-bottom:1.5px}
.sk{display:grid;grid-template-columns:115px 1fr;gap:2px 10px;font-size:9.8pt}
.sk b{font-weight:600;color:#0C1628}
.pj{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;font-size:9.6pt}
.pj b{color:#0C1628}
.pj span{color:#56637D}
.two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
</style></head><body>
<header>
  <div>
    <h1>${person.name}</h1>
    <div class="role">${person.role} | Angular, Ionic, Capacitor, Next.js y Spring Boot</div>
    <div class="contact">
      <span>${person.phone}</span><span><a href="mailto:${person.email}">${person.email}</a></span>
      <span><a href="${SITE_URL}">${site}</a></span><span><a href="${person.github}">github.com/${person.githubUser}</a></span>
      <span>${person.location} (${person.workPermit.toLowerCase()})</span><span>${person.availability}</span>
    </div>
  </div>
</header>

<h2>Perfil profesional</h2>
<p>${esc(person.summary)}</p>

<h2>Experiencia laboral</h2>
${experience.map((j) => `<div class="job">
  <div class="jh"><span class="jt">${j.role}</span><span class="jd">${j.start} – ${j.end}</span></div>
  <div class="jc">${j.company}${j.client ? ` (${j.client})` : ""}</div>
  <div class="ctx">${esc(j.context)}</div>
  <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
</div>`).join("")}

<h2>Habilidades técnicas</h2>
<div class="sk">${skills.map((s) => `<b>${s.group}</b><span>${esc(s.items.join(", "))}</span>`).join("")}</div>

<h2>Proyectos personales (github.com/${person.githubUser})</h2>
<div class="pj">${projects.slice(0, 6).map((p) => `<p><a href="${person.github}/${p.repo}"><b>${p.name}</b></a> <span>(${p.stack.join(", ")})</span><br>${esc(p.description)}</p>`).join("")}</div>

<div class="two">
  <div><h2>Formación</h2><p><b>${education.degree}</b>, ${education.school} (${education.years})</p></div>
  <div><h2>Idiomas</h2><p>${languages.map((l) => `<b>${l.name}:</b> ${l.level}`).join("<br>")}</p></div>
</div>
</body></html>`;

const out = resolve(root, "scripts/cv.html");
writeFileSync(out, html);

const { chromium } = await import("playwright");
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage();
await page.goto("file://" + out);
await page.waitForTimeout(400);
await page.pdf({ path: resolve(root, "public/cv-julian-briseno.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log("PDF generado en public/cv-julian-briseno.pdf");
