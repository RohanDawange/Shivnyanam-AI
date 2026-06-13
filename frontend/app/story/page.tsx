"use client";
import { Suspense, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const STORY_MODES = [
  { id: "story",    label: "Story Mode",    emoji: "🎭", desc: "Emotional, dramatic, vivid narration" },
  { id: "student",  label: "Student Mode",  emoji: "📖", desc: "Easy, educational, key bullet points" },
  { id: "detailed", label: "Detailed Mode", emoji: "🔍", desc: "Deep academic analysis & tactics" },
  { id: "research", label: "Research Mode", emoji: "🔬", desc: "Historiography & source analysis" },
];

const DEFAULT_STORIES = [
  { title: "Recapture of Sinhagad", prompt: "Tell me the story of Tanaji Malusare recapturing Kondhana fort at night." },
  { title: "Battle of Pavan Khind", prompt: "Tell me the emotional story of Baji Prabhu Deshpande defending Ghodkhind with 300 soldiers." },
  { title: "Escape from Agra", prompt: "How did Shivaji Maharaj outwit Aurangzeb and escape Agra with Prince Sambhaji?" },
  { title: "Afzal Khan Encounter", prompt: "Narrate the dramatic story of Shivaji Maharaj's meeting with Afzal Khan at Pratapgad." },
  { title: "Coronation at Raigad", prompt: "Tell me about the grand coronation ceremony of Shivaji Maharaj at Raigad Fort in 1674." },
  { title: "Lal Mahal Raid", prompt: "Tell me about the daring midnight raid of Lal Mahal by Shivaji Maharaj against Shaista Khan." },
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "mr", label: "मराठी" },
  { code: "hi", label: "हिंदी" },
];

function StoryView() {
  const searchParams = useSearchParams();
  const [topic, setTopic] = useState(searchParams.get("topic") ?? "");
  const [mode, setMode] = useState("story");
  const [language, setLanguage] = useState("en");
  const [story, setStory] = useState("");
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  async function generateStory(customTopic?: string) {
    const t = (customTopic ?? topic).trim();
    if (!t) return;
    setStory("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/story`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: t, mode, language }),
      });
      if (!res.body) throw new Error("No response body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setStory(acc);
      }
    } catch (e) {
      setStory(`❌ Error: ${e instanceof Error ? e.message : "Failed to generate story"}. Make sure the backend is running.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl font-semibold mb-2">AI Story Mode</h1>
      <p className="text-stone-500 mb-8">
        Experience Maratha history as immersive storytelling, academic analysis, or student-friendly guides.
      </p>

      {/* Mode selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {STORY_MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`p-3 rounded-xl border text-left transition-all ${
              mode === m.id
                ? "border-saffron bg-saffron/5 text-saffron-700"
                : "border-stone-200 bg-white hover:border-saffron/50"
            }`}
          >
            <span className="text-xl">{m.emoji}</span>
            <p className="font-semibold text-sm mt-1">{m.label}</p>
            <p className="text-xs text-stone-400 mt-0.5">{m.desc}</p>
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="bg-white border border-stone-200 rounded-xl p-5 mb-6">
        <label className="text-sm font-medium text-stone-700 mb-2 block">Enter a historical topic or event:</label>
        <textarea
          ref={textareaRef}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Tell me the story of Baji Prabhu Deshpande at Pavan Khind..."
          rows={3}
          className="w-full resize-none border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-saffron"
        />
        <div className="flex items-center justify-between mt-3">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-xs border border-stone-200 rounded-md px-3 py-1.5 bg-white focus:outline-none"
          >
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
          <button
            onClick={() => generateStory()}
            disabled={loading || !topic.trim()}
            className="btn-primary"
          >
            {loading ? "Generating…" : "Generate Story"}
          </button>
        </div>
      </div>

      {/* Quick stories */}
      {!story && !loading && (
        <div>
          <p className="text-sm font-medium text-stone-500 mb-3">Quick stories:</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DEFAULT_STORIES.map((s) => (
              <button
                key={s.title}
                onClick={() => { setTopic(s.prompt); generateStory(s.prompt); }}
                className="card text-left"
              >
                <p className="font-semibold text-sm">{s.title}</p>
                <p className="text-xs text-stone-400 mt-1 line-clamp-2">{s.prompt}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Story output */}
      {(story || loading) && (
        <div className="bg-white border border-stone-200 rounded-xl p-6 mt-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-saffron">
              {STORY_MODES.find((m2) => m2.id === mode)?.emoji}{" "}
              {STORY_MODES.find((m2) => m2.id === mode)?.label}
            </span>
            {story && !loading && (
              <button
                onClick={() => { setStory(""); setTopic(""); }}
                className="text-xs text-stone-400 hover:text-stone-600"
              >
                Clear
              </button>
            )}
          </div>
          <div className={`prose-maratha text-stone-700 leading-relaxed text-[15px] ${loading && !story ? "typing-cursor" : ""}`}>
            {loading && !story ? (
              <span className="text-stone-400">Composing your story…</span>
            ) : (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{story}</ReactMarkdown>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function StoryPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-6 py-12 text-sm text-stone-500">Loading story mode...</div>}>
      <StoryView />
    </Suspense>
  );
}
