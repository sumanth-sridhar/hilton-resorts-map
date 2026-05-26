"use client";

import React from "react";
import Image from "next/image";
import type { Hotel } from "@/data/hotels";
import ProgramBadge from "./ProgramBadge";

interface HotelCardProps {
  hotel: Hotel;
  isSelected: boolean;
  onSelect: (hotel: Hotel) => void;
}

export default function HotelCard({
  hotel,
  isSelected,
  onSelect,
}: HotelCardProps) {
  return (
    <div
      className={`cursor-pointer overflow-hidden rounded-lg border bg-white transition-shadow hover:shadow-md ${
        isSelected
          ? "ring-2 ring-accent border-accent"
          : "border-border"
      }`}
      onClick={() => onSelect(hotel)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect(hotel);
      }}
    >
      {/* Image section */}
      <div className="relative h-40 overflow-hidden bg-gray-100">
        {hotel.imageUrl ? (
          <Image
            src={hotel.imageUrl}
            alt={hotel.name}
            className="h-full w-full object-cover"
            fill
            sizes="260px"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
        )}
        {/* Program badge */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          <ProgramBadge program={hotel.program} />
        </div>
        {/* Chain badge */}
        <div className="absolute bottom-2 right-2">
          <span className="rounded bg-white/90 px-2 py-0.5 text-[10px] font-medium text-gray-700 shadow-sm">
            {hotel.chain}
          </span>
        </div>
      </div>

      {/* Details section */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-1">
          <h3 className="text-sm font-semibold leading-tight text-gray-900 line-clamp-2">
            {hotel.name}
          </h3>
          {hotel.rating > 0 && (
            <div className="flex shrink-0 items-center gap-0.5 text-xs">
              <svg
                className="h-3.5 w-3.5 text-amber-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-medium text-gray-700">{hotel.rating}</span>
            </div>
          )}
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.address + ", " + hotel.city)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block text-xs text-muted hover:underline truncate"
          onClick={(e) => e.stopPropagation()}
        >
          {hotel.address}, {hotel.city}, {hotel.country}
        </a>
        <p className="mt-1 text-xs text-muted">
          From <span className="font-semibold text-gray-900">${hotel.pricePerNight.toLocaleString()}</span>/night
        </p>
      </div>
    </div>
  );
}
