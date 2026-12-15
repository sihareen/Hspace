import { ExperienceCategory } from "@prisma/client";

type ExperienceFormDefaults = {
  period?: string;
  title?: string;
  company?: string;
  description?: string;
  tags?: string;
  category?: ExperienceCategory;
  displayOrder?: number;
};

type ExperienceFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  submitLabel: string;
  defaults?: ExperienceFormDefaults;
};

export function ExperienceForm({ action, submitLabel, defaults }: ExperienceFormProps) {
  return (
    <form action={action} className="admin-panel space-y-6 p-5 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="admin-label">Period</span>
          <input name="period" required defaultValue={defaults?.period} placeholder="2024 - Present" className="admin-field" />
        </label>

        <label className="block space-y-2">
          <span className="admin-label">Type</span>
          <select name="category" defaultValue={defaults?.category ?? ExperienceCategory.EXPERIENCE} className="admin-field">
            <option value={ExperienceCategory.EXPERIENCE}>Experience</option>
            <option value={ExperienceCategory.EDUCATION}>Education</option>
          </select>
        </label>
      </div>

      <label className="block space-y-2">
        <span className="admin-label">Title</span>
        <input name="title" required defaultValue={defaults?.title} placeholder="IoT & AI Engineer" className="admin-field" />
      </label>

      <label className="block space-y-2">
        <span className="admin-label">Company / Institution</span>
        <input
          name="company"
          defaultValue={defaults?.company}
          placeholder="PT Example / University Name"
          className="admin-field"
        />
      </label>

      <label className="block space-y-2">
        <span className="admin-label">Description</span>
        <textarea name="description" rows={5} required defaultValue={defaults?.description} className="admin-field" />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="admin-label">Tags (comma separated)</span>
          <input name="tags" required defaultValue={defaults?.tags} placeholder="IoT, Embedded, AI" className="admin-field" />
        </label>

        <label className="block space-y-2">
          <span className="admin-label">Display order</span>
          <input name="displayOrder" type="number" min={0} defaultValue={defaults?.displayOrder ?? 0} className="admin-field" />
        </label>
      </div>

      <button
        type="submit"
        className="inline-flex h-10 w-full items-center justify-center rounded-xs bg-primary px-6 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-on-primary transition-colors duration-(--dur-fast) hover:bg-primary-hover sm:w-auto"
      >
        {submitLabel}
      </button>
    </form>
  );
}
