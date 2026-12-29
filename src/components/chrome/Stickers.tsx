import React from "react";
import { AccentKey } from "@/data/types";

export const ACCENT_BG: Record<AccentKey, string> = {
  cobalt: "bg-cobalt text-cream-bright",
  cherry: "bg-cherry-ui text-cream-bright",
  sunflower: "bg-sunflower text-ink",
  green: "bg-green text-ink",
  pink: "bg-pink text-ink",
};

export const ACCENT_HEX: Record<AccentKey, string> = {
  cobalt: "#2045CD",
  cherry: "#E53835",
  sunflower: "#FFD331",
  green: "#A7CE46",
  pink: "#F49AB7",
};

export function StarburstBadge({
  topText,
  bottomText,
  fill = "#FFD331",
  className = "",
}: {
  topText: string;
  bottomText: string;
  fill?: string;
  className?: string;
}) {
  return (
    <div
      className={`sticker-tilt relative inline-flex items-center justify-center w-24 h-24 sm:w-[106px] sm:h-[106px] select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full drop-shadow-[2px_3px_0_rgba(36,34,31,0.9)]"
      >
        <path
          d="M60 5 L71 21 L92 16 L90 36 L112 42 L99 58 L113 75 L92 82 L94 103 L73 99 L60 115 L47 99 L26 103 L28 82 L7 75 L21 58 L8 42 L30 36 L28 16 L49 21 Z"
          fill={fill}
          stroke="#24221F"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-[1.08] px-3 font-mono font-bold text-[9.5px] sm:text-[10.5px] uppercase tracking-tight text-ink">
        <span>{topText}</span>
        <span>{bottomText}</span>
      </div>
    </div>
  );
}

export function StampMark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`sticker-tilt inline-flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 116" className="w-[68px] h-[78px]">
        <rect
          x="3"
          y="3"
          width="94"
          height="110"
          rx="4"
          fill="#FCF8EB"
          stroke="#24221F"
          strokeWidth="2"
          strokeDasharray="5 3.5"
        />
        <rect
          x="10"
          y="10"
          width="80"
          height="96"
          fill="#2045CD"
          stroke="#24221F"
          strokeWidth="1.8"
        />
        <circle
          cx="50"
          cy="46"
          r="20"
          fill="#FFD331"
          stroke="#24221F"
          strokeWidth="1.8"
        />
        <line x1="38" y1="34" x2="62" y2="58" stroke="#24221F" strokeWidth="2.5" />
        <line x1="62" y1="34" x2="38" y2="58" stroke="#24221F" strokeWidth="2.5" />
        <circle cx="38" cy="34" r="4.5" fill="#E53835" stroke="#24221F" strokeWidth="1.5" />
        <circle cx="62" cy="34" r="4.5" fill="#A7CE46" stroke="#24221F" strokeWidth="1.5" />
        <circle cx="38" cy="58" r="4.5" fill="#F49AB7" stroke="#24221F" strokeWidth="1.5" />
        <circle cx="62" cy="58" r="4.5" fill="#FCF8EB" stroke="#24221F" strokeWidth="1.5" />
        <text
          x="50"
          y="89"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fontFamily="monospace"
          fill="#FCF8EB"
        >
          IND · 26
        </text>
      </svg>
    </div>
  );
}

export function RotorEmblem({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      <circle
        cx="48"
        cy="48"
        r="43"
        fill="#FCF8EB"
        stroke="#24221F"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <line x1="25" y1="25" x2="71" y2="71" stroke="#24221F" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="71" y1="25" x2="25" y2="71" stroke="#24221F" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="25" cy="25" r="10.5" fill="#E53835" stroke="#24221F" strokeWidth="2" />
      <circle cx="71" cy="25" r="10.5" fill="#2045CD" stroke="#24221F" strokeWidth="2" />
      <circle cx="25" cy="71" r="10.5" fill="#A7CE46" stroke="#24221F" strokeWidth="2" />
      <circle cx="71" cy="71" r="10.5" fill="#F49AB7" stroke="#24221F" strokeWidth="2" />
      <circle cx="48" cy="48" r="9.5" fill="#FFD331" stroke="#24221F" strokeWidth="2.5" />
    </svg>
  );
}

export function BrandMark() {
  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
      <rect
        x="5"
        y="5"
        width="27"
        height="27"
        rx="6"
        fill="#2045CD"
        stroke="#24221F"
        strokeWidth="2"
      />
      <rect
        x="2"
        y="2"
        width="27"
        height="27"
        rx="6"
        fill="#E53835"
        stroke="#24221F"
        strokeWidth="2"
      />
      <path
        d="M9 10 L15.5 22 L22 10"
        fill="none"
        stroke="#FCF8EB"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="23.5"
        cy="21"
        r="2.8"
        fill="#FFD331"
        stroke="#24221F"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ArrowIcon({
  direction = "right",
  className = "w-3.5 h-3.5 shrink-0",
}: {
  direction?: "right" | "up-right" | "down" | "left";
  className?: string;
}) {
  const rotation =
    direction === "up-right"
      ? "-rotate-45"
      : direction === "down"
        ? "rotate-90"
        : direction === "left"
          ? "rotate-180"
          : "";
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`${className} ${rotation}`}
      aria-hidden="true"
    >
      <path
        d="M2.5 8H13M9 3.5L13.5 8L9 12.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
