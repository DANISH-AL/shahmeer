"use client";

import { useState, type CSSProperties } from "react";
import { team } from "../team";
import { firstName, profile } from "../profile";
import { Photo } from "../Photo";
import { clamp, useScene } from "../motion";
import { Header } from "./Header";
import { lineup } from "./geometry";
import { HandFan, bindHandFan } from "../hands-v3/HandFan";

const cast = lineup(0).people;
const classPhoto = lineup(0, true).people;
const cardRole = team.find((d) => d.id === "dev")?.role ?? "Full-stack developer";

export function Lineup() {
  const [count, setCount] = useState<number>(team.length);
  const scene = useScene((root) => {
    const people = root.querySelectorAll<HTMLElement>(".ah-person");
    const drawHands = bindHandFan(root);
    const card = root.querySelector<HTMLElement>(".ah-cardman")!;
    let last: number = team.length;
    let walking = false;
    return ({ progress: p, portrait, reduced, resized }) => {
      // Compute a unitless scale only on resize. This also covers browsers
      // that cannot divide two lengths in CSS calc().
      if (resized) {
        const zoom = card.offsetHeight / Math.max(1, people[0].offsetHeight);
        root.style.setProperty("--zoom", String(zoom));
      }
      const frame = lineup(p, portrait, reduced);
      const moving = !reduced && p > 0.04;
      if (moving !== walking) {
        walking = moving;
        root.toggleAttribute("data-walking", walking);
      }
      if (last !== frame.count) {
        last = frame.count;
        setCount(last);
      }
      root.style.setProperty("--exit", String(reduced ? +frame.card : clamp((p - 0.035) * 4.2)));
      root.style.setProperty("--reveal", String(frame.reveal));
      card.style.visibility = frame.card ? "visible" : "hidden";
      frame.people.forEach((s, i) => {
        const node = people[i];
        node.style.visibility = s.visible ? "visible" : "hidden";
        if (!s.visible) return;
        node.style.setProperty("--travel", String(s.travel));
        node.style.setProperty("--x", String(s.x));
        node.style.setProperty("--row", String(s.y));
        node.style.setProperty("--bob", s.bob + "px");
        node.style.setProperty("--tilt", s.tilt + "deg");
      });
      drawHands(p, reduced);
    };
  });

  return (
    <section className="ah-opening" ref={scene} aria-labelledby="team-title">
      <div className="ah-stage sticky top-0 overflow-hidden">
        <Header count={count} />
        <h1 id="team-title" className="ah-meet ah-display">
          Meet the <span>team.</span>
        </h1>
        <h2 className="ah-one ah-display">
          <span>It’s one</span> <span>guy.</span>
        </h2>
        <div className="ah-line">
          {team.map((d, i) => (
            <a
              key={d.id}
              href={`#dept-${d.id}`}
              aria-label={`${d.name} — see tools`}
              className="ah-person"
              style={
                {
                  "--slot": cast[i].x,
                  "--row-slot": classPhoto[i].x,
                  "--row": classPhoto[i].y,
                  "--layer": cast[i].z,
                  "--row-layer": classPhoto[i].z,
                } as CSSProperties
              }
            >
              <div className="ah-hop">
                <Photo
                  file={`man-${d.id}`}
                  alt={`${profile.name} holding ${d.prop}`}
                  sizes="(orientation: portrait) 33vw, 18vw"
                  eager
                />
                <span className="ah-tag">{d.name}</span>
              </div>
            </a>
          ))}
          <div className="ah-cardman" id="hands">
            <HandFan
              firstName={firstName}
              role={cardRole}
              labels={team.map((d) => (
                <span className="ah-tag" key={d.id}>
                  {d.name}
                </span>
              ))}
            />
          </div>
        </div>
        <div className="ah-cue flex items-center justify-center" aria-hidden="true">
          <svg width="16" height="22" viewBox="0 0 16 22" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 1v19m-7-7 7 7 7-7" />
          </svg>
          Scroll to meet them
        </div>
      </div>
    </section>
  );
}
