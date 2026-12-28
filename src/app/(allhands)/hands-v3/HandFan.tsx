"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Cutout, toolOrder } from "./Cutout";
import { toolFrame } from "./fan";
import styles from "./HandFan.module.css";

const descriptions = ["paintbrush", "laptop", "orange wind-up robot", "magnifying glass", "robot", "yellow API keycap"];
const settled = toolFrame(1);

function wave(button: HTMLButtonElement) {
  if (!button.disabled && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    button.setAttribute("data-wave", "");
  }
}

type Props = {
  firstName: string;
  role: string;
  /** Pass your existing label elements in design, dev, auto, search, ai, tv order. */
  labels?: readonly ReactNode[];
  /** Optional pointer to a pinned, scrollable ancestor. Omit when using bindHandFan. */
  scrollScene?: string;
};

export function HandFan({ firstName, role, labels, scrollScene }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  // Only the two lines on the white card are fitted, using the host's own font.
  useLayoutEffect(() => {
    const node = ref.current!;
    const copy = node.querySelector<HTMLElement>("[data-card-copy]")!;
    const lines = Array.from(copy.children) as HTMLElement[];
    function fit() {
      const room = copy.clientWidth;
      if (!room) return;
      for (const line of lines) {
        const ratio = Math.min(1, room / Math.max(1, line.offsetWidth));
        line.style.transform = "scaleX(" + ratio + ")";
      }
    }
    const observer = new ResizeObserver(fit);
    observer.observe(copy);
    lines.forEach(line => observer.observe(line));
    fit();
    return () => observer.disconnect();
  }, [firstName, role]);

  // A host with an existing scene driver should call bindHandFan instead.
  useLayoutEffect(() => {
    if (!scrollScene) return;
    const node = ref.current!;
    const scene = node.parentElement?.closest<HTMLElement>(scrollScene);
    if (!scene) return;
    const draw = bindHandFan(node);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let near = false, raf = 0;
    function render() {
      raf = 0;
      const rect = scene!.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      draw(range > 0 ? -rect.top / range : 1, media.matches);
    }
    function request() {
      if (near && !raf) raf = requestAnimationFrame(render);
    }
    const io = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) request();
      else { cancelAnimationFrame(raf); raf = 0; }
    }, { rootMargin: "200px" });
    const resize = new ResizeObserver(request);
    io.observe(scene);
    resize.observe(scene);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    media.addEventListener("change", request);
    render();
    return () => {
      io.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      media.removeEventListener("change", request);
      draw(1, false);
    };
  }, [scrollScene]);

  return (
    <div className={styles.fan} ref={ref} data-ah-v3-fan="">
      {toolOrder.map((tool, i) => (
        <button
          key={tool} type="button" className={styles.arm} data-ah-tool={tool}
          aria-label={`Wave the ${descriptions[i]} hand`}
          style={{
            "--ah-side": settled.arms[i].side,
            "--ah-level": (i % 3) - 1,
            "--ah-angle": settled.arms[i].angle + "deg",
          } as CSSProperties}
          onPointerEnter={e => { if (e.pointerType === "mouse") wave(e.currentTarget); }}
          onClick={e => wave(e.currentTarget)}
          onAnimationEnd={e => {
            if ((e.target as Element).tagName === "PICTURE")
              e.currentTarget.removeAttribute("data-wave");
          }}
        >
          <Cutout file={`arm-${tool}`} sizes="(orientation: portrait) 43vw, 28vw" />
          {labels?.[i] != null && <span className={styles.label}>{labels[i]}</span>}
        </button>
      ))}
      <Cutout file="man-front" alt="Holding a white card over his face"
        sizes="(orientation: portrait) 48vw, 26vw" className={styles.person} eager />
      <div className={styles.card} data-card-copy="">
        <b style={{ fontSize: Math.min(22, 79 / Math.max(1, firstName.length)) + "cqw" }}>{firstName}</b>
        <span>{role}</span>
      </div>
    </div>
  );
}

/** Bind once after mount, then feed the existing normalized lineup progress (0 to 1). */
export function bindHandFan(container: HTMLElement) {
  const node = container.hasAttribute("data-ah-v3-fan")
    ? container : container.querySelector<HTMLElement>("[data-ah-v3-fan]");
  if (!node) throw new Error("Mount <HandFan /> before binding its scroll progress.");
  const arms = Array.from(node.querySelectorAll<HTMLButtonElement>("[data-ah-tool]"));
  return (progress: number, reduced = false) => {
    const state = toolFrame(progress, reduced);
    node.toggleAttribute("data-concealed", !state.card);
    arms.forEach((button, i) => {
      const { reach, angle, label } = state.arms[i];
      const disabled = reduced || label < 1;
      if (button.disabled !== disabled) button.disabled = disabled;
      if (disabled) button.removeAttribute("data-wave");
      button.style.setProperty("--ah-reach", String(reach));
      button.style.setProperty("--ah-angle", angle + "deg");
      button.style.setProperty("--ah-label", String(label));
    });
  };
}
