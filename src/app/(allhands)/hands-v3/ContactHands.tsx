"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { Cutout } from "./Cutout";
import { handEntry } from "./hands";
import styles from "./ContactHands.module.css";

/** Place once inside the existing positioned, isolated contact container. */
export function ContactHands() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const layer = ref.current!;
    const hands = Array.from(layer.children) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;

    function draw() {
      frame = 0;
      const bounds = layer.getBoundingClientRect();
      const height = Math.max(1, window.innerHeight);
      const enter = Math.max(0, Math.min(1, (height - bounds.top) / height));
      layer.toggleAttribute("data-reaching", visible && !reduced.matches);
      hands.forEach((hand, i) => {
        hand.style.setProperty("--ah-arrive", String(handEntry(i, enter, reduced.matches)));
      });
    }

    function requestDraw() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestDraw();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        layer.removeAttribute("data-reaching");
      }
    });
    const resize = new ResizeObserver(requestDraw);
    observer.observe(layer);
    resize.observe(layer);
    window.addEventListener("scroll", requestDraw, { capture: true, passive: true });
    window.addEventListener("resize", requestDraw);
    reduced.addEventListener("change", requestDraw);
    draw();

    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestDraw, true);
      window.removeEventListener("resize", requestDraw);
      reduced.removeEventListener("change", requestDraw);
      layer.removeAttribute("data-reaching");
    };
  }, []);

  return (
    <div ref={ref} className={styles.frame} aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className={styles.hand} style={{ "--ah-order": index } as CSSProperties}>
          <div className={styles.slide}>
            <Cutout file="arm-shake" sizes="(orientation: portrait) 66vw, 46vw" />
          </div>
        </div>
      ))}
    </div>
  );
}
