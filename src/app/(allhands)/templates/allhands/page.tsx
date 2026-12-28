import type { Metadata } from "next";
import { profile, firstName } from "../../profile";
import { team } from "../../team";
import { Motion } from "../../motion";
import { HireButton } from "../../lineup/Header";
import { Lineup } from "../../lineup/Lineup";
import { Work } from "../../work/Work";
import { Org } from "../../org/Org";
import { RecordSection } from "../../record/Record";
import { Contact } from "../../contact/Contact";

export const metadata: Metadata = {
  title: `${profile.name} — All Hands`,
  description: `Meet the team. It's one guy. ${profile.name} is a full-stack developer in ${profile.city} working across ${team.map((d) => d.name.toLowerCase()).join(", ")}.`,
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  email: profile.email,
  sameAs: [profile.code, profile.portfolio],
  homeLocation: { "@type": "City", name: profile.city },
  jobTitle: team.find((d) => d.id === "dev")?.role,
  knowsAbout: team.flatMap((d) => [d.name, ...d.tools]),
};

export default function AllHands() {
  return (
    <main className="ah" id="top" aria-label={`${firstName}’s portfolio`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <a className="ah-skip" href="#work">
        Skip to work
      </a>
      <Motion />
      <HireButton />
      <Lineup />
      <Work />
      <Org />
      <RecordSection />
      <Contact />
    </main>
  );
}
