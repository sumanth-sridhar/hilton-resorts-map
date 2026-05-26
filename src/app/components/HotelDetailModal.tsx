"use client";

import React from "react";
import type { Hotel } from "@/data/hotels";
import ProgramBadge from "./ProgramBadge";

interface HotelDetailModalProps {
  hotel: Hotel;
  onClose: () => void;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`;
}

function formatPoints(pts: number) {
  if (pts >= 1000) return `${(pts / 1000).toFixed(pts % 1000 === 0 ? 0 : 1)}k pts`;
  return `${pts} pts`;
}

export default function HotelDetailModal({
  hotel,
  onClose,
}: HotelDetailModalProps) {
  const maxPrice = Math.max(...hotel.nightly.map((n) => n.price));
  const chartHeight = 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <aside className="border-b border-border px-6 py-4">
          <div className="flex items-start justify-between">
            <h2 className="text-lg font-bold text-gray-900">{hotel.name}</h2>
            <button
              onClick={onClose}
              className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              aria-label="Close hotel details"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.address + ", " + hotel.city)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center gap-1.5 text-sm text-muted hover:underline"
          >
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            {hotel.address}, {hotel.city}, {hotel.country}
          </a>
          <div className="mt-1 flex items-center gap-1.5 text-sm text-muted">
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            {hotel.chain}
          </div>
          <div className="mt-1 flex items-center gap-1">
            <svg className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium">{hotel.rating}</span>
          </div>
        </aside>

        {/* Nightly Rates section */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Nightly Rates</h3>
            <p className="text-xs text-muted">Sample data for demonstration</p>
          </div>

          {/* Mini bar chart */}
          <div className="mt-3 flex items-end gap-1" style={{ height: chartHeight }}>
            {hotel.nightly.map((n) => {
              const barH = (n.price / maxPrice) * chartHeight * 0.85;
              return (
                <div
                  key={n.date}
                  className="flex-1 rounded-t bg-gray-800 transition-colors hover:bg-accent"
                  style={{ height: barH }}
                  title={`${formatDate(n.date)}: $${n.price.toLocaleString()}`}
                />
              );
            })}
          </div>

          {/* Date labels under chart */}
          <div className="mt-1 flex gap-1 text-[10px] text-muted">
            {hotel.nightly.map((n) => (
              <div key={n.date} className="flex-1 text-center">
                {formatDate(n.date).split(" ")[0]}
              </div>
            ))}
          </div>
        </div>

        {/* Pricing table */}
        <div className="border-t border-border px-6 py-4">
          <div className="mb-3 flex items-center gap-2">
            <ProgramBadge program={hotel.program} />
            <span className="text-xs text-muted">
              Hilton {hotel.program}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  {hotel.nightly.map((n) => (
                    <th key={n.date} className="px-2 py-2 text-center font-medium text-gray-500">
                      <div className="text-[10px]">{formatDate(n.date).split(" ")[0]}</div>
                      <div className="text-sm font-bold text-gray-900">{formatDate(n.date).split(" ")[1]}</div>
                      <div className="text-[10px]">{formatDate(n.date).split(" ")[2]}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {hotel.nightly.map((n) => (
                    <td key={n.date} className="px-2 py-2 text-center">
                      <div className="font-semibold text-gray-900">
                        ${n.price.toLocaleString()}
                      </div>
                      <div className="text-muted">{formatPoints(n.points)}</div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="flex items-center justify-between border-t border-border px-6 py-3">
          <div className="flex items-center gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.address + ", " + hotel.city)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-1.5 hover:bg-gray-100"
              aria-label="Open on Google Maps"
            >
              <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            </a>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-muted hover:bg-gray-100">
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
            <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-muted hover:bg-gray-100">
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
        </footer>
      </div>
    </div>
  );
}
