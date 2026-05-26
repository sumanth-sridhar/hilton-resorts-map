import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet.markercluster";
import { renderToStaticMarkup } from "react-dom/server";
import { Resort } from "../data/resorts";
import HotelPopup from "./HotelPopup";

interface Props {
  resorts: Resort[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function priceIconHTML(price: number): string {
  return `
<div class="hm-marker">
  <span class="hm-marker-price">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 21h18"/>
      <path d="M5 21V8l7-4 7 4v13"/>
      <path d="M9 13h2"/>
      <path d="M13 13h2"/>
      <path d="M9 17h2"/>
      <path d="M13 17h2"/>
    </svg>
    $${price.toLocaleString()}
  </span>
</div>
`.trim();
}

function clusterIconHTML(count: number): string {
  let sizeClass = "hm-cluster-md";
  if (count < 10) sizeClass = "hm-cluster-sm";
  else if (count < 100) sizeClass = "hm-cluster-md";
  else if (count < 1000) sizeClass = "hm-cluster-lg";
  else sizeClass = "hm-cluster-xl";
  return `<div class="hm-cluster ${sizeClass}">${count.toLocaleString()}</div>`;
}

export default function HotelMap({ resorts, selectedId, onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const clusterRef = useRef<L.MarkerClusterGroup | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new globalThis.Map());
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [25, 10],
      zoom: 2,
      worldCopyJump: true,
      zoomControl: false,
      attributionControl: true,
    });
    mapRef.current = map;

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 19,
      },
    ).addTo(map);

    L.control.zoom({ position: "topright" }).addTo(map);

    const cluster = L.markerClusterGroup({
      showCoverageOnHover: false,
      spiderfyOnMaxZoom: true,
      maxClusterRadius: 60,
      iconCreateFunction: (c) => {
        return L.divIcon({
          html: clusterIconHTML(c.getChildCount()),
          className: "hm-cluster-wrapper",
          iconSize: [40, 40],
        });
      },
    });
    clusterRef.current = cluster;
    map.addLayer(cluster);

    const markers = markersRef.current;
    return () => {
      map.remove();
      mapRef.current = null;
      clusterRef.current = null;
      markers.clear();
    };
  }, []);

  // Sync markers when resorts change
  useEffect(() => {
    const cluster = clusterRef.current;
    if (!cluster) return;
    cluster.clearLayers();
    markersRef.current.clear();

    resorts.forEach((r) => {
      const marker = L.marker([r.lat, r.lng], {
        icon: L.divIcon({
          html: priceIconHTML(r.pricePerNight),
          className: "hm-marker-wrapper",
          iconSize: [1, 1],
          iconAnchor: [0, 0],
        }),
      });
      marker.bindPopup(renderToStaticMarkup(<HotelPopup resort={r} />), {
        closeButton: true,
        maxWidth: 260,
        minWidth: 260,
        autoPan: true,
        offset: [0, -8],
      });
      marker.on("click", () => onSelectRef.current(r.id));
      markersRef.current.set(r.id, marker);
      cluster.addLayer(marker);
    });
  }, [resorts]);

  // Pan to selected
  useEffect(() => {
    const map = mapRef.current;
    const cluster = clusterRef.current;
    if (!map || !cluster || !selectedId) return;
    const marker = markersRef.current.get(selectedId);
    if (!marker) return;

    cluster.zoomToShowLayer(marker, () => {
      marker.openPopup();
    });
  }, [selectedId]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-ink-200 shadow-card bg-ink-100 min-h-[480px]">
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
}
