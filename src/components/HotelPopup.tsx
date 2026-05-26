import { Resort, Program } from "../data/resorts";

interface Props {
  resort: Resort;
}

const PROGRAM_STYLES: Record<Program, string> = {
  FHR: "background:#3b82f6",
  THC: "background:#6366f1",
  HAFH: "background:#10b981",
};

// NOTE: This component is rendered via renderToStaticMarkup into a Leaflet
// popup, so it must be self-contained and rely on inline styles + plain
// classes. No event handlers will work.
export default function HotelPopup({ resort }: Props) {
  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <div
        style={{
          position: "relative",
          aspectRatio: "4 / 3",
          background: "#f4f1ea",
          overflow: "hidden",
        }}
      >
        <img
          src={resort.imageUrl}
          alt={resort.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {resort.programs.map((p) => (
            <span
              key={p}
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: 6,
                padding: "2px 6px",
                fontSize: 10,
                fontWeight: 700,
                color: "#fff",
                boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
                ...Object.fromEntries(
                  PROGRAM_STYLES[p]
                    .split(";")
                    .map((kv) => kv.split(":").map((s) => s.trim())),
                ),
              }}
            >
              {p}
            </span>
          ))}
        </div>
        {resort.isNew && (
          <span
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              background: "#f59e0b",
              color: "#fff",
              borderRadius: 9999,
              padding: "2px 8px",
              fontSize: 10,
              fontWeight: 700,
              boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            NEW
          </span>
        )}
      </div>

      <div
        style={{
          padding: "10px 12px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 600,
              color: "#1f1d1a",
              lineHeight: 1.3,
            }}
          >
            {resort.name}
          </h3>
          {resort.rating !== undefined && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
                fontSize: 11,
                fontWeight: 600,
                color: "#3b3a37",
                flexShrink: 0,
              }}
            >
              <svg
                width={11}
                height={11}
                viewBox="0 0 24 24"
                fill="#f59e0b"
              >
                <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.401 8.168L12 18.896l-7.335 3.869 1.401-8.168L.132 9.21l8.2-1.192z" />
              </svg>
              {resort.rating.toFixed(1)}
            </span>
          )}
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${resort.name} ${resort.address}`,
          )}`}
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 11.5,
            color: "#6b6863",
            textDecoration: "none",
          }}
        >
          {resort.address}
        </a>
        <span style={{ fontSize: 12, color: "#3b3a37", marginTop: 2 }}>
          From{" "}
          <strong style={{ color: "#1f1d1a" }}>
            ${resort.pricePerNight.toLocaleString()}
          </strong>
          /night
        </span>
      </div>
    </div>
  );
}
