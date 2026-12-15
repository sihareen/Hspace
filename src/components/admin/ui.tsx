import type { ReactNode } from "react";

import { cn } from "@/components/ui/cn";

export const adminButtonBase =
  "inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-xs px-4 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-(--dur-fast)";

export const adminButtonPrimary = cn(
  adminButtonBase,
  "bg-primary text-on-primary hover:bg-primary-hover",
);

export const adminButtonGhost = cn(
  adminButtonBase,
  "border border-line text-ink-2 hover:border-line-strong hover:text-ink",
);

type AdminPageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
};

export function AdminPageHeader({ eyebrow, title, description, actions }: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow ? <p className="admin-label">{eyebrow}</p> : null}
        <h1 className="mt-2 text-[1.75rem] leading-none font-bold tracking-[-0.025em] text-ink">{title}</h1>
        {description ? <p className="mt-2 text-sm text-ink-3">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

type AdminNoticeProps = {
  tone?: "error" | "success" | "info";
  children: ReactNode;
};

const noticeTones = {
  error: "border-rose-500/35 bg-rose-500/10 text-rose-200",
  success: "border-signal/30 bg-signal/10 text-signal",
  info: "border-line bg-surface-2 text-ink-2",
} as const;

export function AdminNotice({ tone = "error", children }: AdminNoticeProps) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("rounded-xs border px-4 py-3 text-sm", noticeTones[tone])}>
      {children}
    </div>
  );
}

export function StatusPill({ status }: { status: "PUBLISHED" | "DRAFT" }) {
  const live = status === "PUBLISHED";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xs border px-2 py-1 font-mono text-[0.5625rem] uppercase leading-none tracking-[0.12em]",
        live ? "border-signal/25 bg-signal/10 text-signal" : "border-primary/30 bg-primary/10 text-primary",
      )}
    >
      <span aria-hidden="true" className="size-1 rounded-full bg-current" />
      {live ? "Live" : "Draft"}
    </span>
  );
}
