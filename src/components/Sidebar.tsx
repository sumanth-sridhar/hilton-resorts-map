import { useState } from "react";
import { Resort } from "../data/resorts";
import HotelCard from "./HotelCard";

interface Props {
  resorts: Resort[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function Sidebar({ resorts, selectedId, onSelect }: Props) {
  const [tab, setTab] = useState<"all" | "map">("all");

  return (
    <aside className="flex flex-col bg-white rounded-2xl border border-ink-200 shadow-card overflow-hidden min-w-0">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-ink-200">
        <div className="text-sm text-ink-700">
          <span className="font-semibold text-ink-900">
            {resorts.length.toLocaleString()}
          </span>{" "}
          <span className="text-ink-500">hotels</span>
        </div>

        <div className="inline-flex bg-ink-100 rounded-full p-0.5 text-[12px] font-semibold">
          <button
            onClick={() => setTab("all")}
            className={`px-3 py-1 rounded-full transition ${
              tab === "all"
                ? "bg-ink-900 text-white"
                : "text-ink-500 hover:text-ink-700"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTab("map")}
            className={`px-3 py-1 rounded-full transition ${
              tab === "map"
                ? "bg-ink-900 text-white"
                : "text-ink-500 hover:text-ink-700"
            }`}
          >
            On Map
          </button>
        </div>
      </div>

      {/* Scrollable grid */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {resorts.map((r) => (
            <HotelCard
              key={r.id}
              resort={r}
              selected={selectedId === r.id}
              onClick={() => onSelect(r.id)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
