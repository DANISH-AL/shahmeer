"use client";

import { useEffect, useState } from "react";
import { team } from "../team";
import { profile, firstName } from "../profile";
import { Photo } from "../Photo";
import { Roll } from "../Roll";
import { clamp, Edge, edge, useScene } from "../motion";

export function Org() {
  const [open, setOpen] = useState<string | null>(null);
  const scene = useScene((root) => ({ enter, reduced }) => {
    edge(root, enter, reduced);
    root.style.setProperty("--trunk", String(reduced ? 1 : clamp((enter - 0.2) * 5)));
    root.style.setProperty("--branch", String(reduced ? 1 : clamp((enter - 0.4) * 3.5)));
    root.style.setProperty("--leaf", String(reduced ? 1 : clamp((enter - 0.65) * 5)));
  });
  useEffect(() => {
    function fromPhoto() {
      const department = team.find((d) => location.hash === `#dept-${d.id}`);
      if (department) setOpen(department.id);
    }
    fromPhoto();
    window.addEventListener("hashchange", fromPhoto);
    return () => window.removeEventListener("hashchange", fromPhoto);
  }, []);
  return (
    <section
      className="ah-org ah-section"
      id="org"
      ref={scene}
      aria-labelledby="org-title"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(null);
      }}
    >
      <Edge />
      <h2 className="ah-display" id="org-title">
        Everyone reports to {firstName}.
      </h2>
      <div className="ah-boss">
        <span className="ah-tag">{profile.name}</span>
      </div>
      <div className="ah-chart" onMouseLeave={() => setOpen(null)}>
        {team.map((d) => (
          <div
            key={d.id}
            className="ah-report"
            id={`dept-${d.id}`}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setOpen(d.id);
            }}
          >
            <button
              type="button"
              aria-expanded={open === d.id}
              aria-controls={`tools-${d.id}`}
              onClick={(e) => {
                // A pointer entering the portrait may have opened it already.
                // Mouse clicks keep it open. Touch and keyboard presses toggle it.
                const mouse = e.detail > 0 && (e.nativeEvent as PointerEvent).pointerType === "mouse";
                setOpen(!mouse && open === d.id ? null : d.id);
              }}
            >
              <Photo file={`man-${d.id}`} sizes="(max-width: 760px) 32vw, 15vw" />
              <span className="ah-dept">
                <Roll admit={firstName}>{d.name}</Roll>
                <span aria-hidden="true">{open === d.id ? "−" : "+"}</span>
              </span>
            </button>
            <ul id={`tools-${d.id}`} hidden={open !== d.id}>
              {d.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
