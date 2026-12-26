"use client";

import { useEffect, useRef } from "react";
import { firstName, profile } from "../profile";
import { Roll } from "../Roll";
import { edge, Edge, useScene } from "../motion";
import { localClock } from "./clock";
import { ContactHands } from "../hands-v3/ContactHands";

function Clock() {
  const ref = useRef<HTMLTimeElement>(null);
  useEffect(() => {
    const format = localClock(profile.timeZone);
    let timer: ReturnType<typeof setTimeout>;
    function update() {
      const date = new Date();
      ref.current!.textContent = format(date);
      ref.current!.dateTime = date.toISOString();
      timer = setTimeout(update, 60000 - (date.getTime() % 60000));
    }
    update();
    return () => clearTimeout(timer);
  }, []);
  return <time ref={ref} />;
}

export function Contact() {
  const scene = useScene((root) => ({ enter, reduced }) => {
    edge(root, enter, reduced);
  });
  return (
    <section ref={scene} className="ah-contact ah-section" id="contact" aria-labelledby="contact-title">
      <Edge />
      <ContactHands />
      <div className="ah-invite">
        <h2 className="ah-display" id="contact-title">
          Hire one.
          <br />
          Get six.
        </h2>
        <a className="ah-button" href={`mailto:${profile.email}`}>
          <Roll admit={`${firstName} will reply`}>{profile.email}</Roll>
        </a>
        <p>
          {profile.city} <Clock /> ·{" "}
          <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>{profile.phone}</a>
        </p>
      </div>
      <footer className="flex items-center justify-between">
        <span>© {profile.name}</span>
        <a href={profile.code} target="_blank" rel="noreferrer">
          <Roll admit={`By ${firstName}`}>GitHub</Roll>
        </a>
        <a href="#top">
          <Roll admit={`Back to ${firstName}`}>Back to top</Roll>
        </a>
      </footer>
    </section>
  );
}
