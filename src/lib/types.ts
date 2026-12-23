export type PlanCode = "1";
export type TargetAudience = "employee";
export type DocumentAudienceFilter = "all" | "employee" | "shared";
export type DocumentCategoryFilter =
  | "all"
  | "handbook"
  | "forms"
  | "network_blacklist"
  | "insmart_app"
  | "rules_exclusions";

export interface InsurancePlan {
  code: PlanCode;
  nameVi: string;
  nameEn: string;
  tierVi: string;
  tierEn: string;
  annualFee: number;
  scopeHealthVi: string;
  scopeHealthEn: string;
  scopeAccidentVi: string;
  scopeAccidentEn: string;
  accidentDeathLimit: string;
  accidentMedicalLimit: string;
  accidentEducationFund: string;
  illnessDeathLimit: string;
  inpatientTotalLimit: string;
  hospitalizationSubLimit: string;
  roomBoardEmployeeLimit: string;
  surgeryLimit: string;
  prePostHospitalLimit: string;
  homeNursingLimit: string;
  rehabLimit: string;
  hospitalAllowancePrivate: string;
  hospitalAllowancePublic: string;
  funeralAllowance: string;
  maternityLimit: string;
  outpatientTotalLimit: string;
  outpatientPerVisitLimitVi: string;
  outpatientPerVisitLimitEn: string;
  physiotherapyLimit: string;
  dentalLimit: string;
  healthCheckMaleLimit: string;
  healthCheckFemaleLimit: string;
  // Backward-compatible fields for admin/store
  accidentLimit: string;
  inpatientLimit: string;
  outpatientLimit: string;
  maternityLimitVi: string;
  maternityLimitEn: string;
}

export interface PortalDocumentItem {
  id: string;
  titleVi: string;
  titleEn: string;
  originalFileName: string;
  fileUrl: string;
  fileFormat: "PDF" | "DOC" | "DOCX" | "XLSX";
  fileSize: string;
  pagesOrTypeVi: string;
  pagesOrTypeEn: string;
  audience: "employee" | "shared";
  audienceLabelVi: string;
  audienceLabelEn: string;
  category: Exclude<DocumentCategoryFilter, "all">;
  categoryLabelVi: string;
  categoryLabelEn: string;
  summaryVi: string;
  summaryEn: string;
  highlightsVi: string[];
  highlightsEn: string[];
  keywords: string[];
  isImportant?: boolean;
  isWarning?: boolean;
}

export interface KnowledgeDoc {
  id: string;
  fileName: string;
  fileType: string;
  uploadedAt: string;
  markdownContent: string;
  sizeBytes: number;
}

export interface DependentItem {
  id: string;
  fullName: string;
  relationship: string;
  gender: "Nam" | "Nữ" | "Male" | "Female";
  age: number;
  dobOrId?: string;
  plan: PlanCode;
  fee: number;
}

export interface FamilyRegistration {
  id: string;
  createdAt: string;
  policyNumber: string;
  employeeName: string;
  employeeCode: string;
  employeePhone: string;
  employeeEmail: string;
  dependents: DependentItem[];
  totalFee: number;
  sheetSynced: boolean;
  sheetSyncMessage?: string;
}

export interface PortalSettings {
  openRouterModel: string;
  openRouterApiKey?: string;
  googleSheetWebhookUrl: string;
  googleSheetId: string;
}

export interface PortalStoreData {
  plans: InsurancePlan[];
  mainKnowledgeMd: string;
  knowledgeDocs: KnowledgeDoc[];
  registrations: FamilyRegistration[];
  settings: PortalSettings;
}

export const AHF_SHEET_ID = "1cRgHd3IrPdJNnodvbnIIr84seIVPOaebpqVOhKA5ak0";

export const DEFAULT_PLANS: InsurancePlan[] = [
  {
    code: "1",
    nameVi: "Chương trình Nhân viên AHF",
    nameEn: "AHF Employee Program",
    tierVi: "Áp dụng cho Toàn bộ Cán bộ Nhân viên AIDS Healthcare Foundation",
    tierEn: "Applicable to All Employees of AIDS Healthcare Foundation",
    annualFee: 0,
    scopeHealthVi: "Việt Nam",
    scopeHealthEn: "Vietnam",
    scopeAccidentVi: "Việt Nam",
    scopeAccidentEn: "Vietnam",
    accidentDeathLimit: "500.000.000 ₫/năm",
    accidentMedicalLimit: "105.000.000 ₫/năm",
    accidentEducationFund: "5.000.000 ₫",
    illnessDeathLimit: "100.000.000 ₫/năm",
    inpatientTotalLimit: "210.000.000 ₫/năm",
    hospitalizationSubLimit: "10.500.000 ₫/ngày (tối đa 60 ngày/năm)",
    roomBoardEmployeeLimit: "10.500.000 ₫/ngày (Phòng đơn tiêu chuẩn)",
    surgeryLimit: "Chi trả toàn bộ — Tối đa 210.000.000 ₫/năm",
    prePostHospitalLimit: "11.500.000 ₫/năm (30 ngày trước/sau)",
    homeNursingLimit: "11.500.000 ₫/năm (tối đa 15 ngày/năm)",
    rehabLimit: "7.000.000 ₫/ngày (tối đa 60 ngày/năm)",
    hospitalAllowancePrivate: "210.000 ₫/ngày",
    hospitalAllowancePublic: "420.000 ₫/ngày",
    funeralAllowance: "3.500.000 ₫/năm",
    maternityLimit: "50.000.000 ₫/năm",
    outpatientTotalLimit: "20.000.000 ₫/năm",
    outpatientPerVisitLimitVi: "6.000.000 ₫/lần khám (Không giới hạn số lần/năm)",
    outpatientPerVisitLimitEn: "6,000,000 VND/visit (Unlimited visits/year)",
    physiotherapyLimit: "200.000 ₫/ngày (tối đa 60 ngày/năm)",
    dentalLimit: "6.000.000 ₫/năm",
    healthCheckMaleLimit: "2.700.000 ₫/năm",
    healthCheckFemaleLimit: "3.200.000 ₫/năm",
    accidentLimit: "500.000.000 ₫/năm",
    inpatientLimit: "210.000.000 ₫/năm",
    outpatientLimit: "20.000.000 ₫/năm",
    maternityLimitVi: "50.000.000 ₫/năm",
    maternityLimitEn: "50,000,000 VND/year",
  },
];

export const AHF_DOCUMENTS: PortalDocumentItem[] = [
  {
    id: "so-tay-bao-hiem-ahf",
    titleVi: "Sổ\u00A0tay Bảo\u00A0hiểm Sức\u00A0khỏe & Tai\u00A0nạn AHF 2026–2027",
    titleEn: "AHF Health & Accident Insurance Handbook 2026–2027",
    originalFileName: "1. Sổ tay bảo hiểm - AHF.pdf",
    fileUrl: "/documents/so-tay-bao-hiem-ahf.pdf",
    fileFormat: "PDF",
    fileSize: "2.1 MB",
    pagesOrTypeVi: "29 trang · Tài liệu cốt lõi",
    pagesOrTypeEn: "29 pages · Core Handbook",
    audience: "employee",
    audienceLabelVi: "Dành cho Nhân viên AHF",
    audienceLabelEn: "AHF Employees Only",
    category: "handbook",
    categoryLabelVi: "Sổ tay & Quy tắc",
    categoryLabelEn: "Handbook & Rules",
    summaryVi:
      "Tài liệu hướng dẫn chính thức toàn bộ chương trình bảo hiểm dành cho Nhân viên AIDS Healthcare Foundation (HĐ 0000091/HD/CN.4.5/047-KD03/2026, hiệu lực 13/12/2026 – 12/12/2027): Bảng quyền lợi Sinh mạng, Tai nạn, Nội trú, Thai sản, Ngoại trú, Nha khoa, Khám sức khỏe định kỳ, Thời gian chờ, 30 Điều khoản mở rộng và Hướng dẫn bồi thường Insmart.",
    summaryEn:
      "Official handbook for AIDS Healthcare Foundation Employees (Policy 0000091/HD/CN.4.5/047-KD03/2026, valid 13/12/2026 – 12/12/2027): Life, Accident, Inpatient, Maternity, Outpatient, Dental, Annual Health Checkup, Waiting Periods, 30 Extensions, and Insmart Claims Guide.",
    highlightsVi: [
      "Bảng quyền lợi chi tiết: Nội trú 210 triệu, Ngoại trú 20 triệu, Thai sản 50 triệu, Tai nạn 500 triệu",
      "30 Điều khoản mở rộng ưu việt (Vitamin, Nước muối sinh lý, Phẫu thuật theo yêu cầu, Hóa đơn VAT...)",
      "Hướng dẫn đầy đủ quy trình Bảo lãnh viện phí & Bồi thường hoàn trả qua App Insmart / Email / Bản cứng",
    ],
    highlightsEn: [
      "Full benefit schedule: Inpatient 210M, Outpatient 20M, Maternity 50M, Accident 500M VND",
      "30 special policy extensions (therapeutic vitamins, saline, on-demand surgery, etc.)",
      "Complete guide for Insmart Direct Billing & Reimbursement Claims",
    ],
    keywords: [
      "sổ tay bảo hiểm ahf",
      "nhân viên",
      "quyền lợi",
      "nội trú",
      "ngoại trú",
      "thai sản",
      "nha khoa",
      "khám sức khỏe định kỳ",
      "điều khoản mở rộng",
      "thời gian chờ",
      "pti",
      "insmart",
    ],
    isImportant: true,
  },
  {
    id: "huong-dan-app-insmart",
    titleVi: "Hướng\u00A0dẫn Sử\u00A0dụng Dịch\u00A0vụ & Cài\u00A0đặt App Insmart (TPA)",
    titleEn: "Insmart TPA Services & Mobile / Zalo Mini App User Guide",
    originalFileName: "3. Hướng dẫn cài đặt app Insmart.pdf",
    fileUrl: "/documents/huong-dan-app-insmart.pdf",
    fileFormat: "PDF",
    fileSize: "8.6 MB",
    pagesOrTypeVi: "62 trang · Hướng dẫn App & Bảo lãnh",
    pagesOrTypeEn: "62 pages · App & Direct Billing Guide",
    audience: "employee",
    audienceLabelVi: "Dành cho Nhân viên AHF",
    audienceLabelEn: "AHF Employees Only",
    category: "insmart_app",
    categoryLabelVi: "Hướng dẫn App Insmart",
    categoryLabelEn: "Insmart App Guide",
    summaryVi:
      "Tài liệu hướng dẫn trực quan từ Insmart (TPA): Quy trình Bảo lãnh viện phí tại bệnh viện liên kết, Bồi thường hoàn trả, cách sử dụng Mini App Insmart trên Zalo và Mobile App Insmart (xem thẻ điện tử, tra cứu hạn mức, nộp hồ sơ online dưới 30 triệu VNĐ).",
    summaryEn:
      "Visual guide from Insmart (TPA): Hospital Direct Billing process, Reimbursement claims, using Insmart Zalo Mini App and Insmart Mobile App (e-card, benefit tracking, online claims under 30M VND).",
    highlightsVi: [
      "Hướng dẫn từng bước cài đặt & đăng nhập Mobile App Insmart và Zalo Mini App",
      "Nộp hồ sơ bồi thường online (ảnh/scan) cho hồ sơ Nội trú/Ngoại trú/Nha khoa dưới 30 triệu VNĐ",
      "Hotline Insmart 1900 636 760 (T2–T6: 08:00–19:30, T7: 08:00–17:30)",
    ],
    highlightsEn: [
      "Step-by-step setup for Insmart Mobile App and Zalo Mini App",
      "Online claim submission (photo/scan) for claims under 30M VND",
      "Insmart Hotline 1900 636 760 (Mon–Fri 08:00–19:30, Sat 08:00–17:30)",
    ],
    keywords: [
      "insmart",
      "app insmart",
      "mini app zalo",
      "bảo lãnh viện phí",
      "nộp hồ sơ online",
      "thẻ điện tử",
      "tpa",
    ],
    isImportant: true,
  },
  {
    id: "danh-sach-bao-lanh-vien-phi",
    titleVi: "Danh\u00A0sách Cơ\u00A0sở Y\u00A0tế Bảo\u00A0lãnh Viện\u00A0phí PTI – Insmart",
    titleEn: "PTI – Insmart Direct Billing Hospital & Clinic Network List",
    originalFileName: "4. PTI_INSMART_Direct billing list - update 26.11.2026.xlsx",
    fileUrl: "/documents/danh-sach-bao-lanh-vien-phi-pti-insmart.xlsx",
    fileFormat: "XLSX",
    fileSize: "1.4 MB",
    pagesOrTypeVi: "File Excel · Cập nhật 26/11/2026",
    pagesOrTypeEn: "Excel File · Updated 26/11/2026",
    audience: "shared",
    audienceLabelVi: "Tài liệu tra cứu chung",
    audienceLabelEn: "General Reference",
    category: "network_blacklist",
    categoryLabelVi: "CSYT Bảo lãnh & Blacklist",
    categoryLabelEn: "Network & Blacklist",
    summaryVi:
      "Danh sách cập nhật ngày 26/11/2026 gồm 560+ Bệnh viện và Phòng khám liên kết bảo lãnh viện phí trực tiếp của hệ thống PTI – Insmart tại Việt Nam (tiếng Việt & tiếng Anh) và hơn 120 cơ sở y tế nước ngoài.",
    summaryEn:
      "Updated 26/11/2026 directory of 560+ Direct Billing hospitals and clinics in PTI – Insmart's network in Vietnam (VIE & ENG sheets) plus 120+ overseas facilities.",
    highlightsVi: [
      "Gồm 4 sheet tra cứu song ngữ Việt – Anh tại Việt Nam và Nước ngoài",
      "Kiểm tra rõ phạm vi bảo lãnh của từng viện (Nội trú / Ngoại trú / Nha khoa)",
      "Lưu ý: Hợp đồng AHF có phạm vi lãnh thổ tại Việt Nam",
    ],
    highlightsEn: [
      "Includes 4 bilingual VIE–ENG sheets for Vietnam and Overseas",
      "Verify direct billing scope per facility (Inpatient / Outpatient / Dental)",
      "Note: AHF policy territorial scope is Vietnam",
    ],
    keywords: [
      "bảo lãnh viện phí",
      "danh sách bệnh viện",
      "cơ sở y tế liên kết",
      "direct billing",
      "insmart",
      "pti",
    ],
  },
  {
    id: "blacklist-csyt-tu-choi",
    titleVi: "Danh\u00A0sách Cơ\u00A0sở Y\u00A0tế Không Chi\u00A0trả Bảo\u00A0hiểm (Blacklist)",
    titleEn: "Excluded Healthcare Facilities List (Blacklist)",
    originalFileName: "Danh sach he thong co so y te khong chi tra bao hiem - Blacklist 13.11.2026.xlsx",
    fileUrl: "/documents/danh-sach-csyt-tu-choi-chi-tra-blacklist.xlsx",
    fileFormat: "XLSX",
    fileSize: "63 KB",
    pagesOrTypeVi: "File Excel · 43 CSYT Blacklist (13/11/2026)",
    pagesOrTypeEn: "Excel File · 43 Blacklisted Facilities",
    audience: "shared",
    audienceLabelVi: "Cảnh báo quan trọng",
    audienceLabelEn: "Important Warning",
    category: "network_blacklist",
    categoryLabelVi: "CSYT Bảo lãnh & Blacklist",
    categoryLabelEn: "Network & Blacklist",
    summaryVi:
      "Danh sách 43 hệ thống phòng khám, nha khoa, cơ sở y tế (và các chi nhánh liên quan) bị từ chối chi trả bảo hiểm trên toàn quốc (cập nhật 13/11/2026). Nhân viên tuyệt đối không khám chữa bệnh tại các cơ sở này để tránh bị từ chối bồi thường.",
    summaryEn:
      "List of 43 clinic, dental, and healthcare systems (and related branches) excluded from insurance payment nationwide (updated 13/11/2026). Avoid visiting these facilities to prevent claim rejection.",
    highlightsVi: [
      "Cập nhật 13/11/2026 (bao gồm cả TP.HCM, Hà Nội, Bình Dương, Đồng Nai, Cần Thơ, Đà Nẵng)",
      "Bao gồm cả các chi nhánh liên quan thuộc cùng hệ thống bị loại trừ",
      "Luôn tra cứu trước khi đi khám để bảo vệ quyền lợi bồi thường",
    ],
    highlightsEn: [
      "Updated 13/11/2026 across HCMC, Hanoi, Binh Duong, Dong Nai, Can Tho, Da Nang",
      "Applies to all related branches under the listed systems",
      "Always verify before visiting any private clinic or dental office",
    ],
    keywords: [
      "blacklist",
      "không chi trả",
      "từ chối bảo hiểm",
      "cơ sở y tế bị loại trừ",
      "phòng khám bị loại trừ",
    ],
    isWarning: true,
  },
  {
    id: "giay-yeu-cau-boi-thuong",
    titleVi: "Giấy Yêu\u00A0cầu Bồi\u00A0thường Bảo\u00A0hiểm (Claim Form)",
    titleEn: "Insurance Claim Form (Bilingual Template)",
    originalFileName: "CLAIM FORM.docx",
    fileUrl: "/documents/giay-yeu-cau-boi-thuong-claim-form.docx",
    fileFormat: "DOCX",
    fileSize: "36 KB",
    pagesOrTypeVi: "Biểu mẫu Word (.docx) · 2 trang",
    pagesOrTypeEn: "Word Form (.docx) · 2 pages",
    audience: "employee",
    audienceLabelVi: "Biểu mẫu Nhân viên",
    audienceLabelEn: "Employee Form",
    category: "forms",
    categoryLabelVi: "Biểu mẫu Bồi thường",
    categoryLabelEn: "Claim Forms",
    summaryVi:
      "Mẫu Giấy yêu cầu bồi thường song ngữ chuẩn của Insmart/PTI (kèm Bảng kê chi phí phát sinh). Nhân viên AHF được miễn ký tên & đóng dấu của Chủ hợp đồng (trừ trường hợp Tử vong / Thương tật vĩnh viễn).",
    summaryEn:
      "Standard bilingual Insmart/PTI Claim Form (including Specification of Medical Expenses). AHF employees are exempted from Policyholder signature & stamp (except Death / Permanent Disability).",
    highlightsVi: [
      "Điền đầy đủ: Họ tên, Ngày sinh, CCCD, Số HĐ 0000091/HD/CN.4.5/047-KD03/2026, Số TK ngân hàng",
      "Được miễn xin dấu xác nhận của Công ty (trừ hồ sơ Tử vong / TTVV)",
      "Ghi rõ địa chỉ gửi bản cứng Insmart tại Hà Nội & TP.HCM ở trang 2",
    ],
    highlightsEn: [
      "Fill in Full Name, DOB, ID, Policy No. 0000091/HD/CN.4.5/047-KD03/2026, Bank Account",
      "Company stamp waived (except Death / Permanent Disability claims)",
      "Includes Insmart Hanoi & HCMC mailing addresses on page 2",
    ],
    keywords: [
      "claim form",
      "giấy yêu cầu bồi thường",
      "biểu mẫu bồi thường",
      "bảng kê chi phí",
      "mẫu đơn",
    ],
    isImportant: true,
  },
  {
    id: "mau-bien-ban-tai-nan",
    titleVi: "Mẫu Biên\u00A0bản Tường\u00A0trình Tai\u00A0nạn PTI",
    titleEn: "PTI Personal Accident Report Form",
    originalFileName: "PTI-Bien-ban-tai-nan-accident-report.doc",
    fileUrl: "/documents/mau-bien-ban-tai-nan-pti.doc",
    fileFormat: "DOC",
    fileSize: "34 KB",
    pagesOrTypeVi: "Biểu mẫu Word (.doc)",
    pagesOrTypeEn: "Word Form (.doc)",
    audience: "employee",
    audienceLabelVi: "Biểu mẫu Nhân viên",
    audienceLabelEn: "Employee Form",
    category: "forms",
    categoryLabelVi: "Biểu mẫu Bồi thường",
    categoryLabelEn: "Claim Forms",
    summaryVi:
      "Biểu mẫu tường trình chi tiết thời điểm, địa điểm, nguyên nhân và hậu quả tai nạn (sinh hoạt, giao thông, lao động) nộp kèm hồ sơ bồi thường chi phí y tế hoặc thương tật do tai nạn.",
    summaryEn:
      "Official PTI Accident Report template recording time, location, cause, and consequence of daily, traffic, or labor accidents.",
    highlightsVi: [
      "Dưới 10 triệu (sinh hoạt / giao thông không có biên bản CA): Chỉ cần người làm chứng (Họ tên, CCCD, SĐT)",
      "Trên 10 triệu hoặc tai nạn lao động: Cần xác nhận của Công ty hoặc chính quyền địa phương",
      "Đính kèm bản photo GPLX & giấy tờ xe nếu là tai nạn giao thông",
    ],
    highlightsEn: [
      "Under 10M VND (no police report): Witness info (Name, ID, Phone) is sufficient",
      "Over 10M VND or work accident: Requires Company or local authority confirmation",
      "Attach driving license & vehicle registration copy for traffic accidents",
    ],
    keywords: [
      "biên bản tai nạn",
      "tường trình tai nạn",
      "accident report",
      "tai nạn giao thông",
      "tai nạn sinh hoạt",
    ],
  },
  {
    id: "quy-tac-142-bhsk-pti",
    titleVi: "Quy\u00A0tắc Bảo\u00A0hiểm Sức\u00A0khỏe Bán Nhóm PTI (Số 142/QĐ-PTI)",
    titleEn: "PTI Corporate Group Health Insurance Policy Rules (142/QĐ-PTI)",
    originalFileName: "2. Quy tac 142- BHSK ban nhom danh cho khach hang doanh nghiep.pdf",
    fileUrl: "/documents/quy-tac-142-bhsk-pti.pdf",
    fileFormat: "PDF",
    fileSize: "20 MB",
    pagesOrTypeVi: "46 trang · Quy tắc pháp lý PTI",
    pagesOrTypeEn: "46 pages · Official PTI Policy Wording",
    audience: "shared",
    audienceLabelVi: "Tài liệu pháp lý chung",
    audienceLabelEn: "Legal Policy Reference",
    category: "rules_exclusions",
    categoryLabelVi: "Quy tắc & Loại trừ PTI",
    categoryLabelEn: "PTI Rules & Exclusions",
    summaryVi:
      "Toàn văn Quy tắc bảo hiểm sức khỏe bán nhóm dành cho khách hàng doanh nghiệp (PTICARE) ban hành kèm Quyết định số 142/QĐ-PTI ngày 31/10/2025: Giải thích thuật ngữ, Điều kiện tham gia, Phạm vi bảo hiểm, Các điểm loại trừ và Thủ tục giải quyết bồi thường.",
    summaryEn:
      "Full official PTICARE Group Health Insurance Policy Wording (Decision 142/QĐ-PTI dated 31/10/2025): Definitions, Eligibility, Coverage Scope, Exclusions, and Claim Procedures.",
    highlightsVi: [
      "Văn bản pháp lý gốc của PTI làm cơ sở giải quyết quyền lợi và khiếu nại",
      "Quy định chi tiết các định nghĩa Bệnh có sẵn, Bệnh đặc biệt, Phạm vi & Loại trừ",
      "Áp dụng kết hợp với 30 Điều khoản mở rộng riêng của Hợp đồng AHF",
    ],
    highlightsEn: [
      "Official PTI legal wording governing coverage and claim settlement",
      "Detailed definitions of Pre-existing conditions, Special diseases, and Exclusions",
      "Applied alongside AHF's 30 custom policy extensions",
    ],
    keywords: [
      "quy tắc 142",
      "142/qđ-pti",
      "pticare",
      "quy tắc bảo hiểm",
      "loại trừ",
      "định nghĩa",
    ],
  },
];

export const SHEET_HEADERS = [
  "Mã Hồ Sơ",
  "Thời Gian Ghi Nhận",
  "Hợp Đồng",
  "Họ Tên Nhân Viên",
  "Mã NV / Phòng Ban",
  "Số Điện Thoại",
  "Email",
  "Đối Tượng",
  "Chương Trình",
  "Hạn Mức Nội Trú",
  "Hạn Mức Ngoại Trú",
  "Trạng Thái / Ghi Chú",
];

export function registrationToSheetRows(reg: FamilyRegistration): (string | number)[][] {
  return [
    [
      reg.id,
      new Date(reg.createdAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      reg.policyNumber,
      reg.employeeName,
      reg.employeeCode || "",
      reg.employeePhone,
      reg.employeeEmail,
      "Nhân viên AHF",
      "Chương trình Nhân viên AHF",
      "210.000.000 ₫",
      "20.000.000 ₫",
      "Đã ghi nhận",
    ],
  ];
}
