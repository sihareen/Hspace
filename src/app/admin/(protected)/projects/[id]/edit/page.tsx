import { notFound } from "next/navigation";

import { deleteProjectAction, updateProjectAction } from "@/app/admin/actions";
import { ProjectForm } from "@/components/admin/project-form";
import { AdminNotice, AdminPageHeader, adminButtonGhost } from "@/components/admin/ui";
import { listProjectCoverFiles, parseLocalCoverFileNamesFromStoredImages } from "@/lib/project-covers";
import { getPrisma } from "@/lib/prisma";

type EditProjectPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; upload?: string; message?: string; file?: string }>;
};

export default async function EditProjectPage({ params, searchParams }: EditProjectPageProps) {
  const { id } = await params;
  const query = await searchParams;
  const coverFiles = await listProjectCoverFiles();
  const errorMessage =
    query.error === "invalid_cover"
      ? "That cover file is not valid. Pick one from the available images."
      : query.error === "db_error"
        ? "Could not update or delete the project. Check DATABASE_URL and try again."
        : query.error
          ? "Invalid input. Review every field and try again."
          : null;

  const uploadMessage =
    query.upload === "success"
      ? `File "${query.file}" uploaded.`
      : query.upload === "error"
        ? query.message
          ? decodeURIComponent(query.message)
          : "Upload failed."
        : null;

  const project = await getPrisma().project.findUnique({ where: { id } });
  if (!project) {
    notFound();
  }

  const currentCoverFileNames = parseLocalCoverFileNamesFromStoredImages(project.coverImage);
  const currentCoverFileName = currentCoverFileNames[0] ?? "";
  const currentGalleryFileNames = currentCoverFileNames.slice(1);
  const currentProjectLabels = project.labels
    ? project.labels
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
        .map((label) => (label === "Embedded" ? "IoT" : label))
        .filter((label, index, arr) => arr.indexOf(label) === index)
    : [];

  const boundUpdateAction = updateProjectAction.bind(null, project.id);
  const boundDeleteAction = deleteProjectAction.bind(null, project.id);

  return (
    <div className="space-y-4">
      <AdminPageHeader
        eyebrow="Projects"
        title="Edit project"
        description={project.title}
        actions={
          <a href="/admin/projects" className={adminButtonGhost}>
            ← Back to list
          </a>
        }
      />

      {errorMessage ? <AdminNotice>{errorMessage}</AdminNotice> : null}

      {uploadMessage ? (
        <AdminNotice tone={query.upload === "success" ? "success" : "error"}>{uploadMessage}</AdminNotice>
      ) : null}

      <ProjectForm
        action={boundUpdateAction}
        submitLabel="Update project"
        coverFiles={coverFiles}
        referer={`/admin/projects/${id}/edit`}
        defaults={{
          title: project.title,
          description: project.description,
          projectLabels: currentProjectLabels,
          techStack: project.techStack,
          externalUrl: project.externalUrl,
          coverImageFileName: currentCoverFileName,
          galleryImageFileNames: currentGalleryFileNames,
          existingCoverImagesRaw: project.coverImage ?? "",
          displayOrder: project.displayOrder,
          status: project.status,
        }}
      />

      <div className="admin-panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="admin-label">Danger zone</p>
          <p className="mt-2 text-sm text-ink-2">Deleting a project removes it from the portfolio permanently.</p>
        </div>
        <form action={boundDeleteAction}>
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-xs border border-rose-500/40 px-4 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-rose-300 transition-colors duration-(--dur-fast) hover:bg-rose-500/10"
          >
            Delete project
          </button>
        </form>
      </div>
    </div>
  );
}
