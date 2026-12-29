"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const project = open === null ? null : projects[open];

  useEffect(() => {
    const d = dialog.current;
    if (open === null) d.close();
    else {
      if (!d.open) d.showModal();
      d.scrollTop = 0;
    }
  }, [open]);

  const step = (n) => setOpen((i) => (i + n + projects.length) % projects.length);

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="tabs">
        {categories.map((c) => (
          <button key={c} className="btn" aria-pressed={c === filter} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <div className="grid" id="g">
        {projects.map((p, i) => (
          <button key={p.name} className="card proj" hidden={filter !== "All" && p.category !== filter} onClick={() => setOpen(i)}>
            <img src={p.images[0]} alt="" loading="lazy" />
            <div className="pt"><small>{p.category}</small><h3>{p.name}</h3></div>
          </button>
        ))}
      </div>

      <dialog id="d" ref={dialog} onClose={() => setOpen(null)}>
        {project && (
          <>
            <div className="ph">
              <span>
                <button onClick={() => step(-1)}>← Previous</button>{" "}
                <button onClick={() => step(1)}>Next →</button>
              </span>
              <button onClick={() => setOpen(null)}>Close ✕</button>
            </div>
            <div className="pb" key={project.name}>
              <div className="pi">
                <span className="tag">{project.category}</span>
                <h2>{project.name}</h2>
                <p>{project.description}</p>
                <dl>
                  <dt>Service</dt>
                  <dd>{project.service}</dd>
                  {project.instagram && (
                    <>
                      <dt>Instagram</dt>
                      <dd><a href={`https://www.instagram.com/${project.instagram}/`} target="_blank" rel="noopener noreferrer">@{project.instagram}</a></dd>
                    </>
                  )}
                </dl>
                <a className="btn" href="#contact" onClick={() => setOpen(null)}>Start a similar project</a>
              </div>
              <div className="pw">
                <div className={project.images.length === 1 ? "pg one" : "pg"}>
                  {project.images.map((src) => <img key={src} src={src} alt={`${project.name} work`} />)}
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
