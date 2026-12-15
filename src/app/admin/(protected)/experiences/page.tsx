import { ExperienceCategory, type ExperienceEntry } from "@prisma/client";

import { AdminNotice, AdminPageHeader, adminButtonPrimary } from "@/components/admin/ui";
import { cn } from "@/components/ui/cn";
import { formatAdminDate } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";

type AdminExperiencesPageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default async function AdminExperiencesPage({ searchParams }: AdminExperiencesPageProps) {
  const { type } = await searchParams;
  const filter =
    type === "experience"
      ? ExperienceCategory.EXPERIENCE
      : type === "education"
        ? ExperienceCategory.EDUCATION
        : null;

  let entries: ExperienceEntry[] = [];
  let hasDbError = false;

  try {
    entries = await getPrisma().experienceEntry.findMany({
      orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
    });
  } catch (error) {
    console.error("Failed to load experience entries.", error);
    hasDbError = true;
  }

  const experienceCount = entries.filter((entry) => entry.category === ExperienceCategory.EXPERIENCE).length;
  const educationCount = entries.length - experienceCount;
  const visible = filter ? entries.filter((entry) => entry.category === filter) : entries;

  const tabs = [
    { key: "all", label: "All", count: entries.length, href: "/admin/experiences" },
    { key: "experience", label: "Experience", count: experienceCount, href: "/admin/experiences?type=experience" },
    { key: "education", label: "Education", count: educationCount, href: "/admin/experiences?type=education" },
  ] as const;

  const activeTab =
    filter === ExperienceCategory.EXPERIENCE ? "experience" : filter === ExperienceCategory.EDUCATION ? "education" : "all";

  return (
    <div className="space-y-4">
      <AdminPageHeader
        eyebrow="Control room"
        title="Experience"
        description="Career timeline · roles, education and field work"
        actions={
          <a href="/admin/experiences/new" className={adminButtonPrimary}>
            + New entry
          </a>
        }
      />

      {hasDbError ? (
        <AdminNotice>
          Cannot reach the database. Check <span className="font-mono">DATABASE_URL</span> and reload.
        </AdminNotice>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Total entries", value: entries.length, note: "timeline items" },
          { label: "Experience", value: experienceCount, note: "roles & work" },
          { label: "Education", value: educationCount, note: "degrees & study" },
        ].map((card) => (
          <div key={card.label} className="admin-panel flex items-baseline justify-between gap-3 p-4">
            <div>
              <p className="admin-label">{card.label}</p>
              <p className="mt-3 text-[2rem] leading-none font-bold tracking-[-0.03em] text-ink">
                {String(card.value).padStart(2, "0")}
              </p>
            </div>
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3">{card.note}</p>
          </div>
        ))}
      </div>

      <section aria-labelledby="experience-table-title" className="admin-panel min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            <h2 id="experience-table-title" className="text-sm font-semibold text-ink">
              Experience
            </h2>
            <span className="font-mono text-[0.625rem] text-ink-3">{String(entries.length).padStart(2, "0")}</span>
          </div>

          <nav aria-label="Filter experience" className="flex items-center gap-1">
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <a
                  key={tab.key}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-6 items-center gap-1.5 rounded-xs px-2 font-mono text-[0.5625rem] uppercase tracking-[0.12em] transition-colors duration-(--dur-fast)",
                    active ? "bg-surface-2 text-ink" : "text-ink-3 hover:text-ink",
                  )}
                >
                  {tab.label}
                  <span className="text-ink-3/70">{String(tab.count).padStart(2, "0")}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <div
          aria-hidden="true"
          className="hidden grid-cols-[36px_minmax(0,1fr)_120px_150px_76px] gap-3 border-b border-line px-4 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink-3 sm:grid"
        >
          <span>#</span>
          <span>Entry</span>
          <span>Category</span>
          <span>Period</span>
          <span>Updated</span>
        </div>

        {visible.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <p className="text-sm text-ink-2">No entries in this view.</p>
            <a href="/admin/experiences/new" className="mt-3 inline-flex text-xs text-primary hover:underline">
              Add the first one →
            </a>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {visible.map((entry, index) => {
              const isEducation = entry.category === ExperienceCategory.EDUCATION;
              return (
                <li key={entry.id}>
                  <a
                    href={`/admin/experiences/${entry.id}/edit`}
                    className="group grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 transition-colors duration-(--dur-fast) hover:bg-surface-2 sm:grid-cols-[36px_minmax(0,1fr)_120px_150px_76px]"
                  >
                    <span className="font-mono text-[0.625rem] leading-none text-ink-3">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-ink group-hover:text-primary">{entry.title}</span>
                      <span className="mt-1 block truncate font-mono text-[0.625rem] leading-none text-ink-3">
                        {entry.company ?? "—"}
                      </span>
                    </span>
                    <span className="justify-self-end sm:justify-self-start">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-xs border px-2 py-1 font-mono text-[0.5625rem] uppercase leading-none tracking-[0.12em]",
                          isEducation ? "border-line bg-surface-2 text-ink-2" : "border-signal/25 bg-signal/10 text-signal",
                        )}
                      >
                        <span aria-hidden="true" className="size-1 rounded-full bg-current" />
                        {isEducation ? "Education" : "Experience"}
                      </span>
                    </span>
                    <span className="hidden font-mono text-[0.625rem] text-ink-2 sm:block">{entry.period}</span>
                    <span className="hidden font-mono text-[0.625rem] text-ink-3 sm:block">{formatAdminDate(entry.updatedAt)}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">
          <span>
            Rows 1–{visible.length} of {entries.length}
          </span>
          <span className="hidden sm:block">Click a row to edit</span>
        </div>
      </section>
    </div>
  );
}
