"use client";

import React from "react";
import Markdown from "react-markdown";
import { GenerativeReturn } from "weaviate-client";
import { Wiki } from "@/types";
import { Language, t } from "@/utils/i18n";

export default function GenResult({
  response,
  lang,
}: {
  response: GenerativeReturn<Wiki, undefined, undefined>;
  lang: Language;
}) {
  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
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
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h2
          className={`text-lg font-semibold text-white ${
            lang === "si" ? "font-sinhala" : ""
          }`}
        >
          {t(lang, "results")}
        </h2>
      </div>

      {/* Content */}
      <div className="prose-legal">
        <Markdown>{response.generated}</Markdown>
      </div>
    </div>
  );
}
