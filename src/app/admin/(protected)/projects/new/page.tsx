import { createProjectAction } from "@/app/admin/actions";
import { ProjectForm } from "@/components/admin/project-form";
import { AdminNotice, AdminPageHeader, adminButtonGhost } from "@/components/admin/ui";
import { listProjectCoverFiles } from "@/lib/project-covers";

type NewProjectPageProps = {
  searchParams: Promise<{ error?: string; upload?: string; message?: string; file?: string }>;
};

export default async function NewProjectPage({ searchParams }: NewProjectPageProps) {
  const params = await searchParams;
  const coverFiles = await listProjectCoverFiles();
  const errorMessage =
    params.error === "invalid_cover"
      ? "That cover file is not valid. Pick one from the available images."
      : params.error === "db_error"
        ? "Could not save the project. Check DATABASE_URL and try again."
        : params.error
          ? "Invalid input. Review every field and try again."
          : null;

  const uploadMessage =
    params.upload === "success"
      ? `File "${params.file}" uploaded.`
      : params.upload === "error"
        ? params.message
          ? decodeURIComponent(params.message)
          : "Upload failed."
        : null;

  return (
    <div className="space-y-4">
      <AdminPageHeader
        eyebrow="Projects"
        title="New project"
        description="Publish a new case study to the portfolio."
        actions={
          <a href="/admin/projects" className={adminButtonGhost}>
            ← Back to list
          </a>
        }
      />

      {errorMessage ? <AdminNotice>{errorMessage}</AdminNotice> : null}

      {uploadMessage ? (
        <AdminNotice tone={params.upload === "success" ? "success" : "error"}>{uploadMessage}</AdminNotice>
      ) : null}

      <ProjectForm action={createProjectAction} submitLabel="Create project" coverFiles={coverFiles} referer="/admin/projects/new" />
    </div>
  );
}
