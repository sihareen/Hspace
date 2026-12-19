import { cn } from "@/components/ui/cn";

type HspaceMarkProps = {
  /** Rendered size in pixels (square). */
  size?: number;
  className?: string;
  /** Accessible name. Omit for decorative use next to a text wordmark. */
  label?: string;
};

/**
 * Official Hspace brand icon V1 (Hspace-brand-icon/svg/hspace-icon.svg):
 * white lowercase h on a navy rounded tile, orange dot top-right.
 */
export function HspaceMark({ size = 32, className, label }: HspaceMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      className={cn("shrink-0", className)}
      role={label ? "img" : undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {label ? <title>{label}</title> : null}
      <rect x="36" y="36" width="440" height="440" rx="132" fill="#0F172A" />
      <path
        d="M194.4 379.2 L194.4 141.6 M194.4 251.6 A79.2 79.2 0 0 1 352.8 251.6 L352.8 379.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="61.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="396.8" cy="115.2" r="28.6" fill="#F97316" />
    </svg>
  );
}
