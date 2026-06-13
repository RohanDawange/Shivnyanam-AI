"use client";

import { useEffect, useState } from "react";

type Status = "checking" | "online" | "offline";

export function ApiStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (active) setStatus(data.ok ? "online" : "offline");
      })
      .catch(() => {
        if (active) setStatus("offline");
      });
    return () => {
      active = false;
    };
  }, []);

  const copy = {
    checking: { label: "Checking API", detail: "Connecting to local FastAPI", dot: "bg-stone-300" },
    online: { label: "Backend Online", detail: "AI and encyclopedia routes are reachable", dot: "bg-green-500" },
    offline: { label: "Offline Mode", detail: "Use bundled encyclopedia fallbacks until the API starts", dot: "bg-amber-500" },
  }[status];

  return (
    <div className="inline-flex items-center gap-3 rounded-lg border border-stone-200 bg-white px-4 py-3 text-left shadow-sm">
      <span className={`h-2.5 w-2.5 rounded-full ${copy.dot}`} />
      <span>
        <span className="block text-sm font-semibold text-stone-800">{copy.label}</span>
        <span className="block text-xs text-stone-500">{copy.detail}</span>
      </span>
    </div>
  );
}
