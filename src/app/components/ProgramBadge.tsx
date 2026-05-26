import React from "react";

const programColors: Record<string, { bg: string; text: string }> = {
  HHonors: { bg: "#1a56db", text: "#ffffff" },
  Waldorf: { bg: "#1f2937", text: "#c9a96e" },
  LXR: { bg: "#6b21a8", text: "#ffffff" },
  Conrad: { bg: "#0e7490", text: "#ffffff" },
  Curio: { bg: "#b45309", text: "#ffffff" },
};

interface ProgramBadgeProps {
  program: string;
}

export default function ProgramBadge({ program }: ProgramBadgeProps) {
  const colors = programColors[program] ?? { bg: "#6b7280", text: "#ffffff" };
  return (
    <span
      className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      <svg
        className="h-3 w-3"
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M10 2L3 7v6l7 5 7-5V7l-7-5z" />
      </svg>
      {program}
    </span>
  );
}
