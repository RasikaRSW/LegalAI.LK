"use client";

import React, { useState } from "react";
import { vectorSearch } from "../../utils/actions.ts";
import Loading from "@/components/Loading.tsx";
import { useTransition } from "react";
import { WeaviateReturn } from "weaviate-client";
import { Wiki } from "../../types.ts";
import VectorSearchResult from "../../components/VectorSearchResult.tsx";
import Header from "../../components/Header.tsx";
import { Language, t } from "@/utils/i18n";

export default function VectorSearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [search, setSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [searchResponse, setSearchResponse] = useState<
    WeaviateReturn<Wiki, undefined> | null
  >(null);

  const [isPending, startTransition] = useTransition();
  const toggleLang = () => setLang((prev) => (prev === "en" ? "si" : "en"));

  const handleSubmit = async () => {
    setSearch(false);
    setLoading(true);
    if (searchTerm.length > 0) {
      startTransition(async () => {
        const searchResponse = await vectorSearch(searchTerm);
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

      <div className="hero-gradient relative">
        <div className="mx-auto max-w-4xl px-4 pt-16 pb-8 sm:pt-24 sm:pb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 animate-fade-in">
            <span className="text-white">{lang === "en" ? "Legal Doc Search" : "නීති ලේඛන සෙවුම"}</span>
          </h1>
          <p className={`text-sm text-gray-500 max-w-2xl mx-auto mb-10 animate-fade-in ${lang === "si" ? "font-sinhala" : ""}`}>
            {lang === "en"
              ? "Search through Sri Lankan legal documents using AI-powered semantic search"
              : "AI බලැති අර්ථානුසාරී සෙවුම භාවිතයෙන් ශ්‍රී ලාංකික නීති ලේඛන සොයන්න"}
          </p>

          <div className="glass-card p-6 sm:p-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  id="VectorSearchTerm"
                  placeholder={t(lang, "searchPlaceholder")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.currentTarget.value)}
                  onKeyDown={handleKeyDown}
                  className={`search-input pl-12 ${lang === "si" ? "font-sinhala" : ""}`}
                />
              </div>
              <button
                className={`btn-primary whitespace-nowrap ${lang === "si" ? "font-sinhala" : ""}`}
                disabled={loading || searchTerm.length === 0}
                onClick={(e) => {
                  e.preventDefault();
                  handleSubmit();
                }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {t(lang, "searchButton")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-16 w-full">
        {loading && <Loading lang={lang} />}
        {search && searchResponse && (
          <div className="animate-fade-in-up">
            <VectorSearchResult response={searchResponse} />
          </div>
        )}
      </div>

      <footer className="mt-auto border-t border-white/5 py-6">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className={`text-xs text-gray-600 ${lang === "si" ? "font-sinhala" : ""}`}>
            {t(lang, "disclaimer")}
          </p>
        </div>
      </footer>
    </div>
  );
}