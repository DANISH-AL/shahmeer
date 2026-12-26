"use client";

import { useLayoutEffect, useRef } from "react";
import Lenis from "lenis";

const preference = "(prefers-reduced-motion: reduce)";
export const clamp = (x: number) => Math.min(1, Math.max(0, x));

// Lenis only needs a clock while there is wheel momentum. Keep anchor links,
// touch, keyboard scrolling and browser history native.
export function Motion() {
  useLayoutEffect(() => {
    const media = matchMedia(preference);
    let lenis: Lenis | undefined;
    let raf = 0;
    function tick(time: number) {
      raf = 0;
      lenis?.raf(time);
      if (lenis?.isScrolling === "smooth") wake();
    }
    function wake() {
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      lenis?.destroy();
      lenis = undefined;
    }
    function init() {
      stop();
      if (media.matches) return;
      lenis = new Lenis({ autoRaf: false, lerp: 0.13, stopInertiaOnNavigate: true });
      lenis.on("virtual-scroll", wake);
    }
    init();
    media.addEventListener("change", init);
    return () => {
      stop();
      media.removeEventListener("change", init);
    };
  }, []);
  return null;
}

type Frame = {
  progress: number;
  enter: number;
  reduced: boolean;
  portrait: boolean;
  resized: boolean;
};
type Setup = (root: HTMLElement) => (frame: Frame) => void;

export function useScene(setup: Setup) {
  const ref = useRef<HTMLElement>(null);
  const start = useRef(setup);
  useLayoutEffect(() => {
    const root = ref.current!;
    const reduced = matchMedia(preference);
    const portrait = matchMedia("(orientation: portrait)");
    root.dataset.live = "true";
    const draw = start.current(root);
    let raf = 0;
    let near = false;
    let lastSize = "";
    function render() {
      raf = 0;
      const bounds = root.getBoundingClientRect();
      const height = window.innerHeight;
      const sizeKey = window.innerWidth + "x" + height;
      draw({
        progress: clamp(-bounds.top / Math.max(1, bounds.height - height)),
        enter: clamp((height - bounds.top) / height),
        reduced: reduced.matches,
        portrait: portrait.matches,
        resized: sizeKey !== lastSize,
      });
      lastSize = sizeKey;
    }
    function request() {
      if (near && !raf) raf = requestAnimationFrame(render);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) request();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(root);
    const size = new ResizeObserver(request);
    size.observe(root);
    const listeners = [window, reduced, portrait] as const;
    window.addEventListener("scroll", request, { passive: true });
    listeners.forEach((t) => t.addEventListener(t === window ? "resize" : "change", request));
    render();
    return () => {
      observer.disconnect();
      size.disconnect();
      window.removeEventListener("scroll", request);
      listeners.forEach((t) => t.removeEventListener(t === window ? "resize" : "change", request));
      cancelAnimationFrame(raf);
      delete root.dataset.live;
    };
  }, []);
  return ref;
}

// Six short tabs make up the leading edge of each new ground.
export function Edge() {
  return (
    <div className="ah-edge" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <i
          key={i}
          style={{ transform: `scaleY(calc(var(--edge,0) * ${[0.35, 0.9, 0.55, 1, 0.32, 0.68][i]}))` }}
        />
      ))}
    </div>
  );
}
export function edge(root: HTMLElement, enter: number, reduced: boolean) {
  root.style.setProperty("--edge", reduced ? "0" : String(1 - clamp(enter * 1.15)));
}
