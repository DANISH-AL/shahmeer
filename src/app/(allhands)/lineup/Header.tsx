"use client";

import { useEffect, useState } from "react";
import { firstName, profile } from "../profile";
import { Roll } from "../Roll";

const links = [
  ["work", "Work"],
  ["record", "Record"],
];

function Navigation() {
  return (
    <>
      {links.map(([id, name]) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}
        >
          {name}
        </a>
      ))}
    </>
  );
}

export function Header({ count }: { count: number }) {
  const [inContact, setInContact] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInContact(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="ah-header absolute flex items-center justify-between">
        <div className="ah-plate flex items-center">
          <svg aria-hidden="true" viewBox="0 0 42 32" width="36" fill="currentColor">
            {count === 1 ? (
              <g transform="translate(11.2 4.5) scale(1.4)">
                <circle cx="7" cy="3.6" r="3.6" />
                <path d="M.6 15a6.4 6.4 0 1 1 12.8 0Z" />
              </g>
            ) : (
              Array.from({ length: count }, (_, i) => (
                <g key={i} transform={`translate(${(i % 3) * 14} ${Math.floor(i / 3) * 17})`}>
                  <circle cx="7" cy="3.6" r="3.6" />
                  <path d="M.6 15a6.4 6.4 0 1 1 12.8 0Z" />
                </g>
              ))
            )}
          </svg>
          <span className="ah-name">{profile.name}</span>
          <span className="ah-count">Staff: {count}</span>
        </div>
        <nav className="ah-links" aria-label="Portfolio">
          <Navigation />
        </nav>
        <details
          className="ah-menu"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.currentTarget.open = false;
              e.currentTarget.querySelector("summary")?.focus();
            }
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
          }}
        >
          <summary aria-label="Navigation">
            <i />
            <i />
          </summary>
          <nav aria-label="Mobile portfolio">
            <Navigation />
          </nav>
        </details>
      </header>
      <a
        className="ah-button ah-hire fixed"
        href="#contact"
        data-hidden={inContact ? "true" : undefined}
        aria-hidden={inContact || undefined}
        tabIndex={inContact ? -1 : undefined}
      >
        <Roll admit={`It’s just ${firstName}`}>Hire the team</Roll>
        <svg
          viewBox="0 0 26 24"
          width="24"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          <path d="M1 7.5 5.5 3 9 5l5-1 4 1.5L21 3l4 4.5-2.8 4 .3 2-1.6 2h-1l-1.3 2h-1.2l-1.4 2h-1.5L13 21l-2-.5L3.5 14 3 10.5Z" />
          <path d="m22 13-7.5-6-4 3.2c-2.2 1.6-4.1-.6-2.6-2.1L11 5m9 10.5L16 12m1.3 5.5-4-3.5m1.2 5.5-4-3.6" />
        </svg>
      </a>
    </>
  );
}
