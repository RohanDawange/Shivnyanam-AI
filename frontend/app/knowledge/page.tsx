import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function getAll() {
  try {
    const res = await fetch(`${API_URL}/api/knowledge`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

const CATEGORY_META: Record<string, { label: string; emoji: string; color: string }> = {
  personalities: { label: "Historical Personalities", emoji: "👑", color: "text-amber-700 bg-amber-50 border-amber-200" },
  forts:         { label: "Maratha Forts",             emoji: "🏰", color: "text-stone-700 bg-stone-50 border-stone-200" },
  battles:       { label: "Key Battles",               emoji: "⚔️", color: "text-red-700 bg-red-50 border-red-200" },
  administration:{ label: "Administration",            emoji: "📜", color: "text-blue-700 bg-blue-50 border-blue-200" },
};

export default async function KnowledgePage() {
  const data = await getAll();

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h1 className="font-display text-2xl font-semibold mb-3">Backend Unavailable</h1>
        <p className="text-stone-500 mb-6">
          Could not connect to the FastAPI backend at <code className="text-saffron">{API_URL}</code>.
        </p>
        <div className="bg-stone-100 rounded-lg p-4 text-left text-sm font-mono text-stone-700 max-w-md mx-auto">
          <p># Start the backend:</p>
          <p>cd backend</p>
          <p>python -m app.rag.ingest</p>
          <p>uvicorn app.main:app --reload --port 8000</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-14">

      <div>
        <h1 className="font-display text-4xl font-semibold">Maratha Encyclopedia</h1>
        <p className="text-stone-500 mt-2">Explore personalities, forts, battles, and administration of Hindavi Swarajya.</p>
      </div>

      {(["personalities", "forts", "battles", "administration"] as const).map((key) => {
        if (!data[key]) return null;
        const meta = CATEGORY_META[key];
        return (
          <section key={key}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-2xl font-semibold flex items-center gap-2">
                <span>{meta.emoji}</span> {meta.label}
              </h2>
              <Link href={`/knowledge/${key}`} className="text-sm text-saffron hover:underline">
                View all →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(data[key] as Array<{ slug: string; name: string; overview: string }>).map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/knowledge/${key}/${entry.slug}`}
                  className="card group"
                >
                  <span className={`badge ${meta.color} mb-2`}>{meta.label}</span>
                  <h3 className="font-semibold group-hover:text-saffron transition-colors">{entry.name}</h3>
                  <p className="text-sm text-stone-500 mt-1 line-clamp-3 leading-relaxed">{entry.overview}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
