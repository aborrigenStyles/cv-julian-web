# CV web de Julián Briseño

Web del CV en Next.js (exportación estática) + PDF generado desde los mismos datos.

## Editar el CV
Todo el contenido está en `data/cv.ts`. Cambia ahí y se actualizan la web y el PDF.

## Comandos
```bash
npm install
npx playwright install chromium   # solo la primera vez, para generar el PDF
npm run dev                       # http://localhost:3000
npm run cv:pdf                    # regenera public/cv-julian-briseno.pdf
npm run build                     # PDF + web estática en /out
```

## Publicar
- Firebase (tu dominio actual julianbriseno-99.web.app): `npm run build && firebase deploy --only hosting`
- Vercel: importa el repo; define `NEXT_PUBLIC_SITE_URL` con la URL final.
- Si cambias de dominio, actualiza `NEXT_PUBLIC_SITE_URL` (o el valor por defecto en `data/cv.ts`) para que canonical, sitemap y Open Graph apunten bien.

## SEO incluido
Metadata y Open Graph/Twitter con imagen `public/og.png`, canonical, JSON-LD (ProfilePage + Person),
`sitemap.xml`, `robots.txt`, manifest, HTML semántico, `lang="es"` y PDF con texto seleccionable (apto para ATS).
