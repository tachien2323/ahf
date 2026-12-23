import { NextResponse } from "next/server";
import { getCompiledKnowledgeMarkdown, readPortalStore } from "@/lib/store";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

function buildLocalIntelligentAnswer(
  question: string,
  lang: "vi" | "en",
  storePlans: ReturnType<typeof readPortalStore>["plans"],
  compiledMd: string
): string {
  const q = question.toLowerCase();
  const plan = storePlans[0];
  const planSummary = plan
    ? `- **${lang === "vi" ? plan.nameVi : plan.nameEn}**: Sinh mạng: **${plan.illnessDeathLimit}** | Tai nạn: **${plan.accidentDeathLimit}** (Y tế TN: **${plan.accidentMedicalLimit}**) | Nội trú: **${plan.inpatientTotalLimit}** (Giường: **${plan.roomBoardEmployeeLimit}**) | Thai sản: **${plan.maternityLimit}** | Ngoại trú: **${plan.outpatientTotalLimit}** (${lang === "vi" ? plan.outpatientPerVisitLimitVi : plan.outpatientPerVisitLimitEn}) | Nha khoa: **${plan.dentalLimit}** | KSK định kỳ: Nam **${plan.healthCheckMaleLimit}** / Nữ **${plan.healthCheckFemaleLimit}**`
    : "";

  if (
    q.includes("nội trú") ||
    q.includes("thai sản") ||
    q.includes("ngoại trú") ||
    q.includes("nha khoa") ||
    q.includes("sinh mạng") ||
    q.includes("tai nạn") ||
    q.includes("quyền lợi") ||
    q.includes("inpatient") ||
    q.includes("outpatient") ||
    q.includes("maternity") ||
    q.includes("benefit")
  ) {
    return lang === "vi"
      ? `**Quyền lợi Chương trình Bảo hiểm Nhân viên AHF (13/12/2026 – 12/12/2027)**:\n\n- **I. Bảo hiểm Sinh mạng (ốm đau, bệnh tật, thai sản)**: **100.000.000 VNĐ/năm**\n- **II. Bảo hiểm Tai nạn**: Tử vong/TTVV **500.000.000 VNĐ/năm** · Chi phí y tế do tai nạn **105.000.000 VNĐ/năm** (Taxi cấp cứu **300.000đ/ca**) · Quỹ hỗ trợ giáo dục **5.000.000đ**\n- **III. Điều trị Nội trú**: **210.000.000 VNĐ/năm**\n  - Tiền giường phòng đơn tiêu chuẩn (tối đa 60 ngày/năm): **10.500.000 VNĐ/ngày**\n  - Phẫu thuật / ICU / Cấp cứu: **Chi trả toàn bộ — Tối đa STBH**\n  - Trước nhập viện (30 ngày) / Sau xuất viện (30 ngày) / Chăm sóc tại nhà (15 ngày): **11.500.000 VNĐ/năm**\n  - Trợ cấp nằm viện: **210.000đ/ngày** (viện tư/khoa DV) · **420.000đ/ngày** (viện công)\n  - **Thai sản** (sinh thường, sinh mổ, biến chứng): **50.000.000 VNĐ/năm**\n- **IV. Điều trị Ngoại trú**: **20.000.000 VNĐ/năm** (**6.000.000 VNĐ/lần khám**, không giới hạn số lần/năm) · VLTL/Châm cứu: **200.000đ/ngày** (tối đa 60 ngày)\n- **V. Nha khoa cơ bản**: **6.000.000 VNĐ/năm** (Lấy cao răng 2 lần/năm)\n- **VI. Khám sức khỏe định kỳ**: Nam **2.700.000đ/năm** · Nữ **3.200.000đ/năm** (Hoàn phí 90% phần chưa dùng hết)\n- Tải Sổ tay AHF chi tiết: \`/documents/so-tay-bao-hiem-ahf.pdf\``
      : `**AHF Employee Insurance Benefits (13/12/2026 – 12/12/2027)**:\n\n- **I. Life Insurance**: **100,000,000 VND/year**\n- **II. Personal Accident**: Death/PTD **500,000,000 VND/year** · Medical expenses **105,000,000 VND/year** (Emergency taxi **300,000 VND/case**) · Education Fund **5,000,000 VND**\n- **III. Inpatient Treatment**: **210,000,000 VND/year**\n  - Standard Single Room (max 60 days/yr): **10,500,000 VND/day**\n  - Surgery / ICU / Emergency: **Covered in full up to Sum Insured**\n  - Pre/Post-hospitalization (30d) & Home Nursing (15d): **11,500,000 VND/year**\n  - Hospital Cash Allowance: **210,000 VND/day** (private) · **420,000 VND/day** (public)\n  - **Maternity** (normal, C-section, complications): **50,000,000 VND/year**\n- **IV. Outpatient**: **20,000,000 VND/year** (**6,000,000 VND/visit**, unlimited visits)\n- **V. Dental**: **6,000,000 VND/year** (scaling 2x/year)\n- **VI. Annual Health Checkup**: Male **2.7M** · Female **3.2M VND/year** (90% unused refund)\n- Download Handbook: \`/documents/so-tay-bao-hiem-ahf.pdf\``;
  }

  if (
    q.includes("vat") ||
    q.includes("hóa đơn") ||
    q.includes("70/2025") ||
    q.includes("nghị định") ||
    q.includes("invoice") ||
    q.includes("qr")
  ) {
    return lang === "vi"
      ? `**Quy định Xuất Hóa đơn VAT trong ngày (Nghị định 70/2025/NĐ-CP)**:\n\n- Có hiệu lực từ **01/06/2025**: Toàn bộ hóa đơn VAT khám chữa bệnh, viện phí và mua thuốc **bắt buộc phải xuất NGAY TRONG NGÀY** phát sinh điều trị Ngoại trú / ngày ra viện / ngày mua thuốc.\n- Thuốc có thể mua trong vòng **05 ngày** kể từ ngày kê toa, nhưng hóa đơn tiền thuốc vẫn phải xuất **cùng ngày mua thuốc**.\n- **Thông tin trên hóa đơn**: Ghi đúng **tên & địa chỉ của Người được bảo hiểm** (trùng khớp chứng từ y tế); **để trống** tên đơn vị & mã số thuế. Mọi chi phí phát sinh (kể cả dưới 200.000đ) đều cần hóa đơn.\n- **Lưu ý mã QR tại Bệnh viện công** (như BV ĐH Y HN): Sau khi thanh toán, quét mã QR trên bảng kê/phiếu thu, nhập mã hồ sơ và bấm **"Xuất hóa đơn" ngay trong ngày hôm đó**. Nếu hệ thống lỗi, thử lại nhiều lần trong ngày và chụp ảnh màn hình lỗi kèm 1 thiết bị khác hiển thị ngày giờ.\n- Xem chi tiết trong Sổ tay AHF (Trang 18): \`/documents/so-tay-bao-hiem-ahf.pdf\``
      : `**Same-Day VAT Invoice Rule (Decree 70/2025/NĐ-CP)**:\n\n- Effective **01/06/2025**: VAT invoices for outpatient visits, discharge, and medication **must be issued ON THE EXACT SAME DAY**.\n- Medication may be purchased within **5 days** of prescription, with the invoice dated the same day as purchase.\n- **Invoice Details**: Insured's exact **name & address** (leave company name & tax ID blank). Required for all expenses, even under 200,000 VND.\n- **Public Hospital QR Codes**: Scan the QR code and click **"Xuất hóa đơn" on the same day**. If the system errors, retry the same day and take a photo showing the error alongside another device displaying the date/time.\n- Handbook: \`/documents/so-tay-bao-hiem-ahf.pdf\``;
  }

  if (
    q.includes("insmart") ||
    q.includes("hồ sơ") ||
    q.includes("bồi thường") ||
    q.includes("biểu mẫu") ||
    q.includes("claim") ||
    q.includes("tai nạn")
  ) {
    return lang === "vi"
      ? `**Hướng dẫn Nộp Hồ sơ Bồi thường AHF (TPA Insmart)**:\n\n- **Kiểm tra trước hồ sơ qua Bolttech** (Tiêu đề email: \`AHF – Check HSBT – Tên NĐBH\`):\n  - Hà Nội: \`chien.duong@bolttech.io\` (**0838 830 038**)\n  - TP.HCM: \`thuyet.nguyen@bolttech.io\` (**0967 740 239**)\n  - CC: \`mai.pham@bolttech.io\` (**0904 990 910**)\n- **3 Cách nộp hồ sơ chính thức**:\n  1. **App Insmart / Mini App Zalo** (Dưới **30.000.000 VNĐ**): Giải quyết qua bản ảnh/scan (hóa đơn VAT cần chụp rõ cả đường link đăng nhập).\n  2. **Email \`tuvanhosohn@insmart.com.vn\`** (Dưới **30.000.000 VNĐ**, đính kèm < 15 MB): Subject \`HSYCBT - PTI - AHF - [Tên NĐBH] - 0000091/HD/CN.4.5/047-KD03/2026\`.\n  3. **Bản cứng** (Từ 30 triệu trở lên hoặc khi được yêu cầu): Gửi về Insmart (HN: T25 Ngọc Khánh Plaza, 1 Phạm Huy Thông; HCM: T8–9, 1 Đinh Lễ) hoặc văn phòng Bolttech.\n- **Thời gian xử lý**: 15 ngày làm việc (30+ ngày nếu cần xác minh).\n- **Tải biểu mẫu & hướng dẫn**:\n  - Giấy yêu cầu bồi thường (miễn dấu Công ty): \`/documents/giay-yeu-cau-boi-thuong-claim-form.docx\`\n  - Mẫu Biên bản tai nạn PTI: \`/documents/mau-bien-ban-tai-nan-pti.doc\`\n  - Hướng dẫn App Insmart: \`/documents/huong-dan-app-insmart.pdf\``
      : `**AHF Claim Submission Guide (TPA Insmart)**:\n\n- **Pre-check with Bolttech** (Email subject: \`AHF – Check HSBT – Insured Name\`): Hanoi \`chien.duong@bolttech.io\` (**0838 830 038**) | HCMC \`thuyet.nguyen@bolttech.io\` (**0967 740 239**) | CC \`mai.pham@bolttech.io\` (**0904 990 910**).\n- **3 Official Submission Channels**:\n  1. **Insmart App / Zalo Mini App** (< **30M VND**): Photo/scan accepted.\n  2. **Email \`tuvanhosohn@insmart.com.vn\`** (< **30M VND**, < 15 MB): Subject \`HSYCBT - PTI - AHF - [Insured Name] - 0000091/HD/CN.4.5/047-KD03/2026\`.\n  3. **Hard Copy** (>= 30M VND or when requested): Send to Insmart or Bolttech offices.\n- **Download Forms & Guides**:\n  - Claim Form: \`/documents/giay-yeu-cau-boi-thuong-claim-form.docx\`\n  - Accident Report: \`/documents/mau-bien-ban-tai-nan-pti.doc\`\n  - Insmart App Guide: \`/documents/huong-dan-app-insmart.pdf\``;
  }

  if (
    q.includes("bảo lãnh") ||
    q.includes("blacklist") ||
    q.includes("từ chối") ||
    q.includes("bệnh viện") ||
    q.includes("cơ sở y tế") ||
    q.includes("hospital")
  ) {
    return lang === "vi"
      ? `**Hệ thống Bảo lãnh Viện phí & Danh sách Blacklist (PTI – Insmart)**:\n\n- **Bảo lãnh viện phí trực tiếp (560+ CSYT tại Việt Nam)**:\n  - Xuất trình **Thẻ bảo hiểm điện tử** + **CCCD** tại quầy bảo lãnh. Áp dụng 24/7 (trừ lễ/tết).\n  - Không áp dụng bảo lãnh cho: **Tai nạn, Cấp cứu, Trợ cấp, Khám/XN trước nhập viện & tái khám sau xuất viện**.\n  - Hotline Insmart: **\`1900 636 760\`**\n  - Tải Danh sách CSYT Bảo lãnh (26/11/2026): \`/documents/danh-sach-bao-lanh-vien-phi-pti-insmart.xlsx\`\n- **Danh sách CSYT Không chi trả bảo hiểm (Blacklist — 13/11/2026)**:\n  - Gồm **43 hệ thống phòng khám, nha khoa** (và các chi nhánh liên quan) tại TP.HCM, Hà Nội, Bình Dương, Đồng Nai, Cần Thơ, Đà Nẵng bị từ chối chi trả hoàn toàn (ví dụ: PKĐK Hoàn Cầu, PKĐK Mayo, PKĐK Hà Đô, PKĐK Đại Đông, PKĐK Hồng Phong, PKĐK Quốc tế, BVĐK Hồng Đức III, Lá Trà, Mộc An, PKĐK Thiên Tâm, Đông Phương, Nha khoa Shinbi...).\n  - Tải Danh sách Blacklist đầy đủ: \`/documents/danh-sach-csyt-tu-choi-chi-tra-blacklist.xlsx\``
      : `**Direct Billing Network & Blacklist (PTI – Insmart)**:\n\n- **Direct Billing (560+ facilities in Vietnam)**: Present e-Card + ID. Excludes Accidents, Emergency, Allowances, Pre/Post-hospitalization visits. Hotline: **\`1900 636 760\`**.\n  - Download Direct Billing List: \`/documents/danh-sach-bao-lanh-vien-phi-pti-insmart.xlsx\`\n- **Excluded Facilities (Blacklist — 13/11/2026)**: **43 clinic & dental systems** (and related branches) nationwide are excluded from reimbursement.\n  - Download Blacklist: \`/documents/danh-sach-csyt-tu-choi-chi-tra-blacklist.xlsx\``;
  }

  if (
    q.includes("mở rộng") ||
    q.includes("30 điều") ||
    q.includes("extension") ||
    q.includes("vitamin") ||
    q.includes("thời gian chờ")
  ) {
    return lang === "vi"
      ? `**Tóm tắt 30 Điều khoản Mở rộng & Thời gian chờ (AHF 2026–2027)**:\n\n- **Thời gian chờ**: Đã tham gia đủ 01 năm từ HĐ năm trước: **Miễn chờ**. Tham gia mới lần đầu: Tai nạn **Miễn chờ** · Ốm bệnh/Nha khoa/Khám thai **30 ngày** · Biến chứng thai sản **60 ngày** · Sinh đẻ **270 ngày** · Bệnh đặc biệt/có sẵn **365 ngày**.\n- **Một số Điều khoản mở rộng nổi bật**:\n  - Bảo hiểm liên tục; Ngộ độc thức ăn/đồ uống/khí độc (tính như Tai nạn)\n  - Vitamin/thuốc bổ (200k/năm), Sterimar/Xisat/NaCl (200k/năm), Dược mỹ phẩm da liễu (500k/năm)\n  - Hoàn phí **90%** phần Khám sức khỏe định kỳ chưa sử dụng hết\n  - Miễn dấu Chủ HĐ trên Claim Form (trừ TV/TTVV); Miễn dấu toa thuốc BV công có mã vạch\n  - Miễn bảng kê chi tiết BV công (Nội trú < 2tr, Ngoại trú < 500k)\n  - Phẫu thuật theo yêu cầu tại BV công (tối đa 5tr/ca); Sinh dịch vụ (10tr/ca) hoặc không bảng kê (20tr/ca)\n  - Khám có bệnh không kê đơn thuốc / XN tầm soát kết quả bình thường (1tr/năm)\n- Xem đầy đủ 30 ĐKMR trong Sổ tay AHF: \`/documents/so-tay-bao-hiem-ahf.pdf\``
      : `**30 Special Extensions & Waiting Periods (AHF 2026–2027)**:\n\n- **Waiting Periods**: Full-year renewals are **waived**. New enrollees: Accident **0d** · Common illness/Dental **30d** · Maternity complications **60d** · Childbirth **270d** · Special/Pre-existing **365d**.\n- **Key Extensions**: Continuous coverage, Food/gas poisoning as accident, Vitamins (200k/yr), Saline sprays (200k/yr), Cosmeceuticals (500k/yr), 90% unused Health Checkup refund, Waived company stamp on Claim Form, Public hospital on-demand surgery (5M/case) & delivery packages (10M–20M).\n- Download Handbook: \`/documents/so-tay-bao-hiem-ahf.pdf\``;
  }

  const lines = compiledMd.split("\n");
  const matchedSnippets = lines
    .filter((line) => {
      const words = q.split(/\s+/).filter((w) => w.length > 3);
      return words.some((w) => line.toLowerCase().includes(w));
    })
    .slice(0, 8);

  if (matchedSnippets.length > 0) {
    return (
      (lang === "vi"
        ? `Thông tin trích xuất từ **Cơ sở tri thức Bảo hiểm AIDS Healthcare Foundation (2026–2027)**:\n\n`
        : `Information retrieved from the **AIDS Healthcare Foundation Policy Knowledge Base (2026–2027)**:\n\n`) +
      matchedSnippets.map((s) => `- ${s.replace(/^#+\s*/, "")}`).join("\n") +
      `\n\n---\n${planSummary}`
    );
  }

  return lang === "vi"
    ? `Tôi là **Trợ lý AI Bolttech Việt Nam** phụ trách chương trình bảo hiểm **AIDS Healthcare Foundation (AHF)** kỳ **13/12/2026 – 12/12/2027** (HĐ \`0000091/HD/CN.4.5/047-KD03/2026\`).\n\n**Tóm tắt quyền lợi Nhân viên AHF**:\n${planSummary}\n\n- **Quản lý hợp đồng Bolttech**: Mrs. Mai (\`0904 990 910\` · \`mai.pham@bolttech.io\`)\n- **Kiểm tra & hỗ trợ bồi thường**: Mr. Hùng Chiến (\`0838 830 038\` - HN) · Ms. Thuyết (\`0967 740 239\` - TP.HCM)\n- **Hotline TPA Insmart**: \`1900 636 760\``
    : `I am the **Bolttech Vietnam AI Advisor** for **AIDS Healthcare Foundation (AHF)** (**13/12/2026 – 12/12/2027**, Policy \`0000091/HD/CN.4.5/047-KD03/2026\`).\n\n**AHF Employee Benefits Summary**:\n${planSummary}\n\n- **Account Manager**: Mrs. Mai (\`0904 990 910\` · \`mai.pham@bolttech.io\`)\n- **Claims Support**: Mr. Hung Chien (\`0838 830 038\` - HN) · Ms. Thuyet (\`0967 740 239\` - HCMC)\n- **Insmart TPA Hotline**: \`1900 636 760\``;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages: ChatMessage[] = Array.isArray(body.messages) ? body.messages : [];
    const lang: "vi" | "en" = body.lang === "en" ? "en" : "vi";

    const store = readPortalStore();
    const compiledKnowledge = getCompiledKnowledgeMarkdown();

    const apiKey = (
      store.settings.openRouterApiKey ||
      process.env.OPENROUTER_API_KEY ||
      ""
    ).trim();

    const preferredModel = (
      store.settings.openRouterModel ||
      process.env.OPENROUTER_MODEL ||
      "deepseek/deepseek-v4.1-flash"
    ).trim();

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content || "";

    if (!apiKey || apiKey === "your_openrouter_api_key_here") {
      const reply = buildLocalIntelligentAnswer(
        lastUserMessage,
        lang,
        store.plans,
        compiledKnowledge
      );
      return NextResponse.json({
        reply,
        modelUsed: `${preferredModel} (Local Knowledge Base Mode)`,
      });
    }

    const systemPrompt = `Bạn là Trợ lý Tư vấn Bảo hiểm AI chính thức của Bolttech Việt Nam dành cho Cán bộ nhân viên của khách hàng AIDS Healthcare Foundation (AHF) (Số HĐ: 0000091/HD/CN.4.5/047-KD03/2026; Thời hạn: 13/12/2026 – 12/12/2027; Bảo hiểm gốc: PTI Gia Định; TPA giải quyết bồi thường: Insmart).
Lưu ý quan trọng: Chương trình này chỉ áp dụng cho Nhân viên AHF (không có chương trình Người thân trên cổng thông tin này).
Nhiệm vụ của bạn là giải đáp chính xác, rõ ràng, thân thiện và chuyên nghiệp mọi câu hỏi về:
1. Quyền lợi bảo hiểm Nhân viên AHF (Sinh mạng 100tr, Tai nạn 500tr / Y tế TN 105tr, Nội trú 210tr / Tiền giường 10,5tr/ngày, Thai sản 50tr, Ngoại trú 20tr / 6tr/lần, Nha khoa 6tr, Khám sức khỏe định kỳ Nam 2,7tr / Nữ 3,2tr hoàn 90% phần chưa dùng).
2. Thời gian chờ và toàn bộ 30 Điều khoản mở rộng đặc biệt.
3. Thủ tục bảo lãnh viện phí (560+ CSYT PTI – Insmart), danh sách Blacklist 43 CSYT không chi trả (13/11/2026), cách dùng App Insmart / Zalo Mini App / Email tuvanhosohn@insmart.com.vn (hồ sơ dưới 30 triệu VNĐ), quy định xuất hóa đơn VAT ngay trong ngày theo Nghị định 70/2025/NĐ-CP, và thông tin liên hệ Bolttech (Mrs Mai 0904 990 910, Mr Hùng Chiến 0838 830 038, Ms Thuyết 0967 740 239).
4. Khi người dùng hỏi về biểu mẫu hoặc tài liệu, hãy cung cấp đường dẫn tải trực tiếp từ thư mục \`/documents/...\` tương ứng.
Ngôn ngữ phản hồi ưu tiên hiện tại: ${lang === "vi" ? "Tiếng Việt" : "English"}.
Định dạng câu trả lời bằng Markdown gọn gàng (dùng in đậm **bold** cho số tiền/hạn mức và gạch đầu dòng rõ ràng).

=== DỮ LIỆU KNOWLEDGE BASE (.MD) TỪ 7 TÀI LIỆU AHF ===
${compiledKnowledge}
=== KẾT THÚC KNOWLEDGE BASE ===`;

    const candidateModels = Array.from(
      new Set([
        preferredModel,
        "deepseek/deepseek-chat",
        "google/gemini-2.5-flash",
      ])
    );

    for (const modelId of candidateModels) {
      try {
        const orRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "HTTP-Referer": "https://ahf2027.vercel.app",
            "X-Title": "AHF Insurance Portal - Bolttech Vietnam",
          },
          body: JSON.stringify({
            model: modelId,
            messages: [
              { role: "system", content: systemPrompt },
              ...messages.slice(-10),
            ],
            temperature: 0.25,
          }),
        });

        if (orRes.ok) {
          const data = await orRes.json();
          const content = data?.choices?.[0]?.message?.content;
          if (content) {
            return NextResponse.json({
              reply: content,
              modelUsed: modelId,
            });
          }
        }
      } catch {
        // try next candidate model
      }
    }

    const fallbackReply = buildLocalIntelligentAnswer(
      lastUserMessage,
      lang,
      store.plans,
      compiledKnowledge
    );
    return NextResponse.json({
      reply: fallbackReply,
      modelUsed: `${preferredModel} (Fallback Knowledge Base)`,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: `Lỗi xử lý câu hỏi Chatbot: ${
          err instanceof Error ? err.message : String(err)
        }`,
      },
      { status: 500 }
    );
  }
}
