"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  FileCheck2,
  FolderDown,
  MessageSquareText,
  Building2,
  FileBadge,
  CalendarRange,
  Globe2,
  Sparkles,
  Clock,
  ShieldCheck,
} from "lucide-react";

interface HeroAndGeneralProps {
  onOpenChat: () => void;
}

export function HeroAndGeneral({ onOpenChat }: HeroAndGeneralProps) {
  const { lang, t } = useLanguage();
  const icons = [Building2, FileBadge, CalendarRange, Globe2];

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#180F50] via-[#1E1460] to-[#122B59] text-white py-16 sm:py-20 lg:py-24">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#34C8D2]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#34C8D2]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#34C8D2]/40 text-[#34C8D2] text-xs sm:text-sm font-bold tracking-wider uppercase mb-6 whitespace-nowrap">
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white max-w-4xl mx-auto">
            {lang === "vi" ? (
              <>
                <span className="whitespace-nowrap">Cổng thông tin</span>{" "}
                <span className="whitespace-nowrap">Bảo hiểm</span>
                <br />
                <span className="whitespace-nowrap">Sức khỏe</span> &amp;{" "}
                <span className="whitespace-nowrap">Tai nạn</span>{" "}
                <span className="whitespace-nowrap">AIDS Healthcare Foundation</span>
              </>
            ) : (
              <>
                <span className="whitespace-nowrap">AIDS Healthcare Foundation</span>
                <br />
                <span className="whitespace-nowrap">Health &amp; Accident</span>{" "}
                <span className="whitespace-nowrap">Insurance Portal</span>
              </>
            )}
          </h1>

          {/* Main Hero Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#benefits"
              className="inline-flex items-center gap-2 bg-[#34C8D2] hover:bg-[#2bb5bf] text-[#180F50] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg transition-all whitespace-nowrap"
            >
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>{t.hero.btnBenefits}</span>
            </a>

            <a
              href="#documents"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF9FA] text-[#180F50] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg transition-all whitespace-nowrap"
            >
              <FolderDown className="w-5 h-5 text-[#1FA3AD] shrink-0" />
              <span>{t.hero.btnDocuments}</span>
            </a>

            <a
              href="#claims"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold text-sm sm:text-base px-5 py-3.5 rounded-xl transition-all whitespace-nowrap"
            >
              <FileCheck2 className="w-5 h-5 text-[#34C8D2] shrink-0" />
              <span>{t.hero.btnClaims}</span>
            </a>

            <button
              type="button"
              onClick={onOpenChat}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-[#34C8D2]/40 font-semibold text-sm sm:text-base px-5 py-3.5 rounded-xl transition-all cursor-pointer whitespace-nowrap"
            >
              <MessageSquareText className="w-5 h-5 text-[#34C8D2] shrink-0" />
              <span>{t.hero.btnChat}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section I: General Information */}
      <section
        id="general"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 space-y-8"
      >
        {/* 4 General Policy Summary Cards */}
        <div className="bg-white rounded-2xl shadow-xl border border-[#E6E8F0] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-[#E6E8F0]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
                {t.general.sectionTag}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#180F50] mt-1">
                {t.general.title}
              </h2>
            </div>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-[#EAF9FA] text-[#180F50] border border-[#34C8D2]/30 self-start sm:self-center whitespace-nowrap">
              {t.general.policyBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E8F0] pt-6">
            {t.general.items.map((item, idx) => {
              const Icon = icons[idx] || Building2;
              return (
                <div
                  key={item.label}
                  className={`py-4 sm:py-2 ${
                    idx === 0 ? "sm:pr-6" : "sm:px-6"
                  } flex items-start gap-3.5`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EAF9FA] text-[#180F50] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-[#1FA3AD]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#4A4766] whitespace-nowrap">
                      {item.label}
                    </div>
                    <div className="text-[13px] sm:text-sm font-extrabold text-[#180F50] mt-0.5 break-words">
                      {item.value}
                    </div>
                    <div className="text-xs sm:text-sm text-[#4A4766] mt-0.5">
                      {item.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Highlights */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E6E8F0] p-6 sm:p-8">
          <div className="flex items-start gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#180F50] text-[#34C8D2] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#180F50]">
                {t.general.highlightsTitle}
              </h3>
              <p className="text-sm text-[#4A4766] mt-1">{t.general.highlightsSubtitle}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.general.highlights.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-xl bg-[#F7F8FC] border border-[#E6E8F0] hover:border-[#34C8D2] transition-colors"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EAF9FA] text-[#180F50] text-[11px] font-extrabold uppercase tracking-wider mb-2">
                  {item.tag}
                </span>
                <h4 className="font-bold text-[#180F50] text-sm sm:text-base leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#4A4766] mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Waiting Periods Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E6E8F0] overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-[#E6E8F0] flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF9FA] text-[#1FA3AD] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#180F50]">
                {t.general.waitingTitle}
              </h3>
              <p className="text-sm text-[#4A4766] mt-1">{t.general.waitingSubtitle}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#180F50] text-white text-xs sm:text-sm">
                  <th className="py-3.5 px-4 sm:px-6 font-bold w-[42%]">
                    {t.general.waitingCols.criteria}
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 font-bold w-[58%]">
                    {t.general.waitingCols.detail}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E8F0] text-xs sm:text-sm">
                {t.general.waitingRows.map((row) => (
                  <tr
                    key={row.criteria}
                    className={row.highlightDiff ? "bg-[#F4FBFB]" : "bg-white"}
                  >
                    <td className="py-3.5 px-4 sm:px-6 font-bold text-[#180F50] align-top">
                      {row.criteria}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-[#4A4766] align-top leading-relaxed">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
