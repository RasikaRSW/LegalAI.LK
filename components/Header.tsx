"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Language, t } from "@/utils/i18n";

export default function Header({
  lang,
  onToggleLang,
}: {
  lang: Language;
  onToggleLang: () => void;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5" style={{ background: 'rgba(10, 15, 30, 0.85)', backdropFilter: 'blur(20px)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-8 h-8">
              <Image
                src="/legallk-logo.png"
                alt="LegalAI.LK"
                width={32}
                height={32}
                className="rounded-lg"
              />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-white tracking-tight">
                Legal<span className="text-gradient-gold">AI</span>
              </span>
              <span className="text-xs font-semibold text-gold-400">.LK</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden sm:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
            >
              {t(lang, "navHome")}
            </Link>
            <Link
              href="/VS"
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
            >
              {t(lang, "navSearch")}
            </Link>
            <Link
              href="/LawDocuments"
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
            >
              {t(lang, "navDocuments")}
            </Link>
          </nav>

          {/* Language Toggle */}
          <button
            onClick={onToggleLang}
            className="lang-toggle"
            aria-label="Toggle language"
            id="lang-toggle-btn"
          >
            {t(lang, "langToggle")}
          </button>
        </div>
      </div>
    </header>
  );
}
