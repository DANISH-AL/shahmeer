"use client";

import { edge, Edge, useScene } from "../motion";
import { team, type Department } from "../team";
import { firstName, profile } from "../profile";
import { Photo } from "../Photo";
import { Roll } from "../Roll";

const jobs: [string, string, string, Department][] = [
  ["2025–Now", "Full-Stack Developer", "MERN & Next.js (Self-Learning)", "dev"],
  ["2025–Now", "BookVault Marketplace", "Next.js, TypeScript & MySQL", "search"],
  ["2025–Now", "MERN Blog Platform", "React, Node.js & Redux Toolkit", "auto"],
  ["2024–Now", "Frontend & UI", "React, Tailwind & Dark Mode", "design"],
  ["2024–Now", "API & AI Integration", "REST APIs & Next.js Routes", "ai"],
  ["2024–Now", "Backend & REST APIs", "Node.js, Express & Next.js", "tv"],
  ["2024–28", "BS Software Engineering", "KFUEIT, Rahim Yar Khan", "dev"],
];

export function RecordSection() {
  const scene = useScene(
    (root) =>
      ({ enter, reduced }) =>
        edge(root, enter, reduced),
  );
  function select(dept: Department) {
    const pictures = scene.current?.querySelectorAll<HTMLPictureElement>("picture");
    pictures?.forEach((photo, i) => {
      photo.style.visibility = team[i].id === dept ? "visible" : "hidden";
    });
  }
  return (
    <section ref={scene} id="record" className="ah-record ah-section" aria-labelledby="record-title">
      <Edge />
      <h2 className="ah-display" id="record-title">
        Seven jobs. Same guy.
      </h2>
      <div className="ah-history">
        <div className="ah-employee" aria-hidden="true">
          {team.map((d) => (
            <Photo
              key={d.id}
              file={`man-${d.id}`}
              className={jobs[0][3] === d.id ? "current" : undefined}
              sizes="(max-width: 700px) 30vw, 22vw"
            />
          ))}
        </div>
        <div>
          <ol>
            {jobs.map(([years, role, employer, id]) => (
              <li
                key={`${years}-${role}`}
                tabIndex={0}
                onPointerEnter={() => select(id)}
                onPointerDown={() => select(id)}
                onFocus={() => select(id)}
              >
                <span>{years}</span>
                <b>{role}</b>
                <span>{employer}</span>
              </li>
            ))}
          </ol>
          <div className="ah-school flex items-center justify-between">
            <p>BS Software Engineering · KFUEIT, Rahim Yar Khan</p>
            <a className="ah-button" href={`mailto:${profile.email}?subject=Full%20record`}>
              <Roll admit={`${firstName} will send it`}>Ask for the full record</Roll>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
