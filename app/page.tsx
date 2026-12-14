import Orbit from "@/components/Orbit";
import Constellation from "@/components/Constellation";
import GitHubPulse from "@/components/GitHubPulse";
import { person, highlights, experience, skills, projects, education, languages } from "@/data/cv";

const CV_PDF = "/cv-julian-briseno.pdf";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Saltar al contenido</a>
      <header className="topbar">
        <a href="#top" className="mark" aria-label="Inicio">JB</a>
        <nav aria-label="Secciones">
          <a href="#experiencia">Experiencia</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#stack">Stack</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className="icon-link" href={person.github} target="_blank" rel="noopener" aria-label="GitHub de Julián"><GitHubIcon /></a>
        <a className="btn btn-small" href={CV_PDF} download>Descargar CV</a>
      </header>

      <main id="main">
        <div className="hero-wrap">
        <Constellation />
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="status"><span className="pulse" aria-hidden="true" />{person.availability}</p>
            <h1>
              <span className="h1-name">{person.name}</span>
              <span className="h1-role">{person.role}</span>
            </h1>
            <p className="lede">{person.headline}.</p>
            <div className="cta-row">
              <a className="btn" href={`mailto:${person.email}?subject=Oportunidad%20para%20Juli%C3%A1n`}>Escríbeme</a>
              <a className="btn btn-ghost" href={CV_PDF} download>Descargar CV en PDF</a>
              <a className="btn btn-ghost" href={person.github} target="_blank" rel="noopener"><GitHubIcon />GitHub</a>
            </div>
            <p className="meta">{person.location}, {person.workPermit.toLowerCase()}</p>
          </div>
          <Orbit />
        </section>
        </div>

        <section className="readouts" aria-label="Datos clave">
          {highlights.map((h) => (
            <div key={h.label} className="readout">
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </div>
          ))}
        </section>

        <section className="section about" aria-labelledby="sobre-mi">
          <h2 id="sobre-mi">Sobre mí</h2>
          <p>{person.summary}</p>
        </section>

        <section className="section" id="experiencia" aria-labelledby="exp-title">
          <h2 id="exp-title">Experiencia</h2>
          <ol className="timeline">
            {experience.map((j) => (
              <li key={j.company} id={`exp-${j.year}`} className="job">
                <div className="job-when">
                  <span className="job-year">{j.year}</span>
                  <span className="job-range">{j.start} – {j.end}</span>
                </div>
                <article className="job-body">
                  <h3>
                    {j.role}
                    <span className="job-co">{j.company}{j.client ? ` para ${j.client}` : ""}</span>
                  </h3>
                  <p className="job-context">{j.context}</p>
                  <ul>
                    {j.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <ul className="tags" aria-label="Tecnologías">
                    {j.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" id="proyectos" aria-labelledby="proj-title">
          <div className="section-head">
            <h2 id="proj-title">Proyectos en GitHub</h2>
            <a className="link" href={person.github} target="_blank" rel="noopener">Ver todos los repositorios</a>
          </div>
          <GitHubPulse />
          <div className="projects">
            {projects.map((p) => (
              <article key={p.repo} className="project">
                <h3><a href={`${person.github}/${p.repo}`} target="_blank" rel="noopener">{p.name}</a></h3>
                <p>{p.description}</p>
                <ul className="tags" aria-label="Tecnologías">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <p className="repo-links">
                  <a href={`${person.github}/${p.repo}`} target="_blank" rel="noopener">Código</a>
                  {p.admin && <a href={`${person.github}/${p.admin}`} target="_blank" rel="noopener">Panel admin</a>}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-title">
          <h2 id="stack-title">Stack</h2>
          <dl className="stack">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section edu" aria-labelledby="edu-title">
          <h2 id="edu-title">Formación e idiomas</h2>
          <div className="edu-grid">
            <p><strong>{education.degree}</strong><br />{education.school}, {education.years}</p>
            {languages.map((l) => (
              <p key={l.name}><strong>{l.name}</strong><br />{l.level}</p>
            ))}
          </div>
        </section>

        <section className="contact" id="contacto" aria-labelledby="contact-title">
          <h2 id="contact-title">¿Hablamos?</h2>
          <p>Busco un equipo donde construir producto con Angular, Ionic o Next.js.</p>
          <div className="cta-row">
            <a className="btn" href={`mailto:${person.email}?subject=Oportunidad%20para%20Juli%C3%A1n`}>{person.email}</a>
            <a className="btn btn-ghost" href={`tel:${person.phoneHref}`}>{person.phone}</a>
            <a className="btn btn-ghost" href={person.github} target="_blank" rel="noopener"><GitHubIcon />GitHub</a>
            <a className="btn btn-ghost" href={`https://wa.me/${person.phoneHref.replace("+", "")}`} target="_blank" rel="noopener">WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>{person.name}, 2026. Hecho con Next.js. Código y proyectos en <a href={person.github} target="_blank" rel="noopener">github.com/{person.githubUser}</a>.</p>
      </footer>
    </>
  );
}
