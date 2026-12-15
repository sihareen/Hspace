import { cn } from "@/components/ui/cn";

type HspaceMarkProps = {
  /** Rendered size in pixels (square). */
  size?: number;
  className?: string;
  /** Accessible name. Omit for decorative use next to a text wordmark. */
  label?: string;
};

/**
 * HSPACE orbit monogram (from the brand exploration board).
 * Navy H, light-blue orbit, orange satellite — drawn on the light icon tile.
 */
export function HspaceMark({ size = 32, className, label }: HspaceMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="142 148 224 224"
      className={cn("shrink-0 rounded-[22%] ring-1 ring-black/[0.06]", className)}
      role={label ? "img" : undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {label ? <title>{label}</title> : null}
      <rect x="142" y="148" width="224" height="224" fill="#F5F7FB" />
      <path
        d="M160.737 315 C148.311 293.477 180.888 251.405 233.5 221.029 C286.112 190.653 338.836 183.477 351.263 205 C363.689 226.523 331.112 268.595 278.5 298.971 C225.888 329.347 173.164 336.523 160.737 315 Z"
        fill="none"
        stroke="#AFC5FF"
        strokeWidth="1.1"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <rect x="206" y="200" width="24" height="120" fill="#0B1220" />
      <rect x="282" y="200" width="24" height="120" fill="#0B1220" />
      <rect x="206" y="252" width="100" height="16" fill="#0B1220" />
      <circle cx="351" cy="205" r="7" fill="#FF7A45" />
    </svg>
  );
}
