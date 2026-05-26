import { Star, Hotel } from "lucide-react";
import { Resort, Program } from "../data/resorts";

interface Props {
  resort: Resort;
  selected?: boolean;
  onClick?: () => void;
}

const PROGRAM_STYLES: Record<Program, string> = {
  FHR: "bg-blue-500/95",
  THC: "bg-indigo-500/95",
  HAFH: "bg-emerald-500/95",
};

export default function HotelCard({ resort, selected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`text-left flex flex-col rounded-xl border bg-white overflow-hidden transition group ${
        selected
          ? "border-brand-500 ring-2 ring-brand-200"
          : "border-ink-200 hover:border-ink-300"
      }`}
    >
      <div className="relative aspect-[4/3] bg-ink-100 overflow-hidden">
        {resort.imageUrl ? (
          <img
            src={resort.imageUrl}
            alt={resort.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Hotel className="w-8 h-8 text-ink-300 opacity-0 group-[.broken-img]:opacity-100" />
        </div>

        {/* Program badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {resort.programs.map((p) => (
            <span
              key={p}
              className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold text-white shadow ${PROGRAM_STYLES[p]}`}
            >
              {p}
            </span>
          ))}
        </div>

        {/* New badge */}
        {resort.isNew && (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-brand-500/95 text-white px-2 py-0.5 text-[10px] font-bold shadow">
            NEW
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col gap-1 p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-[13.5px] leading-snug text-ink-900 line-clamp-2">
            {resort.name}
          </h3>
          {resort.rating !== undefined && (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-ink-700 shrink-0">
              <Star
                className="w-3 h-3 text-brand-500"
                fill="currentColor"
                strokeWidth={0}
              />
              {resort.rating.toFixed(1)}
            </span>
          )}
        </div>
        <span className="text-[11.5px] text-ink-500 line-clamp-1">
          {resort.address}
        </span>
        <span className="text-[12px] text-ink-700 mt-0.5">
          From{" "}
          <span className="font-semibold text-ink-900">
            ${resort.pricePerNight.toLocaleString()}
          </span>
          /night
        </span>
      </div>
    </button>
  );
}
