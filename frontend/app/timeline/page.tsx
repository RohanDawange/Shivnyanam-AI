"use client";
import { useState } from "react";

type Event = {
  year: number;
  dateStr: string;
  title: string;
  category: "Life" | "Campaign" | "Battle" | "Coronation";
  description: string;
};

const TIMELINE_EVENTS: Event[] = [
  { year: 1630, dateStr: "February 19, 1630", title: "Birth of Shivaji Maharaj", category: "Life", description: "Shivaji Bhosale is born at Shivneri Fort to Rajmata Jijabai and Shahaji Raje, amidst a war-torn Deccan." },
  { year: 1645, dateStr: "1645", title: "Oath of Hindavi Swarajya", category: "Life", description: "Shivaji takes the sacred oath of Hindavi Swarajya at Raireshwar Temple, vowing to establish a sovereign kingdom." },
  { year: 1646, dateStr: "1646", title: "Capture of Torna Fort", category: "Campaign", description: "At just 15 years old, Shivaji captures Torna Fort — the first territorial conquest of Swarajya." },
  { year: 1659, dateStr: "November 10, 1659", title: "Battle of Pratapgad", category: "Battle", description: "Shivaji Maharaj eliminates Afzal Khan in a historic personal encounter, routing the Adilshahi army." },
  { year: 1660, dateStr: "July 13, 1660", title: "Pavan Khind — Baji Prabhu's Sacrifice", category: "Battle", description: "Baji Prabhu Deshpande and 300 soldiers hold Ghodkhind against thousands, enabling Shivaji's escape." },
  { year: 1664, dateStr: "1664", title: "Sack of Surat", category: "Campaign", description: "Shivaji raids the wealthy Mughal port of Surat to fund the growing Maratha state." },
  { year: 1666, dateStr: "August 17, 1666", title: "Escape from Agra", category: "Life", description: "Imprisoned by Aurangzeb, Shivaji Maharaj and Prince Sambhaji escape inside sweet baskets in a daring plan." },
  { year: 1670, dateStr: "1670", title: "Recapture of Sinhagad", category: "Battle", description: "Tanaji Malusare recaptures Kondhana Fort at night, scaling cliffs with a monitor lizard. He falls in battle." },
  { year: 1672, dateStr: "February 1672", title: "Battle of Salher", category: "Battle", description: "First major open-field Maratha victory against the Mughals. Decisive proof of Maratha military power." },
  { year: 1674, dateStr: "June 6, 1674", title: "Grand Coronation at Raigad", category: "Coronation", description: "Shivaji Maharaj is crowned Chhatrapati at Raigad Fort — Hindavi Swarajya becomes a sovereign empire." },
  { year: 1677, dateStr: "1677–1678", title: "Southern Campaign", category: "Campaign", description: "Shivaji Maharaj leads a massive campaign into Tamil Nadu, capturing Gingee and Vellore." },
  { year: 1680, dateStr: "April 3, 1680", title: "Passing of Chhatrapati Shivaji", category: "Life", description: "The great Chhatrapati passes away at Raigad Fort, leaving a sovereign Maratha empire." },
  { year: 1681, dateStr: "January 1681", title: "Coronation of Sambhaji Maharaj", category: "Coronation", description: "Chhatrapati Sambhaji ascends the throne and continues the resistance against Aurangzeb's massive armies." },
  { year: 1689, dateStr: "March 11, 1689", title: "Martyrdom of Sambhaji Maharaj", category: "Life", description: "Captured and tortured for 40 days, Sambhaji Maharaj refuses to convert and is martyred, igniting a total people's war." },
];

const CATEGORY_STYLES: Record<string, { bg: string; text: string; dot: string }> = {
  Life:       { bg: "bg-blue-50  border-blue-200",  text: "text-blue-700",  dot: "bg-blue-500" },
  Campaign:   { bg: "bg-green-50 border-green-200", text: "text-green-700", dot: "bg-green-500" },
  Battle:     { bg: "bg-red-50   border-red-200",   text: "text-red-700",   dot: "bg-red-500" },
  Coronation: { bg: "bg-amber-50 border-amber-200", text: "text-amber-700", dot: "bg-amber-500" },
};

export default function TimelinePage() {
  const [filter, setFilter] = useState<string>("All");
  const [selected, setSelected] = useState<Event | null>(null);

  const categories = ["All", "Life", "Campaign", "Battle", "Coronation"];
  const filtered = filter === "All" ? TIMELINE_EVENTS : TIMELINE_EVENTS.filter((e) => e.category === filter);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl font-semibold mb-2">Interactive Timeline</h1>
      <p className="text-stone-500 mb-8">The chronological story of Hindavi Swarajya — 1630 to 1689.</p>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              filter === c
                ? "bg-saffron text-white border-saffron"
                : "bg-white text-stone-600 border-stone-200 hover:border-saffron"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[5.5rem] md:left-1/2 top-0 bottom-0 w-0.5 bg-stone-200 -translate-x-0.5" />

        <div className="space-y-8">
          {filtered.map((event, i) => {
            const style = CATEGORY_STYLES[event.category];
            const isEven = i % 2 === 0;
            return (
              <div
                key={event.year + event.title}
                className={`relative flex items-start gap-4 md:gap-0 ${isEven ? "md:flex-row" : "md:flex-row-reverse"} cursor-pointer`}
                onClick={() => setSelected(selected?.title === event.title ? null : event)}
              >
                {/* Year label */}
                <div className={`w-20 md:w-1/2 flex-shrink-0 ${isEven ? "md:text-right md:pr-8" : "md:text-left md:pl-8"}`}>
                  <span className="font-display text-2xl font-bold text-stone-300">{event.year}</span>
                </div>

                {/* Dot */}
                <div className={`absolute left-[5.5rem] md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full ${style.dot} ring-2 ring-white z-10`} />

                {/* Card */}
                <div className={`flex-1 md:w-1/2 ${isEven ? "md:pl-8" : "md:pr-8"} ml-8 md:ml-0`}>
                  <div className={`border rounded-xl p-4 ${style.bg} transition-shadow hover:shadow-md`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className={`badge ${style.text} text-[10px] mb-1`}>{event.category}</span>
                        <h3 className="font-semibold text-stone-900">{event.title}</h3>
                        <p className="text-xs text-stone-400 mt-0.5">{event.dateStr}</p>
                      </div>
                    </div>
                    {selected?.title === event.title && (
                      <p className="mt-3 text-sm text-stone-600 leading-relaxed border-t border-stone-200 pt-3">
                        {event.description}
                      </p>
                    )}
                    {selected?.title !== event.title && (
                      <p className="mt-2 text-xs text-stone-400 line-clamp-1">{event.description}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
