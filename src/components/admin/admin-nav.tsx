"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/components/ui/cn";

const items = [
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/experiences", label: "Experience" },
] as const;

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className="no-scrollbar -mx-1 flex min-w-0 items-center gap-1 overflow-x-auto">
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex h-8 shrink-0 items-center rounded-xs px-3 text-[0.8125rem] font-medium transition-colors duration-(--dur-fast)",
              active ? "bg-surface-2 text-ink" : "text-ink-3 hover:bg-surface hover:text-ink",
            )}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
