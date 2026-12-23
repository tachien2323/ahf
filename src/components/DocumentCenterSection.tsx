"use client";

import React, { useMemo, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  AHF_DOCUMENTS,
  DocumentAudienceFilter,
  DocumentCategoryFilter,
} from "@/lib/types";
import {
  Search,
  Download,
  ExternalLink,
  BookOpen,
  FileText,
  AlertTriangle,
  Smartphone,
  Building2,
  ShieldCheck,
  UserCheck,
  Layers,
  X,
  CheckCircle2,
} from "lucide-react";

export function DocumentCenterSection() {
  const { lang, t } = useLanguage();
  const [audienceFilter, setAudienceFilter] = useState<DocumentAudienceFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<DocumentCategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const quickSearchChips =
    lang === "vi"
      ? [
          { label: "Sổ tay bảo hiểm AHF", query: "sổ tay" },
          { label: "App Insmart", query: "insmart" },
          { label: "Giấy yêu cầu bồi thường", query: "claim form" },
          { label: "Biên bản tai nạn", query: "biên bản tai nạn" },
          { label: "CSYT Bảo lãnh", query: "bảo lãnh" },
          { label: "Blacklist 43 CSYT", query: "blacklist" },
          { label: "Quy tắc 142 PTI", query: "quy tắc 142" },
        ]
      : [
          { label: "AHF Handbook", query: "handbook" },
          { label: "Insmart App", query: "insmart" },
          { label: "Claim Form", query: "claim form" },
          { label: "Accident Report", query: "accident report" },
          { label: "Direct Billing", query: "direct billing" },
          { label: "Blacklist", query: "blacklist" },
          { label: "PTI Rule 142", query: "rule 142" },
        ];

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return AHF_DOCUMENTS.filter((doc) => {
      if (audienceFilter !== "all" && doc.audience !== audienceFilter) {
        return false;
      }
      if (categoryFilter !== "all" && doc.category !== categoryFilter) {
        return false;
      }
      if (q) {
        const haystack = [
          doc.titleVi,
          doc.titleEn,
          doc.originalFileName,
          doc.summaryVi,
          doc.summaryEn,
          doc.categoryLabelVi,
          doc.categoryLabelEn,
          ...doc.highlightsVi,
          ...doc.highlightsEn,
          ...doc.keywords,
        ]
          .join(" ")
          .replace(/\u00A0/g, " ")
          .toLowerCase();

        const tokens = q.split(/\s+/);
        const matchesAll = tokens.every((tok) => haystack.includes(tok));
        if (!matchesAll) return false;
      }
      return true;
    });
  }, [audienceFilter, categoryFilter, searchQuery]);

  const resetFilters = () => {
    setAudienceFilter("all");
    setCategoryFilter("all");
    setSearchQuery("");
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "handbook":
        return BookOpen;
      case "forms":
        return FileText;
      case "network_blacklist":
        return Building2;
      case "insmart_app":
        return Smartphone;
      case "rules_exclusions":
        return ShieldCheck;
      default:
        return FileText;
    }
  };

  return (
    <section id="documents" className="bg-[#F7F8FC] border-t border-[#E6E8F0] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
            {t.documents.sectionTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
            {t.documents.title}
          </h2>
          <p className="text-[#4A4766] mt-2 text-base leading-relaxed">
            {t.documents.subtitle}
          </p>
        </div>

        {/* Search & Filter Control Box */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E6E8F0] p-5 sm:p-6 space-y-5">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-5 h-5 text-[#1FA3AD] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.documents.searchPlaceholder}
              className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-[#F7F8FC] border border-[#E6E8F0] focus:border-[#34C8D2] focus:bg-white focus:outline-none text-sm text-[#180F50] font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#4A4766] hover:text-[#180F50] hover:bg-[#E6E8F0]/50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Search Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {quickSearchChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => setSearchQuery(chip.query)}
                className="px-3 py-1 rounded-full bg-[#EAF9FA] hover:bg-[#34C8D2]/25 text-[#180F50] text-xs font-semibold transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Audience & Category Filter Pills */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-[#E6E8F0]">
            {/* Audience */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#4A4766]">
                {t.documents.audienceFilterLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "all", label: t.documents.audienceFilters.all, icon: Layers },
                    { id: "employee", label: t.documents.audienceFilters.employee, icon: UserCheck },
                    { id: "shared", label: t.documents.audienceFilters.shared, icon: ShieldCheck },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = audienceFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAudienceFilter(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-[#180F50] text-[#34C8D2] shadow-xs"
                          : "bg-[#F7F8FC] text-[#4A4766] border border-[#E6E8F0] hover:border-[#34C8D2]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#4A4766]">
                {t.documents.categoryFilterLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "all", label: t.documents.categoryFilters.all },
                    { id: "handbook", label: t.documents.categoryFilters.handbook },
                    { id: "insmart_app", label: t.documents.categoryFilters.insmart_app },
                    { id: "network_blacklist", label: t.documents.categoryFilters.network_blacklist },
                    { id: "forms", label: t.documents.categoryFilters.forms },
                    { id: "rules_exclusions", label: t.documents.categoryFilters.rules_exclusions },
                  ] as const
                ).map((cat) => {
                  const active = categoryFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryFilter(cat.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-[#34C8D2] text-[#180F50] shadow-xs"
                          : "bg-[#F7F8FC] text-[#4A4766] border border-[#E6E8F0] hover:border-[#34C8D2]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Document Cards Grid */}
        {filteredDocuments.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E6E8F0] p-10 text-center space-y-4">
            <p className="text-sm text-[#4A4766]">{t.documents.noResult}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-[#180F50] text-[#34C8D2] text-xs font-bold cursor-pointer"
            >
              {t.documents.resetFilterBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocuments.map((doc) => {
              const Icon = doc.isWarning ? AlertTriangle : getCategoryIcon(doc.category);
              const isViewableOnline = doc.fileFormat === "PDF";

              return (
                <div
                  key={doc.id}
                  className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition-all hover:shadow-md ${
                    doc.isWarning
                      ? "border-amber-300 bg-amber-50/30"
                      : "border-[#E6E8F0] hover:border-[#34C8D2]"
                  }`}
                >
                  <div>
                    {/* Top Row: Icon + Audience Badge + File Format/Size */}
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            doc.isWarning
                              ? "bg-amber-100 text-amber-700"
                              : "bg-[#EAF9FA] text-[#180F50]"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap ${
                            doc.isWarning
                              ? "bg-amber-100 text-amber-800"
                              : "bg-[#EAF9FA] text-[#180F50]"
                          }`}
                        >
                          {lang === "vi" ? doc.audienceLabelVi : doc.audienceLabelEn}
                        </span>
                      </div>

                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#F7F8FC] text-[#4A4766] border border-[#E6E8F0] whitespace-nowrap">
                        {doc.fileFormat} · {doc.fileSize}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-extrabold text-[#180F50] leading-snug">
                      {lang === "vi" ? doc.titleVi : doc.titleEn}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-[#4A4766] mt-2.5 leading-relaxed">
                      {lang === "vi" ? doc.summaryVi : doc.summaryEn}
                    </p>

                    {/* Highlights */}
                    <ul className="mt-4 space-y-1.5">
                      {(lang === "vi" ? doc.highlightsVi : doc.highlightsEn).map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs text-[#2E2A4A] leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1FA3AD] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-[#E6E8F0] flex items-center gap-2.5">
                    {isViewableOnline && (
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#EAF9FA] hover:bg-[#34C8D2]/25 text-[#180F50] text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.documents.viewOnlineBtn}</span>
                      </a>
                    )}
                    <a
                      href={doc.fileUrl}
                      download={doc.originalFileName}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#180F50] hover:bg-[#261B6E] text-[#34C8D2] text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.documents.downloadFileBtn}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
