"use client";
import { useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

type Question = {
  id: string;
  type: "mcq" | "boolean" | "fill";
  question: string;
  options: string[];
  correctAnswer: string;
  answer_index: number;
  explanation: string;
};

const CATEGORIES = ["Forts", "Battles", "Personalities", "Administration", "General"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "mr", label: "मराठी" },
  { code: "hi", label: "हिंदी" },
];

export default function QuizPage() {
  const [category, setCategory] = useState("Forts");
  const [difficulty, setDifficulty] = useState("Medium");
  const [language, setLanguage] = useState("en");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<"lobby" | "active" | "finished">("lobby");
  const [loading, setLoading] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [offline, setOffline] = useState(false);

  async function startQuiz() {
    if (!playerName.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/quiz/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, difficulty: difficulty.toLowerCase(), count: 5, language }),
      });
      const data = await res.json();
      setQuestions(data.questions || []);
      setOffline(!!data.offline);
      setStatus("active");
      setCurrentIdx(0);
      setScore(0);
      setSelected(null);
      setSubmitted(false);
    } catch {
      setOffline(true);
    } finally {
      setLoading(false);
    }
  }

  function submitAnswer() {
    if (!selected) return;
    setSubmitted(true);
    const q = questions[currentIdx];
    const correct =
      q.type === "fill"
        ? selected.trim().toLowerCase() === q.correctAnswer.toLowerCase()
        : selected === q.correctAnswer || selected === String(q.answer_index);
    if (correct) setScore((s) => s + 1);
  }

  function next() {
    if (currentIdx + 1 >= questions.length) {
      setStatus("finished");
    } else {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
    }
  }

  function reset() {
    setStatus("lobby");
    setQuestions([]);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
  }

  const q = questions[currentIdx];
  const percent = Math.round((score / questions.length) * 100);

  // === LOBBY ===
  if (status === "lobby") {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="font-display text-4xl font-semibold mb-2">AI Quiz Generator</h1>
        <p className="text-stone-500 mb-8">Test your Maratha history knowledge with AI-generated questions.</p>

        <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
          <div>
            <label className="text-sm font-medium text-stone-700 block mb-2">Your Name</label>
            <input
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Enter your name..."
              className="w-full border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-saffron"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-stone-700 block mb-2">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
                    category === c ? "bg-saffron text-white border-saffron" : "border-stone-200 hover:border-saffron"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-stone-700 block mb-2">Difficulty</label>
            <div className="flex gap-2">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
                    difficulty === d ? "bg-saffron text-white border-saffron" : "border-stone-200 hover:border-saffron"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-stone-700 block mb-2">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none bg-white"
            >
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </div>

          <button
            onClick={startQuiz}
            disabled={loading || !playerName.trim()}
            className="btn-primary w-full py-3"
          >
            {loading ? "Generating quiz…" : "Start Quiz"}
          </button>
        </div>
      </div>
    );
  }

  // === FINISHED ===
  if (status === "finished") {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12 text-center">
        <div className="text-6xl mb-4">{percent >= 80 ? "🏆" : percent >= 50 ? "⚔️" : "📚"}</div>
        <h2 className="font-display text-3xl font-semibold mb-2">Quiz Complete!</h2>
        <p className="text-stone-500 mb-6">{playerName}, here&apos;s your result:</p>
        <div className="bg-white border border-stone-200 rounded-2xl p-8 inline-block min-w-[280px]">
          <p className="text-6xl font-bold text-saffron">{score}/{questions.length}</p>
          <p className="text-lg text-stone-500 mt-1">{percent}% correct</p>
          <p className="mt-4 text-sm text-stone-600">
            {percent === 100 ? "Perfect! Jai Shivaji! 🏆" :
             percent >= 80 ? "Excellent — a true Mawala! ⚔️" :
             percent >= 50 ? "Good effort — keep studying! 📖" :
             "Keep learning Maratha history! 💪"}
          </p>
        </div>
        <div className="flex gap-3 justify-center mt-8">
          <button onClick={reset} className="btn-primary">Play Again</button>
          <Link href="/knowledge" className="btn-secondary">Study More</Link>
        </div>
        {offline && <p className="text-xs text-stone-400 mt-4">* Used offline fallback questions</p>}
      </div>
    );
  }

  // === ACTIVE QUIZ ===
  if (!q) return null;

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      {/* Progress */}
      <div className="flex items-center justify-between mb-4 text-sm">
        <span className="font-medium text-stone-600">Question {currentIdx + 1} of {questions.length}</span>
        <span className="text-saffron font-semibold">Score: {score}</span>
      </div>
      <div className="w-full bg-stone-100 rounded-full h-2 mb-8">
        <div
          className="bg-saffron h-2 rounded-full transition-all"
          style={{ width: `${((currentIdx) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="bg-white border border-stone-200 rounded-xl p-6">
        <span className="badge bg-stone-100 text-stone-600 mb-3">
          {q.type === "mcq" ? "Multiple Choice" : q.type === "boolean" ? "True / False" : "Fill in the Blank"}
        </span>
        <h2 className="font-display text-xl font-semibold mt-1 leading-snug">{q.question}</h2>

        <div className="mt-5 space-y-3">
          {q.type === "fill" ? (
            <input
              value={selected ?? ""}
              onChange={(e) => !submitted && setSelected(e.target.value)}
              placeholder="Type your answer..."
              className="w-full border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-saffron"
              disabled={submitted}
            />
          ) : (
            q.options.map((opt, i) => {
              const isCorrect = submitted && (opt === q.correctAnswer || String(i) === String(q.answer_index));
              const isWrong = submitted && selected === opt && !isCorrect;
              return (
                <button
                  key={i}
                  disabled={submitted}
                  onClick={() => setSelected(opt)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                    isCorrect ? "bg-green-50 border-green-400 text-green-800 font-medium" :
                    isWrong   ? "bg-red-50 border-red-400 text-red-800" :
                    selected === opt ? "border-saffron bg-saffron/5 text-saffron-700" :
                    "border-stone-200 hover:border-saffron/50"
                  }`}
                >
                  {opt}
                </button>
              );
            })
          )}
        </div>

        {/* Explanation */}
        {submitted && (
          <div className="mt-5 p-4 bg-stone-50 border border-stone-200 rounded-lg">
            <p className="text-xs font-semibold text-stone-500 mb-1">Historical Note</p>
            <p className="text-sm text-stone-700">{q.explanation}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-5 flex justify-end gap-3">
          {!submitted ? (
            <button
              onClick={submitAnswer}
              disabled={!selected}
              className="btn-primary"
            >
              Submit Answer
            </button>
          ) : (
            <button onClick={next} className="btn-primary">
              {currentIdx + 1 >= questions.length ? "See Results" : "Next Question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
