"use client";

import React from "react";
import { Language } from "@/utils/i18n";

interface LanguageSelectorProps {
  onSelect: (lang: Language) => void;
}

export default function LanguageSelector({ onSelect }: LanguageSelectorProps) {
  return (
    <div className="language-selector-overlay">
      {/* Animated background orbs */}
      <div className="lang-bg-orb lang-bg-orb-1" />
      <div className="lang-bg-orb lang-bg-orb-2" />
      <div className="lang-bg-orb lang-bg-orb-3" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Logo */}
        <div className="mb-6 animate-fade-in">
          <img
            src="/legallk-logo.png"
            alt="LegalAI.LK"
            width={72}
            height={72}
            className="rounded-2xl shadow-lg shadow-gold-500/20"
          />
        </div>

        {/* Brand */}
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <span className="text-white">Legal</span>
          <span className="text-gradient-gold">AI</span>
          <span className="text-gold-400 text-3xl sm:text-4xl">.LK</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-gray-400 text-sm sm:text-base mb-2 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Sri Lankan Legal Intelligence
        </p>
        <p
          className="text-gray-500 font-sinhala text-sm mb-10 animate-fade-in"
          style={{ animationDelay: "0.25s" }}
        >
          ශ්‍රී ලාංකික නීති බුද්ධිය
        </p>

        {/* Select Language Label */}
        <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <p className="text-xs uppercase tracking-[0.25em] text-gray-500 mb-6 text-center">
            Select your language · භාෂාව තෝරන්න
          </p>
        </div>

        {/* Language Cards */}
        <div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full max-w-lg animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          {/* English Card */}
          <button
            onClick={() => onSelect("en")}
            className="lang-card group flex-1"
            id="lang-select-en"
          >
            <div className="lang-card-flag">🇬🇧</div>
            <div className="text-left">
              <h3 className="text-white font-semibold text-lg group-hover:text-gold-400 transition-colors">
                English
              </h3>
              <p className="text-gray-500 text-xs mt-0.5">
                Continue in English
              </p>
            </div>
            <svg
              className="w-5 h-5 text-gray-600 group-hover:text-gold-400 group-hover:translate-x-1 transition-all ml-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Sinhala Card */}
          <button
            onClick={() => onSelect("si")}
            className="lang-card group flex-1"
            id="lang-select-si"
          >
            <div className="lang-card-flag">🇱🇰</div>
            <div className="text-left">
              <h3 className="text-white font-semibold text-lg font-sinhala group-hover:text-gold-400 transition-colors">
                සිංහල
              </h3>
              <p className="text-gray-500 text-xs mt-0.5 font-sinhala">
                සිංහලෙන් ඉදිරියට යන්න
              </p>
            </div>
            <svg
              className="w-5 h-5 text-gray-600 group-hover:text-gold-400 group-hover:translate-x-1 transition-all ml-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Footer note */}
        <p
          className="text-[11px] text-gray-600 mt-10 text-center animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          You can change this anytime using the toggle in the header
        </p>
      </div>
    </div>
  );
}
