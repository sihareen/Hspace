import Link from "next/link";
import { redirect } from "next/navigation";

import { loginAdminAction } from "@/app/admin/actions";
import { AdminNotice } from "@/components/admin/ui";
import { HspaceMark } from "@/components/brand/hspace-mark";
import { getAdminSessionFromCookies } from "@/lib/auth";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const session = await getAdminSessionFromCookies();
  if (session) {
    redirect("/admin/projects");
  }

  const params = await searchParams;
  const showError = params.error === "invalid_credentials" || params.error === "invalid_input";

  return (
    <main className="admin-shell flex min-h-screen flex-col">
      <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center px-6 py-16">
        <div className="flex items-center gap-3">
          <HspaceMark size={40} label="HSPACE" />
          <div>
            <p className="text-sm font-bold tracking-[0.08em] text-ink">HSPACE</p>
            <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-ink-3">Operations</p>
          </div>
        </div>

        <div className="mt-10">
          <p className="admin-label">Restricted area</p>
          <h1 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-ink">Sign in</h1>
          <p className="mt-2 text-sm text-ink-3">Content operations console. Authorized access only.</p>
        </div>

        {showError ? (
          <div className="mt-6">
            <AdminNotice>Login failed. Check your email and password, then try again.</AdminNotice>
          </div>
        ) : null}

        <form action={loginAdminAction} className="mt-7 space-y-5">
          <label className="block space-y-2">
            <span className="admin-label">Email</span>
            <input name="email" type="email" required autoComplete="username" className="admin-field" />
          </label>

          <label className="block space-y-2">
            <span className="admin-label">Password</span>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="current-password"
              className="admin-field"
            />
          </label>

          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center rounded-xs bg-primary px-6 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-on-primary transition-colors duration-(--dur-fast) hover:bg-primary-hover"
          >
            Sign in
          </button>
        </form>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink-3">
          <span>Session · 12 hours</span>
          <Link href="/" className="transition-colors duration-(--dur-fast) hover:text-ink">
            Back to site <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
