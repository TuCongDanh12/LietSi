# PROMPT.md — ĐẶC TẢ DỰ ÁN: "NHỮNG DÒNG TÊN KHÔNG KHUẤT"

> **Hướng dẫn dành cho Lập trình viên / Coding Agent:**
> Đọc kỹ toàn bộ tài liệu này trước khi viết dòng code đầu tiên. Đây là đặc tả kỹ thuật và nội dung đầy đủ cho một **tác phẩm báo chí – văn học tương tác đa phương tiện (Interactive Archival Web Essay)** hướng tới kỷ niệm 80 năm Ngày Thương binh - Liệt sĩ (27/7/1947 – 27/7/2027), thể hiện thế mạnh kỹ thuật, công nghệ và chuyển đổi số của Học viện Kỹ thuật và Công nghệ an ninh (T07).
> Mọi quyết định về kiến trúc, thẩm mỹ, hiệu năng và cấu trúc dữ liệu phải tuân thủ nghiêm ngặt tài liệu này. Không tự ý thêm hiệu ứng lòe loẹt, không bịa đặt số liệu hoặc sự kiện lịch sử.

---

## 1. BỐI CẢNH, MỤC TIÊU VÀ TRIẾT LÝ SẢN PHẨM

### 1.1. Bản chất sản phẩm
Sản phẩm không phải là một trang web giới thiệu thông thường, mà là một **ấn phẩm lưu trữ số tương tác** kết hợp 4 lớp trải nghiệm liền mạch trên một trục cuộn duy nhất:
1. **Ký sự văn học cuộn trang (Editorial Scrollytelling)** làm xương sống dẫn chuyện.
2. **Trình soi tư liệu lưu trữ tương tác (Archival Document Inspector)** cho thư tay, nhật ký, hiện vật lịch sử.
3. **Kể chuyện dữ liệu & Phục chế ảnh (Data Storytelling & Restoration Slider)** về "Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ".
4. **Không gian tưởng niệm 3D tối giản (Minimalist WebGL Memorial)** kết hợp nghi thức thắp nến và lưu bút tri ân, có chế độ dự phòng 2D tự động cho máy văn phòng cấu hình thấp.

### 1.2. Mạch cảm xúc bắt buộc (5 hồi)
- **Mở đầu (Prologue):** Tĩnh lặng, tách người xem khỏi nhịp lướt web nhanh, tạo nghi thức mở hồ sơ ký ức.
- **Chương 1 (Hồ sơ không đóng dấu kết thúc):** Lắng đọng, tôn kính qua 03 hồ sơ nhân vật (Chiến tranh cách mạng 1945–1975, Mặt trận thời bình, Nhân chứng sống).
- **Chương 2 (500 ngày đêm gọi tên người trở về):** Day dứt chuyển sang hy vọng khi khoa học công nghệ (Ngân hàng gen ADN, phục chế tư liệu) đưa người con trở về với gia đình.
- **Chương 3 (Ánh đèn không tắt):** Ấm áp, lan tỏa qua phóng sự ảnh "Đền ơn đáp nghĩa" và không gian tưởng niệm 3D "Bức tường Ký ức".
- **Phần kết (Epilogue & Colophon):** Trang nghiêm, khẳng định trách nhiệm thế hệ trẻ, minh bạch toàn bộ nguồn tư liệu và hỗ trợ xuất bản in PDF.

### 1.3. Hai chế độ vận hành bắt buộc (Dual-Mode Deployment)
1. **Online Mode:** Deploy lên web để quảng bá rộng rãi qua URL và mã QR; cho phép cộng đồng thắp nến và gửi lưu bút tri ân lưu vào backend (có lọc tự động và hàng đợi kiểm duyệt).
2. **Offline Standalone Mode (USB dự thi):** Chạy độc lập 100% không cần Internet, không gọi bất kỳ CDN bên ngoài nào (không Google Fonts CDN, không ảnh/audio từ URL ngoài), chạy trực tiếp trên máy tính Windows văn phòng chỉ với **1 cú nhấp đúp chuột** mà không cần cài Node.js hay Python.

---

## 2. QUY TẮC CỨNG & ĐIỀU CẤM (HARD CONSTRAINTS)

Mọi vi phạm các quy tắc dưới đây đều bị coi là không đạt yêu cầu:

1. **Thẩm mỹ nghiêm ngặt (Archival Editorial / Museum Monograph):**
   - **CẤM** sử dụng emoji hoặc biểu tượng cảm xúc ở bất kỳ đâu trong UI hay nội dung.
   - **CẤM** dùng gradient tím-xanh, phong cách cyberpunk/neon, hiệu ứng phát sáng chói lọi, glassmorphism lòe loẹt hoặc bo góc lớn kiểu ứng dụng thương mại (`border-radius` tối đa `2px`, ưu tiên `0px` vuông sắc nét).
   - **CẤM** dựng bố cục dạng thẻ card rời rạc có bóng đổ nặng (`box-shadow` mờ lớn). Sử dụng lưới biên tập báo chí (editorial grid) với đường kẻ mảnh `1px` sắc nét.
   - Icon chỉ dùng nét mảnh đơn sắc (`strokeWidth={1.25}` từ `lucide-react`), kích thước nhỏ, tiết chế tối đa.
2. **Trung thực tư liệu (Anti-Fabrication):**
   - **TUYỆT ĐỐI KHÔNG** tự bịa tên liệt sĩ thật, số liệu lịch sử thật, trích dẫn thật hay ảnh tư liệu thật.
   - Mọi vị trí chờ dữ liệu lịch sử đã xác thực phải sử dụng cấu trúc JSON hoàn chỉnh kèm nhãn rõ ràng `[CẦN BỔ SUNG TƯ LIỆU XÁC THỰC: ...]` và các khung ảnh giữ chỗ SVG phong cách bản in bảo tàng (museum archival plate) có kích thước, tỷ lệ và lưới căn chỉnh chuẩn để ứng dụng chạy đẹp ngay lập tức.
3. **Không phụ thuộc mạng (Zero External Runtime Requests):**
   - Toàn bộ font tiếng Việt phải được bundle cục bộ qua `@fontsource/*` (hoặc file `.woff2` trong `/public/fonts/`).
   - Toàn bộ ảnh, âm thanh, shader, dữ liệu mẫu nằm hoàn toàn trong project.
4. **Hiệu năng & Tương thích máy văn phòng:**
   - Hỗ trợ đầy đủ cả Desktop (1280px–1920px+) và Mobile/Tablet (375px+).
   - Tôn trọng `prefers-reduced-motion: reduce`.
   - Không yêu cầu bàn phím `WASD` hay thao tác phức tạp trong cảnh 3D. Tự động hạ xuống chế độ 2D Parallax mượt mà nếu trình duyệt không hỗ trợ WebGL hoặc tốc độ khung hình trung bình tụt dưới 24 FPS trong 2 giây liên tiếp.

---

## 3. TECH STACK & PHỤ THUỘC CHÍNH THỨC

Sử dụng các thư viện ổn định, gọn nhẹ, dễ xuất bản tĩnh:

- **Build Tool & Framework:** `Vite 6+` + `React 19` (hoặc `React 18.3`) + `TypeScript 5.x` (strict mode).
- **Styling:** `Tailwind CSS v4` (hoặc `v3.4+` với CSS variables tùy biến cho hệ màu lưu trữ và `@media print` chuyên biệt).
- **Typography (Bundle cục bộ - hỗ trợ subset `vietnamese`):**
  - `@fontsource/newsreader` (Tiêu đề lớn, trích dẫn nghệ thuật)
  - `@fontsource/source-serif-4` (Văn bản ký sự đọc sâu)
  - `@fontsource/ibm-plex-mono` (Mã hồ sơ, tọa độ, ngày tháng, số liệu, chú thích kỹ thuật)
  - `@fontsource/be-vietnam-pro` (Điều hướng, nút bấm, chú thích UI)
- **Scrollytelling & Motion:** `gsap` (kèm plugin `ScrollTrigger`) + `lenis` (cuộn mượt có điều tiết).
- **3D Engine:** `three` + `@types/three` (sử dụng trực tiếp trong React ref component thay vì wrapper nặng để kiểm soát tuyệt đối việc giải phóng bộ nhớ WebGL, giới hạn DPR và đo FPS fallback).
- **Audio Engine:** `howler` + `@types/howler` (quản lý 3 kênh âm thanh độc lập + crossfade + audio ducking).
- **Icons:** `lucide-react` (chỉ dùng nét mảnh `1.25px`).
- **Testing & Quality:** `vitest` (test bộ lọc từ ngữ, schema validator, offline storage adapter) + `eslint` + `tsc --noEmit`.
- **Optional Online Backend Adapter:** Giao diện `TributeRepository` trừu tượng hóa nguồn dữ liệu, cài đặt sẵn 2 adapter:
  - `LocalTributeAdapter` (mặc định cho bản Offline USB và dev local, dùng seed JSON + `localStorage`).
  - `HttpTributeAdapter` (kích hoạt khi có biến môi trường `VITE_API_BASE_URL` hoặc Supabase REST endpoint cho bản Online).

---

## 4. HỆ THỐNG THIẾT KẾ THỊ GIÁC (VISUAL DESIGN SYSTEM)

### 4.1. Bảng màu (CSS Custom Properties)
Định nghĩa trong `src/styles/tokens.css`:

```css
:root {
  /* Bề mặt sáng — Giấy hồ sơ lưu trữ (Chương 1, Phần kết, Chế độ in) */
  --bg-paper: #F4F1EA;
  --bg-paper-elevated: #ECE7DC;
  --ink-primary: #1A1918;
  --ink-secondary: #4A4742;
  --ink-muted: #767168;
  --rule-paper: rgba(26, 25, 24, 0.16);

  /* Bề mặt tối — Than chì trang nghiêm (Mở đầu, Chương 2, Chương 3 3D) */
  --bg-charcoal: #141413;
  --bg-charcoal-elevated: #1D1C1A;
  --ink-on-dark: #EAE6DF;
  --ink-on-dark-muted: #9E988E;
  --rule-dark: rgba(234, 230, 223, 0.16);

  /* Màu nhấn duy nhất — Sử dụng cực kỳ tiết chế */
  --accent-vermilion: #8B2626;     /* Dấu triện lưu trữ, mốc thời gian quan trọng */
  --accent-brass: #C59B5F;         /* Ánh nến, đường nối dữ liệu ADN, điểm sáng hy vọng */
  --accent-brass-soft: rgba(197, 155, 95, 0.25);

  /* Nhịp điệu & Bố cục */
  --measure-prose: 660px;          /* Khóa 60–68 ký tự/dòng cho phần ký sự */
  --container-max: 1280px;
  --hairline: 1px;
  --radius-none: 0px;
  --radius-subtle: 2px;
}
```

### 4.2. Quy chuẩn Typography
- **Display Heading (H1):** `Newsreader`, `clamp(2.25rem, 5vw, 4.25rem)`, `line-height: 1.12`, `letter-spacing: -0.02em`, `font-weight: 400` (hoặc `500`).
- **Chapter Heading (H2):** `Newsreader`, `clamp(1.75rem, 3.2vw, 2.75rem)`, `line-height: 1.2`.
- **Prose Body (Ký sự):** `Source Serif 4`, `1.125rem` (18px trên desktop, 16.5px trên mobile), `line-height: 1.78`, `max-width: 660px`, có drop-cap tinh tế ở đoạn mở đầu mỗi hồ sơ.
- **Metadata / Mã lưu trữ / Số liệu:** `IBM Plex Mono`, `0.75rem` – `0.8125rem`, `letter-spacing: 0.06em`, `text-transform: uppercase`, `font-variant-numeric: tabular-nums`.
- **UI Controls:** `Be Vietnam Pro`, `0.8125rem` – `0.875rem`, `font-weight: 500`.

### 4.3. Nhịp chuyển màu nền theo chương
Khi người xem cuộn giữa các hồi, màu nền toàn trang chuyển mượt (`transition: background-color 0.7s ease, color 0.7s ease`):
- Mở đầu: `--bg-charcoal`
- Chương 1 (Hồ sơ ký ức): `--bg-paper` (tạo cảm giác lật giở hồ sơ giấy lưu trữ)
- Chương 2 (500 ngày đêm & dữ liệu ADN): `--bg-charcoal` (tôn nổi các chấm sáng dữ liệu và ảnh phục chế)
- Chương 3.1 (Phóng sự ảnh Đền ơn đáp nghĩa): `--bg-paper-elevated`
- Chương 3.2 (Không gian 3D Bức tường Ký ức): `--bg-charcoal`
- Phần kết & Hồ sơ xuất xứ: `--bg-paper`

---

## 5. CẤU TRÚC THƯ MỤC CHUẨN

```text
nhung-dong-ten-khong-khuat/
├── PROMPT.md
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts                     # Cấu hình base: './' cho chạy offline + code splitting
├── public/
│   ├── assets/
│   │   ├── archives/                  # Ảnh tư liệu gốc / SVG placeholder chuẩn bảo tàng
│   │   ├── restoration/               # Cặp ảnh before/after phục chế Chương 2
│   │   ├── documentary/               # Ảnh phóng sự hoạt động Đền ơn đáp nghĩa Chương 3
│   │   └── audio/                     # Nhạc nền ambient, voiceover, micro-foley (MP3/OGG)
│   └── favicon.svg                    # Biểu trưng tối giản đơn sắc
├── scripts/
│   ├── package-offline.mjs            # Đóng gói thư mục dist-offline/ cho USB dự thi
│   └── templates/
│       ├── Chay_Tac_Pham.bat          # Trình khởi chạy Windows 1-click (PowerShell HTTP server)
│       ├── Chay_Tac_Pham.sh           # Trình khởi chạy macOS/Linux 1-click
│       └── HUONG_DAN_MO_USB.txt       # Hướng dẫn ngắn gọn cho Ban Giám khảo
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles/
    │   ├── tokens.css
    │   ├── typography.css
    │   ├── global.css
    │   └── print.css                  # CSS dàn trang sách in PDF cho @media print
    ├── types/
    │   └── content.ts                 # Toàn bộ TypeScript interfaces cho dữ liệu tác phẩm
    ├── content/                       # TÁCH BIỆT HOÀN TOÀN NỘI DUNG KHỎI CODE
    │   ├── siteMeta.ts                # Tiêu đề, thông tin cuộc thi, nhóm tác giả, nguồn tư liệu
    │   ├── prologue.ts                # Kịch bản văn học Mở đầu
    │   ├── chapter1Profiles.ts        # 03 hồ sơ nhân vật + hiện vật + chú giải + fact-check
    │   ├── chapter2Campaign.ts        # Mốc dữ liệu 500 ngày đêm, các bước ADN, cặp ảnh phục chế
    │   ├── chapter3Memorial.ts        # Phóng sự ảnh, trích yếu bia tưởng niệm, lưu bút mẫu
    │   └── epilogue.ts                # Lời kết + thư mục nguồn trích dẫn
    ├── engine/
    │   ├── audioManager.ts            # Howler.js 3-channel controller (ambient/voice/foley + ducking)
    │   ├── scrollController.ts        # Lenis + GSAP ScrollTrigger lifecycle manager
    │   └── webglCapabilities.ts       # Kiểm tra WebGL + bộ đo FPS tự động fallback 2D
    ├── services/
    │   ├── tributeRepository.ts       # Interface + LocalTributeAdapter + HttpTributeAdapter
    │   └── tributeFilter.ts           # Bộ lọc từ ngữ phản cảm, chuẩn hóa tiếng Việt, chống spam
    ├── components/
    │   ├── chrome/
    │   │   ├── TopControlBar.tsx      # Thanh tiến trình mảnh 2px, mục lục nhảy chương, nút âm thanh/phụ đề
    │   │   ├── ChapterDrawer.tsx      # Mục lục trượt bên gọn gàng cho Ban Giám khảo nhảy nhanh
    │   │   └── SubtitleBar.tsx        # Thanh phụ đề đồng bộ giọng đọc (luôn bật khi mute)
    │   ├── shared/
    │   │   ├── ArchivalPlate.tsx      # Component hiển thị ảnh thật hoặc SVG placeholder chuẩn lưu trữ
    │   │   ├── SectionMarker.tsx      # Đầu mục chương chuẩn hồ sơ (VD: CHƯƠNG 01 // HỒ SƠ LƯU TRỮ)
    │   │   └── CitationDrawer.tsx     # Ngăn kéo gập/mở hiển thị nguồn lưu trữ xác thực (Fact-check)
    │   ├── prologue/
    │   │   └── PrologueSection.tsx
    │   ├── chapter1/
    │   │   ├── Chapter1Section.tsx
    │   │   ├── ProfileStoryColumn.tsx # Cột ký sự có voice-synced paragraph highlight
    │   │   ├── DocumentInspector.tsx  # Trình soi hiện vật: kính lúp zoom, lật bản chép lại, chú giải
    │   │   └── WitnessAudioCard.tsx   # Trình phát đoạn ghi âm/video ngắn của nhân chứng sống (Hồ sơ 03)
    │   ├── chapter2/
    │   │   ├── Chapter2Section.tsx
    │   │   ├── StarfieldDataCanvas.tsx # Canvas 2D 60fps: chấm sáng liệt sĩ -> biểu đồ 500 ngày đêm
    │   │   ├── DnaProcessScrolly.tsx  # Đồ họa SVG tương tác 4 bước đối sánh ADN theo tiến độ cuộn
    │   │   └── RestorationSlider.tsx  # Thanh trượt đối chiếu Trước–Sau kèm tuyên bố đạo đức phục chế
    │   ├── chapter3/
    │   │   ├── Chapter3Section.tsx
    │   │   ├── EditorialPhotoStrip.tsx # Dải phóng sự ảnh Đền ơn đáp nghĩa + cảm nghĩ học viên
    │   │   ├── Memorial3DCanvas.tsx   # Cảnh 3D Three.js "Bức tường Ký ức" + mặt nước + ánh nến
    │   │   ├── Memorial2DFallback.tsx # Cảnh 2D Parallax dự phòng cho máy yếu / không WebGL
    │   │   ├── PlaqueDetailModal.tsx  # Khung đọc nhanh trích yếu khi bấm vào bia sáng trong cảnh 3D
    │   │   └── CandleTributePanel.tsx # Nghi thức "Thắp nến tri ân" + form lưu bút (<=280 ký tự)
    │   └── epilogue/
    │       ├── EpilogueSection.tsx
    │       └── PrintBookLayout.tsx    # Cấu trúc DOM chỉ hiện khi @media print (xuất bản ký sự PDF)
    └── utils/
        └── formatters.ts
```

---

## 6. ĐẶC TẢ DATA SCHEMAS (`src/types/content.ts`)

Định nghĩa chính xác các interface dưới đây để nhóm nội dung có thể chỉnh sửa dữ liệu mà không cần chạm vào logic React:

```typescript
export type EraCode = '1945-1975' | 'PEACETIME' | 'LIVING_WITNESS';

export interface ArchivalSource {
  id: string;
  archiveCode: string;       // VD: "TL-CAND-01"
  title: string;
  publisherOrMuseum: string; // VD: "[CẦN BỔ SUNG: Bảo tàng CAND / Báo CAND]"
  publishedDate: string;
  verificationNote: string;  // Ghi chú đối chiếu xác thực chống xuyên tạc
}

export interface ArtifactItem {
  id: string;
  type: 'letter' | 'diary' | 'photo' | 'dispatch' | 'keepsake';
  title: string;
  dateLabel: string;
  imageUrl?: string;         // Nếu bỏ trống -> tự động render SVG ArchivalPlate
  aspectRatio: '4/3' | '3/4' | '16/9';
  caption: string;
  transcript?: string;       // Bản chép lại nguyên văn cho thư tay/nhật ký
  hotspots?: Array<{
    xPercent: number;        // 0..100
    yPercent: number;        // 0..100
    label: string;
    detail: string;
  }>;
  sourceId: string;          // Tham chiếu tới ArchivalSource.id
}

export interface StoryParagraph {
  id: string;
  text: string;
  isPullQuote?: boolean;
  speaker?: 'narrator' | 'letter-voice' | 'witness';
  audioCue?: { startSec: number; endSec: number };
  linkedArtifactId?: string; // Khi cuộn tới đoạn này, DocumentInspector tự chuyển sang hiện vật tương ứng
}

export interface HistoricalProfile {
  id: string;
  indexLabel: string;        // "HỒ SƠ 01", "HỒ SƠ 02", "HỒ SƠ 03"
  era: EraCode;
  eraLabel: string;
  fullName: string;
  lifespan: string;
  unit: string;
  locationName: string;
  coordinatesLabel: string;  // VD: "21°01'B — 105°51'Đ"
  leadExcerpt: string;
  voiceoverUrl?: string;
  witnessClip?: {
    durationLabel: string;
    audioUrl?: string;
    posterUrl?: string;
    transcript: string;
    recordedContext: string;
  };
  paragraphs: StoryParagraph[];
  artifacts: ArtifactItem[];
  sourceIds: string[];
}

export interface DataBeat {
  id: string;
  stepNumber: string;        // "01", "02", "03", "04"
  headline: string;
  metricValue: string;       // VD: "[CẦN BỔ SUNG SỐ LIỆU CHÍNH THỨC]"
  metricUnit: string;
  narrative: string;
  particleFormation: 'scattered' | 'unidentified-gap' | 'converging-grid' | 'reunited-constellation';
  sourceId: string;
}

export interface DnaStep {
  id: string;
  stepIndex: number;         // 1..4
  title: string;
  technicalSummary: string;
  humanNarrative: string;
}

export interface RestorationPair {
  id: string;
  subjectName: string;
  eraLabel: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  damageSummary: string;
  restorationLog: string[];  // Liệt kê các bước kỹ thuật đã làm (khử nhiễu, phục hồi vết rách...)
  ethicsStatement: string;   // Cam kết không can thiệp sai lệch nhân dạng gốc
  sourceId: string;
}

export interface DocumentaryPhoto {
  id: string;
  imageUrl?: string;
  dateLabel: string;
  location: string;
  caption: string;
  studentReflection?: {
    authorRole: string;      // VD: "Học viên khóa..., Học viện T07"
    quote: string;
  };
}

export interface MemorialPlaque {
  id: string;
  name: string;
  years: string;
  shortTribute: string;
  unit: string;
  linkedProfileId?: string;
}

export interface TributeMessage {
  id: string;
  authorName: string;
  unitOrLocality: string;
  message: string;           // Tối đa 280 ký tự
  createdAtIso: string;
  status: 'approved' | 'pending';
  isSeed?: boolean;
}
```

---

## 7. ĐẶC TẢ CHỨC NĂNG CHI TIẾT TỪNG PHÂN ĐOẠN

### 7.1. Thanh điều hướng tối giản (`TopControlBar.tsx` + `ChapterDrawer.tsx`)
- Gắn cố định (`position: fixed; top: 0`), chiều cao `48px`, nền trong suốt mờ nhẹ đồng bộ theo màu chương hiện tại, viền đáy `1px solid`.
- **Bên trái:** Nút `MỤC LỤC` (mở ngăn kéo trượt hiển thị Mở đầu, 3 Hồ sơ Chương 1, 3 Nhịp Chương 2, Phóng sự & Không gian 3D Chương 3, Phần kết để giám khảo nhảy tới bất kỳ mục nào).
- **Chính giữa:** Mã phân đoạn đang xem bằng font Monospace (VD: `CHƯƠNG 01 / HỒ SƠ 02`).
- **Bên phải:** 3 nút gọn gàng:
  1. `ÂM THANH: BẬT/TẮT`
  2. `GIỌNG ĐỌC: BẬT/TẮT`
  3. `PHỤ ĐỀ: BẬT/TẮT`
- **Thanh tiến trình đọc:** Sợi chỉ mảnh cao `2px` màu `--accent-brass` chạy dọc mép dưới thanh điều hướng, phản ánh chính xác tiến độ cuộn từ `0%` đến `100%`.

### 7.2. Mở đầu (`PrologueSection.tsx`)
- Chiều cao `100svh`, nền `--bg-charcoal`.
- Một đường kẻ dọc mảnh màu `--accent-brass` (cao 48px) phía trên tiêu đề.
- Hiển thị lần lượt 5 câu dẫn văn học (fade-in chậm rãi cách nhau `900ms`, không dùng con trỏ nhấp nháy kiểu terminal hacker).
- Hiển thị tiêu đề chính tác phẩm: **NHỮNG DÒNG TÊN KHÔNG KHUẤT**, phụ đề: *Ký sự tương tác kỷ niệm 80 năm Ngày Thương binh - Liệt sĩ (27/7/1947 – 27/7/2027)*.
- Hai nút hành động viền mảnh:
  - Nút chính: `MỞ HỒ SƠ — BẬT ÂM THANH` (mở khóa Web Audio / Howler, khởi chạy nhạc nền Chương 0, mở khóa cuộn mượt xuống Chương 1).
  - Nút phụ dạng link chữ nhỏ: `Tiếp tục không bật âm thanh` (tự động bật sẵn thanh phụ đề).

### 7.3. Chương 1 — Hồ sơ không đóng dấu kết thúc (`Chapter1Section.tsx`)
- **Bố cục Desktop (Split Editorial 2 cột, tỷ lệ 52% / 48%):**
  - *Cột trái (Cuộn tự nhiên):* Văn bản ký sự của từng hồ sơ (Hồ sơ 01 → 02 → 03), mỗi hồ sơ có tiêu đề lớn, thẻ metadata (Thời kỳ, Đơn vị, Địa danh, Tọa độ) kẻ bảng mảnh như bìa hồ sơ lưu trữ.
  - *Cột phải (`position: sticky; top: 72px`):* `DocumentInspector` tự động chuyển đổi hiện vật tương ứng khi đoạn văn chứa `linkedArtifactId` đi vào vùng trung tâm viewport (dùng `IntersectionObserver` ngưỡng 0.55).
- **Bố cục Mobile:** Chuyển thành 1 cột dọc; hiện vật chèn xen kẽ ngay dưới đoạn văn liên quan kèm nút `Phóng to & Đọc bản chép lại`.
- **Chức năng chi tiết của `DocumentInspector.tsx`:**
  - Hiển thị ảnh hiện vật trong khung giấy viền mảnh `1px`, ghi mã hồ sơ và chú thích ở chân ảnh.
  - **Kính lúp soi cận nét (Loupe Zoom):** Khi bật chế độ `Soi chi tiết`, rê chuột lên ảnh hiện vùng phóng đại `2.2x` dạng hình vuông viền mảnh (hỗ trợ nút `+ / -` trên mobile).
  - **Tab chuyển đổi nhanh:** `Tư liệu gốc` | `Bản chép lại` (hiển thị nguyên văn chữ đánh máy dễ đọc cho thư tay/nhật ký cũ).
  - **Điểm chú giải (Hotspots):** Các dấu cộng mảnh `+` đặt theo `xPercent/yPercent` trên ảnh; bấm vào mở hộp chú thích lịch sử ngay cạnh.
- **Voice-synced Highlight:** Khi người dùng bấm nút nghe giọng đọc của hồ sơ, đoạn văn đang được đọc sáng nhẹ viền trái `2px solid var(--accent-vermilion)`; các đoạn khác giảm độ tương phản nhẹ xuống `0.65` để mắt tập trung vào lời kể.
- **Hồ sơ 03 (Nhân chứng sống) — `WitnessAudioCard.tsx`:**
  - Khung phát ghi âm/video phỏng vấn nhân chứng thật (60–90 giây) với biểu đồ sóng âm tĩnh/động tối giản bằng SVG, nút Play/Pause, thanh tiến độ và bản chép lời phỏng vấn đầy đủ ngay bên dưới.
  - Khi bấm phát lời nhân chứng, `audioManager` tự động hạ nhạc nền xuống `15%` và tạm dừng giọng đọc thuyết minh.
- **Xác thực nguồn (`CitationDrawer.tsx`):** Cuối mỗi hồ sơ có nút gập/mở `Nguồn tư liệu & Đối chiếu lịch sử` liệt kê mã lưu trữ, đơn vị công bố và ghi chú xác thực.

### 7.4. Chương 2 — 500 ngày đêm gọi tên người trở về (`Chapter2Section.tsx`)
Chia thành 3 phân khu nối tiếp nhau trên nền `--bg-charcoal`:

1. **Nhịp 2.1 — Khoảng trống trên những tấm bia (`StarfieldDataCanvas.tsx`):**
   - Canvas 2D toàn màn hình (`position: sticky; top: 0; height: 100svh`) vẽ khoảng `1.200` hạt sáng siêu nhỏ chạy mượt `60fps` (không dùng WebGL nặng cho phần này).
   - 4 khối văn bản `DataBeat` cuộn qua bên trên Canvas (căn trái, nền tối mờ nhẹ đảm bảo dễ đọc).
   - Mỗi khi cuộn sang một `DataBeat`, tập hợp hạt sáng nội suy mượt (`lerp`) sang hình thái mới:
     - `scattered`: Các đốm sáng phân tán tĩnh lặng.
     - `unidentified-gap`: Tách rõ hai vùng — vùng sáng vàng đồng (đã xác định danh tính) và vùng xám mờ còn khuyết (những phần mộ chưa có tên).
     - `converging-grid`: Sắp xếp thành lưới tọa độ dữ liệu (tượng trưng cho Ngân hàng gen và Cơ sở dữ liệu quốc gia về dân cư/liệt sĩ).
     - `reunited-constellation`: Các đường nối mảnh màu `--accent-brass` kết nối từng cặp điểm sáng (biểu trưng cho giây phút khớp mẫu ADN đưa liệt sĩ trở về).
2. **Nhịp 2.2 — Khi công nghệ mang trái tim người (`DnaProcessScrolly.tsx`):**
   - Bố cục 2 cột: bên trái là sơ đồ vector SVG tối giản mô phỏng 4 bước (1. Thu nhận mẫu sinh phẩm thân nhân → 2. Giải trình tự & lưu trữ Ngân hàng gen → 3. Đối sánh dữ liệu sinh tin học → 4. Xác định danh tính & báo tin gia đình); bên phải là 4 đoạn tường thuật ghép song song *góc nhìn kỹ thuật* (font Mono) và *góc nhìn nhân văn* (font Serif).
   - Đường nét SVG tự vẽ dần (`stroke-dashoffset`) đồng bộ theo vị trí cuộn qua GSAP `ScrollTrigger`.
3. **Nhịp 2.3 — Trả lại ánh sáng cho khuôn mặt (`RestorationSlider.tsx`):**
   - Trình bày danh sách 02–03 cặp ảnh phục chế (`RestorationPair`), có nút chuyển giữa các ảnh.
   - **Thanh trượt đối chiếu Trước – Sau:** Đường kẻ dọc mảnh `1px` màu `--accent-brass` kèm tay nắm kéo ngang hỗ trợ đầy đủ chuột (`pointerdown/move`), cảm ứng (`touch`) và bàn phím (`ArrowLeft / ArrowRight`, thuộc tính `role="slider"`, `aria-valuenow`).
   - Nhãn góc trên: `ẢNH GỐC TƯ LIỆU` (trái) và `SAU PHỤC CHẾ VẬT LÝ` (phải).
   - Bên dưới hiển thị **Nhật ký kỹ thuật phục chế** (danh sách thao tác cụ thể) và một hộp viền mảnh ghi rõ **Tuyên bố đạo đức phục chế**: chỉ xử lý hư hại vật lý (vết rách, ố vàng, mất nét do thời gian), tuyệt đối không thay đổi đường nét nhân dạng gốc.

### 7.5. Chương 3 — Ánh đèn không tắt (`Chapter3Section.tsx`)

1. **Phần 3.1 — Phóng sự ảnh "Những bàn tay tiếp nối" (`EditorialPhotoStrip.tsx`):**
   - Chuyển sang nền `--bg-paper-elevated`.
   - Hiển thị 5–6 khung ảnh phóng sự hoạt động Đền ơn đáp nghĩa theo bố cục tạp chí bất đối xứng (nhịp 1 ảnh lớn + 2 ảnh nhỏ, xen kẽ hộp trích dẫn cảm nghĩ mộc mạc của học viên T07).
   - Bấm vào ảnh mở Lightbox tối giản xem kích thước lớn kèm đầy đủ chú thích thời gian, địa điểm.

2. **Phần 3.2 — Không gian 3D "Bức tường Ký ức" (`Memorial3DCanvas.tsx` + `Memorial2DFallback.tsx`):**
   - Chiều cao tối thiểu `92svh`, nền `--bg-charcoal`.
   - **Đặc tả cảnh 3D (Three.js thuần):**
     - Hình học cực nhẹ (< 15.000 tam giác tổng cộng) để chạy mượt cả trên GPU tích hợp (Intel UHD).
     - Không gian: Một vòng cung gồm 7–9 tấm bia kính mờ / đá tối dựng thẳng (plane/box mỏng có viền ánh sáng đồng mảnh) phản chiếu xuống mặt phẳng nước tĩnh phía dưới.
     - Trên mặt nước/bệ đá rải các điểm sáng ngọn nến ấm (dùng `InstancedMesh` hoặc `Points` với custom fragment shader tạo hiệu ứng ánh nến lung linh rất dịu, không gây chói).
     - **Điều khiển trực quan (Không dùng WASD):**
       - Rê chuột ngang/dọc tạo chuyển động camera parallax chậm rãi và mềm mại (damping).
       - Kéo ngang (drag) hoặc bấm hai nút `< Trái / Phải >` để lia góc nhìn dọc theo vòng cung bia tưởng niệm.
       - Raycasting khi bấm vào một tấm bia: camera lướt nhẹ lại gần và mở `PlaqueDetailModal.tsx` hiển thị trích yếu về tấm gương đó (có nút nhảy lại xem đầy đủ ở Chương 1 nếu liên kết).
     - **Giám sát FPS & Fallback tự động (`webglCapabilities.ts`):**
       - Trước khi mount `Memorial3DCanvas`, kiểm tra hỗ trợ WebGL và `prefers-reduced-motion`.
       - Trong 3 giây đầu sau khi mount, đo trung bình khung hình; nếu WebGL lỗi context hoặc FPS < 24 kéo dài > 2 giây, tự động chuyển sang `Memorial2DFallback.tsx` (hành lang bia tưởng niệm 2D Parallax + mặt nước phản chiếu bằng CSS/Canvas 2D) một cách mượt mà, kèm nút nhỏ cho phép người dùng chủ động chuyển qua lại `Chế độ 3D / Chế độ nhẹ 2D`.
   - **Nghi thức "Thắp nến tri ân & Lưu bút" (`CandleTributePanel.tsx`):**
     - Thanh nổi tối giản ở chân không gian 3D hiển thị:
       - Bộ đếm số ngọn nến đã thắp (font Mono, `tabular-nums`, VD: `1.284 NGỌN NẾN ĐÃ ĐƯỢC THẮP`).
       - Nút `THẮP MỘT NGỌN NẾN`: Khi bấm, phát âm thanh micro-foley rất khẽ, sinh thêm 1 ngọn nến mới sáng dần lên ở vị trí trung tâm phía trước mặt nước trong cảnh 3D (hoặc 2D), tăng bộ đếm, và mở khung viết lưu bút (không bắt buộc — người xem có thể chỉ thắp nến).
       - Nút `XEM & GỬI LƯU BÚT`: Mở bảng bên hiển thị danh sách lời tri ân đã duyệt và form nhập gồm:
         - Họ và tên (tối đa 60 ký tự, bắt buộc)
         - Đơn vị / Địa phương (tối đa 80 ký tự, không bắt buộc)
         - Lời tri ân (tối đa 280 ký tự, hiển thị bộ đếm ký tự trực tiếp, bắt buộc)
     - **Kiểm duyệt & Chống spam (`tributeFilter.ts`):**
       - Chuẩn hóa chuỗi tiếng Việt (lowercase, bỏ ký tự lách luật như khoảng trắng chèn giữa chữ, ký tự lặp).
       - Kiểm tra đối chiếu với danh sách từ khóa phản cảm, xúc phạm, nhạy cảm chính trị; từ chối gửi kèm thông báo lịch sự nếu vi phạm.
       - Chặn gửi liên tiếp dưới 30 giây (cooldown bằng `localStorage`).
       - Ở Online Mode: mặc định gửi với `status: 'pending'` (hoặc hiển thị ngay ở phiên cục bộ của người gửi với nhãn `Đang chờ Ban Biên tập duyệt hiển thị công khai`). Ở Offline Mode: lưu thẳng vào `localStorage` để giám khảo trải nghiệm trọn vẹn luồng thêm mới.

### 7.6. Phần kết, Hồ sơ xuất xứ & Xuất bản In PDF (`EpilogueSection.tsx` + `PrintBookLayout.tsx`)
- Đoạn kết văn học về lời hứa của thế hệ trẻ Học viện Kỹ thuật và Công nghệ an ninh.
- Bảng **Danh mục nguồn tư liệu tham khảo** (render tự động từ mảng `ArchivalSource[]`, đảm bảo tính khoa học và chuẩn mực trích dẫn).
- Bảng **Nhóm tác giả & Phân công chuyên môn** (hỗ trợ cấu hình tối đa 05 thành viên).
- Nút **`XUẤT BẢN KÝ SỰ PDF / IN ẤN`**: Gọi `window.print()`. File `src/styles/print.css` tự động ẩn toàn bộ giao diện tương tác web (3D, thanh điều khiển, slider), thay vào đó hiển thị `PrintBookLayout.tsx` được dàn trang như một tập sách khổ A4 nền trắng chữ đen hoàn hảo (trang bìa, mục lục, toàn văn ký sự 3 chương, bảng chú thích ảnh, danh mục nguồn tài liệu và khoảng trống dành cho mã QR truy cập web).

---

## 8. ĐẶC TẢ HỆ THỐNG ÂM THANH (`src/engine/audioManager.ts`)

Sử dụng `Howler.js` với kiến trúc Singleton 3 kênh độc lập:
1. **Kênh `ambient`:** Nhạc nền theo từng chương (`prologue`, `ch1`, `ch2`, `ch3`). Khi người xem cuộn sang chương mới, thực hiện crossfade `1800ms` (fade out track cũ, fade in track mới ở mức âm lượng tối đa `0.35`).
2. **Kênh `voice`:** Lời bình ký sự hoặc phỏng vấn nhân chứng. Ngay khi kênh `voice` phát, tự động hạ kênh `ambient` xuống `0.10` trong `400ms` (audio ducking); khi `voice` dừng hoặc kết thúc, nâng `ambient` trở lại `0.35` trong `800ms`.
3. **Kênh `foley`:** Các âm thanh tương tác cực ngắn (lật trang giấy, gạt mốc dữ liệu, bật ngọn nến), âm lượng tối đa `0.25`, không bao giờ chồng chéo quá 1 âm cùng lúc.
4. **Xử lý thiếu file âm thanh lúc phát triển:** Nếu file `.mp3` trong `/public/assets/audio/` chưa được bổ sung, `audioManager` phải bắt lỗi im lặng (không crash ứng dụng, không bắn lỗi uncaught promise) và tự động kích hoạt thanh phụ đề đồng bộ chữ để mọi trải nghiệm đọc vẫn hoạt động 100%.

---

## 9. ĐÓNG GÓI OFFLINE USB 1-CLICK (CHỐNG LỖI CORS `file://`)

**Lưu ý kỹ thuật cực kỳ quan trọng:** Không thể mở trực tiếp `dist/index.html` bằng giao thức `file://` vì trình duyệt sẽ chặn ES Modules, Fetch và WebGL Textures do chính sách CORS.

Lập trình viên phải viết script `scripts/package-offline.mjs` (chạy bằng lệnh `npm run build:offline`) để tạo thư mục `dist-offline/` hoàn chỉnh sao chép thẳng vào USB dự thi gồm:
1. Thư mục `app/` chứa toàn bộ bản build tĩnh Vite (`vite build --mode offline`).
2. File `Chay_Tac_Pham.bat` (dành cho Windows 10/11 — môi trường máy chấm thi phổ biến):
   - Sử dụng trực tiếp **Windows PowerShell tích hợp sẵn** (`System.Net.HttpListener`) chạy một HTTP static server cục bộ cực nhẹ trên cổng trống (`http://localhost:8727`, tự tăng cổng nếu bị chiếm), map đầy đủ MIME types (`.html`, `.js`, `.css`, `.svg`, `.webp`, `.png`, `.jpg`, `.woff2`, `.mp3`, `.ogg`, `.json`).
   - Tự động mở trình duyệt mặc định trỏ thẳng tới `http://localhost:8727/`.
   - **Không yêu cầu cài Node.js, Python hay quyền Administrator.**
3. File `Chay_Tac_Pham.sh` (dành cho macOS/Linux, dùng `python3 -m http.server` làm mặc định).
4. File `HUONG_DAN_MO_USB.txt` hướng dẫn 3 bước ngắn gọn bằng tiếng Việt cho Ban Giám khảo.

---

## 10. KẾ HOẠCH TRIỂN KHAI TỪNG BƯỚC CHO LẬP TRÌNH VIÊN

Thực hiện tuần tự theo 6 pha dưới đây; sau mỗi pha phải chạy `npm run typecheck` và kiểm tra trực tiếp trên trình duyệt trước khi chuyển pha:

- **Pha 1 — Khởi tạo & Hệ thống Thiết kế:** Khởi tạo Vite + React + TypeScript + Tailwind + các gói `@fontsource/*` (bundle cục bộ tiếng Việt). Thiết lập `tokens.css`, `typography.css`, `global.css`, `types/content.ts` và component `ArchivalPlate.tsx` (tự sinh khung ảnh giữ chỗ SVG phong cách bảo tàng khi chưa có ảnh thật).
- **Pha 2 — Lớp Dữ liệu & Động cơ cốt lõi:** Viết đầy đủ các file dữ liệu mẫu có cấu trúc trong `src/content/` (giữ nguyên đánh dấu `[CẦN BỔ SUNG TƯ LIỆU XÁC THỰC]` ở nơi cần dữ liệu lịch sử thật, nhưng văn phong khung dẫn phải trang trọng, giàu cảm xúc). Cài đặt `audioManager.ts`, `scrollController.ts`, `tributeFilter.ts`, `tributeRepository.ts` và bộ khung `TopControlBar` + `ChapterDrawer` + `SubtitleBar`.
- **Pha 3 — Mở đầu & Chương 1:** Hoàn thiện `PrologueSection` và `Chapter1Section` với cột ký sự đồng bộ `DocumentInspector` (zoom kính lúp, tab bản chép lại, hotspots), `WitnessAudioCard` và `CitationDrawer`.
- **Pha 4 — Chương 2:** Hoàn thiện `StarfieldDataCanvas` (60fps Canvas 2D chuyển hình thái theo cuộn), `DnaProcessScrolly` (SVG 4 bước vẽ theo cuộn) và `RestorationSlider` (hỗ trợ chuột, cảm ứng, bàn phím + nhật ký kỹ thuật & tuyên bố đạo đức).
- **Pha 5 — Chương 3 & Không gian 3D:** Hoàn thiện `EditorialPhotoStrip`, cảnh `Memorial3DCanvas` bằng Three.js (vòng cung bia, phản chiếu mặt nước, ánh nến Instanced/Shader, raycast bấm mở modal), `Memorial2DFallback` với cơ chế phát hiện WebGL/FPS tự động, và `CandleTributePanel` (thắp nến + lưu bút có bộ lọc kiểm duyệt).
- **Pha 6 — Phần kết, Chế độ In PDF & Đóng gói Offline USB:** Hoàn thiện `EpilogueSection`, `PrintBookLayout` + `print.css`, viết `scripts/package-offline.mjs` + `Chay_Tac_Pham.bat`, chạy unit test (`vitest`) cho `tributeFilter` và `tributeRepository`, chạy `npm run build:offline` và kiểm chứng mở thử hoàn toàn trong trạng thái ngắt Internet.

---

## 11. TIÊU CHÍ NGHIỆM THU (DEFINITION OF DONE)

Dự án chỉ được coi là hoàn thành khi đạt toàn bộ các tiêu chí sau:
- [ ] Không có lỗi TypeScript (`tsc --noEmit` = 0 lỗi), không có warning/error đỏ trong DevTools Console.
- [ ] Ngắt hoàn toàn mạng Internet, chạy `Chay_Tac_Pham.bat` trong `dist-offline/` trên trình duyệt ẩn danh: 0 request ra ngoài mạng (tab Network 100% từ `localhost`), font tiếng Việt hiển thị sắc nét không lỗi dấu, tất cả ảnh placeholder/thật và tính năng hoạt động trơn tru.
- [ ] Toàn bộ giao diện tuân thủ tuyệt đối phong cách Archival Editorial: 0 emoji, 0 gradient tím-xanh, 0 góc bo tròn thương mại, độ tương phản chữ đạt chuẩn dễ đọc trên cả nền giấy và nền than chì.
- [ ] Thanh trượt phục chế ảnh Chương 2 kéo mượt bằng chuột, cảm ứng và phím mũi tên.
- [ ] Cảnh 3D Chương 3 giải phóng sạch bộ nhớ WebGL khi unmount (không rò rỉ memory); khi giả lập tắt WebGL hoặc giảm FPS, hệ thống tự chuyển sang bản 2D Fallback mà vẫn thắp nến và gửi lưu bút được bình thường.
- [ ] Bộ lọc lưu bút chặn thành công các chuỗi từ khóa cấm kể cả khi viết hoa/thường hoặc chèn ký tự khoảng trắng, đồng thời lưu bền vững vào `localStorage` ở chế độ offline.
- [ ] Bấm nút "Xuất bản ký sự PDF / In ấn" mở hộp thoại in với bố cục sách A4 sạch sẽ, không dính nút bấm web hay khung 3D bị vỡ.
- [ ] Toàn bộ văn bản, hồ sơ, ảnh và âm thanh đều có thể thay thế hoàn toàn bằng dữ liệu lịch sử thật chỉ bằng việc chỉnh sửa thư mục `src/content/` và `public/assets/` mà không phải sửa bất kỳ file component nào.