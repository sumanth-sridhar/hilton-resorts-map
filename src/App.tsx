import {
  Hotel,
  Search,
  ChevronDown,
  MapPin,
  X,
  AlertTriangle,
  DollarSign,
  Sparkles,
  Map as MapIcon,
  SlidersHorizontal,
  Share2,
  Flag,
} from "lucide-react";
import { useMemo, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HotelMap from "./components/HotelMap";
import { RESORTS } from "./data/resorts";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noticeVisible, setNoticeVisible] = useState(true);
  const resorts = useMemo(() => RESORTS, []);

  return (
    <div className="min-h-screen flex flex-col bg-ink-50">
      <Header />

      <main className="flex-1 flex flex-col px-4 sm:px-6 md:px-8 pb-8">
        {/* Title */}
        <div className="mx-auto w-full max-w-6xl text-center pt-6 sm:pt-8">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold tracking-tight text-ink-900">
            HiltonMaxxer: All-in-One Hilton Resorts Map
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ink-500 max-w-3xl mx-auto">
            All Amex Fine Hotels + Resorts® (FHR), The Hotel Collection (THC),
            and Bilt Home Away From Home (HAFH) Hilton properties on one map.
          </p>
          <p className="mt-2 text-[11px] text-ink-400 italic">
            Prices and availability may not be accurate and are not updated in
            real time. Use this tool as an estimate only.
          </p>

          {noticeVisible && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-xs text-ink-700 shadow-sm">
              <AlertTriangle className="w-3.5 h-3.5 text-brand-500" />
              <span>Chase Edit hotel data is temporarily unavailable.</span>
              <button
                aria-label="Dismiss notice"
                onClick={() => setNoticeVisible(false)}
                className="ml-1 text-ink-400 hover:text-ink-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Filter bar */}
        <div className="mx-auto w-full max-w-6xl mt-5">
          <FilterBar />
        </div>

        {/* Body: sidebar + map */}
        <div className="mx-auto w-full max-w-7xl mt-4 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] gap-4 h-[calc(100vh-280px)] min-h-[640px]">
            <Sidebar
              resorts={resorts}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <HotelMap
              resorts={resorts}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </div>

          <div className="mt-3 flex items-center justify-end gap-2 text-xs text-ink-500">
            <button className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 hover:bg-ink-50">
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 hover:bg-ink-50">
              <Flag className="w-3.5 h-3.5" />
              Report
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function FilterBar() {
  return (
    <div className="flex items-center gap-2 bg-white rounded-full border border-ink-200 px-2 py-1.5 shadow-card overflow-x-auto">
      <div className="flex items-center gap-2 flex-1 min-w-[220px] pl-3 pr-2">
        <Search className="w-4 h-4 text-ink-400" />
        <input
          type="text"
          placeholder="Search hotels or destinations..."
          className="bg-transparent outline-none text-sm w-full text-ink-900 placeholder:text-ink-400"
        />
      </div>

      <FilterPill icon={<Hotel className="w-4 h-4" />} label="Program" />
      <FilterPill icon={<MapPin className="w-4 h-4" />} label="City" />

      <div className="hidden md:flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-ink-700">
        <DollarSign className="w-4 h-4 text-ink-400" />
        <span className="font-medium">Price</span>
        <span className="text-ink-500">$0</span>
        <div className="relative w-32 h-1 bg-ink-200 rounded-full mx-1">
          <div className="absolute left-0 right-2 h-1 bg-brand-500 rounded-full" />
          <div className="absolute left-0 -top-1 w-3 h-3 rounded-full bg-white border-2 border-brand-500" />
          <div className="absolute right-2 -top-1 w-3 h-3 rounded-full bg-white border-2 border-brand-500" />
        </div>
        <span className="text-ink-500">$1,500+</span>
      </div>

      <FilterPill icon={<Sparkles className="w-4 h-4" />} label="New" />

      <button
        aria-label="Toggle map view"
        className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-ink-100 text-ink-700"
      >
        <MapIcon className="w-4 h-4" />
      </button>
      <button
        aria-label="More filters"
        className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-ink-100 text-ink-700"
      >
        <SlidersHorizontal className="w-4 h-4" />
      </button>
    </div>
  );
}

function FilterPill({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-ink-700 hover:bg-ink-100">
      <span className="text-ink-400">{icon}</span>
      <span className="font-medium">{label}</span>
      <ChevronDown className="w-3.5 h-3.5 text-ink-400" />
    </button>
  );
}
