"use client";

import React from "react";
import { type WeaviateReturn } from "weaviate-client";
import { Wiki } from "@/types";

export default function VectorSearchResult({
  response,
}: {
  response: WeaviateReturn<Wiki, undefined>;
}) {
  return (
    <div className="space-y-4 mt-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
          <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-white">Results</h2>
        <span className="text-xs text-gray-500 ml-auto">{response.objects.length} found</span>
      </div>

      {/* Result cards */}
      {response.objects.map((result) => (
        <div
          key={result.uuid}
          className="glass-card p-5 sm:p-6 hover:border-gold-500/20 transition-all duration-300 animate-fade-in-up"
        >
          <a
            className="text-base font-semibold text-gold-400 hover:text-gold-500 transition-colors underline underline-offset-2"
            href={result.properties.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {result.properties.title}
          </a>
          <p className="text-sm text-gray-400 mt-2 leading-relaxed line-clamp-4">
            {result.properties.text}
          </p>
        </div>
      ))}
    </div>
  );
}
