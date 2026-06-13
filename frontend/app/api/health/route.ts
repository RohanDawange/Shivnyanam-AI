export const runtime = "nodejs";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function GET() {
  try {
    const res = await fetch(`${API_URL}/health`, { cache: "no-store" });
    if (!res.ok) {
      return Response.json({ ok: false, mode: "offline", status: res.status }, { status: 200 });
    }
    return Response.json({ ok: true, mode: "online", backend: await res.json() });
  } catch {
    return Response.json({ ok: false, mode: "offline" }, { status: 200 });
  }
}
