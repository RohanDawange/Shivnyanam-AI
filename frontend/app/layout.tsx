import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShivNyanam AI — Encyclopedia of Maratha History",
  description: "AI-powered encyclopedia on Chhatrapati Shivaji Maharaj, Sambhaji Maharaj, Maratha forts, battles and Swarajya administration.",
  keywords: ["Shivaji Maharaj", "Maratha History", "Sambhaji Maharaj", "Maratha Forts", "AI Encyclopedia"],
};

const NAV_LINKS = [
  { href: "/chat",      label: "AI Chat" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/timeline",  label: "Timeline" },
  { href: "/story",     label: "Story Mode" },
  { href: "/quiz",      label: "Quiz" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-stone-50">
        {/* Navbar */}
        <header className="border-b border-stone-200 bg-white/90 backdrop-blur sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <Link href="/" className="font-display text-xl font-semibold tracking-tight flex items-center gap-1">
              <span className="text-saffron">Shiv</span>
              <span className="text-stone-900">Nyanam</span>
              <span className="text-xs text-stone-400 font-sans font-normal ml-1 border border-stone-200 rounded px-1.5 py-0.5">AI</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              {NAV_LINKS.map(({ href, label }) => (
                <Link key={href} href={href} className="text-stone-600 hover:text-saffron transition-colors font-medium">
                  {label}
                </Link>
              ))}
            </nav>
            <Link
              href="/chat"
              className="btn-primary text-xs py-2 px-4"
            >
              Ask AI
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="border-t border-stone-200 bg-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-sm text-stone-500">
            <div>
              <p className="font-display text-lg font-semibold text-stone-800 mb-2">
                <span className="text-saffron">Shiv</span>Nyanam AI
              </p>
              <p>A digital encyclopedia and AI assistant dedicated to the glory of Hindavi Swarajya.</p>
            </div>
            <div>
              <p className="font-semibold text-stone-700 mb-2">Explore</p>
              <ul className="space-y-1">
                {NAV_LINKS.map(({ href, label }) => (
                  <li key={href}><Link href={href} className="hover:text-saffron">{label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-stone-700 mb-2">Knowledge</p>
              <ul className="space-y-1">
                <li><Link href="/knowledge/personalities" className="hover:text-saffron">Personalities</Link></li>
                <li><Link href="/knowledge/forts" className="hover:text-saffron">Forts</Link></li>
                <li><Link href="/knowledge/battles" className="hover:text-saffron">Battles</Link></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-stone-100 text-center text-xs text-stone-400">
            ShivNyanam AI · <span className="text-saffron font-medium">Jai Bhavani, Jai Shivaji</span> · Built for AIML Project
          </div>
        </footer>
      </body>
    </html>
  );
}
