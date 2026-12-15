import { ProjectStatus } from "@prisma/client";

import { CoverUpload } from "./cover-upload";

type ProjectFormDefaults = {
  title?: string;
  description?: string;
  projectLabels?: string[];
  techStack?: string;
  externalUrl?: string;
  coverImageFileName?: string;
  galleryImageFileNames?: string[];
  existingCoverImagesRaw?: string;
  displayOrder?: number;
  status?: ProjectStatus;
};

type ProjectFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  submitLabel: string;
  coverFiles: string[];
  referer: string;
  defaults?: ProjectFormDefaults;
};

const PROJECT_LABELS = ["IoT", "AI", "Data"] as const;

export function ProjectForm({ action, submitLabel, coverFiles, referer, defaults }: ProjectFormProps) {
  return (
    <div className="space-y-3">
      <CoverUpload referer={referer} />

      <form action={action} className="admin-panel space-y-6 p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="admin-label">Title</span>
            <input name="title" required defaultValue={defaults?.title} className="admin-field" />
          </label>

          <label className="block space-y-2">
            <span className="admin-label">External URL</span>
            <input name="externalUrl" type="url" required defaultValue={defaults?.externalUrl} className="admin-field" />
          </label>
        </div>

        <label className="block space-y-2">
          <span className="admin-label">Description</span>
          <textarea name="description" rows={5} required defaultValue={defaults?.description} className="admin-field" />
        </label>

        <div className="grid gap-5 sm:grid-cols-3">
          <label className="block space-y-2">
            <span className="admin-label">Labels</span>
            <select name="projectLabels" multiple defaultValue={defaults?.projectLabels ?? []} className="admin-field h-28 py-2">
              {PROJECT_LABELS.map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
            <p className="text-[0.6875rem] leading-relaxed text-ink-3">Select more than one with Ctrl/Cmd + click.</p>
          </label>

          <label className="block space-y-2 sm:col-span-2">
            <span className="admin-label">Tech stack (comma separated)</span>
            <input name="techStack" required defaultValue={defaults?.techStack} placeholder="LoRa, MQTT, Node.js" className="admin-field" />
          </label>

          <label className="block space-y-2">
            <span className="admin-label">Display order</span>
            <input
              name="displayOrder"
              type="number"
              min={0}
              step={1}
              required
              defaultValue={defaults?.displayOrder ?? 0}
              className="admin-field"
            />
            <p className="text-[0.6875rem] leading-relaxed text-ink-3">Lower numbers appear first.</p>
          </label>

          <label className="block space-y-2">
            <span className="admin-label">Status</span>
            <select name="status" defaultValue={defaults?.status ?? ProjectStatus.DRAFT} className="admin-field">
              <option value={ProjectStatus.DRAFT}>Draft</option>
              <option value={ProjectStatus.PUBLISHED}>Published</option>
            </select>
          </label>
        </div>

        <div className="h-px w-full bg-line" />

        <label className="block space-y-2">
          <span className="admin-label">Cover image (thumbnail)</span>
          <select
            name="coverImageFileName"
            defaultValue={defaults?.coverImageFileName ?? ""}
            disabled={coverFiles.length === 0}
            className="admin-field"
          >
            <option value="">Auto from gallery</option>
            {coverFiles.map((fileName) => (
              <option key={`cover-${fileName}`} value={fileName}>
                {fileName}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2">
          <span className="admin-label">Gallery images (popup slider)</span>
          <select
            name="galleryImageFileNames"
            multiple
            defaultValue={defaults?.galleryImageFileNames ?? []}
            disabled={coverFiles.length === 0}
            className="admin-field h-44 py-2"
          >
            {coverFiles.map((fileName) => (
              <option key={fileName} value={fileName}>
                {fileName}
              </option>
            ))}
          </select>
          <p className="text-[0.6875rem] leading-relaxed text-ink-3">
            Use Ctrl/Cmd + click to select several images. The cover is taken from the field above, or from the first
            gallery image.
          </p>
          {coverFiles.length === 0 ? (
            <p className="text-[0.6875rem] leading-relaxed text-amber-300">
              No image files yet. Add files to <span className="font-mono">public/project-covers</span> and refresh.
            </p>
          ) : null}
        </label>

        <input type="hidden" name="existingCoverImagesRaw" value={defaults?.existingCoverImagesRaw ?? ""} />

        <button
          type="submit"
          className="inline-flex h-10 w-full items-center justify-center rounded-xs bg-primary px-6 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-on-primary transition-colors duration-(--dur-fast) hover:bg-primary-hover sm:w-auto"
        >
          {submitLabel}
        </button>
      </form>
    </div>
  );
}
