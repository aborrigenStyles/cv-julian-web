"use client";

import { useEffect, useState } from "react";
import { person } from "@/data/cv";

type Repo = { name: string; html_url: string; pushed_at: string; language: string | null; description: string | null };

// Actividad real de GitHub, pedida en el navegador. Si la API falla, no se muestra nada.
export default function GitHubPulse() {
  const [data, setData] = useState<{ count: number; repos: Repo[] } | null>(null);

  useEffect(() => {
    const u = person.githubUser;
    Promise.all([
      fetch(`https://api.github.com/users/${u}`).then((r) => (r.ok ? r.json() : Promise.reject())),
      fetch(`https://api.github.com/users/${u}/repos?sort=pushed&per_page=4`).then((r) => (r.ok ? r.json() : Promise.reject())),
    ])
      .then(([user, repos]) => setData({ count: user.public_repos, repos }))
      .catch(() => {});
  }, []);

  return (
    <div className="pulse-panel">
      <a className="gh-card" href={person.github} target="_blank" rel="noopener">
        <span className="gh-user">github.com/{person.githubUser}</span>
        <span className="gh-count">{data ? `${data.count} repositorios públicos` : "Repositorios públicos"}</span>
        <span className="gh-cta">Abrir perfil de GitHub</span>
      </a>
      <div className="gh-feed" aria-live="polite">
        <p className="gh-feed-title"><span className="live" aria-hidden="true" />Actividad reciente</p>
        {data ? (
          <ul>
            {data.repos.map((r) => (
              <li key={r.name}>
                <a href={r.html_url} target="_blank" rel="noopener">{r.name}</a>
                <span>{r.language ?? "Código"}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="gh-wait">Cargando actividad desde GitHub…</p>
        )}
      </div>
    </div>
  );
}
