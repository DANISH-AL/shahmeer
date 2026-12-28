import type { Department } from "./team";

type Asset = `man-${Department | "front"}` | `arm-${Department | "shake"}` | "board" | `work-${string}`;

export function Photo({
  file,
  alt = "",
  sizes,
  eager,
  className,
}: {
  file: Asset;
  alt?: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const widths = file.startsWith("man-")
    ? [225, 450, 950]
    : file.startsWith("work-")
      ? [650, 1300]
      : file === "board"
        ? [750, 1500]
        : [400, 800];
  const base = `/templates/allhands/${file}`;
  if (file.startsWith("work-")) {
    return (
      <picture className={className}>
        <img
          src={`${base}.jpg`}
          alt={alt}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
      </picture>
    );
  }
  const revision = file === "man-auto" || file === "arm-auto" || file === "man-search"
    ? "robot-glass-1"
    : file === "man-tv" || file === "arm-tv"
      ? "backend-api-1"
      : "jacket-card";
  function set(format: string) {
    return widths.map((w) => `${base}-${w}.${format}?v=${revision} ${w}w`).join(", ");
  }
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={`${base}-${widths[0]}.webp?v=${revision}`}
        srcSet={set("webp")}
        alt={alt}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}
