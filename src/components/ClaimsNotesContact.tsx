"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  Download,
  ExternalLink,
  AlertTriangle,
  FileText,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  MessageSquarePlus,
  Smartphone,
  Building2,
  Send,
  ShieldCheck,
} from "lucide-react";

interface ClaimsNotesContactProps {
  onAskQuestion: (question: string) => void;
  onOpenChat: () => void;
}

export function ClaimsNotesContact({
  onAskQuestion,
  onOpenChat,
}: ClaimsNotesContactProps) {
  const { lang, t } = useLanguage();
  const channelIcons = [Building2, Smartphone, Mail, Send];

  const directBillingSteps =
    lang === "vi"
      ? [
          { step: "1", title: "Xuất trình thẻ bảo lãnh", desc: "Xuất trình thẻ điện tử (email/App Insmart) + CCCD tại quầy bảo lãnh của bệnh viện." },
          { step: "2", title: "Đặt cọc (nếu có)", desc: "Một số bệnh viện (Vinmec, Việt Pháp...) có thể yêu cầu đặt cọc tùy mức độ ca bệnh." },
          { step: "3", title: "Xem xét bảo lãnh", desc: "Khi hoàn tất thủ tục y tế, CTBH và bệnh viện sẽ xem xét phê duyệt bảo lãnh." },
          { step: "4", title: "Ký hồ sơ bồi thường", desc: "Ký Giấy yêu cầu bồi thường tại viện & thanh toán phần chi phí không được bảo lãnh (nếu có)." },
          { step: "5", title: "Nếu bị từ chối bảo lãnh", desc: "Thanh toán trước với bệnh viện và nộp hồ sơ yêu cầu bồi thường hoàn trả sau." },
        ]
      : [
          { step: "1", title: "Present e-Card & ID", desc: "Present your e-Insurance Card (email/Insmart App) + National ID at the hospital counter." },
          { step: "2", title: "Deposit (if required)", desc: "Some hospitals (Vinmec, FV...) may require a deposit depending on case severity." },
          { step: "3", title: "Guarantee Review", desc: "Upon completing medical procedures, the Insurer & hospital review guarantee approval." },
          { step: "4", title: "Sign Claim Form", desc: "Sign the Claim Form at discharge & settle any non-covered expenses (if any)." },
          { step: "5", title: "If Declined", desc: "Pay the hospital upfront and submit a reimbursement claim afterward." },
        ];

  return (
    <>
      {/* Section IV: Claims Guide & Direct Billing / Insmart */}
      <section id="claims" className="bg-white border-y border-[#E6E8F0] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-5xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
              {t.claims.sectionTag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
              {t.claims.title}
            </h2>
            <p className="text-[#4A4766] mt-2 text-base leading-relaxed">{t.claims.subtitle}</p>
          </div>

          {/* 4 Claim & Direct Billing Method Cards */}
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#180F50] mb-4">
              {t.claims.channelsTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.claims.channels.map((ch, idx) => {
                const Icon = channelIcons[idx] || FileText;
                return (
                  <div
                    key={ch.title}
                    className="bg-[#F7F8FC] rounded-2xl border border-[#E6E8F0] p-6 flex flex-col justify-between hover:border-[#34C8D2] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-11 h-11 rounded-xl bg-[#180F50] text-[#34C8D2] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#EAF9FA] text-[#180F50] border border-[#34C8D2]/30 whitespace-nowrap">
                          {ch.badge}
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-extrabold text-[#180F50]">
                        {ch.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#4A4766] mt-2 leading-relaxed">
                        {ch.desc}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {ch.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#2E2A4A] leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#1FA3AD] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E6E8F0]">
                      <a
                        href={ch.docUrl}
                        download
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#180F50] hover:text-[#1FA3AD] transition-colors"
                      >
                        <Download className="w-4 h-4 text-[#1FA3AD] shrink-0" />
                        <span>{ch.docLabel}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5-Step Direct Billing Flow */}
          <div className="bg-[#F7F8FC] rounded-2xl border border-[#E6E8F0] p-6 sm:p-8">
            <h3 className="text-lg font-extrabold text-[#180F50] mb-5 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#1FA3AD]" />
              <span>{t.claims.tabProcess}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {directBillingSteps.map((s) => (
                <div
                  key={s.step}
                  className="bg-white rounded-xl border border-[#E6E8F0] p-4 flex flex-col gap-2"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#180F50] text-[#34C8D2] text-xs font-extrabold">
                    {s.step}
                  </span>
                  <h4 className="font-bold text-[#180F50] text-sm">{s.title}</h4>
                  <p className="text-xs text-[#4A4766] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Decree 70/2025/ND-CP Warning Banner */}
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 sm:p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-extrabold text-amber-900">
                {t.claims.decreeWarningTitle}
              </h4>
              <p className="text-xs sm:text-sm text-amber-900/90 mt-1 leading-relaxed">
                {t.claims.decreeWarningDesc}
              </p>
            </div>
          </div>

          {/* Quick Lookup & Downloadable Forms */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Lookup */}
            <div className="bg-[#F7F8FC] rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#180F50]">
                  {t.claims.lookupTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A4766] mt-1">
                  {t.claims.lookupSubtitle}
                </p>
              </div>
              <div className="space-y-3">
                {t.claims.lookupLinks.map((item) => (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between gap-3 p-4 rounded-xl border bg-white transition-all hover:shadow-xs ${
                      item.type === "WARNING"
                        ? "border-amber-300 hover:border-amber-400"
                        : "border-[#E6E8F0] hover:border-[#34C8D2]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#180F50]">{item.title}</div>
                      <div className="text-xs text-[#4A4766] mt-0.5">{item.desc}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EAF9FA] text-[#180F50] text-xs font-bold shrink-0">
                      <Download className="w-3.5 h-3.5 text-[#1FA3AD]" />
                      <span>{t.claims.downloadBtn}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Forms */}
            <div className="bg-[#F7F8FC] rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#180F50]">
                  {t.claims.formsTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A4766] mt-1">
                  {t.claims.formsSubtitle}
                </p>
              </div>
              <div className="space-y-3">
                {t.claims.formsLinks.map((form) => (
                  <a
                    key={form.title}
                    href={form.url}
                    download
                    className="flex items-center justify-between gap-3 p-4 rounded-xl border border-[#E6E8F0] bg-white hover:border-[#34C8D2] transition-all hover:shadow-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#180F50]">
                          {form.title}
                        </span>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#EAF9FA] text-[#1FA3AD]">
                          {form.subBadge}
                        </span>
                      </div>
                      <div className="text-xs text-[#4A4766] mt-1">{form.desc}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#180F50] text-[#34C8D2] text-xs font-bold shrink-0">
                      <Download className="w-3.5 h-3.5" />
                      <span>{t.claims.downloadBtn}</span>
                    </span>
                  </a>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[#EAF9FA] border border-[#34C8D2]/30 text-xs text-[#180F50]">
                <span className="font-extrabold">{t.claims.quickTipLead}</span>{" "}
                {t.claims.quickTipTextBefore}{" "}
                <button
                  type="button"
                  onClick={onOpenChat}
                  className="font-extrabold underline text-[#1FA3AD] hover:text-[#180F50] cursor-pointer"
                >
                  {t.claims.quickTipLink}
                </button>{" "}
                {t.claims.quickTipTextAfter}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section V: Important Notes & Exclusions */}
      <section id="notes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
        <div className="max-w-4xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
            {t.notes.sectionTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
            {t.notes.title}
          </h2>
          <p className="text-[#4A4766] mt-2 text-base leading-relaxed">
            {lang === "vi" ? (
              <>
                Nắm vững các <span className="whitespace-nowrap">quy định</span> dưới đây giúp{" "}
                <span className="whitespace-nowrap">Cán bộ nhân viên</span>{" "}
                <span className="whitespace-nowrap">AIDS Healthcare Foundation</span>
                <br />
                tránh bị <span className="whitespace-nowrap">từ chối</span> hoặc{" "}
                <span className="whitespace-nowrap">yêu cầu</span>{" "}
                <span className="whitespace-nowrap">bổ sung</span>{" "}
                <span className="whitespace-nowrap">chứng từ:</span>
              </>
            ) : (
              t.notes.subtitle
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.notes.items.map((item) => (
            <div
              key={item.bold}
              className="bg-white rounded-2xl border border-[#E6E8F0] p-5 hover:border-[#34C8D2] transition-colors"
            >
              <h3 className="font-extrabold text-[#180F50] text-sm sm:text-base">
                {item.bold}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4766] mt-1.5 leading-relaxed">
                {item.text}
                {"linkText" in item && item.linkText ? (
                  <>
                    <a
                      href={t.notes.blacklistUrl}
                      download
                      className="font-bold text-[#1FA3AD] underline hover:text-[#180F50]"
                    >
                      {item.linkText}
                    </a>
                    {item.afterLink}
                  </>
                ) : null}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section VI: Contact & AI CTA */}
      <section id="contact" className="bg-[#180F50] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#34C8D2]">
              {t.contact.sectionTag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              {t.contact.title}
            </h2>
            <p className="text-[#C9C4E8] mt-2 text-sm sm:text-base leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Col 1: Account Management & Insmart Hotline */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="font-extrabold text-base text-[#34C8D2]">
                {t.contact.col1Title}
              </h3>
              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="font-bold text-white">Mrs. Phạm Thị Quỳnh Mai (Bolttech VN)</div>
                  <div className="flex items-center gap-2 text-xs text-[#E4E1F5]">
                    <Phone className="w-3.5 h-3.5 text-[#34C8D2]" />
                    <a href="tel:0904990910" className="hover:text-[#34C8D2]">
                      0904 990 910
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#E4E1F5]">
                    <Mail className="w-3.5 h-3.5 text-[#34C8D2]" />
                    <a href="mailto:mai.pham@bolttech.io" className="hover:text-[#34C8D2]">
                      mai.pham@bolttech.io
                    </a>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#34C8D2]/10 border border-[#34C8D2]/30 space-y-1">
                  <div className="text-xs font-bold text-[#34C8D2]">
                    {t.contact.hotlinePrefix}
                  </div>
                  <div className="text-base font-extrabold text-white">1900 636 760</div>
                  <div className="text-xs text-[#C9C4E8]">
                    T2–T6: 08:00–19:30 | T7: 08:00–17:30 ·{" "}
                    <a
                      href="https://insmart.com.vn/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-[#34C8D2]"
                    >
                      insmart.com.vn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Col 2: Claims Pre-Check */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="font-extrabold text-base text-[#34C8D2]">
                {t.contact.col2Title}
              </h3>
              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-xs font-bold text-[#34C8D2]">{t.contact.northRegion}</div>
                  <div className="font-bold text-white">Mr. Dương Hùng Chiến</div>
                  <div className="flex items-center gap-2 text-xs text-[#E4E1F5]">
                    <Phone className="w-3.5 h-3.5 text-[#34C8D2]" />
                    <a href="tel:0838830038" className="hover:text-[#34C8D2]">
                      0838 830 038 (ext: 106)
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#E4E1F5]">
                    <Mail className="w-3.5 h-3.5 text-[#34C8D2]" />
                    <a href="mailto:chien.duong@bolttech.io" className="hover:text-[#34C8D2]">
                      chien.duong@bolttech.io
                    </a>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-xs font-bold text-[#34C8D2]">{t.contact.southRegion}</div>
                  <div className="font-bold text-white">Ms. Nguyễn Thị Ánh Thuyết</div>
                  <div className="flex items-center gap-2 text-xs text-[#E4E1F5]">
                    <Phone className="w-3.5 h-3.5 text-[#34C8D2]" />
                    <a href="tel:0967740239" className="hover:text-[#34C8D2]">
                      0967 740 239
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#E4E1F5]">
                    <Mail className="w-3.5 h-3.5 text-[#34C8D2]" />
                    <a href="mailto:thuyet.nguyen@bolttech.io" className="hover:text-[#34C8D2]">
                      thuyet.nguyen@bolttech.io
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Col 3: Hard Copy Addresses */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="font-extrabold text-base text-[#34C8D2]">
                {t.contact.col3Title}
              </h3>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#34C8D2] shrink-0" />
                    <span>{t.contact.hanoiOffice}</span>
                  </div>
                  <p className="text-xs text-[#E4E1F5] leading-relaxed">
                    {t.contact.hanoiAddress}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#34C8D2] shrink-0" />
                    <span>{t.contact.hcmOffice}</span>
                  </div>
                  <p className="text-xs text-[#E4E1F5] leading-relaxed">
                    {t.contact.hcmAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom AI CTA */}
          <div className="bg-white/10 border border-[#34C8D2]/40 rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {t.contact.ctaTitle}
              </h3>
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-2 bg-[#34C8D2] hover:bg-[#2bb5bf] text-[#180F50] font-extrabold text-sm px-5 py-3 rounded-xl shadow-lg transition-all cursor-pointer self-start sm:self-auto whitespace-nowrap"
              >
                <MessageSquarePlus className="w-4 h-4 shrink-0" />
                <span>{t.contact.openChatBtn}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {t.contact.suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => onAskQuestion(q)}
                  className="text-left text-xs sm:text-sm bg-white/10 hover:bg-[#34C8D2] text-white hover:text-[#180F50] font-medium px-3.5 py-2 rounded-xl border border-white/15 transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C9C4E8]">
            <div>{t.footer.copyright}</div>
            <a
              href="#"
              className="inline-flex items-center gap-1 text-[#34C8D2] hover:underline font-semibold"
            >
              {t.footer.backToTop}
            </a>
          </footer>
        </div>
      </section>
    </>
  );
}
