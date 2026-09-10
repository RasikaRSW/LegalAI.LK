"use client";

import React from "react";
import { GenerativeReturn } from "weaviate-client";
import { Wiki } from "@/types";
import { Language, t } from "@/utils/i18n";

export default function References({
  response,
  lang,
}: {
  response: GenerativeReturn<Wiki, undefined, undefined>;
  lang: Language;
}) {
  return (
    <div className="glass-card-light p-6 sm:p-8 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
          <svg
            className="w-4 h-4 text-gold-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        </div>
        <h3
          className={`text-base font-semibold text-white ${
            lang === "si" ? "font-sinhala" : ""
          }`}
        >
          {t(lang, "sources")}
        </h3>
      </div>

      {/* Citation List */}
      <div className="space-y-2">
        {response.objects.map((result, index) => (
          <a
            key={index}
            href={result.properties.url}
            target="_blank"
            rel="noopener noreferrer"
            className="citation-card group"
          >
            {/* Number badge */}
            <span className="flex-shrink-0 w-6 h-6 rounded-md bg-gold-500/10 flex items-center justify-center text-xs font-bold text-gold-400">
              {index + 1}
            </span>

            {/* Title */}
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors flex-1">
              {result.properties.title}
            </span>

            {/* Arrow */}
            <svg
              className="w-4 h-4 text-gray-600 group-hover:text-gold-400 transition-colors flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}
