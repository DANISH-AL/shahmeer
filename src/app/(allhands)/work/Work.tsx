"use client";

import { useState } from "react";
import { edge, Edge, useScene } from "../motion";
import { Photo } from "../Photo";
import { Roll } from "../Roll";
import { firstName, profile } from "../profile";
import { team } from "../team";
import { featured, projects, type Project } from "./projects";
import { moveBoardHands } from "../hands-v3/boardHands";

function Visit({ project }: { project: Project }) {
  return project.url ? (
    <a className="ah-button" href={project.url}>
      <Roll admit={`${firstName} built it`}>Visit site</Roll>
    </a>
  ) : null;
}

function Thumbnail({ project }: { project: Project }) {
  return (
    <article>
      <Photo
        file={`work-${project.slug}`}
        alt={`${project.name} homepage`}
        sizes="(max-width: 700px) 90vw, 23vw"
      />
      <h3>{project.name}</h3>
      <p>{project.line}</p>
      <Visit project={project} />
    </article>
  );
}

export function Work() {
  const [active, setActive] = useState(0);
  const scene = useScene((root) => {
    const displays = root.querySelectorAll<HTMLElement>(".ah-board");
    let last = 0;
    return ({ progress, reduced, enter }) => {
      edge(root, enter, reduced);
      const index = moveBoardHands(displays, progress, reduced);
      if (index !== last && index >= 0) {
        last = index;
        setActive(index);
      }
    };
  });
  const project = featured[active];
  return (
    <div className="ah-work ah-section" id="work">
      <section ref={scene} className="ah-featured" aria-label="Selected work">
        <Edge />
        <div className="ah-show">
          <div className="ah-boards">
            {featured.map((p) => (
              <div key={p.slug} className="ah-board" aria-hidden={project !== p}>
                <Photo file="board" className="ah-hands" sizes="(orientation: portrait) 99vw, 62vw" />
                <Photo
                  file={`work-${p.slug}`}
                  className="ah-screen"
                  alt={`${p.name} homepage`}
                  sizes="(orientation: portrait) 85vw, 49vw"
                />
              </div>
            ))}
          </div>
          <div className="ah-case" aria-live="polite">
            <span className="ah-tag">Selected work</span>
            <h2 className="ah-display">{project.name}</h2>
            <p>{project.line}</p>
            <dl>
              {project.credits.map((id) => (
                <div key={id}>
                  <dt>{team.find((d) => d.id === id)?.name}</dt>
                  <dd>{profile.name}</dd>
                </div>
              ))}
            </dl>
            <Visit project={project} />
          </div>
        </div>
      </section>
      <section className="ah-more">
        <h2 className="ah-display">More work.</h2>
        <div className="ah-projects">
          {projects.map((p) => (
            <Thumbnail project={p} key={p.slug} />
          ))}
        </div>
      </section>
    </div>
  );
}
