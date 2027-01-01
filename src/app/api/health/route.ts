export const dynamic = "force-dynamic";

/** Liveness for Docker/Dokploy. */
export function GET() {
  return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
}
