import { createExperienceAction } from "@/app/admin/actions";
import { ExperienceForm } from "@/components/admin/experience-form";
import { AdminNotice, AdminPageHeader, adminButtonGhost } from "@/components/admin/ui";

type NewExperiencePageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function NewExperiencePage({ searchParams }: NewExperiencePageProps) {
  const params = await searchParams;
  const errorMessage =
    params.error === "db_error"
      ? "Could not save the entry. Check DATABASE_URL and try again."
      : params.error
        ? "Invalid input. Review every field and try again."
        : null;

  return (
    <div className="space-y-4">
      <AdminPageHeader
        eyebrow="Experience"
        title="New entry"
        description="Add a role, field project or education item to the timeline."
        actions={
          <a href="/admin/experiences" className={adminButtonGhost}>
            ← Back to list
          </a>
        }
      />

      {errorMessage ? <AdminNotice>{errorMessage}</AdminNotice> : null}

      <ExperienceForm action={createExperienceAction} submitLabel="Create entry" />
    </div>
  );
}
