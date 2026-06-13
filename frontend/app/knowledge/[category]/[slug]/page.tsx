import Link from "next/link";
import { notFound } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const CATEGORY_LABELS: Record<string, string> = {
  personalities: "Personalities",
  forts: "Forts",
  battles: "Battles",
  administration: "Administration",
};

export default async function EntryPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const res = await fetch(`${API_URL}/api/knowledge/${category}/${slug}`, { cache: "no-store" });
  if (!res.ok) notFound();
  const entry = await res.json();

  return (
    <article className="max-w-3xl mx-auto px-6 py-12">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8">
        <Link href="/knowledge" className="hover:text-saffron">Encyclopedia</Link>
        <span>›</span>
        <Link href={`/knowledge/${category}`} className="hover:text-saffron capitalize">
          {CATEGORY_LABELS[category] ?? category}
        </Link>
        <span>›</span>
        <span className="text-stone-600">{entry.name}</span>
      </nav>

      {/* Entry header */}
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold leading-tight">{entry.name}</h1>
        {(entry.birth || entry.death) && (
          <p className="text-sm text-stone-400 mt-2">
            {entry.birth} {entry.death ? `— ${entry.death}` : ""}
          </p>
        )}
        {entry.overview && (
          <p className="mt-4 text-lg text-stone-600 leading-relaxed border-l-4 border-saffron pl-4">
            {entry.overview}
          </p>
        )}
      </header>

      {/* Main details */}
      {entry.details && (
        <section className="prose prose-stone max-w-none">
          <p className="text-stone-700 leading-loose whitespace-pre-line">{entry.details}</p>
        </section>
      )}

      {/* Extra structured fields */}
      {entry.opponents && (
        <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-lg">
          <p className="text-xs font-semibold uppercase tracking-wide text-red-600 mb-1">Opponents</p>
          <p className="text-sm text-stone-700">{entry.opponents}</p>
        </div>
      )}

      {entry.location && (
        <div className="mt-4 p-4 bg-stone-50 border border-stone-100 rounded-lg">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500 mb-1">Location</p>
          <p className="text-sm text-stone-700">{entry.location}</p>
        </div>
      )}

      {/* Ask AI button */}
      <div className="mt-10 flex flex-col sm:flex-row gap-3">
        <Link
          href={`/chat?q=${encodeURIComponent("Tell me more about " + entry.name)}`}
          className="btn-primary"
        >
          Ask AI about {entry.name}
        </Link>
        <Link
          href={`/story?topic=${encodeURIComponent(entry.name)}`}
          className="btn-secondary"
        >
          Read a story about this
        </Link>
      </div>
    </article>
  );
}
