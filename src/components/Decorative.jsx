import React from "react";

export function Sparkle({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="#FFFFFF"
      stroke="#0C1A2E"
      strokeWidth="1.8"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
    </svg>
  );
}

export function DotMatrix({
  className = "",
  rows = 4,
  cols = 4,
  dotClass = "bg-[#0C1A2E]",
}) {
  return (
    <div
      className={`pointer-events-none select-none grid gap-1.5 ${className}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      }}
      aria-hidden="true"
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span key={i} className={`h-1 w-1 rounded-full ${dotClass}`} />
      ))}
    </div>
  );
}
