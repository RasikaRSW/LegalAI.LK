"use client";

import React, { useState } from "react";
import Header from "../../components/Header.tsx";
import { Language, t } from "@/utils/i18n";

export default function LawDocuments() {
  const [lang, setLang] = useState<Language>("en");
  const toggleLang = () => setLang((prev: Language) => (prev === "en" ? "si" : "en"));

  const documents = [
    {
      title: lang === "en" ? "MOTOR TRAFFIC (AMENDMENT) English " : "MOTOR TRAFFIC (AMENDMENT) English",
      file: "/08-2009_E.pdf",
      description: lang === "en"
        ? "ACT, NO. 8 OF 2009"
        : "ACT, NO. 8 OF 2009",
      langLabel: "EN",
    },
    {
      title: lang === "en" ? "2009 අංක 8 දරන මෝටර් වාහන (සංශෝධන) පනත" : "2009 අංක 8 දරන මෝටර් වාහන (සංශෝධන) පනත",
      file: "/08-2009_S.pdf",
      description: lang === "en"
        ? "2009 අංක 8 දරන මෝටර් වාහන පනත"
        : "2009 අංක 8 දරන මෝටර් වාහන පනත",
      langLabel: "SI",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header lang={lang} onToggleLang={toggleLang} />

      <div className="hero-gradient relative">
        <div className="mx-auto max-w-4xl px-4 pt-16 pb-8 sm:pt-24 sm:pb-12 text-center">
          <h1 className={`text-3xl sm:text-4xl font-bold tracking-tight mb-3 animate-fade-in ${lang === "si" ? "font-sinhala" : ""}`}>
            <span className="text-white">{t(lang, "navDocuments")}</span>
          </h1>
          <p className={`text-sm text-gray-500 max-w-2xl mx-auto mb-10 animate-fade-in ${lang === "si" ? "font-sinhala" : ""}`}>
            {lang === "en"
              ? "Browse Sri Lankan legal documents and statutes"
              : "ශ්‍රී ලාංකික නීති ලේඛන සහ ප්‍රඥප්ති බ්‍රවුස් කරන්න"}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-16 w-full -mt-4">
        <div className="space-y-4">
          {documents.map((doc, index) => (
            <a
              key={index}
              href={doc.file}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 flex items-center gap-5 group cursor-pointer hover:border-gold-500/20 transition-all duration-300 block"
            >
              {/* PDF Icon */}
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors">
                <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className={`text-white font-semibold text-base group-hover:text-gold-400 transition-colors ${lang === "si" ? "font-sinhala" : ""}`}>
                  {doc.title}
                </h3>
                <p className={`text-sm text-gray-400 mt-1 ${lang === "si" ? "font-sinhala" : ""}`}>
                  {doc.description}
                </p>
              </div>

              {/* Language badge + arrow */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="px-2 py-1 rounded-md bg-white/5 text-xs font-mono text-gray-400">
                  {doc.langLabel}
                </span>
                <svg className="w-5 h-5 text-gray-600 group-hover:text-gold-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </a>
          ))}
        </div>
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
