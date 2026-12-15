import type { ReactNode } from "react";
import { FiLogOut } from "react-icons/fi";

import { logoutAdminAction } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/admin-nav";
import { HspaceMark } from "@/components/brand/hspace-mark";
import { requireAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

function initialsFrom(name: string, email: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
}

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  const session = await requireAdminSession();
  const initials = initialsFrom(session.name, session.email);

  return (
    <div className="admin-shell flex min-h-screen flex-col">
      <a
        href="#admin-main"
        className="sr-only-focusable absolute top-2 left-2 z-50 rounded-xs bg-primary px-4 py-2 text-sm font-semibold text-on-primary"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:gap-4 lg:px-8">
          <a
            href="/admin/projects"
            className="flex shrink-0 items-center gap-2.5 rounded-xs"
            aria-label="HSPACE operations, go to projects"
          >
            <HspaceMark size={30} label="HSPACE" />
            <span className="hidden leading-none sm:block">
              <span className="block text-[0.9375rem] font-bold tracking-[0.08em] text-ink">HSPACE</span>
              <span className="mt-1 block font-mono text-[0.5rem] uppercase tracking-[0.2em] text-ink-3">
                Operations
              </span>
            </span>
          </a>

          <span aria-hidden="true" className="hidden h-6 w-px shrink-0 bg-line md:block" />

          <AdminNav />

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-8 items-center gap-1.5 rounded-xs px-2 text-xs text-ink-3 transition-colors duration-(--dur-fast) hover:bg-surface hover:text-ink lg:inline-flex"
            >
              View site
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in new tab)</span>
            </a>

            <span className="hidden items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-signal md:inline-flex">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
              Online
            </span>

            <span aria-hidden="true" className="hidden h-6 w-px bg-line sm:block" />

            <div className="flex items-center gap-2">
              <span className="hidden max-w-[180px] truncate text-xs text-ink-2 sm:block" title={session.email}>
                {session.email}
              </span>
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-xs border border-line bg-surface-2 font-mono text-[0.625rem] font-medium tracking-[0.08em] text-ink-2"
              >
                {initials}
              </span>
            </div>

            <form action={logoutAdminAction}>
              <button
                type="submit"
                aria-label="Log out"
                title="Log out"
                className="grid size-8 place-items-center rounded-xs border border-line text-ink-3 transition-colors duration-(--dur-fast) hover:border-line-strong hover:text-ink"
              >
                <FiLogOut aria-hidden="true" className="size-3.5" />
              </button>
            </form>
          </div>
        </div>
      </header>

      <main
        id="admin-main"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        {children}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-4 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-ink-3 sm:px-6 lg:px-8">
          <span>HSPACE · Content operations</span>
          <span>Asia/Jakarta · UTC+07:00</span>
        </div>
      </footer>
    </div>
  );
}
