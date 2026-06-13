import Link from "next/link";
import { ApiStatus } from "@/components/ApiStatus";

const FEATURES = [
  { icon: "🤖", title: "AI Historical Chatbot", desc: "Ask anything about Maratha history. Get cited, accurate answers powered by Gemini AI and RAG.", href: "/chat" },
  { icon: "📚", title: "Knowledge Encyclopedia", desc: "14 personalities, 10 forts, 6 battles — with rich details, timelines, and related events.", href: "/knowledge" },
  { icon: "🎭", title: "AI Story Mode", desc: "Experience history as emotional storytelling, academic analysis, or a student guide.", href: "/story" },
  { icon: "🧠", title: "AI Quiz Generator", desc: "Test your knowledge with AI-generated MCQs, true/false, and fill-in-the-blank questions.", href: "/quiz" },
  { icon: "📅", title: "Interactive Timeline", desc: "Visual chronological journey from 1630 to 1689 — key events with descriptions.", href: "/timeline" },
  { icon: "🗣️", title: "Multilingual Support", desc: "Ask questions and receive answers in English, Marathi, or Hindi.", href: "/chat" },
];

const PERSONALITIES = [
  { name: "Chhatrapati Shivaji Maharaj", role: "Founder of Maratha Swarajya", slug: "chhatrapati-shivaji-maharaj", emoji: "👑" },
  { name: "Chhatrapati Sambhaji Maharaj", role: "Second Chhatrapati", slug: "chhatrapati-sambhaji-maharaj", emoji: "⚔️" },
  { name: "Rajmata Jijabai", role: "Mother of Swarajya", slug: "jijabai", emoji: "🌺" },
  { name: "Tanaji Malusare", role: "Lion of Sinhagad", slug: "tanaji-malusare", emoji: "🦁" },
  { name: "Baji Prabhu Deshpande", role: "Hero of Pavan Khind", slug: "baji-prabhu-deshpande", emoji: "🛡️" },
  { name: "Hambirrao Mohite", role: "Sarsenapati of the Marathas", slug: "hambirrao-mohite", emoji: "🏇" },
];

const FORTS = [
  { name: "Raigad Fort", desc: "Capital of Maratha Swarajya. Site of Shivaji Maharaj's coronation.", slug: "raigad-fort" },
  { name: "Pratapgad Fort", desc: "Where Afzal Khan was eliminated. A symbol of strategic genius.", slug: "pratapgad-fort" },
  { name: "Sinhagad Fort", desc: "Recaptured by Tanaji Malusare in one of history's most heroic battles.", slug: "sinhagad-fort" },
  { name: "Rajgad Fort", desc: "Capital for 26 years. Largest fort in the Sahyadri ranges.", slug: "rajgad-fort" },
  { name: "Sindhudurg Fort", desc: "Sea fort on a rocky island. Proof of Maratha naval mastery.", slug: "sindhudurg-fort" },
  { name: "Shivneri Fort", desc: "Birthplace of Chhatrapati Shivaji Maharaj.", slug: "shivneri-fort" },
];

const BATTLES = [
  { name: "Battle of Pratapgad", year: "1659", desc: "Elimination of Afzal Khan. First major Maratha victory.", slug: "battle-of-pratapgad" },
  { name: "Battle of Pavan Khind", year: "1660", desc: "Baji Prabhu's supreme sacrifice. India's Thermopylae.", slug: "battle-of-pavan-khind" },
  { name: "Battle of Salher", year: "1672", desc: "First open-field Maratha victory against the Mughals.", slug: "battle-of-salher" },
];

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-6">

      {/* Hero */}
      <section className="text-center py-20 md:py-28">
        <p className="uppercase tracking-[0.25em] text-xs text-saffron font-semibold mb-4">
          Maratha History · AI Encyclopedia · Hindavi Swarajya
        </p>
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight">
          The story of <span className="text-saffron">Swarajya</span>,<br />
          answered intelligently.
        </h1>
        <p className="mt-6 text-stone-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Ask any question about Chhatrapati Shivaji Maharaj, Sambhaji Maharaj, the forts of the Sahyadri,
          and the warriors who built Hindavi Swarajya. Grounded in curated sources, powered by Gemini AI.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/chat" className="btn-primary text-base px-7 py-3">
            Start Chatting
          </Link>
          <Link href="/knowledge" className="btn-secondary text-base px-7 py-3">
            Browse Encyclopedia
          </Link>
        </div>
        <div className="mt-6 flex justify-center">
          <ApiStatus />
        </div>
        {/* Sample prompt pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 text-xs">
          {[
            "Who was Tanaji Malusare?",
            "Explain the Battle of Pratapgad",
            "What is Ashta Pradhan Mandal?",
            "Tell me about Raigad Fort",
          ].map((q) => (
            <Link key={q} href={`/chat?q=${encodeURIComponent(q)}`}
              className="px-3 py-1.5 rounded-full border border-stone-200 text-stone-500 hover:border-saffron hover:text-saffron transition-colors bg-white">
              {q}
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-t border-stone-100">
        <h2 className="font-display text-3xl font-semibold text-center mb-12">Everything you need to explore Maratha history</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <Link key={f.title} href={f.href} className="card group">
              <span className="text-3xl">{f.icon}</span>
              <h3 className="font-display text-lg font-semibold mt-3 group-hover:text-saffron transition-colors">{f.title}</h3>
              <p className="text-sm text-stone-500 mt-2 leading-relaxed">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Personalities */}
      <section className="py-16 border-t border-stone-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-semibold">Historical Personalities</h2>
          <Link href="/knowledge/personalities" className="text-sm text-saffron hover:underline">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PERSONALITIES.map((p) => (
            <Link key={p.slug} href={`/knowledge/personalities/${p.slug}`} className="card flex items-start gap-3">
              <span className="text-2xl">{p.emoji}</span>
              <div>
                <h3 className="font-semibold text-sm">{p.name}</h3>
                <p className="text-xs text-stone-500 mt-0.5">{p.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Forts */}
      <section className="py-16 border-t border-stone-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-semibold">Forts of the Sahyadri</h2>
          <Link href="/knowledge/forts" className="text-sm text-saffron hover:underline">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FORTS.map((f) => (
            <Link key={f.slug} href={`/knowledge/forts/${f.slug}`} className="card">
              <h3 className="font-semibold">{f.name}</h3>
              <p className="text-sm text-stone-500 mt-1">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Battles */}
      <section className="py-16 border-t border-stone-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-semibold">Key Battles</h2>
          <Link href="/knowledge/battles" className="text-sm text-saffron hover:underline">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {BATTLES.map((b) => (
            <Link key={b.slug} href={`/knowledge/battles/${b.slug}`} className="card">
              <span className="badge bg-saffron/10 text-saffron-700">{b.year}</span>
              <h3 className="font-semibold mt-2">{b.name}</h3>
              <p className="text-sm text-stone-500 mt-1">{b.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center border-t border-stone-100">
        <div className="bg-gradient-to-br from-stone-950 to-maratha-brown rounded-lg p-12 text-white">
          <h2 className="font-display text-3xl font-semibold">Ready to explore Swarajya?</h2>
          <p className="mt-3 text-stone-400 max-w-lg mx-auto">Ask questions, read stories, test your knowledge — all powered by AI and curated historical data.</p>
          <div className="mt-6 flex gap-3 justify-center">
            <Link href="/chat" className="btn-primary">Start AI Chat</Link>
            <Link href="/story" className="px-5 py-2.5 rounded-md border border-stone-600 text-stone-300 text-sm font-medium hover:bg-stone-800 transition-colors">
              Read a Story
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
