import { ProjectStatus, type Project } from "@prisma/client";

import {
  AdminNotice,
  AdminPageHeader,
  StatusPill,
  adminButtonGhost,
  adminButtonPrimary,
} from "@/components/admin/ui";
import { cn } from "@/components/ui/cn";
import { measureDatabaseLatency } from "@/lib/admin-stats";
import { formatAdminDate, formatAdminTimestamp, formatBytes, formatDuration } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";
import { getProjectCoverMediaStats } from "@/lib/project-covers";

type AdminProjectsPageProps = {
  searchParams: Promise<{ status?: string }>;
};

export default async function AdminProjectsPage({ searchParams }: AdminProjectsPageProps) {
  const { status: statusParam } = await searchParams;
  const filter =
    statusParam === "published"
      ? ProjectStatus.PUBLISHED
      : statusParam === "draft"
        ? ProjectStatus.DRAFT
        : null;

  const prisma = getPrisma();

  let projects: Project[] = [];
  let recentExperience: { id: string; title: string; updatedAt: Date }[] = [];
  let experienceTotal = 0;
  let educationTotal = 0;
  let hasDbError = false;

  try {
    const [allProjects, experiences, experienceCount, educationCount] = await Promise.all([
      prisma.project.findMany({ orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }] }),
      prisma.experienceEntry.findMany({
        select: { id: true, title: true, updatedAt: true },
        orderBy: { updatedAt: "desc" },
        take: 4,
      }),
      prisma.experienceEntry.count(),
      prisma.experienceEntry.count({ where: { category: "EDUCATION" } }),
    ]);

    projects = allProjects;
    recentExperience = experiences;
    experienceTotal = experienceCount;
    educationTotal = educationCount;
  } catch (error) {
    console.error("Failed to load admin projects overview.", error);
    hasDbError = true;
  }

  const database = await measureDatabaseLatency();
  const databaseHealthy = database.ok && !hasDbError;
  const media = await getProjectCoverMediaStats();

  const published = projects.filter((project) => project.status === ProjectStatus.PUBLISHED).length;
  const drafts = projects.length - published;
  const visible = filter ? projects.filter((project) => project.status === filter) : projects;

  const activity = [
    ...projects.slice(0, 8).map((project) => ({
      key: `project-${project.id}`,
      kind: "Project",
      label: project.title,
      at: project.updatedAt,
    })),
    ...recentExperience.map((entry) => ({
      key: `experience-${entry.id}`,
      kind: "Experience",
      label: entry.title,
      at: entry.updatedAt,
    })),
  ]
    .sort((a, b) => b.at.getTime() - a.at.getTime())
    .slice(0, 5);

  const tabs = [
    { key: "all", label: "All", count: projects.length, href: "/admin/projects" },
    { key: "published", label: "Published", count: published, href: "/admin/projects?status=published" },
    { key: "draft", label: "Drafts", count: drafts, href: "/admin/projects?status=draft" },
  ] as const;

  const activeTab = filter === ProjectStatus.PUBLISHED ? "published" : filter === ProjectStatus.DRAFT ? "draft" : "all";
  const publishedShare = projects.length > 0 ? Math.round((published / projects.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <AdminPageHeader
        eyebrow="Control room"
        title="Projects"
        description="Field telemetry portfolio · content operations"
        actions={
          <>
            <a href="/" target="_blank" rel="noopener noreferrer" className={adminButtonGhost}>
              View site <span aria-hidden="true">↗</span>
            </a>
            <a href="/admin/projects/new" className={adminButtonPrimary}>
              + New project
            </a>
          </>
        }
      />

      {hasDbError ? (
        <AdminNotice>
          Cannot reach the database. Check <span className="font-mono">DATABASE_URL</span> and reload.
        </AdminNotice>
      ) : null}

      <section aria-label="Catalogue summary" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <div className="admin-panel p-4">
          <p className="admin-label">Projects</p>
          <div className="mt-3 flex items-baseline justify-between gap-3">
            <p className="text-[2rem] leading-none font-bold tracking-[-0.03em] text-ink">{projects.length}</p>
            <p className="hidden font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3 min-[380px]:block">
              {published} live · {drafts} draft
            </p>
          </div>
          <div aria-hidden="true" className="mt-4 flex h-1 overflow-hidden rounded-full bg-surface-2">
            <span className="bg-signal" style={{ width: `${publishedShare}%` }} />
            <span className="bg-primary" style={{ width: `${100 - publishedShare}%` }} />
          </div>
        </div>

        <div className="admin-panel p-4">
          <p className="admin-label">Published</p>
          <div className="mt-3 flex items-baseline justify-between gap-3">
            <p className="text-[2rem] leading-none font-bold tracking-[-0.03em] text-ink">
              {String(published).padStart(2, "0")}
            </p>
            <p className="hidden font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-signal min-[380px]:block">
              {publishedShare}% of catalogue
            </p>
          </div>
          <p className="mt-4 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3">Visible on the public site</p>
        </div>

        <div className="admin-panel p-4">
          <p className="admin-label">Drafts</p>
          <div className="mt-3 flex items-baseline justify-between gap-3">
            <p className="text-[2rem] leading-none font-bold tracking-[-0.03em] text-ink">
              {String(drafts).padStart(2, "0")}
            </p>
            <p
              className={cn(
                "hidden font-mono text-[0.5625rem] uppercase tracking-[0.1em] min-[380px]:block",
                drafts === 0 ? "text-signal" : "text-primary",
              )}
            >
              {drafts === 0 ? "all clear" : "needs review"}
            </p>
          </div>
          <p className="mt-4 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3">Hidden from visitors</p>
        </div>

        <div className="admin-panel p-4">
          <p className="admin-label">Experience</p>
          <div className="mt-3 flex items-baseline justify-between gap-3">
            <p className="text-[2rem] leading-none font-bold tracking-[-0.03em] text-ink">
              {String(experienceTotal).padStart(2, "0")}
            </p>
            <p className="hidden font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3 min-[380px]:block">
              {educationTotal} education
            </p>
          </div>
          <p className="mt-4 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3">Timeline entries</p>
        </div>
      </section>

      <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section aria-labelledby="projects-table-title" className="admin-panel min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
            <div className="flex items-center gap-2">
              <h2 id="projects-table-title" className="text-sm font-semibold text-ink">
                Projects
              </h2>
              <span className="font-mono text-[0.625rem] text-ink-3">{String(projects.length).padStart(2, "0")}</span>
            </div>

            <nav aria-label="Filter projects" className="flex items-center gap-1">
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
                    <span className={active ? "text-ink-3" : "text-ink-3/70"}>{String(tab.count).padStart(2, "0")}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div
            aria-hidden="true"
            className="hidden grid-cols-[36px_minmax(0,1fr)_190px_92px_76px] gap-3 border-b border-line px-4 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink-3 sm:grid"
          >
            <span>#</span>
            <span>Project</span>
            <span>Tech stack</span>
            <span>Status</span>
            <span>Updated</span>
          </div>

          {visible.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm text-ink-2">No projects in this view.</p>
              <a href="/admin/projects/new" className="mt-3 inline-flex text-xs text-primary hover:underline">
                Create the first one →
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {visible.map((project, index) => (
                <li key={project.id}>
                  <a
                    href={`/admin/projects/${project.id}/edit`}
                    className="group grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 transition-colors duration-(--dur-fast) hover:bg-surface-2 sm:grid-cols-[36px_minmax(0,1fr)_190px_92px_76px]"
                  >
                    <span className="font-mono text-[0.625rem] leading-none text-ink-3">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-ink group-hover:text-primary">{project.title}</span>
                      <span className="mt-1 block truncate font-mono text-[0.625rem] leading-none text-ink-3">/{project.slug}</span>
                    </span>
                    <span className="hidden truncate font-mono text-[0.625rem] text-ink-2 sm:block">
                      {project.techStack.split(",").map((item) => item.trim()).filter(Boolean).join(" · ")}
                    </span>
                    <span className="justify-self-end sm:justify-self-start">
                      <StatusPill status={project.status} />
                    </span>
                    <span className="hidden font-mono text-[0.625rem] text-ink-3 sm:block">{formatAdminDate(project.updatedAt)}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">
            <span>
              Rows 1–{visible.length} of {projects.length}
            </span>
            <span className="hidden sm:block">Click a row to edit</span>
          </div>
        </section>

        <aside className="min-w-0 space-y-3">
          <section aria-labelledby="activity-title" className="admin-panel">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <h2 id="activity-title" className="text-sm font-semibold text-ink">
                Activity
              </h2>
              <span className="admin-label">Recent</span>
            </div>
            {activity.length === 0 ? (
              <p className="px-4 py-6 text-xs text-ink-3">No activity recorded yet.</p>
            ) : (
              <ul className="divide-y divide-line">
                {activity.map((item) => (
                  <li key={item.key} className="flex items-start gap-3 px-4 py-3">
                    <span className="w-[84px] shrink-0 whitespace-nowrap font-mono text-[0.5625rem] leading-4 text-ink-3">
                      {formatAdminTimestamp(item.at)}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block font-mono text-[0.5625rem] uppercase tracking-[0.12em]",
                          item.kind === "Project" ? "text-primary" : "text-signal",
                        )}
                      >
                        Update {item.kind}
                      </span>
                      <span className="mt-1 block truncate text-xs text-ink-2">{item.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="system-title" className="admin-panel">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <h2 id="system-title" className="text-sm font-semibold text-ink">
                System
              </h2>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em]",
                  databaseHealthy ? "text-signal" : "text-primary",
                )}
              >
                <span aria-hidden="true" className="size-1 rounded-full bg-current" />
                {databaseHealthy ? "Healthy" : "Degraded"}
              </span>
            </div>
            <dl className="divide-y divide-line">
              {[
                { label: "Database", value: databaseHealthy ? `${database.latencyMs} ms` : "Unreachable" },
                { label: "Media", value: `${media.count} files · ${formatBytes(media.bytes)}` },
                { label: "Process uptime", value: formatDuration(process.uptime()) },
                { label: "Node", value: process.version },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">{row.label}</dt>
                  <dd className="truncate font-mono text-[0.625rem] text-ink-2">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </div>
  );
}
