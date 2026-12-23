"use client";

import React, { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { InsurancePlan } from "@/lib/types";
import {
  ShieldAlert,
  Hospital,
  Stethoscope,
  Sparkles,
  Download,
} from "lucide-react";

interface BenefitsSectionProps {
  plans: InsurancePlan[];
}

type BenefitTab = "overview" | "inpatient" | "outpatient" | "extensions";

interface BenefitRowData {
  labelVi: string;
  labelEn: string;
  subVi?: string;
  subEn?: string;
  valueVi: string;
  valueEn: string;
  highlight?: boolean;
}

export function BenefitsSection({ plans }: BenefitsSectionProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<BenefitTab>("overview");
  const plan = plans[0];

  const overviewRows: BenefitRowData[] = [
    {
      labelVi: "I. Bảo\u00A0hiểm Sinh\u00A0mạng (Tử\u00A0vong / TTVV do ốm\u00A0đau, bệnh\u00A0tật, thai\u00A0sản)",
      labelEn: "I. Life Insurance (Death / Permanent Disability due to Illness, Disease, Maternity)",
      subVi: "Phạm vi lãnh thổ: Việt Nam",
      subEn: "Territorial scope: Vietnam",
      valueVi: plan?.illnessDeathLimit || "100.000.000 ₫/năm",
      valueEn: "100,000,000 VND/year",
      highlight: true,
    },
    {
      labelVi: "II.1. Tử\u00A0vong / Thương\u00A0tật vĩnh\u00A0viễn do Tai\u00A0nạn",
      labelEn: "II.1. Accidental Death / Permanent Disability",
      subVi: "Hậu quả trong vòng 104 tuần kể từ ngày xảy ra tai nạn · Phạm vi: Việt Nam",
      subEn: "Consequences within 104 weeks of accident · Scope: Vietnam",
      valueVi: plan?.accidentDeathLimit || "500.000.000 ₫/năm",
      valueEn: "500,000,000 VND/year",
      highlight: true,
    },
    {
      labelVi: "Thương\u00A0tật toàn\u00A0bộ vĩnh\u00A0viễn (từ 81% trở lên)",
      labelEn: "Total Permanent Disability (81% and above)",
      valueVi: "Tối đa 500.000.000 ₫/năm (100% STBH)",
      valueEn: "Up to 500,000,000 VND/year (100% Sum Insured)",
    },
    {
      labelVi: "Thương\u00A0tật bộ\u00A0phận vĩnh\u00A0viễn",
      labelEn: "Partial Permanent Disability",
      valueVi: "Trả theo tỷ lệ % của 500.000.000 ₫ theo Bảng tỷ lệ thương tật",
      valueEn: "Paid per % of 500,000,000 VND under Disability Schedule",
    },
    {
      labelVi: "II.2. Chi\u00A0phí y\u00A0tế do Tai\u00A0nạn (Nội\u00A0trú & Ngoại\u00A0trú)",
      labelEn: "II.2. Accidental Medical Expenses (Inpatient & Outpatient)",
      valueVi: plan?.accidentMedicalLimit || "105.000.000 ₫/năm",
      valueEn: "105,000,000 VND/year",
      highlight: true,
    },
    {
      labelVi: "Vận chuyển khẩn cấp do tai nạn (loại trừ hàng không, SOS/IPA/Pacific Cross)",
      labelEn: "Emergency Transport due to Accident (excl. air & SOS/IPA/Pacific Cross)",
      valueVi: "Tối đa STBH (105.000.000 ₫/năm)",
      valueEn: "Up to Sum Insured (105,000,000 VND/year)",
    },
    {
      labelVi: "Vận chuyển y tế cấp cứu bằng xe taxi (có hóa đơn, chứng từ hợp lệ)",
      labelEn: "Emergency Medical Taxi Transport (with valid receipt/invoice)",
      valueVi: "300.000 ₫/ca",
      valueEn: "300,000 VND/case",
    },
    {
      labelVi: "II.3. Trợ cấp lương trong thời gian điều trị thương tật do tai nạn",
      labelEn: "II.3. Salary Allowance during Accident Recovery",
      valueVi: "Không áp dụng",
      valueEn: "Not applicable",
    },
    {
      labelVi: "II.4. Quỹ hỗ trợ giáo dục cho con (nếu nhân viên tử vong do tai nạn)",
      labelEn: "II.4. Education Support Fund for Child (if employee dies in accident)",
      valueVi: plan?.accidentEducationFund || "5.000.000 ₫",
      valueEn: "5,000,000 VND",
    },
  ];

  const inpatientRows: BenefitRowData[] = [
    {
      labelVi: "III. Tổng hạn\u00A0mức Điều\u00A0trị Nội\u00A0trú (Ốm\u00A0đau, bệnh\u00A0tật, thai\u00A0sản)",
      labelEn: "III. Total Inpatient Limit (Illness, Disease, Maternity)",
      subVi: "Phạm vi lãnh thổ: Việt Nam",
      subEn: "Territorial scope: Vietnam",
      valueVi: plan?.inpatientTotalLimit || "210.000.000 ₫/năm",
      valueEn: "210,000,000 VND/year",
      highlight: true,
    },
    {
      labelVi: "1. Viện\u00A0phí & Tiền\u00A0giường (Tối\u00A0đa 60 ngày/năm)",
      labelEn: "1. Hospitalization & Room/Board (Max 60 days/year)",
      subVi: "Phòng đơn tiêu\u00A0chuẩn (loại\u00A0trừ VIP/hạng\u00A0sang); gồm XN, CĐHA, thuốc, đỡ\u00A0đẻ, điều\u00A0trị trong\u00A0ngày, VLTL nội\u00A0trú...",
      subEn: "Standard single room (excl. VIP/luxury); includes labs, imaging, drugs, delivery, day-care, inpatient PT...",
      valueVi: plan?.roomBoardEmployeeLimit || "10.500.000 ₫/ngày",
      valueEn: "10,500,000 VND/day",
    },
    {
      labelVi: "2. Chi\u00A0phí Phẫu\u00A0thuật (Nội\u00A0trú, trong\u00A0ngày & ngoại\u00A0trú)",
      labelEn: "2. Surgery Expenses (Inpatient, Day-surgery & Outpatient)",
      subVi: "Gồm phòng mổ, gây mê, CĐ trước mổ, hồi sức, bộ phận giả thiết yếu duy trì sự sống, phẫu thuật lại...",
      subEn: "Includes OR, anesthesia, pre-op diagnostics, recovery, life-sustaining prostheses, re-surgery...",
      valueVi: plan?.surgeryLimit || "Chi trả toàn bộ — Tối đa 210.000.000 ₫/năm",
      valueEn: "Covered in full — Up to 210,000,000 VND/year",
    },
    {
      labelVi: "3. Phòng chăm\u00A0sóc đặc\u00A0biệt (ICU — Tối\u00A0đa 60 ngày/năm)",
      labelEn: "3. Intensive Care Unit (ICU — Max 60 days/year)",
      valueVi: "Tối đa STBH (210.000.000 ₫/năm)",
      valueEn: "Up to Sum Insured (210,000,000 VND/year)",
    },
    {
      labelVi: "4. Điều trị cấp cứu",
      labelEn: "4. Emergency Treatment",
      valueVi: "Tối đa STBH (210.000.000 ₫/năm)",
      valueEn: "Up to Sum Insured (210,000,000 VND/year)",
    },
    {
      labelVi: "6. Chi phí trước khi nhập viện (lần khám cuối trong vòng 30 ngày)",
      labelEn: "6. Pre-Hospitalization (final visit within 30 days prior)",
      valueVi: plan?.prePostHospitalLimit || "11.500.000 ₫/năm",
      valueEn: "11,500,000 VND/year",
    },
    {
      labelVi: "7. Chi phí sau khi xuất viện (lần tái khám đầu tiên trong vòng 30 ngày)",
      labelEn: "7. Post-Hospitalization (first follow-up within 30 days)",
      valueVi: "11.500.000 ₫/năm",
      valueEn: "11,500,000 VND/year",
    },
    {
      labelVi: "8. Chăm sóc y tế tại nhà ngay sau khi xuất viện (Tối đa 15 ngày/năm)",
      labelEn: "8. Home Nursing Care immediately after discharge (Max 15 days/year)",
      valueVi: plan?.homeNursingLimit || "11.500.000 ₫/năm",
      valueEn: "11,500,000 VND/year",
    },
    {
      labelVi: "9. Cấy ghép nội tạng (không BH chi phí mua & hiến nội tạng)",
      labelEn: "9. Organ Transplant (excl. organ purchase & donor costs)",
      valueVi: "Chi trả toàn bộ (tối đa STBH)",
      valueEn: "Covered in full (up to Sum Insured)",
    },
    {
      labelVi: "10. Phục hồi chức năng (Tối đa 60 ngày/năm)",
      labelEn: "10. Rehabilitation (Max 60 days/year)",
      valueVi: plan?.rehabLimit || "7.000.000 ₫/ngày",
      valueEn: "7,000,000 VND/day",
    },
    {
      labelVi: "11. Dịch vụ vận chuyển cấp cứu (xe cứu thương địa phương)",
      labelEn: "11. Local Ambulance Service",
      subVi: "Mở rộng chi phí taxi 300.000 ₫ nếu cung cấp được hóa đơn hợp lệ",
      subEn: "Extended taxi coverage 300,000 VND with valid invoice",
      valueVi: "Tối đa STBH · Taxi 300.000 ₫",
      valueEn: "Up to Sum Insured · Taxi 300,000 VND",
    },
    {
      labelVi: "12. Trợ cấp trong thời gian nằm viện",
      labelEn: "12. Hospital Cash Allowance",
      valueVi: "210.000 ₫/ngày (Viện\u00A0tư / Khoa DV viện\u00A0công) · 420.000 ₫/ngày (Viện\u00A0công)",
      valueEn: "210,000 VND/day (Private / Service dept) · 420,000 VND/day (Public)",
    },
    {
      labelVi: "13. Trợ cấp mai táng",
      labelEn: "13. Funeral Allowance",
      valueVi: plan?.funeralAllowance || "3.500.000 ₫/năm",
      valueEn: "3,500,000 VND/year",
    },
    {
      labelVi: "14. Quyền\u00A0lợi Thai\u00A0sản (Sinh\u00A0thường, Sinh\u00A0mổ & Biến\u00A0chứng thai\u00A0sản)",
      labelEn: "14. Maternity Benefit (Normal Delivery, C-Section & Complications)",
      subVi: "Chi trả theo các giới hạn phụ từ mục 1 đến mục 11, tối đa 50.000.000 ₫/năm",
      subEn: "Paid per sub-limits 1–11 above, up to 50,000,000 VND/year",
      valueVi: plan?.maternityLimit || "50.000.000 ₫/năm",
      valueEn: "50,000,000 VND/year",
      highlight: true,
    },
  ];

  const outpatientRows: BenefitRowData[] = [
    {
      labelVi: "IV. Tổng hạn\u00A0mức Điều\u00A0trị Ngoại\u00A0trú",
      labelEn: "IV. Total Outpatient Treatment Limit",
      valueVi: plan?.outpatientTotalLimit || "20.000.000 ₫/năm",
      valueEn: "20,000,000 VND/year",
      highlight: true,
    },
    {
      labelVi: "1. Khám\u00A0bệnh, Thuốc kê\u00A0đơn, XN/X-quang, Thủ\u00A0thuật ngoại\u00A0trú, Biến\u00A0chứng thai\u00A0sản ngoại\u00A0trú",
      labelEn: "1. Consultation, Prescribed Drugs, Labs/X-ray, Outpatient Procedures, Outpatient Maternity Complications",
      subVi: "Gồm cả vật tư tiêu hao tại CSYT & lần khám VLTL đầu tiên mỗi đợt điều trị",
      subEn: "Includes medical consumables at clinic & initial PT consultation per course",
      valueVi: plan?.outpatientPerVisitLimitVi || "6.000.000 ₫/lần khám (Không giới hạn số lần/năm)",
      valueEn: plan?.outpatientPerVisitLimitEn || "6,000,000 VND/visit (Unlimited visits/year)",
    },
    {
      labelVi: "2. Vật lý trị liệu, liệu pháp nhiệt, ánh sáng, châm cứu (tối đa 60 ngày/năm tại BV)",
      labelEn: "2. Physiotherapy, Heat/Light Therapy, Acupuncture (max 60 days/yr at Hospital)",
      valueVi: plan?.physiotherapyLimit || "200.000 ₫/ngày",
      valueEn: "200,000 VND/day",
    },
    {
      labelVi: "V. Điều\u00A0trị Nha\u00A0khoa (Chăm\u00A0sóc răng cơ\u00A0bản)",
      labelEn: "V. Dental Treatment (Basic Dental Care)",
      subVi: "Khám, X-quang, điều\u00A0trị tủy, hàn/trám\u00A0răng (amalgam, composite, fuji), viêm\u00A0lợi, nhổ răng bệnh\u00A0lý, lấy cao\u00A0răng (2 lần/năm), viêm nha\u00A0chu",
      subEn: "Exam, X-ray, root canal, fillings (amalgam, composite, fuji), gingivitis, pathological extraction, scaling (2x/yr), periodontitis",
      valueVi: plan?.dentalLimit || "6.000.000 ₫/năm",
      valueEn: "6,000,000 VND/year",
      highlight: true,
    },
    {
      labelVi: "VI. Khám sức\u00A0khỏe định\u00A0kỳ (Hoàn\u00A0phí 90% phần còn\u00A0lại nếu không dùng hết)",
      labelEn: "VI. Annual Health Checkup (90% refund of unused balance)",
      subVi: "Nếu kiểm tra sức khỏe phát hiện bệnh và kê đơn thuốc sẽ thanh toán tiền thuốc liên quan (ĐKMR 18)",
      subEn: "Prescribed medication for illnesses diagnosed during checkup is covered (Ext. 18)",
      valueVi: "Nam: 2.700.000 ₫/năm · Nữ: 3.200.000 ₫/năm",
      valueEn: "Male: 2,700,000 VND/yr · Female: 3,200,000 VND/yr",
      highlight: true,
    },
  ];

  const tabs: { id: BenefitTab; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: t.benefits.tabs.overview, icon: ShieldAlert },
    { id: "inpatient", label: t.benefits.tabs.inpatient, icon: Hospital },
    { id: "outpatient", label: t.benefits.tabs.outpatient, icon: Stethoscope },
    { id: "extensions", label: t.benefits.tabs.extensions, icon: Sparkles },
  ];

  const renderTable = (rows: BenefitRowData[]) => (
    <div className="bg-white rounded-2xl shadow-sm border border-[#E6E8F0] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#180F50] text-white text-xs sm:text-sm">
              <th className="py-4 px-4 sm:px-6 font-bold w-[54%]">
                {t.benefits.colBenefit}
              </th>
              <th className="py-4 px-4 sm:px-6 font-bold w-[46%]">
                {t.benefits.colLimit}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E8F0] text-xs sm:text-sm">
            {rows.map((row) => (
              <tr
                key={row.labelVi}
                className={
                  row.highlight
                    ? "bg-[#EAF9FA]/60 hover:bg-[#EAF9FA] transition-colors"
                    : "bg-white hover:bg-[#F7F8FC] transition-colors"
                }
              >
                <td className="py-3.5 px-4 sm:px-6 align-top">
                  <div
                    className={`${
                      row.highlight ? "font-extrabold text-[#180F50]" : "font-semibold text-[#180F50]"
                    }`}
                  >
                    {lang === "vi" ? row.labelVi : row.labelEn}
                  </div>
                  {(row.subVi || row.subEn) && (
                    <div className="text-[11px] sm:text-xs text-[#4A4766] mt-0.5 leading-relaxed">
                      {lang === "vi" ? row.subVi : row.subEn}
                    </div>
                  )}
                </td>
                <td
                  className={`py-3.5 px-4 sm:px-6 align-top leading-relaxed ${
                    row.highlight ? "font-extrabold text-[#180F50]" : "font-semibold text-[#2E2A4A]"
                  }`}
                >
                  {lang === "vi" ? row.valueVi : row.valueEn}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <section id="benefits" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1FA3AD]">
            {t.benefits.sectionTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#180F50] mt-1">
            {t.benefits.title}
          </h2>
          <p className="text-[#4A4766] mt-2 text-base leading-relaxed">
            {t.benefits.subtitle}
          </p>
        </div>

        <a
          href="/documents/so-tay-bao-hiem-ahf.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#180F50] hover:bg-[#261B6E] text-[#34C8D2] font-bold text-xs sm:text-sm px-4 py-3 rounded-xl shadow-sm transition-all self-start lg:self-auto whitespace-nowrap"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>{t.benefits.downloadHandbook}</span>
        </a>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? "bg-[#180F50] text-[#34C8D2] shadow-md"
                  : "bg-white text-[#4A4766] border border-[#E6E8F0] hover:border-[#34C8D2] hover:text-[#180F50]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && renderTable(overviewRows)}
      {activeTab === "inpatient" && renderTable(inpatientRows)}
      {activeTab === "outpatient" && renderTable(outpatientRows)}
      {activeTab === "extensions" && (
        <div className="bg-white rounded-2xl shadow-sm border border-[#E6E8F0] p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#180F50]">
              {t.benefits.extensionsTitle}
            </h3>
            <p className="text-sm text-[#4A4766] mt-1">{t.benefits.extensionsSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.benefits.extensionsList.map((ext) => (
              <div
                key={ext.num}
                className="p-5 rounded-xl bg-[#F7F8FC] border border-[#E6E8F0] hover:border-[#34C8D2] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#180F50] text-[#34C8D2] text-xs font-extrabold">
                      {ext.num}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EAF9FA] text-[#180F50] border border-[#34C8D2]/30">
                      {ext.limit}
                    </span>
                  </div>
                  <h4 className="font-bold text-[#180F50] text-sm leading-snug">
                    {ext.title}
                  </h4>
                  <p className="text-xs text-[#4A4766] mt-1.5 leading-relaxed">
                    {ext.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
