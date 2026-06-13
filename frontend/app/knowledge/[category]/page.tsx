import Link from "next/link";
import { notFound } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const CATEGORY_META: Record<string, { label: string; eyebrow: string; description: string }> = {
  personalities: {
    label: "Historical Personalities",
    eyebrow: "People of Swarajya",
    description: "Read about the rulers, strategists, warriors, administrators, and families who shaped Maratha history.",
  },
  forts: {
    label: "Maratha Forts",
    eyebrow: "Strongholds of the Sahyadri",
    description: "Explore hill forts, sea forts, capitals, and defensive networks that protected Hindavi Swarajya.",
  },
  battles: {
    label: "Key Battles",
    eyebrow: "Campaigns and Turning Points",
    description: "Understand the military decisions, sacrifices, and victories that changed the Deccan.",
  },
  administration: {
    label: "Administration",
    eyebrow: "Statecraft",
    description: "Study governance, revenue, navy, intelligence, and the institutions behind Swarajya.",
  },
};

type Entry = {
  slug: string;
  name: string;
  overview?: string;
  details?: string;
  year?: string;
  location?: string;
};

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = CATEGORY_META[category];
  if (!meta) notFound();

  const res = await fetch(`${API_URL}/api/knowledge/${category}`, { cache: "no-store" });
  if (!res.ok) notFound();
  const entries = (await res.json()) as Entry[];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8">
        <Link href="/knowledge" className="hover:text-saffron">Encyclopedia</Link>
        <span>/</span>
        <span className="text-stone-700">{meta.label}</span>
      </nav>

      <header className="border-b border-stone-200 pb-8 mb-8">
        <p className="uppercase tracking-[0.22em] text-xs text-saffron font-semibold mb-3">{meta.eyebrow}</p>
        <div className="grid lg:grid-cols-[1fr_22rem] gap-8 items-end">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight">{meta.label}</h1>
            <p className="mt-4 text-stone-600 text-lg max-w-3xl leading-relaxed">{meta.description}</p>
          </div>
          <div className="bg-white border border-stone-200 rounded-lg p-4">
            <p className="text-xs uppercase tracking-wide text-stone-400 font-semibold">Entries</p>
            <p className="font-display text-4xl font-semibold text-stone-900 mt-1">{entries.length}</p>
          </div>
        </div>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {entries.map((entry) => (
          <Link key={entry.slug} href={`/knowledge/${category}/${entry.slug}`} className="card group">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-semibold text-stone-900 group-hover:text-saffron transition-colors">{entry.name}</h2>
              {entry.year && <span className="badge bg-stone-100 text-stone-500">{entry.year}</span>}
            </div>
            {entry.location && <p className="text-xs text-stone-400 mt-1">{entry.location}</p>}
            <p className="text-sm text-stone-500 mt-3 line-clamp-4 leading-relaxed">
              {entry.overview || entry.details}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
