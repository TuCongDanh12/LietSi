# MONOGRAPH_200P_PROMPT.md — KIẾN TRÚC CHUYÊN KHẢO 200 TRANG A4 & KHO HỒ SƠ MỞ RỘNG

> **Hướng dẫn dành cho Lập trình viên / Coding Agent:**
> Tài liệu này mở rộng trực tiếp dự án **"Những Dòng Tên Không Khuất"** nhằm vận hành đồng thời **3 tầng trải nghiệm từ một kho dữ liệu duy nhất (`src/content/`)**:
> 1. **Trục Web tương tác (`#/`):** Giữ nguyên trải nghiệm cuộn trang tinh gọn 12–18 phút (Mở đầu, 3 hồ sơ tiêu biểu, đối sánh ADN, phòng tối phục chế, không gian 3D & nghi thức giữ 3 giây thắp nến), không làm nặng DOM.
> 2. **Kho Hồ sơ Mở rộng (`#/vault` — lazy-loaded):** Không gian tra cứu chiều sâu cho Ban Giám khảo duyệt đủ 6 phần tư liệu, lọc theo thời kỳ/trạng thái xác thực, đọc Thư Bác Hồ đối song 2 cột, Biên niên sử 80 năm và Bộ Hồ sơ Đối chứng Fact-Check.
> 3. **Động cơ Sách in A4 (`#/print-book` — lazy-loaded):** Dàn trang chuyên khảo chuẩn in ấn đóng quyển bìa cứng khoảng **190 – 200 trang A4** với trang bìa có mã QR sinh cục bộ, mục lục phân cấp, phân trang tự động, bảng chỉ mục nguồn kiểm chứng toàn tập.
>
> **QUY TẮC CỨNG (BẮT BUỘC TUÂN THỦ):**
> - **Không làm chậm trục Web chính:** Tuyệt đối KHÔNG mount DOM của `#/vault` hay `#/print-book` trong `#/`. Bắt buộc code-split bằng `React.lazy` + `Suspense`.
> - **Tuyệt đối không bịa đặt (Zero Fabrication):** Không tự chế tên liệt sĩ, số liệu, ngày tháng, số quyết định, nguyên văn thư hay URL giả. Mọi mục chưa có dữ liệu chính thống phải giữ `verificationStatus: 'pending'` kèm khung chỉ dẫn từ khóa cần tra cứu.
> - **Thẩm mỹ Archival Editorial:** 0 emoji, 0 gradient tím-xanh, 0 neon, `border-radius` tối đa `2px`, đường kẻ mảnh `1px`, icon nét mảnh `strokeWidth={1.25}`.
> - **100% Offline-first:** Không gọi Google Fonts, không gọi API tạo QR bên ngoài, không dùng ảnh/audio từ URL ngoài. Dùng thư viện `qrcode` tạo SVG cục bộ cho mã QR trên trang bìa sách in.

---

## 1. KIẾN TRÚC ĐỊNH TUYẾN & PHÂN TẦNG DỮ LIỆU

Sử dụng **Hash Routing nhẹ** (`#/` , `#/vault`, `#/print-book`) qua custom hook `useHashRoute()` hoặc `react-router-dom` (`HashRouter`) để chạy ổn định 100% trên cả web online lẫn bản Offline USB (`http://localhost:8727/`) mà không cần cấu hình rewrite phía server.

- `#/` → `MainExperiencePage.tsx`: Trục cuộn tương tác chính. Bổ sung 2 lối vào gọn gàng trên `TopControlBar` và `ChapterDrawer`: `KHO HỒ SƠ MỞ RỘNG` (`#/vault`) và `BẢN SÁCH IN A4` (`#/print-book`).
- `#/vault` → `ArchiveVaultPage.tsx`: Duyệt toàn bộ 6 phần nội dung, lọc theo chuyên mục và trạng thái kiểm chứng.
- `#/print-book` → `PrintBookPage.tsx`: Bản xem trước và xuất PDF A4 (~200 trang), đi kèm thanh công cụ `.no-print` ở mép trên để kiểm tra số trang, tiến độ xác thực và bấm in PDF.

---

## 2. CẤU TRÚC THƯ MỤC MỞ RỘNG

Bổ sung các file sau vào codebase hiện có:

```text
src/
├── types/
│   ├── content.ts                         # Giữ nguyên & tái sử dụng ArchivalSource, VerificationStatus
│   └── monograph.ts                       # Schema chuyên biệt cho 6 phần chuyên khảo (~200 trang)
├── content/
│   ├── sourcesRegistry.ts                 # Kho nguồn tập trung (ArchivalSource[]) cho cả Web & Sách in
│   └── monograph/
│       ├── index.ts                       # Hợp nhất dữ liệu & cấu hình ngân sách trang 200 trang
│       ├── frontMatter.ts                 # Bìa, phụ bìa QR, Lời nói đầu, Khúc dạo đầu, Bản đồ 80 năm
│       ├── part1Origins.ts                # Thư Bác Hồ đối song chú giải + Biên niên sử 80 năm
│       ├── part2ProfilesExtended.ts       # 4 chùm hồ sơ (8–10 nhân vật, mở rộng từ Chương 1)
│       ├── part3CampaignDeepDive.ts       # Toàn cảnh 500 ngày đêm + Chuyên khảo ADN + 4–5 cặp ảnh phục chế
│       ├── part4CyberShield.ts            # 4 nhóm thủ đoạn xuyên tạc + Bộ Hồ sơ Đối chứng + Giải pháp kỹ thuật
│       ├── part5LivingTributes.ts         # 12–15 phóng sự ảnh + Tản văn học viên + Không gian 3D & Lưu bút
│       └── part6TechnicalTransfer.ts      # Kiến trúc chuyển đổi số, Ảnh UI, Chuyển giao T07 & Nhóm tác giả
├── hooks/
│   └── useHashRoute.ts                    # Quản lý #/, #/vault, #/print-book + khôi phục vị trí cuộn
├── pages/
│   ├── MainExperiencePage.tsx             # Đóng gói trục cuộn hiện tại
│   ├── ArchiveVaultPage.tsx               # Lazy-loaded: Kho Hồ sơ Mở rộng
│   └── PrintBookPage.tsx                  # Lazy-loaded: Sách in A4 ~200 trang
├── components/
│   ├── vault/
│   │   ├── VaultFilterBar.tsx             # Lọc theo Phần I–VI, Thời kỳ, Trạng thái xác thực
│   │   ├── ParallelLetterViewer.tsx       # Đọc Thư Bác Hồ đối song 2 cột trên web
│   │   ├── Timeline80Years.tsx            # Biên niên sử 1947–2027 dạng bảng tiến trình tương tác
│   │   └── FactCheckDossierView.tsx       # Bảng đối chiếu Luận điệu sai trái vs Chứng cứ gốc
│   └── monograph/
│       ├── PrintPreviewToolbar.tsx        # Thanh điều khiển (.no-print): số trang, audit, nút In PDF
│       ├── BookCoverSpread.tsx            # Bìa chính + Trang phụ bìa có QR SVG sinh cục bộ (qrcode)
│       ├── BookTableOfContents.tsx        # Mục lục 6 phần + Danh mục bảng biểu, ảnh & tư liệu
│       ├── PartDividerPage.tsx            # Trang ngắt phần trang trọng đầu mỗi Phần I–VI
│       ├── ParallelDocumentSpread.tsx     # Dàn trang 2 cột đối song (Nguyên văn trái / Chú giải phải)
│       ├── ProfileDossierSpread.tsx       # Mẫu dàn trang 6–8 trang/hồ sơ (bìa hồ sơ, bút ký, ảnh, nguồn)
│       ├── RestorationBookSpread.tsx      # Dàn trang đối diện 2 trang/cặp ảnh (Trái gốc / Phải phục chế)
│       ├── FactCheckBookTable.tsx         # Bảng đối chứng Fact-Check chuẩn in A4
│       └── SourceIndexSpread.tsx          # Bảng thư mục nguồn đánh mã kiểm chứng toàn tập
├── styles/
│   └── monograph-print.css                # Quy chuẩn @page A4, lề đóng gáy đối xứng, running header/footer
└── scripts/
    ├── audit-content.mjs                  # Nâng cấp: kiểm toán toàn bộ 6 phần + ước lượng số trang A4
    └── build-pdf.mjs                      # Tùy chọn: xuất PDF tự động bằng Playwright/Chromium cục bộ
```

---

## 3. ĐẶC TẢ DATA SCHEMAS (`src/types/monograph.ts`)

Định nghĩa chính xác các interface dưới đây để tách bạch hoàn toàn dữ liệu khỏi giao diện in ấn:

```typescript
import {
  ArchivalSource,
  HistoricalProfile,
  RestorationPair,
  DocumentaryPhoto,
  TributeMessage,
  VerificationStatus,
} from './content';

export type MonographPartId =
  | 'FRONT'
  | 'PART_1'
  | 'PART_2'
  | 'PART_3'
  | 'PART_4'
  | 'PART_5'
  | 'PART_6';

export interface ParallelLetterDoc {
  id: string;
  code: string;                  // VD: "VB-HCM-1947"
  title: string;
  writtenDate: string;           // VD: "Tháng 7/1947"
  occasion: string;
  originalParagraphs: string[];  // Cột trái: nguyên văn (hoặc nhãn [TRA CỨU CHÍNH THỐNG])
  contextNote: string;           // Cột phải: bối cảnh lịch sử
  literaryCommentary: string[];  // Cột phải: bình luận dưới góc nhìn thế hệ trẻ
  sourceId: string;
  verificationStatus: VerificationStatus;
}

export interface TimelineMilestone {
  id: string;
  period: '1947-1954' | '1954-1975' | '1975-1986' | '1986-2027';
  yearLabel: string;
  title: string;
  policyOrEventSummary: string;
  candSignificance: string;
  sourceId: string;
  verificationStatus: VerificationStatus;
}

export type ProfileClusterId =
  | 'ANTI_FRENCH_1945_1954'
  | 'ANTI_US_1954_1975'
  | 'PEACETIME_DUTY'
  | 'WOUNDED_AND_MOTHERS';

export interface ExtendedProfileDossier extends HistoricalProfile {
  clusterId: ProfileClusterId;
  featuredOnMainWeb: boolean;    // true cho 03 hồ sơ ở trục chính #/, false cho hồ sơ ở Vault & Sách in
  targetPrintPages: number;      // 6 đến 8 trang/hồ sơ
  archivalLettersOrQuotes?: Array<{
    title: string;
    dateLabel: string;
    originalText: string;
    annotation: string;
    sourceId: string;
  }>;
  verificationStatus: VerificationStatus;
}

export interface DistortionTactic {
  id: string;
  code: string;                  // "TT-01" .. "TT-04"
  name: string;
  mechanism: string;             // Cơ chế vận hành của thủ đoạn xuyên tạc
  cyberSigns: string[];          // Dấu hiệu nhận diện trên không gian mạng
  counterMeasure: string;        // Hướng đấu tranh phản bác bằng tư liệu & công nghệ
}

export interface FactCheckCase {
  id: string;
  caseCode: string;              // "DC-01" .. "DC-05"
  topic: string;
  falseClaimSummary: string;     // Tóm lược luận điệu sai trái/cắt ghép (không lan truyền nguyên văn độc hại)
  verifiedEvidence: string;      // Chứng cứ lịch sử gốc từ nguồn chính thống
  technicalVerificationNote: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export interface TechnicalSafeguardItem {
  id: string;
  title: string;                 // VD: "Mã băm toàn vẹn SHA-256", "Siêu dữ liệu xuất xứ (Provenance)"
  problemAddressed: string;
  architectureNote: string;
  t07Application: string;
}

export interface StudentEssay {
  id: string;
  title: string;
  authorLabel: string;           // Vai trò/khóa học viên T07
  writtenDate: string;
  paragraphs: string[];
}

export interface TechnicalTransferSpec {
  architectureOverview: string[];
  offlineUsbGuide: string[];
  portalIntegrationPlan: string[];
  remoteOutreachPlan: string[];  // Đưa tác phẩm tới thân nhân liệt sĩ & CBCS vùng sâu, xa, biên giới, hải đảo
  uiShowcaseCaptures: Array<{
    id: string;
    title: string;
    imageUrl?: string;
    caption: string;
  }>;
}

export interface MonographPageBudget {
  partId: MonographPartId;
  label: string;
  targetPages: number;
}
```

---

## 4. PHÂN BỔ NỘI DUNG & NGÂN SÁCH 200 TRANG A4

Áp dụng tỷ lệ trình bày ấn phẩm bảo tàng: **50% ký sự & phân tích**, **30% ảnh tư liệu – bản đồ – đồ họa thoáng**, **20% văn bản đối song – bảng biểu – thư mục trích dẫn**.

| Phần | Mã | Trọng tâm nội dung nạp vào `src/content/monograph/` | Ngân sách trang |
| :--- | :---: | :--- | :---: |
| **Mở đầu** | `FRONT` | Bìa chính, Phụ bìa kèm mã QR SVG cục bộ & hướng dẫn USB, Lời nói đầu, Bản đồ hành trình 80 năm (SVG offline đầy đủ Hoàng Sa, Trường Sa), Mục lục tự động, Khúc dạo đầu văn học. | **10 trang** |
| **Phần I** | `PART_1` | **Cội nguồn Đạo lý (1947–2027):** 3–4 bức Thư Chủ tịch Hồ Chí Minh đối song 2 cột (12 trang) + Biên niên sử 80 năm chính sách ưu đãi người có công & phong trào Đền ơn đáp nghĩa chia 4 giai đoạn (12 trang). | **24 trang** |
| **Phần II** | `PART_2` | **Hồ sơ Ký ức (Linh hồn văn học):** 4 chùm thời kỳ gồm **8–10 hồ sơ nhân vật** (6–8 trang/hồ sơ): Chùm 1 Kháng chiến chống Pháp (~16t, có Hồ sơ 01 Võ Thị Sáu + 1–2 gương liệt sĩ Công an thời kỳ đầu); Chùm 2 Kháng chiến chống Mỹ & An ninh miền Nam (~18t, 2–3 chân dung + mục thư hậu phương); Chùm 3 Mặt trận thời bình (~18t, Hồ sơ 02 Cầu Giấy 2022 + 1–2 gương mặt trận ma túy/biên giới/cứu nạn); Chùm 4 Vết thương còn ở lại (~14t, 02 gương thương binh CAND + bài ký Mẹ VNAH). | **66 trang** |
| **Phần III** | `PART_3` | **Chiến dịch 500 ngày đêm & Khoa học tìm tên:** Toàn cảnh số liệu chính thức có trích dẫn (10t) + Chuyên khảo phổ thông hóa Ngân hàng gen ADN, mtDNA & 2–3 câu chuyện đoàn tụ xác thực từ báo chí (14t) + Hồ sơ Phòng tối Số gồm 4–5 cặp ảnh phục chế Trước–Sau dàn đối diện 2 trang/cặp kèm nhật ký thao tác & cam kết đạo đức (12t). | **36 trang** |
| **Phần IV** | `PART_4` | **Lá chắn Ký ức trên không gian mạng:** Nhận diện 4 nhóm thủ đoạn xuyên tạc lịch sử/deepfake/cắt ghép (8t) + Bộ Hồ sơ Đối chứng Fact-Check 4–5 trường hợp điển hình (8t) + Đề xuất công nghệ bảo vệ toàn vẹn tư liệu số bằng hash SHA-256, chữ ký số và content provenance (4t). | **20 trang** |
| **Phần V** | `PART_5` | **Ánh đèn không tắt:** Tuyển tập phóng sự ảnh Đền ơn đáp nghĩa (12–15 ảnh công khai từ T07/BCA/Báo CAND có chú thích tác giả) đan xen tản văn học viên (14t) + Giải thích nghệ thuật Không gian 3D, nghi thức giữ 3 giây mặc niệm & tuyển chọn lưu bút tri ân (8t). | **22 trang** |
| **Phần VI** | `PART_6` | **Hồ sơ Kỹ thuật, Chuyển giao & Thư mục Nguồn:** Kiến trúc chuyển đổi số, ảnh chụp giao diện thực tế, phương án nhúng lên Cổng TTĐT Học viện & phổ biến tới vùng sâu, vùng xa (10t) + Bảng chỉ mục trích dẫn kiểm chứng toàn tập + Hồ sơ nhóm tác giả tối đa 05 thành viên (12t). | **22 trang** |
| **Tổng** | — | **Toàn bộ chuyên khảo đóng quyển bìa cứng song hành bản Web & USB** | **200 trang** |

### Quy tắc nạp dữ liệu khởi tạo cho các slot chưa tra cứu
- 03 hồ sơ đã có sẵn nội dung từ `CONTENT_PROMPT.md` (Võ Thị Sáu, 03 liệt sĩ Cầu Giấy 2022, Khởi nguồn 27/7/1947) được đánh dấu `featuredOnMainWeb: true` và giữ nguyên văn phong đã duyệt.
- Với các slot mở rộng còn lại trong Phần I–V (ví dụ: 5–7 hồ sơ nhân vật bổ sung, nguyên văn các bức thư Bác Hồ, 4–5 ca Fact-Check, số liệu Chiến dịch 500 ngày đêm), lập trình viên **tạo đầy đủ khung object chuẩn theo TypeScript schema** với:
  - `verificationStatus: 'pending'`
  - Văn bản khung hướng dẫn ngắn gọn trong dấu ngoặc vuông `[TRA CỨU CHÍNH THỐNG: ...]` nêu rõ nguồn cần lấy (`bocongan.gov.vn`, `cand.com.vn`, `chinhphu.vn`, Bảo tàng CAND).
  - **Cấm tuyệt đối** tạo văn bản giữ chỗ kiểu `Lorem ipsum` hoặc tự bịa sự kiện lịch sử để lấp trang.

---

## 5. ĐẶC TẢ KHO HỒ SƠ MỞ RỘNG (`#/vault`)

`ArchiveVaultPage.tsx` mang lại trải nghiệm đọc chuyên sâu tương đương một thư viện lưu trữ số hiện đại:
1. **Thanh lọc cố định (`VaultFilterBar.tsx`):**
   - Lọc theo Phần (`Tất cả`, `Phần I` → `Phần VI`).
   - Lọc theo Trạng thái xác thực (`Tất cả`, `Đã xác thực nguồn`, `Chờ bổ sung nguồn`) — cực kỳ hữu ích cho chính nhóm biên tập khi rà soát trước ngày nộp bài.
   - Ô tìm kiếm nhanh cục bộ (search client-side theo tên nhân vật, địa danh, mã lưu trữ `TL-...`).
2. **Các bộ hiển thị chuyên biệt:**
   - `ParallelLetterViewer.tsx`: Hiển thị thư Bác Hồ 2 cột song song (trái: văn bản lịch sử đóng khung giấy ngà; phải: bối cảnh + bình luận + thẻ trích dẫn `[VB-...]`).
   - `Timeline80Years.tsx`: Chọn 4 giai đoạn 1947–2027, hiển thị mốc sự kiện dạng bảng kẻ đường mảnh 1px, bấm từng mốc mở nguồn trích dẫn.
   - `FactCheckDossierView.tsx`: Hiển thị dạng 2 cột đối lập rõ ràng (*Luận điệu sai trái* nền xám lạnh viền đỏ mảnh vs *Chứng cứ gốc xác thực* nền giấy ấm viền vàng đồng mảnh + danh sách mã nguồn đối chiếu).
3. **Liên kết hai chiều:** Từ bất kỳ hồ sơ mở rộng nào ở `#/vault`, người xem có thể quay về đúng vị trí tương ứng ở trục Web `#/` hoặc nhảy sang xem bản dàn trang in A4 `#/print-book`.

---

## 6. ĐẶC TẢ ĐỘNG CƠ SÁCH IN A4 (`#/print-book` & `monograph-print.css`)

### 6.1. Quy chuẩn trang in A4 (`src/styles/monograph-print.css`)
```css
@page {
  size: A4 portrait;
  margin: 22mm 20mm 22mm 20mm;
  @top-center {
    content: "NHỮNG DÒNG TÊN KHÔNG KHUẤT — CHUYÊN KHẢO KỶ NIỆM 80 NĂM NGÀY THƯƠNG BINH - LIỆT SĨ";
    font-family: "IBM Plex Mono", monospace;
    font-size: 7.5pt;
    letter-spacing: 0.08em;
    color: #5a564f;
  }
  @bottom-right {
    content: "Trang " counter(page);
    font-family: "IBM Plex Mono", monospace;
    font-size: 8.5pt;
    color: #1a1918;
  }
}

/* Lề đóng gáy đối xứng cho in 2 mặt đóng quyển bìa cứng */
@page :left {
  margin-left: 20mm;
  margin-right: 26mm;
}
@page :right {
  margin-left: 26mm;
  margin-right: 20mm;
}

@page :first {
  margin: 0;
  @top-center { content: none; }
  @bottom-right { content: none; }
}
```
- **Typography chuẩn sách in:**
  - Thân bài: `Source Serif 4`, cỡ `10.8pt`, `line-height: 1.68`, `color: #111111`, căn đều `text-align: justify`, `hyphens: none` (tránh cắt từ sai quy tắc tiếng Việt).
  - Tiêu đề phần (`PartDividerPage`): luôn bắt đầu trên trang mới (`break-before: page`), căn cấu trúc bất đối xứng kiểu ấn phẩm bảo tàng, kèm dòng dẫn nhập ngắn và danh mục mục con của phần đó.
  - Chống gãy trang xấu: `break-after: avoid` cho mọi `h1, h2, h3, h4`; `break-inside: avoid` cho `figure`, thẻ ảnh, khung trích dẫn, hàng bảng `tr`, và hộp Fact-Check.
  - Chế độ xem trước trên màn hình (`@media screen` tại `#/print-book`): mô phỏng từng tờ A4 (`width: 210mm; min-height: 297mm; margin: 24px auto; background: #FFFFFF; border: 1px solid rgba(26,25,24,0.18)`) trên nền bàn làm việc màu xám ấm `#E5E1D8` để nhóm biên tập duyệt trực quan trước khi bấm in.

### 6.2. Các mẫu dàn trang chuyên biệt (Monograph Spreads)
1. **`BookCoverSpread.tsx`:**
   - *Trang 1 (Bìa chính):* Tối giản, trang nghiêm, chữ `Newsreader` cỡ lớn, đường kẻ mảnh màu đỏ son trầm `#8B2626` và vàng đồng `#C59B5F`, thông tin cuộc thi theo Kế hoạch 6494/KH-T07-P2.
   - *Trang 2 (Phụ bìa & QR truy cập):* Dùng gói `qrcode` (cài trong `dependencies`) tạo trực tiếp thẻ `<svg>` mã QR cục bộ cho URL bản web trực tuyến (cấu hình tại `siteMeta.publicUrl`), đi kèm khung hướng dẫn 3 bước mở bản Offline USB và tuyên bố tuân thủ bản quyền, không chứa bí mật Nhà nước.
2. **`ParallelDocumentSpread.tsx`:** Lưới 2 cột cố định `48% / 48%` ngăn cách bởi đường kẻ dọc `1px`, cột trái in nguyên văn văn bản lịch sử (font Serif nghiêng nhẹ), cột phải in chú giải bối cảnh và lời bình.
3. **`ProfileDossierSpread.tsx`:** Mỗi hồ sơ nhân vật mở đầu trên trang mới với khối bìa hồ sơ chuẩn lưu trữ (mã hồ sơ, thời kỳ, đơn vị, tọa độ, trạng thái xác thực), tiếp nối là bài bút ký chia cột dễ đọc, ảnh tư liệu/bản chép lại thư tay và cuối cùng là phiếu kiểm chứng nguồn gốc.
4. **`RestorationBookSpread.tsx`:** Bắt buộc dàn 2 trang liên tiếp cho mỗi cặp ảnh phục chế: trang thứ nhất trình bày ảnh gốc + mô tả hư hại vật lý + nguồn ảnh; trang thứ hai trình bày ảnh sau phục chế + nhật ký thao tác kỹ thuật + khung cam kết đạo đức phục chế.
5. **`SourceIndexSpread.tsx`:** Tự động đọc toàn bộ `sourcesRegistry.ts` sắp xếp theo mã (`VB-*`, `TL-LS-*`, `TL-TB-*`, `TL-500-*`, `TL-DC-*`, `TL-ANH-*`), in dạng bảng chuẩn học thuật gồm: Mã nguồn | Tiêu đề & Tác giả/Cơ quan công bố | Ngày đăng & Ngày truy cập | Đường dẫn gốc / Ghi chú xác thực.

### 6.3. Thanh công cụ xem trước (`PrintPreviewToolbar.tsx`, class `.no-print`)
Gắn cố định trên đầu trang `#/print-book`, tự ẩn hoàn toàn khi in:
- Hiển thị đồng hồ tóm tắt: `Số phần: 6` | `Nguồn đã xác thực: X / Y` | `Mục chờ bổ sung: Z`.
- Công tắc tùy chọn: `Ẩn khung đánh dấu [CHỜ BỔ SUNG]` (chỉ mở khóa hoặc cảnh báo rõ khi vẫn còn mục `pending` để tránh in nhầm bản nháp đi nộp).
- Nút chính: `IN / XUẤT FILE PDF A4` (gọi `window.print()`, kèm hướng dẫn nhỏ chọn khổ A4, lề `None/Default`, bật `Background graphics`).

---

## 7. SCRIPT KIỂM TOÁN & XUẤT PDF TỰ ĐỘNG

### 7.1. Nâng cấp `scripts/audit-content.mjs` (`npm run audit:content`)
Mở rộng script hiện có để quét cả `src/content/` lẫn `src/content/monograph/`:
1. Thống kê tổng số từ tiếng Việt hiện có ở từng phần `FRONT`, `PART_1` → `PART_6`.
2. Ước lượng số trang A4 tương ứng (dựa trên mật độ ~380 chữ/trang có ảnh + số trang dàn chuyên biệt như bìa, chia phần, cặp ảnh đối diện) và đối chiếu với ngân sách 200 trang.
3. Liệt kê chính xác đường dẫn file + ID của mọi mục còn `verificationStatus: 'pending'` hoặc chứa chuỗi `[TRA CỨU`, `[ĐIỀN`, `[CẬP NHẬT`, `[BỔ SUNG`.
4. Kiểm tra 100% đường dẫn trong `imageUrl`, `beforeImageUrl`, `afterImageUrl`, `audioUrl`: cảnh báo lỗi ngay nếu phát hiện URL ngoài (`http://`, `https://`) hoặc file cục bộ chưa tồn tại trong `public/assets/`.

### 7.2. Script xuất PDF tự động `scripts/build-pdf.mjs` (Tùy chọn cho bản nộp cuối)
- Tạo lệnh `"build:pdf": "node scripts/build-pdf.mjs"` (sử dụng `playwright` ở `devDependencies` nếu đã cài, hoặc thông báo hướng dẫn in trực tiếp bằng Chrome/Edge nếu chưa cài Playwright).
- Quy trình: khởi động static server tạm thời phục vụ `dist/`, mở `http://127.0.0.1:<port>/#/print-book`, chờ `document.fonts.ready` và toàn bộ ảnh load xong, gọi `page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })` và xuất ra `dist-print/Nhung_Dong_Ten_Khong_Khuat_A4.pdf`, sau đó in ra tổng số trang thực tế của file PDF vừa tạo.

---

## 8. KẾ HOẠCH TRIỂN KHAI 5 PHA

Thực hiện tuần tự, kiểm tra `npm run typecheck` sau mỗi pha:

- **Pha 1 — Định tuyến & Schema chuyên khảo:** Cài gói `qrcode` + `@types/qrcode`. Tạo `useHashRoute.ts`, `src/types/monograph.ts`, hợp nhất nguồn vào `src/content/sourcesRegistry.ts`, tách `App.tsx` điều phối 3 route `#/`, `#/vault`, `#/print-book` với `React.lazy`.
- **Pha 2 — Khởi tạo 6 phần dữ liệu chuẩn hóa:** Dựng đầy đủ 7 file trong `src/content/monograph/*` (tái sử dụng 03 hồ sơ đã có từ `CONTENT_PROMPT.md` cho trục chính và mở rộng cấu trúc 6 phần đủ ngân sách 200 trang theo nguyên tắc zero-fabrication).
- **Pha 3 — Xây dựng Kho Hồ sơ Mở rộng (`#/vault`):** Hoàn thiện `ArchiveVaultPage`, `VaultFilterBar`, `ParallelLetterViewer`, `Timeline80Years`, `FactCheckDossierView` và gắn nút điều hướng vào `TopControlBar` + `ChapterDrawer`.
- **Pha 4 — Xây dựng Động cơ Sách in A4 (`#/print-book`):** Hoàn thiện `monograph-print.css`, `PrintBookPage`, `PrintPreviewToolbar` và toàn bộ 8 component trong `src/components/monograph/*` (bao gồm QR SVG sinh cục bộ).
- **Pha 5 — Kiểm toán, Xuất PDF & Đóng gói USB:** Nâng cấp `scripts/audit-content.mjs`, thêm `scripts/build-pdf.mjs`, chạy `npm run audit:content` và `npm run build:offline`; kiểm thử ngắt mạng mở cả 3 route `#/`, `#/vault`, `#/print-book` từ thư mục `dist-offline/`.

---

## 9. TIÊU CHÍ NGHIỆM THU (DEFINITION OF DONE)

- [ ] `npm run typecheck` = 0 lỗi; trục Web chính `#/` không bị tăng kích thước bundle ban đầu (tách riêng chunk cho `#/vault` và `#/print-book` trong output build Vite).
- [ ] Cả 3 route `#/`, `#/vault`, `#/print-book` hoạt động mượt 100% khi chạy offline từ USB (`dist-offline/Chay_Tac_Pham.bat`), 0 request ra ngoài Internet.
- [ ] Mã QR trên trang phụ bìa `#/print-book` được render bằng SVG cục bộ, quét hoạt động chuẩn, không phụ thuộc API ngoài.
- [ ] Bấm in tại `#/print-book` hiển thị rõ trang bìa, mục lục 6 phần, trang ngắt phần, bố cục 2 cột đối song, cặp ảnh phục chế 2 trang đối diện, bảng Fact-Check và bảng chỉ mục nguồn kiểm chứng, không vỡ bảng hay cắt nửa ảnh.
- [ ] Chạy `npm run audit:content` trả về báo cáo chi tiết từng phần: số từ, ước lượng trang A4 so với mục tiêu 200 trang, danh sách mục `pending` và xác nhận 0 đường dẫn media ngoài mạng.