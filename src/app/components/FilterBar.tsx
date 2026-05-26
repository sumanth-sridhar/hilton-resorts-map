"use client";

import React from "react";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedProgram: string;
  onProgramChange: (p: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  programs: string[];
}

export default function FilterBar({
  searchQuery,
  onSearchChange,
  selectedProgram,
  onProgramChange,
  priceRange,
  onPriceRangeChange,
  programs,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-border bg-white px-4 py-3">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <svg
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search hotels or destinations..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-lg border border-border bg-white py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      {/* Program dropdown */}
      <div className="relative">
        <select
          value={selectedProgram}
          onChange={(e) => onProgramChange(e.target.value)}
          className="appearance-none rounded-lg border border-border bg-white py-2 pl-8 pr-8 text-sm font-medium text-gray-700 outline-none focus:border-accent focus:ring-1 focus:ring-accent cursor-pointer"
        >
          <option value="">Program</option>
          {programs.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z"
          />
        </svg>
        <svg
          className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      {/* City dropdown (placeholder) */}
      <div className="relative">
        <select className="appearance-none rounded-lg border border-border bg-white py-2 pl-8 pr-8 text-sm font-medium text-gray-700 outline-none focus:border-accent focus:ring-1 focus:ring-accent cursor-pointer">
          <option value="">City</option>
        </select>
        <svg
          className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <svg
          className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      {/* Price range */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <svg
          className="h-4 w-4 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span className="font-medium">Price</span>
        <span className="text-xs text-muted">${priceRange[0]}</span>
        <input
          type="range"
          min={0}
          max={3000}
          step={50}
          value={priceRange[1]}
          onChange={(e) =>
            onPriceRangeChange([priceRange[0], parseInt(e.target.value)])
          }
          className="w-24"
        />
        <span className="text-xs text-muted">
          ${priceRange[1] >= 3000 ? "$3,000+" : `$${priceRange[1].toLocaleString()}`}
        </span>
      </div>

      {/* View toggles */}
      <div className="ml-auto flex items-center gap-1">
        <button
          className="rounded p-1.5 text-gray-500 hover:bg-gray-100"
          title="Map view"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
            />
          </svg>
        </button>
        <button
          className="rounded p-1.5 text-gray-500 hover:bg-gray-100"
          title="List view"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 10h16M4 14h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
