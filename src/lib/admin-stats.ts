import { getPrisma } from "@/lib/prisma";

export type DatabaseHealth = {
  ok: boolean;
  latencyMs: number;
};

/** Round-trip time for a trivial query, used by the admin system panel. */
export async function measureDatabaseLatency(): Promise<DatabaseHealth> {
  const startedAt = performance.now();

  try {
    await getPrisma().$queryRaw`SELECT 1`;
    return { ok: true, latencyMs: Math.max(1, Math.round(performance.now() - startedAt)) };
  } catch {
    return { ok: false, latencyMs: 0 };
  }
}
