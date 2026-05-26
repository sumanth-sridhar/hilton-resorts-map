"use client";

import React, { useMemo, useState, useCallback } from "react";
import hotels from "@/data/hotels";
import type { Hotel } from "@/data/hotels";
import FilterBar from "./components/FilterBar";
import HotelCard from "./components/HotelCard";
import MapView from "./components/MapView";
import HotelDetailModal from "./components/HotelDetailModal";

const programs = Array.from(new Set(hotels.map((h) => h.program)));

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [viewMode, setViewMode] = useState<"all" | "onMap">("all");

  const filteredHotels = useMemo(() => {
    return hotels.filter((h) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q) ||
        h.country.toLowerCase().includes(q);
      const matchesProgram = !selectedProgram || h.program === selectedProgram;
      const matchesPrice =
        h.pricePerNight >= priceRange[0] && h.pricePerNight <= priceRange[1];
      return matchesSearch && matchesProgram && matchesPrice;
    });
  }, [searchQuery, selectedProgram, priceRange]);

  const handleSelectHotel = useCallback((hotel: Hotel) => {
    setSelectedHotel(hotel);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedHotel(null);
  }, []);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-border bg-white px-6 py-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Hilton Resorts Map
        </h1>
        <p className="mt-1 text-sm text-muted">
          All Hilton Honors, Waldorf Astoria, Conrad, LXR, and Curio Collection
          hotels on one map.
        </p>
        <p className="mt-0.5 text-xs text-gray-400">
          Prices and availability may not be accurate and are not updated in real
          time. Use this tool as an estimate only.
        </p>
      </header>

      {/* Filter bar */}
      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedProgram={selectedProgram}
        onProgramChange={setSelectedProgram}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        programs={programs}
      />

      {/* Main content - split view */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar - Hotel list */}
        <div className="flex w-full flex-col border-r border-border sm:w-[520px] sm:min-w-[520px]">
          {/* Hotel count & toggle */}
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">
                {filteredHotels.length.toLocaleString()}
              </span>{" "}
              hotels
            </p>
            <div className="flex overflow-hidden rounded-lg border border-border text-xs font-medium">
              <button
                className={`px-3 py-1 ${
                  viewMode === "all"
                    ? "bg-accent text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => setViewMode("all")}
              >
                All
              </button>
              <button
                className={`px-3 py-1 ${
                  viewMode === "onMap"
                    ? "bg-accent text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => setViewMode("onMap")}
              >
                On Map
              </button>
            </div>
          </div>

          {/* Hotel cards grid */}
          <div className="hotel-list flex-1 overflow-y-auto p-3">
            <div className="grid grid-cols-2 gap-3">
              {filteredHotels.map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  isSelected={selectedHotel?.id === hotel.id}
                  onSelect={handleSelectHotel}
                />
              ))}
            </div>
            {filteredHotels.length === 0 && (
              <div className="flex h-40 items-center justify-center text-sm text-muted">
                No hotels match your filters.
              </div>
            )}
          </div>

          {/* Sidebar footer */}
          <div className="flex items-center justify-center gap-4 border-t border-border px-4 py-2">
            <button className="flex items-center gap-1 text-xs text-muted hover:text-gray-700">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              Share
            </button>
            <button className="flex items-center gap-1 text-xs text-muted hover:text-gray-700">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm0 0h10"
                />
              </svg>
              Report
            </button>
          </div>
        </div>

        {/* Right side - Map */}
        <div className="hidden flex-1 sm:block">
          <MapView
            hotels={filteredHotels}
            selectedHotel={selectedHotel}
            onSelectHotel={handleSelectHotel}
          />
        </div>
      </div>

      {/* Hotel detail modal */}
      {selectedHotel && (
        <HotelDetailModal hotel={selectedHotel} onClose={handleCloseModal} />
      )}
    </main>
  );
}
