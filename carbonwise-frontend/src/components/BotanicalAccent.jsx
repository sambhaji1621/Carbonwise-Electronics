import React from "react";

/**
 * BotanicalAccent — Signature visual motif for Carbonwise "Warm Organic Earth"
 * Delicate, thin-stroke organic leaves, stems, and topographic contour lines.
 */
export default function BotanicalAccent({
  variant = "dark", // "dark" (for forest green cards) | "light" (for warm white cards)
  position = "top-right", // "top-right" | "bottom-right" | "right-edge" | "corner"
  className = "",
}) {
  const strokeColor = variant === "dark" ? "#8FB9A0" : "#143A2B";
  const strokeOpacity = variant === "dark" ? 0.22 : 0.08;
  const veinOpacity = variant === "dark" ? 0.14 : 0.05;

  if (position === "right-edge") {
    return (
      <div
        className={`absolute right-0 top-0 bottom-0 w-44 md:w-64 pointer-events-none select-none overflow-hidden flex items-center justify-end ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 240 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-auto max-w-none translate-x-6 scale-110"
        >
          {/* Topographic organic waves */}
          <path
            d="M240 40C180 60 140 120 160 200C170 240 200 270 240 280"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity * 0.7}
            strokeDasharray="4 4"
          />
          <path
            d="M240 90C190 110 160 160 180 230C190 260 210 275 240 280"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity * 0.8}
          />

          {/* Main botanical stem */}
          <path
            d="M230 280C220 220 180 150 120 80C90 45 50 20 0 10"
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeOpacity={strokeOpacity}
            strokeLinecap="round"
          />

          {/* Leaf 1 (Top Left) */}
          <path
            d="M120 80C110 50 80 40 50 45C55 70 85 85 120 80Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity}
            fill={strokeColor}
            fillOpacity={veinOpacity * 0.5}
          />
          <path
            d="M120 80C95 65 70 55 50 45"
            stroke={strokeColor}
            strokeWidth="0.8"
            strokeOpacity={veinOpacity}
          />

          {/* Leaf 2 (Upper Middle) */}
          <path
            d="M150 115C160 85 190 75 220 80C215 105 185 120 150 115Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity}
            fill={strokeColor}
            fillOpacity={veinOpacity * 0.5}
          />
          <path
            d="M150 115C175 100 200 90 220 80"
            stroke={strokeColor}
            strokeWidth="0.8"
            strokeOpacity={veinOpacity}
          />

          {/* Leaf 3 (Center) */}
          <path
            d="M175 150C155 130 130 135 110 155C130 170 160 170 175 150Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity}
            fill={strokeColor}
            fillOpacity={veinOpacity * 0.5}
          />
          <path
            d="M175 150C150 145 130 150 110 155"
            stroke={strokeColor}
            strokeWidth="0.8"
            strokeOpacity={veinOpacity}
          />

          {/* Leaf 4 (Lower Right) */}
          <path
            d="M200 195C215 170 240 170 260 185C245 205 220 210 200 195Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity}
            fill={strokeColor}
            fillOpacity={veinOpacity * 0.5}
          />

          {/* Leaf 5 (Lowest Left) */}
          <path
            d="M215 240C195 220 170 230 155 255C180 265 205 260 215 240Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity}
            fill={strokeColor}
            fillOpacity={veinOpacity * 0.5}
          />
        </svg>
      </div>
    );
  }

  if (position === "bottom-right") {
    return (
      <div
        className={`absolute bottom-0 right-0 w-36 h-36 md:w-44 md:h-44 pointer-events-none select-none overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full translate-x-4 translate-y-4"
        >
          <path
            d="M180 180C140 140 110 90 90 20"
            stroke={strokeColor}
            strokeWidth="1.4"
            strokeOpacity={strokeOpacity}
            strokeLinecap="round"
          />
          <path
            d="M130 130C100 120 80 95 85 70C105 80 125 105 130 130Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity}
            fill={strokeColor}
            fillOpacity={veinOpacity * 0.6}
          />
          <path
            d="M150 150C165 125 185 115 195 125C185 145 165 155 150 150Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity}
          />
          <path
            d="M110 80C80 65 65 40 70 20C90 30 105 55 110 80Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeOpacity={strokeOpacity}
          />
          <path
            d="M180 120C150 120 130 90 140 50"
            stroke={strokeColor}
            strokeWidth="1"
            strokeOpacity={strokeOpacity * 0.7}
            strokeDasharray="3 3"
          />
        </svg>
      </div>
    );
  }

  // Default: top-right corner
  return (
    <div
      className={`absolute top-0 right-0 w-40 h-40 md:w-52 md:h-52 pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full -translate-y-4 translate-x-4"
      >
        <path
          d="M200 0C150 50 110 110 90 190"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeOpacity={strokeOpacity}
          strokeLinecap="round"
        />
        {/* Branch leaves */}
        <path
          d="M155 45C135 25 110 25 95 45C115 60 140 60 155 45Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeOpacity={strokeOpacity}
          fill={strokeColor}
          fillOpacity={veinOpacity * 0.6}
        />
        <path
          d="M155 45C130 35 110 40 95 45"
          stroke={strokeColor}
          strokeWidth="0.8"
          strokeOpacity={veinOpacity}
        />

        <path
          d="M130 85C145 65 170 65 185 80C170 100 145 100 130 85Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeOpacity={strokeOpacity}
          fill={strokeColor}
          fillOpacity={veinOpacity * 0.6}
        />

        <path
          d="M110 130C90 115 70 120 60 140C80 150 100 145 110 130Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeOpacity={strokeOpacity}
          fill={strokeColor}
          fillOpacity={veinOpacity * 0.6}
        />

        {/* Topographic line */}
        <path
          d="M180 10C130 30 90 90 100 160"
          stroke={strokeColor}
          strokeWidth="1"
          strokeOpacity={strokeOpacity * 0.6}
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}
