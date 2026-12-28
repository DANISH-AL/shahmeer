const tools = ["design", "dev", "auto", "search", "ai", "tv"] as const;
export type Tool = (typeof tools)[number];
export const toolOrder = tools;
type File = `man-${Tool | "front"}` | `arm-${Tool | "shake"}` | "board";
const armHeight = { design: 175, dev: 259, auto: 183, search: 180, ai: 229, tv: 211, shake: 241 };

// Preserve the source canvases. The transparent margins are part of the animation.
export function Cutout({
  file, sizes, alt = "", eager = false, className,
}: {
  file: File;
  sizes: string;
  alt?: string;
  eager?: boolean;
  className?: string;
}) {
  const widths = file.startsWith("man-") ? [225, 450, 950] : file === "board" ? [750, 1500] : [400, 800];
  const height = file.startsWith("man-") ? 2510 : file === "board" ? 1071 :
    armHeight[file.slice(4) as keyof typeof armHeight];
  const revision = file === "man-auto" || file === "arm-auto" || file === "man-search"
    ? "robot-glass-1"
    : file === "man-tv" || file === "arm-tv"
      ? "backend-api-1"
      : "jacket-card";
  const url = (width: number, ext: string) =>
    `/templates/allhands/${file}-${width}.${ext}?v=${revision}`;
  const srcSet = (ext: string) => widths.map(w => `${url(w, ext)} ${w}w`).join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={url(widths[0], "webp")} srcSet={srcSet("webp")} sizes={sizes}
        width={widths[widths.length - 1]} height={height} alt={alt}
        loading={eager ? "eager" : "lazy"} decoding="async" draggable={false}
      />
    </picture>
  );
}
