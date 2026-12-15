import { uploadCoverImageAction } from "@/app/admin/actions";

type CoverUploadProps = {
  referer: string;
};

export function CoverUpload({ referer }: CoverUploadProps) {
  return (
    <form
      action={uploadCoverImageAction}
      className="space-y-3 rounded-xs border border-dashed border-line bg-surface-2/60 p-4"
    >
      <input type="hidden" name="_referer" value={referer} />

      <p className="admin-label">Upload new cover image</p>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="file"
          name="file"
          accept=".png,.jpg,.jpeg,.webp,.gif"
          required
          className="block w-full max-w-xs text-sm text-ink-2 file:mr-3 file:cursor-pointer file:rounded-xs file:border file:border-line file:bg-surface file:px-3 file:py-2 file:font-mono file:text-[0.625rem] file:font-semibold file:uppercase file:tracking-[0.12em] file:text-ink-2 file:transition-colors hover:file:border-line-strong hover:file:text-ink"
        />
        <button
          type="submit"
          className="inline-flex h-9 items-center justify-center rounded-xs border border-line px-4 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink-2 transition-colors duration-(--dur-fast) hover:border-line-strong hover:text-ink"
        >
          Upload
        </button>
      </div>

      <p className="text-[0.6875rem] leading-relaxed text-ink-3">Max 10 MB. Format: png, jpg, jpeg, webp, gif.</p>
    </form>
  );
}
