import { notFound } from "next/navigation";

import { deleteExperienceAction, updateExperienceAction } from "@/app/admin/actions";
import { ExperienceForm } from "@/components/admin/experience-form";
import { AdminNotice, AdminPageHeader, adminButtonGhost } from "@/components/admin/ui";
import { getPrisma } from "@/lib/prisma";

type EditExperiencePageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EditExperiencePage({ params, searchParams }: EditExperiencePageProps) {
  const { id } = await params;
  const query = await searchParams;
  const errorMessage =
    query.error === "db_error"
      ? "Could not update or delete the entry. Check DATABASE_URL and try again."
      : query.error
        ? "Invalid input. Review every field and try again."
        : null;

  const entry = await getPrisma().experienceEntry.findUnique({ where: { id } });
  if (!entry) {
    notFound();
  }

  const boundUpdateAction = updateExperienceAction.bind(null, entry.id);
  const boundDeleteAction = deleteExperienceAction.bind(null, entry.id);

  return (
    <div className="space-y-4">
      <AdminPageHeader
        eyebrow="Experience"
        title="Edit entry"
        description={entry.title}
        actions={
          <a href="/admin/experiences" className={adminButtonGhost}>
            ← Back to list
          </a>
        }
      />

      {errorMessage ? <AdminNotice>{errorMessage}</AdminNotice> : null}

      <ExperienceForm
        action={boundUpdateAction}
        submitLabel="Update entry"
        defaults={{
          period: entry.period,
          title: entry.title,
          company: entry.company ?? "",
          description: entry.description,
          tags: entry.tags,
          category: entry.category,
          displayOrder: entry.displayOrder,
        }}
      />

      <div className="admin-panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="admin-label">Danger zone</p>
          <p className="mt-2 text-sm text-ink-2">Deleting an entry removes it from the timeline permanently.</p>
        </div>
        <form action={boundDeleteAction}>
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-xs border border-rose-500/40 px-4 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-rose-300 transition-colors duration-(--dur-fast) hover:bg-rose-500/10"
          >
            Delete entry
          </button>
        </form>
      </div>
    </div>
  );
}
