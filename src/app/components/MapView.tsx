"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { Hotel } from "@/data/hotels";

interface MapViewProps {
  hotels: Hotel[];
  selectedHotel: Hotel | null;
  onSelectHotel: (hotel: Hotel) => void;
}

export default function MapView({
  hotels,
  selectedHotel,
  onSelectHotel,
}: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const initMap = useCallback(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = new google.maps.Map(mapRef.current, {
      center: { lat: 20, lng: 0 },
      zoom: 2,
      mapId: "hilton_resorts_map",
      disableDefaultUI: false,
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      gestureHandling: "greedy",
    });

    mapInstanceRef.current = map;
    setMapLoaded(true);
  }, []);

  useEffect(() => {
    if (!apiKey) return;

    if (typeof google !== "undefined" && google.maps) {
      initMap();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=marker&v=weekly`;
    script.async = true;
    script.defer = true;
    script.onload = () => initMap();
    document.head.appendChild(script);
  }, [initMap, apiKey]);

  useEffect(() => {
    if (!mapLoaded || !mapInstanceRef.current) return;

    markersRef.current.forEach((m) => (m.map = null));
    markersRef.current = [];

    hotels.forEach((hotel) => {
      const priceEl = document.createElement("div");
      const isSelected = selectedHotel?.id === hotel.id;
      priceEl.className = `price-marker${isSelected ? " selected" : ""}`;
      priceEl.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>$${hotel.pricePerNight.toLocaleString()}`;

      const marker = new google.maps.marker.AdvancedMarkerElement({
        map: mapInstanceRef.current!,
        position: { lat: hotel.lat, lng: hotel.lng },
        content: priceEl,
        title: hotel.name,
      });

      marker.addListener("click", () => {
        onSelectHotel(hotel);
      });

      markersRef.current.push(marker);
    });
  }, [hotels, selectedHotel, mapLoaded, onSelectHotel]);

  if (!apiKey) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-blue-50">
        <div className="relative h-full w-full overflow-hidden">
          {/* Placeholder map background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-200 to-teal-100">
            {/* Grid overlay for map feel */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Plot markers on placeholder */}
          {hotels.map((hotel) => {
            const x = ((hotel.lng + 180) / 360) * 100;
            const y = ((90 - hotel.lat) / 180) * 100;
            const isSelected = selectedHotel?.id === hotel.id;
            return (
              <button
                key={hotel.id}
                className={`price-marker absolute -translate-x-1/2 -translate-y-1/2 ${
                  isSelected ? "selected" : ""
                }`}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => onSelectHotel(hotel)}
                title={hotel.name}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                ${hotel.pricePerNight.toLocaleString()}
              </button>
            );
          })}

          {/* Map controls placeholder */}
          <div className="absolute right-3 top-3 flex flex-col gap-1">
            <button className="rounded bg-white p-1.5 shadow hover:bg-gray-50">
              <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </button>
            <button className="rounded bg-white p-1.5 shadow hover:bg-gray-50">
              <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
              </svg>
            </button>
            <button className="rounded bg-white p-1.5 shadow hover:bg-gray-50">
              <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <button className="rounded bg-white p-1.5 shadow hover:bg-gray-50">
              <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 0V4m0 16v-4m8-4h-4M4 12h4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <div ref={mapRef} className="h-full w-full" />;
}
