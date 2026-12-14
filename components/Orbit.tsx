"use client";

import { useEffect, useState } from "react";
import { experience, person } from "@/data/cv";

// Mapa orbital de la carrera: cada órbita es un año, cada nodo una empresa.
// Pasa solo de una empresa a otra hasta que el visitante toca un nodo.
const angles = [-28, 212, 128, 320, 250];
const jobs = [...experience].reverse(); // 2019 en la órbita interior
const orbitTitle = `Órbitas de experiencia: ${jobs.map((j) => `${j.company} ${j.year}`).join(", ")}`;

export default function Orbit() {
  const [active, setActive] = useState(jobs.length - 1);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + jobs.length - 1) % jobs.length), 4200);
    return () => window.clearInterval(id);
  }, [auto]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const job = jobs[active];
  const pos = (i: number) => {
    const r = 100 + i * 38;
    const a = (angles[i] * Math.PI) / 180;
    return { r, x: Math.cos(a) * r, y: Math.sin(a) * r };
  };
  const p = pos(active);

  return (
    <figure className="orbit">
      <svg viewBox="-280 -280 560 560" role="img" aria-labelledby="orbit-title">
        <title id="orbit-title">{orbitTitle}</title>
        <defs>
          <radialGradient id="glow" r="0.5">
            <stop offset="0" stopColor="#6FE3EC" stopOpacity="0.18" />
            <stop offset="1" stopColor="#6FE3EC" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6FE3EC" stopOpacity="0" />
            <stop offset="1" stopColor="#6FE3EC" stopOpacity="0.28" />
          </linearGradient>
          <clipPath id="face"><circle r="62" /></clipPath>
        </defs>
        <circle r="270" fill="url(#glow)" />
        <g className="orbit-sweep">
          <path d="M0 0 L262 0 A262 262 0 0 0 226.9 -131 Z" fill="url(#sweep)" />
        </g>
        {jobs.map((j, i) => (
          <circle key={`ring-${j.year}`} r={pos(i).r} className={i === active ? "ring ring-active" : "ring"} />
        ))}
        <line x1="0" y1="0" x2={p.x} y2={p.y} className="beam" key={`beam-${active}`} />
        {jobs.map((j, i) => {
          const { x, y } = pos(i);
          const right = x >= 0;
          const on = i === active;
          const tx = x + (right ? 14 : -14);
          return (
            <g
              key={j.company}
              className={on ? "node node-on" : "node"}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${j.company}, ${j.year}`}
              onClick={() => pick(i)}
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pick(i)}
            >
              <circle cx={x} cy={y} r="18" className="hit" />
              {on && <circle cx={x} cy={y} r="7" className="ping" />}
              <circle cx={x} cy={y} r={on ? 7 : 5} className="dot" />
              <text x={tx} y={y - 2} textAnchor={right ? "start" : "end"} className="node-name">
                {j.orbitLabel ?? j.client ?? j.company}
              </text>
              <text x={tx} y={y + 14} textAnchor={right ? "start" : "end"} className="node-year">
                {String(j.year)}
              </text>
            </g>
          );
        })}
        <circle r="66" className="face-ring" />
        <image href={person.photo} x="-66" y="-66" width="132" height="132" clipPath="url(#face)" preserveAspectRatio="xMidYMid slice" />
      </svg>
      <figcaption className="hud" aria-live="polite">
        <span className="hud-when">{job.start} – {job.end}</span>
        <strong className="hud-role">{job.role}</strong>
        <span className="hud-co">{job.company}{job.client ? ` para ${job.client}` : ""}</span>
        <span className="hud-stack">{job.stack.join("  /  ")}</span>
        <a className="hud-link" href={`#exp-${job.year}`}>Ver esta experiencia</a>
      </figcaption>
    </figure>
  );
}
