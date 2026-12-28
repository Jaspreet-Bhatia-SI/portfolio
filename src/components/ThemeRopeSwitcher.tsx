"use client";

import React, { useRef, useState } from "react";

interface ThemeRopeSwitcherProps {
  theme: "newspaper" | "netflix-series" | "netflix";
  onToggle: () => void;
}

/**
 * Interactive top-right hanging rope switcher.
 * Supports both click and pull-down drag gestures, and sits at z-[100]
 * so it remains accessible before and after the cover burn screen.
 */
export default function ThemeRopeSwitcher({
  theme,
  onToggle,
}: ThemeRopeSwitcherProps) {
  const [pullY, setPullY] = useState(0);
  const [swingDeg, setSwingDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startYRef = useRef(0);
  const startXRef = useRef(0);
  const didPullTriggerRef = useRef(false);
  const maxPullDeltaRef = useRef(0);

  const isNetflix = theme === "netflix" || theme === "netflix-series";
  const baseRopeLen = 54;
  const totalLen = baseRopeLen + pullY;

  const triggerSpringToggle = () => {
    setPullY(36);
    setSwingDeg(-5);
    setTimeout(() => {
      onToggle();
      setPullY(0);
      setSwingDeg(4);
      setTimeout(() => setSwingDeg(0), 220);
    }, 150);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    startYRef.current = e.clientY;
    startXRef.current = e.clientX;
    maxPullDeltaRef.current = 0;
    didPullTriggerRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    const dy = Math.max(0, Math.min(72, e.clientY - startYRef.current));
    const dx = Math.max(-28, Math.min(28, e.clientX - startXRef.current));
    maxPullDeltaRef.current = Math.max(maxPullDeltaRef.current, dy);
    setPullY(dy);
    setSwingDeg(-dx * 0.45);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    e.stopPropagation();
    setIsDragging(false);

    if (maxPullDeltaRef.current >= 28) {
      didPullTriggerRef.current = true;
      onToggle();
      setPullY(0);
      setSwingDeg(5);
      setTimeout(() => setSwingDeg(0), 220);
    } else if (maxPullDeltaRef.current < 6) {
      triggerSpringToggle();
    } else {
      setPullY(0);
      setSwingDeg(0);
    }
  };

  return (
    <div
      className="pointer-events-none fixed right-3 top-0 z-[135] flex flex-col items-center select-none sm:right-8"
      aria-label="Theme switcher rope"
    >
      {/* Top Ceiling Anchor */}
      <div
        className={`h-2.5 w-6 rounded-b-md border-x border-b shadow-md ${
          isNetflix
            ? "border-red-500/50 bg-[#1a1a1a]"
            : "border-[#1a1612]/50 bg-[#2b2218]"
        }`}
      />

      {/* Hanging Rope + Pull Handle */}
      <div
        className="flex flex-col items-center"
        style={{
          transformOrigin: "top center",
          transform: `rotate(${swingDeg}deg)`,
          transition: isDragging
            ? "none"
            : "transform 420ms cubic-bezier(0.22, 1.4, 0.36, 1)",
        }}
      >
        <svg
          width="14"
          height={totalLen}
          viewBox={`0 0 14 ${totalLen}`}
          className="overflow-visible"
          style={{
            transition: isDragging
              ? "none"
              : "height 320ms cubic-bezier(0.22, 1.4, 0.36, 1)",
          }}
        >
          <line
            x1="7"
            y1="0"
            x2="7"
            y2={totalLen}
            stroke={isNetflix ? "#dc2626" : "#6f5334"}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="7"
            y1="0"
            x2="7"
            y2={totalLen}
            stroke={isNetflix ? "#fca5a5" : "#c5a479"}
            strokeWidth="1.2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
        </svg>

        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            setIsDragging(false);
            setPullY(0);
            setSwingDeg(0);
          }}
          aria-label={
            isNetflix
              ? "Switch to Newspaper Portfolio"
              : "Switch to Netflix Portfolio"
          }
          title={
            isNetflix
              ? "Click or pull down to switch to Newspaper Portfolio"
              : "Click or pull down to switch to Netflix Portfolio"
          }
          className="pointer-events-auto -mt-1 flex cursor-grab active:cursor-grabbing flex-col items-center p-1 transition-transform hover:scale-110"
        >
          <svg
            width="24"
            height="30"
            viewBox="0 0 24 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-md"
          >
            {/* Rope Knot */}
            <ellipse
              cx="12"
              cy="10"
              rx="7.5"
              ry="7"
              fill={isNetflix ? "#b91c1c" : "#6f5334"}
              stroke={isNetflix ? "#7f1d1d" : "#3f2d1b"}
              strokeWidth="1.4"
            />
            <path
              d="M6.5 7.5C9.5 10.5 14.5 10.5 17.5 7.5"
              stroke={isNetflix ? "#fca5a5" : "#d4b48a"}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M6 12C9.5 9.5 14.5 13 18 11"
              stroke={isNetflix ? "#7f1d1d" : "#3f2d1b"}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M7.5 14.5C10.5 12.5 13.5 12.5 16.5 14.5"
              stroke={isNetflix ? "#fca5a5" : "#c5a479"}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Short frayed tail below knot */}
            <path
              d="M10 17L8.5 25M12 17.5L12 27M14 17L15.5 25"
              stroke={isNetflix ? "#dc2626" : "#6f5334"}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
