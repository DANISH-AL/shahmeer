import type { ReactNode } from "react";

export function Roll({ children, admit }: { children: ReactNode; admit: string }) {
  // The accessible name remains the action, even while the aside is shown.
  return (
    <span className="ah-roll">
      <span>{children}</span>
      <span aria-hidden="true">{admit}</span>
    </span>
  );
}
