"use client";

import React from "react";
import { Language, t } from "@/utils/i18n";

export default function Loading({ lang }: { lang: Language }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
      {/* Animated Scales of Justice */}
      <div className="relative w-16 h-16 mb-4">
        <svg
          className="w-16 h-16 text-gold-400 animate-pulse"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          {/* Center pillar */}
          <line x1="32" y1="8" x2="32" y2="52" strokeLinecap="round" />
          {/* Base */}
          <line x1="22" y1="52" x2="42" y2="52" strokeLinecap="round" strokeWidth="3" />
          {/* Balance beam */}
          <line x1="12" y1="18" x2="52" y2="18" strokeLinecap="round" strokeWidth="2">
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="-3 32 18;3 32 18;-3 32 18"
              dur="2s"
              repeatCount="indefinite"
            />
          </line>
          {/* Left pan */}
          <path d="M8 30 Q12 22 16 30" strokeLinecap="round">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 -2;0 2;0 -2"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>
          {/* Right pan */}
          <path d="M48 30 Q52 22 56 30" strokeLinecap="round">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 2;0 -2;0 2"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>
          {/* Top */}
          <circle cx="32" cy="8" r="3" fill="currentColor" />
        </svg>
      </div>

      {/* Pulsing dots */}
      <div className="flex gap-1.5 mb-3">
        <span className="w-2 h-2 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: "0ms" }} />
        <span className="w-2 h-2 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: "150ms" }} />
        <span className="w-2 h-2 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>

      <p className={`text-sm text-gray-400 ${lang === "si" ? "font-sinhala" : ""}`}>
        {t(lang, "searching")}
      </p>
    </div>
  );
}
