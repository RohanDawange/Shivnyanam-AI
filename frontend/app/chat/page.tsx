"use client";
import { Suspense, useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Msg = { role: "user" | "assistant"; content: string };

type Language = { code: string; label: string; flag: string };
const LANGUAGES: Language[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "mr", label: "मराठी", flag: "🇮🇳" },
  { code: "hi", label: "हिंदी", flag: "🇮🇳" },
];

const SUGGESTIONS = [
  "Who was Chhatrapati Shivaji Maharaj?",
  "Explain the Battle of Pratapgad.",
  "Tell me about Raigad Fort.",
  "Who was Tanaji Malusare?",
  "Explain the Ashta Pradhan Mandal.",
  "How did Shivaji Maharaj escape from Agra?",
  "Tell me about Baji Prabhu Deshpande.",
  "What was Ganimi Kava strategy?",
];

function ChatView() {
  const searchParams = useSearchParams();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState(() => searchParams.get("q") ?? "");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("en");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function send(q?: string) {
    const content = (q ?? input).trim();
    if (!content || loading) return;
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, language }),
      });
      if (!res.body) throw new Error("No stream");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: acc }]);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Something went wrong";
      setMessages([...next, { role: "assistant", content: `❌ Error: ${msg}\n\nPlease ensure the backend is running at the configured URL.` }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function clearChat() {
    setMessages([]);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 h-[calc(100vh-5rem)] flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="font-display text-xl font-semibold">ShivNyanam AI Chat</h1>
          <p className="text-xs text-stone-400">Powered by Gemini AI + Maratha History RAG</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Language selector */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-xs border border-stone-200 rounded-md px-2 py-1.5 bg-white focus:outline-none focus:border-saffron"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>{l.flag} {l.label}</option>
            ))}
          </select>
          {messages.length > 0 && (
            <button onClick={clearChat} className="text-xs text-stone-400 hover:text-stone-600 border border-stone-200 rounded-md px-3 py-1.5">
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-1">

        {/* Empty state */}
        {messages.length === 0 && (
          <div className="text-center mt-8 animate-fade-in">
            <div className="text-4xl mb-4">🏰</div>
            <h2 className="font-display text-2xl font-semibold">Ask ShivNyanam AI</h2>
            <p className="text-stone-500 text-sm mt-2 mb-8">
              Ask anything about Chhatrapati Shivaji Maharaj, Maratha forts, battles, and warriors.
            </p>
            <div className="grid sm:grid-cols-2 gap-2 text-left">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-left text-sm px-4 py-3 rounded-lg border border-stone-200 hover:border-saffron hover:bg-saffron/5 transition-colors bg-white"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat messages */}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} animate-slide-up`}>
            {m.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-saffron flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-0.5">
                S
              </div>
            )}
            <div
              className={
                m.role === "user"
                  ? "max-w-[80%] px-4 py-2.5 rounded-2xl rounded-tr-sm bg-stone-950 text-white text-sm"
                  : `max-w-[88%] text-stone-800 text-[15px] leading-relaxed prose-maratha ${
                      loading && i === messages.length - 1 && m.content === "" ? "typing-cursor" : ""
                    }`
              }
            >
              {m.role === "assistant" ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {m.content || (loading ? " " : "…")}
                </ReactMarkdown>
              ) : (
                m.content
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="mt-4 flex gap-2">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder="Ask about Maratha history…"
          className="flex-1 px-4 py-3 rounded-xl border border-stone-300 bg-white text-sm focus:outline-none focus:border-saffron transition-colors"
          disabled={loading}
        />
        <button
          disabled={loading || !input.trim()}
          onClick={() => send()}
          className="btn-primary px-5 rounded-xl"
        >
          {loading ? "…" : "Send"}
        </button>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-6 text-sm text-stone-500">Loading chat...</div>}>
      <ChatView />
    </Suspense>
  );
}
