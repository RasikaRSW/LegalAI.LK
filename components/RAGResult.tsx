"use client";

import { RAG } from "../utils/actions.ts";
import Loading from "@/components/Loading.tsx";
import { useState, useTransition } from "react";
import React from "react";
import { GenerativeReturn, WeaviateReturn } from "weaviate-client";
import { Wiki } from "../types.ts";
import GenResult from "./GenResult.tsx";
import References from "./References.tsx";
import Header from "./Header.tsx";
import { Language, t } from "@/utils/i18n";

export default function RAGResult() {
  const [searchTerm, setSearchTerm] = useState("");
  const [search, setSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [searchResponse, setSearchResponse] = useState<
    GenerativeReturn<Wiki, undefined, undefined> | null
  >(null);

  const [isPending, startTransition] = useTransition();

  const toggleLang = () => setLang((prev) => (prev === "en" ? "si" : "en"));

  const handleSubmit = async () => {
    setSearch(false);
    setLoading(true);
    if (searchTerm.length > 0) {
      startTransition(async () => {
        const searchResponse = await RAG(searchTerm);
        setSearchResponse(searchResponse);
        setSearch(true);
        setLoading(false);
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header lang={lang} onToggleLang={toggleLang} />

      {/* Hero Section */}
      <div className="hero-gradient relative">
        <div className="mx-auto max-w-4xl px-4 pt-16 pb-8 sm:pt-24 sm:pb-12 text-center">
          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3 animate-fade-in">
            <span className="text-white">Legal</span>
            <span className="text-gradient-gold">LK</span>
            <span className="text-gold-400 text-3xl sm:text-4xl">.AI</span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg sm:text-xl text-gray-400 mb-2 animate-fade-in ${
              lang === "si" ? "font-sinhala" : ""
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            {t(lang, "appSubtitle")}
          </p>

          {/* Description */}
          <p
            className={`text-sm text-gray-500 max-w-2xl mx-auto mb-10 animate-fade-in ${
              lang === "si" ? "font-sinhala" : ""
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            {t(lang, "heroDescription")}
          </p>

          {/* Search Box */}
          <div
            className="glass-card p-6 sm:p-8 max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                {/* Search Icon */}
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  id="SearchTerm"
                  placeholder={t(lang, "searchPlaceholder")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.currentTarget.value)}
                  onKeyDown={handleKeyDown}
                  className={`search-input pl-12 ${
                    lang === "si" ? "font-sinhala" : ""
                  }`}
                />
              </div>
              <button
                className={`btn-primary whitespace-nowrap ${
                  lang === "si" ? "font-sinhala" : ""
                }`}
                disabled={loading || searchTerm.length === 0}
                onClick={(e) => {
                  e.preventDefault();
                  handleSubmit();
                }}
              >
                {loading ? (
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
                {t(lang, "searchButton")}
              </button>
            </div>

            {/* Hint text */}
            <p
              className={`text-xs text-gray-500 mt-3 ${
                lang === "si" ? "font-sinhala" : ""
              }`}
            >
              {t(lang, "trySearching")}
            </p>
          </div>
        </div>
      </div>

      {/* Results Area */}
      <div className="mx-auto max-w-4xl px-4 pb-16 w-full">
        {loading && <Loading lang={lang} />}

        {search && searchResponse && (
          <div className="space-y-6 animate-fade-in-up">
            <GenResult response={searchResponse} lang={lang} />
            <References response={searchResponse} lang={lang} />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 py-6">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className={`text-xs text-gray-600 ${lang === "si" ? "font-sinhala" : ""}`}>
            {t(lang, "disclaimer")}
          </p>
          <p className={`text-xs text-gray-700 mt-2 ${lang === "si" ? "font-sinhala" : ""}`}>
            {t(lang, "poweredBy")}
          </p>
        </div>
      </footer>
    </div>
  );
}