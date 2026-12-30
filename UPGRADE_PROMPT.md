# UPGRADE_PROMPT.md — NÂNG CẤP TRẢI NGHIỆM TƯƠNG TÁC & HỆ THỐNG TRÍCH DẪN MINH BẠCH

> **Hướng dẫn dành cho Lập trình viên / Coding Agent:**
> Tài liệu này nâng cấp trực tiếp trên mã nguồn hiện có của dự án **"Những Dòng Tên Không Khuất"** nhằm xóa bỏ hoàn toàn cảm giác "đọc file PDF kéo dài", biến tác phẩm thành một **triển lãm lưu trữ tương tác đúng nghĩa**, đồng thời áp đặt cơ chế **chống bịa đặt dữ liệu và trích dẫn nguồn bắt buộc** cho toàn bộ nội dung khai thác từ Internet.
>
> **NGUYÊN TẮC BẮT BUỘC:**
> 1. Không phá vỡ kiến trúc hiện có trong `PROMPT.md`, giữ nguyên khả năng xuất bản Offline USB (`npm run build:offline`), chế độ in sách PDF (`@media print`) và hệ màu lưu trữ (`tokens.css`).
> 2. Giữ nghiêm chuẩn thẩm mỹ Archival Editorial: **0 emoji**, **0 gradient tím-xanh**, **0 neon**, **0 góc bo tròn lớn** (`border-radius` tối đa `2px`), chỉ dùng đường kẻ mảnh `1px` và icon đơn sắc `strokeWidth={1.25}`.
> 3. **Tuyệt đối không tự bịa số liệu, tên nhân vật, lời thoại, ngày tháng hay URL.** Mọi nội dung chưa có nguồn kiểm chứng phải để ở trạng thái `verificationStatus: 'pending'` và hiển thị nhãn minh bạch thay vì tự chế dữ liệu.

---

## 0. SỬA LỖI TỒN ĐỌNG TỪ BẢN DỰNG HIỆN TẠI (FIX FIRST)

Trước khi thêm tính năng mới, sửa dứt điểm 2 lỗi giao diện tại `ArchivalPlate.tsx` và `DocumentInspector.tsx`:
1. **Lỗi tràn thẻ viền đỏ góc phải:** Thẻ nhãn/badge viền đỏ bên trong khung `ArchivalPlate` đang đặt vị trí tuyệt đối vượt ra ngoài ranh giới khung chứa khiến chữ bị cắt cụt (chỉ lộ chữ `T`). Bọc khung chứa với `overflow-hidden relative`, giới hạn độ rộng nhãn (`max-w-[calc(100%-24px)] truncate`) hoặc chuyển toàn bộ metadata nhãn (mã lưu trữ, ngày tháng) xuống thanh chân ảnh cố định (caption bar) dưới viền ảnh để không bao giờ đè lên ảnh hay tràn khung.
2. **Hiển thị ảnh chân dung thật chuẩn tỷ lệ:** Khi `imageUrl` có giá trị, render ảnh bằng `object-contain` trên nền giấy `--bg-paper-elevated` (không dùng `object-cover` tránh cắt mất đỉnh đầu/khuôn mặt ảnh chân dung lịch sử) và tự động kết nối `imageUrl` đó với chế độ soi tư liệu.

---

## 1. HỆ THỐNG TRÍCH DẪN & CHỐNG BỊA ĐẶT (STRICT PROVENANCE ENGINE)

Vì toàn bộ dữ liệu lấy từ nguồn công khai trên mạng, mọi thông tin hiển thị phải đi kèm nguồn gốc rõ ràng ngay tại vị trí đọc.

### 1.1. Mở rộng Schema (`src/types/content.ts`)
Cập nhật interface `ArchivalSource` và gắn bắt buộc `verificationStatus` cho các khối dữ liệu sự kiện/số liệu:

```typescript
export type VerificationStatus = 'verified' | 'pending' | 'symbolic';

export interface ArchivalSource {
  id: string;
  archiveCode: string;            // VD: "TL-CAND-01"
  title: string;                  // Tiêu đề chính xác của bài báo / văn bản / hồ sơ
  authorOrAgency: string;         // Cơ quan ban hành hoặc tác giả bài báo/ảnh
  publisher: string;              // VD: "Cổng TTĐT Bộ Công an (bocongan.gov.vn)"
  publishedDate: string;          // VD: "02/08/2022" hoặc "[CHƯA XÁC MINH]"
  url?: string;                   // URL bài viết gốc (chỉ điền URL thật đã truy cập, cấm bịa)
  accessedDate?: string;          // Ngày nhóm biên tập truy cập kiểm chứng
  verificationStatus: VerificationStatus;
  verificationNote: string;
}

export interface InlineCitationRef {
  sourceId: string;
  quoteOrFactChecked: string;     // Tóm tắt dữ kiện được đối chiếu từ nguồn này
}
```

### 1.2. Component trích dẫn nội tuyến (`src/components/shared/InlineCitationBadge.tsx`)
- Hiển thị ngay cuối đoạn văn, số liệu hoặc chú thích ảnh dưới dạng thẻ nhỏ gọn font Monospace: `[TL-LS-01]`.
- Khi di chuột hoặc bấm vào thẻ, mở Popover viền mảnh `1px` hiển thị:
  - Trạng thái kiểm chứng (`ĐÃ ĐỐI CHIẾU NGUỒN` màu `--accent-brass` hoặc `CHỜ BỔ SUNG NGUỒN XÁC THỰC` màu `--accent-vermilion`).
  - Tên bài viết/tài liệu, Cơ quan công bố, Ngày đăng, Đường dẫn nguồn (hiển thị dạng văn bản sao chép được kèm nút mở tab mới khi đang online).
- **Chế độ hiển thị khi thiếu dữ liệu (`pending`):** Tuyệt đối không giấu lỗi bằng cách điền số giả. Các ô số liệu hoặc ảnh ở trạng thái `pending` hiển thị khung gạch chéo mảnh tinh tế ghi rõ `[CHƯA CÓ DỮ LIỆU XÁC THỰC — KHÔNG TỰ BỊA]` kèm gợi ý từ khóa tra cứu chính thống.

### 1.3. Script kiểm tra tự động trước khi nộp bài (`scripts/audit-content.mjs`)
Thêm lệnh `"audit:content": "node scripts/audit-content.mjs"` vào `package.json`.
Script này đọc toàn bộ file trong `src/content/` và in ra báo cáo rõ ràng trên terminal:
- Tổng số nguồn `ArchivalSource` đã `verified` vs còn `pending`.
- Danh sách chính xác các chuỗi còn chứa `[TRA CỨU`, `[ĐIỀN`, `[CẬP NHẬT`, `[BỔ SUNG`.
- Danh sách các `imageUrl` đang là `undefined` hoặc trỏ tới file không tồn tại trong `public/assets/`.
- Cảnh báo nếu phát hiện bất kỳ đường dẫn ngoài `http://` hoặc `https://` nào nằm trong `imageUrl` hoặc `audioUrl` (vi phạm quy tắc Offline USB).

---

## 2. NÂNG CẤP 1 (CHƯƠNG 1) — BÀN LƯU TRỮ KHÔNG GIAN

Phá vỡ cảm giác "cuộn cột dọc như PDF" bằng 3 tương tác có tính khả thi 100% không cần thêm tư liệu mới:

### 2.1. Bản đồ 3 Tọa độ Lịch sử (`src/components/chapter1/ArchivalMapSelector.tsx`)
- Đặt ngay đầu Chương 1, chiều cao khoảng `460px` trên nền `--bg-paper-elevated`, viền mảnh `1px`.
- Vẽ bản đồ Việt Nam tối giản bằng **SVG cục bộ (inline vector đường nét mảnh đơn sắc)** — bao gồm đầy đủ đất liền, quần đảo Hoàng Sa và Trường Sa, không gọi Google Maps hay Mapbox để chạy 100% Offline.
- Đánh dấu 03 tọa độ lịch sử bằng tâm ngắm mảnh màu `--accent-vermilion`:
  1. **Đại Từ, Thái Nguyên** (`21°38'B — 105°38'Đ`) — Hồ sơ 03 (Khởi nguồn 27/7/1947).
  2. **Cầu Giấy, Hà Nội** (`21°02'B — 105°48'Đ`) — Hồ sơ 02 (Mặt trận thời bình 01/08/2022).
  3. **Đất Đỏ / Côn Đảo** (`08°41'B — 106°36'Đ`) — Hồ sơ 01 (Kháng chiến chống Pháp 1948–1952).
- **Tương tác:**
  - Rê chuột vào từng tọa độ hiện đường dẫn mảnh + thẻ tóm tắt tên hồ sơ và niên đại.
  - Bấm vào tọa độ nào, bản đồ phóng mượt (CSS/GSAP SVG viewBox zoom nhẹ `1.35x` vào vùng tọa độ đó) và cuộn/mở thẳng tới đúng Hồ sơ nhân vật tương ứng bên dưới.
  - Cho phép chuyển nhanh giữa 3 hồ sơ qua thanh tab hồ sơ dạng thẻ kẹp giấy (Archival Folder Tabs) ở đỉnh Chương 1, bên cạnh việc cuộn liền mạch truyền thống.

### 2.2. Lật mặt sau Hiện vật 3D (`ArtifactFlipCard.tsx` bên trong `DocumentInspector.tsx`)
Biến khung hiện vật tĩnh thành một tấm thẻ tư liệu có hai mặt thực sự:
- Sử dụng CSS 3D chuẩn (`perspective: 1200px`, `transform-style: preserve-3d`, `backface-visibility: hidden`, thời lượng chuyển `650ms cubic-bezier(0.22, 1, 0.36, 1)`).
- **Mặt trước (Front):** Ảnh tư liệu (hoặc `ArchivalPlate`) + đường viền khung ảnh bảo tàng.
- **Mặt sau (Back — nền giấy hồ sơ kẻ ô mờ như mặt sau ảnh lưu trữ cũ):**
  - Dấu mộc lưu trữ đơn sắc (`MÃ HỒ SƠ`, `NIÊN ĐẠI`, `ĐỊA DANH`).
  - Toàn văn **Bản chép lại (Transcript)** nếu là thư tay/quyết định/tư liệu chữ.
  - Khối **Trích dẫn nguồn gốc bắt buộc** (hiển thị đầy đủ tác giả, đơn vị công bố, ngày đăng, URL đối chiếu từ `ArchivalSource`).
- Nút thao tác rõ ràng ở chân khung: `Lật mặt sau xem nguồn & ghi chú` (hỗ trợ cả click chuột lẫn phím `F` khi đang focus khung hiện vật).

### 2.3. Soi tư liệu bằng Ánh đèn bàn lưu trữ (`ArchivalSpotlight.tsx`)
Thay thế hoàn toàn ô kính lúp vuông thô cứng bằng hiệu ứng **Đèn bàn lưu trữ (Desk Lamp Spotlight)** tinh tế:
- Khi người dùng bật nút `Đèn soi tư liệu`, khung hiện vật dịu tối nhẹ xung quanh (`rgba(20, 20, 19, 0.58)`), đồng thời tạo một quầng sáng tròn mềm bán kính `130px` di chuyển bám sát con trỏ chuột (hoặc ngón tay trên mobile) với tông ánh đèn dây tóc ấm nhẹ.
- Bên trong tâm quầng sáng, ảnh được phóng đại mượt `1.65x` (không vỡ hình nhờ giới hạn tỷ lệ an toàn) giúp người xem tập trung soi từng nét chữ, chi tiết sắc phục hay góc ảnh tư liệu cũ. Tắt bằng nút bấm hoặc phím `Esc`.

---

## 3. NÂNG CẤP 2 (CHƯƠNG 2) — TỰ TAY ĐỐI SÁNH ADN & PHÒNG TỐI PHỤC CHẾ

### 3.1. Trải nghiệm tương tác "Đối sánh ADN — Gọi tên" (`src/components/chapter2/DnaAlignmentLab.tsx`)
Đặt ngay sau phần `DnaProcessScrolly.tsx` (hoặc tích hợp làm đỉnh điểm của Bước 3–4 trong `DnaProcessScrolly`):
- **Tuyên bố minh bạch chống bịa đặt (bắt buộc hiển thị rõ trên giao diện):**
  Gắn nhãn góc trên bằng font Monospace: `MÔ PHỎNG TƯƠNG TÁC QUY TRÌNH ĐỐI SÁNH ADN — MINH HỌA KỸ THUẬT` (trừ khi nhóm biên tập nạp 01 trường hợp thật có `verificationStatus: 'verified'` và nguồn báo chí rõ ràng vào cấu hình `verifiedReunionCase`).
- **Cơ chế tương tác (10 giây tạo điểm nhấn cảm xúc):**
  - Giao diện Canvas 2D / SVG sắc nét trên nền `--bg-charcoal`, chia 2 dải tín hiệu sinh học nằm ngang:
    - *Dải trên (cố định):* `MẪU HÀI CỐT LIỆT SĨ (ĐÃ PHÂN HỦY MỘT PHẦN QUA THỜI GIAN)` — hiển thị 12 vạch locus sinh học với độ mờ/đứt gãy ở một số điểm.
    - *Dải dưới (người xem điều khiển):* `MẪU NGÂN HÀNG GEN THÂN NHÂN` — hiển thị 12 vạch đối ứng màu `--accent-brass`.
  - Người xem kéo thanh trượt chính xác (hoặc nhấn giữ phím `← / →`) để dịch chuyển dải dưới cho tới khi các vạch chỉ thị thẳng hàng.
  - **Phản hồi thời gian thực:**
    - Thanh đo `ĐỘ TƯƠNG ĐỒNG MÔ PHỎNG` nhảy động từ `0%` lên `100%` (font Mono `tabular-nums`).
    - Khi lệch vị trí, phát âm thanh micro-foley rất nhẹ kiểu nhịp quét; khi tiến sát ngưỡng khớp (`> 92%`), dải dưới có lực hút nhẹ (magnetic snap) giúp người xem lớn tuổi/giám khảo dễ căn trúng mà không bị bực bội.
  - **Khoảnh khắc khóa khớp (`LOCKED` khi đạt `>= 98%`):**
    - Toàn bộ nhiễu dừng hẳn; các đường nối dọc màu vàng đồng sáng lên nối liền hai dải tín hiệu.
    - Phát một nốt âm thanh trầm ấm (`foley: match-chime`).
    - Dòng chữ mã lưu trữ `MÃ MẪU: CHƯA XÁC ĐỊNH THÔNG TIN` biến đổi mượt (character-by-character decode transition trong `900ms`) thành:
      - Nếu có `verifiedReunionCase` đã xác thực từ báo chí: hiển thị tên liệt sĩ, quê quán, năm xác định danh tính kèm thẻ `[TL-...]` trích dẫn bài báo gốc.
      - Nếu chưa có (mặc định `symbolic`): hiển thị dòng chữ trang trọng *"TỪ MÃ SỐ LƯU TRỮ → TRẢ LẠI HỌ TÊN, QUÊ QUÁN VÀ NGÀY TRỞ VỀ CHO MỘT CON NGƯỜI"* kèm dòng phụ thích rõ ràng đây là mô phỏng quy trình khoa học của Chiến dịch 500 ngày đêm.
  - Có nút nhỏ `Thử lại thao tác đối sánh` để giám khảo trải nghiệm lại nếu muốn.

### 3.2. Phòng tối Phục chế 3 bước (`DarkroomRestoration.tsx` nâng cấp từ `RestorationSlider.tsx`)
Giữ thanh trượt Trước – Sau làm công cụ đối chiếu chính, đồng thời bổ sung **3 công tắc xử lý từng lớp theo thời gian thực** để chứng minh tính kỹ thuật ngay cả khi nhóm chỉ tải được 1 ảnh tư liệu cũ + 1 bản đã khử nhiễu/sửa vết xước:
- **3 công tắc tuần tự bên dưới khung ảnh:**
  1. `01. Cân bằng dải sáng & khử ố vàng` (áp lớp hiệu chỉnh màu/tương phản nhẹ trên ảnh gốc).
  2. `02. Khử nhiễu hạt & làm rõ chi tiết biên` (trộn tiến trình 55% sang ảnh phục chế `afterImageUrl` nếu có, hoặc kích hoạt bộ lọc sắc nét cục bộ có kiểm soát).
  3. `03. Đối chiếu bản phục chế hoàn thiện` (trộn 100% với `afterImageUrl` và mở khóa thanh kéo so sánh trực tiếp Trước – Sau).
- **Tính minh bạch bắt buộc:** Nếu `afterImageUrl` chưa được nạp (chỉ có ảnh gốc hoặc placeholder), công tắc bước 3 ghi rõ `Chế độ xem trước bộ lọc — chờ nạp bản phục chế hoàn thiện` và luôn hiển thị khung **Cam kết đạo đức phục chế** + **Thẻ trích dẫn nguồn ảnh gốc** ngay bên dưới.

---

## 4. NÂNG CẤP 3 (CHƯƠNG 2 → CHƯƠNG 3) — CẦU NỐI HẠT SÁNG & NGHI THỨC GIỮ 3 GIÂY

### 4.1. Cầu nối thị giác liền mạch Chương 2 sang Chương 3 (`ParticleTransitionBridge.tsx`)
Xóa bỏ đường cắt cứng giữa Chương 2 và Chương 3 mà không làm nặng máy văn phòng:
- Ở 25% cuối của phân đoạn Chương 2 (`StarfieldDataCanvas`), khi người dùng cuộn qua `beat-04` (`reunited-constellation`) và tiếp tục đi xuống Chương 3, các hạt sáng vàng đồng chuyển sang trạng thái `descending-embers`: rơi chậm xuống đáy khung hình theo trọng lực nhẹ và mờ dần vào nền `--bg-charcoal`.
- Tại phần đỉnh của `Memorial3DCanvas` (và cả `Memorial2DFallback`), một lớp hạt ánh sáng tương đồng rơi chậm từ cạnh trên xuống chạm mặt nước tĩnh, tạo ra gợn sóng nhỏ và biến thành những ngọn nến nổi trên mặt nước.
- Cả hai canvas tự động dừng vòng lặp `requestAnimationFrame` khi nằm ngoài viewport (`IntersectionObserver`) để CPU/GPU luôn mát và mượt.

### 4.2. Nghi thức "Nhấn và giữ 3 giây để thắp nến mặc niệm" (`HoldToLightCandle.tsx`)
Thay thế nút bấm click tức thì trong `CandleTributePanel.tsx` bằng một state machine tương tác có chiều sâu cảm xúc:

```typescript
type RitualState = 'IDLE' | 'HOLDING' | 'IGNITED';
```

- **Quy chuẩn vận hành (Chuột + Cảm ứng + Bàn phím):**
  - Nhãn nút ở trạng thái `IDLE`: `NHẤN GIỮ 3 GIÂY ĐỂ THẮP NẾN MẶC NIỆM` (kèm dòng hướng dẫn nhỏ: *hoặc nhấn giữ phím Space*).
  - Khi người dùng bắt đầu nhấn (`onPointerDown` hoặc giữ phím `Space`/`Enter`): chuyển sang `HOLDING`.
  - Trong suốt `3000ms` (dùng `performance.now()` trong `requestAnimationFrame` để mượt 60fps):
    - Một vòng tròn SVG nét mảnh `1.5px` màu `--accent-brass` chạy khép kín quanh nút (hoặc thanh ngang mảnh chính xác đến `0.1s` hiển thị `1.2s / 3.0s`).
    - Gửi giá trị `holdProgress` (`0.0 -> 1.0`) vào `Memorial3DCanvas` (và `Memorial2DFallback`): ánh sáng trung tâm trên mặt nước tăng cường độ dần theo `holdProgress`, một vòng sóng đồng tâm lan nhẹ trên mặt nước.
    - Nhạc nền hạ nhẹ về trạng thái tĩnh lặng sâu.
  - Nếu người dùng thả tay trước 3 giây (`onPointerUp` / `onPointerLeave` / `onPointerCancel`): tiến trình tụt mượt về `0` trong `350ms` và hiển thị nhắc nhẹ không phán xét: *Hãy giữ trọn 3 giây cho một khoảnh khắc mặc niệm*.
  - Khi đạt đủ `3000ms`: chuyển sang `IGNITED`:
    - Khởi phát âm thanh bật sáng dịu nhẹ (`foley: candle-ignite`).
    - Trong cảnh 3D (hoặc 2D Fallback), 01 ngọn nến mới bừng sáng hẳn lên ở vị trí trung tâm và từ từ trôi nhập vào dòng nến đang sáng trên mặt nước.
    - Tăng bộ đếm số ngọn nến thêm `+1` (lưu qua `TributeRepository`).
    - Sau `800ms` (để người xem ngắm trọn khoảnh khắc ngọn nến sáng lên), mới trượt nhẹ hộp viết lưu bút tri ân (tùy chọn ghi hoặc đóng lại).
  - **Hỗ trợ tiếp cận (Accessibility):** Khi người dùng bật `prefers-reduced-motion: reduce`, rút ngắn thời gian giữ xuống `1200ms` và cung cấp tùy chọn kích hoạt chuẩn cho trình đọc màn hình.

---

## 5. KẾ HOẠCH THỰC HIỆN THEO 4 BƯỚC (TRÁNH PHÁ CODE ĐANG CHẠY)

Thực hiện tuần tự từng bước, kiểm tra `npm run typecheck` và test trực quan sau mỗi bước:

- **Bước 1 — Vá lỗi hiển thị & Xây hệ thống Trích dẫn:**
  Sửa lỗi tràn khung thẻ viền đỏ trên `ArchivalPlate.tsx` / `DocumentInspector.tsx`, nâng cấp `src/types/content.ts`, tạo `InlineCitationBadge.tsx` gắn vào toàn bộ dữ liệu Chương 1–3, và viết script `scripts/audit-content.mjs` (`npm run audit:content`).
- **Bước 2 — Nâng cấp Chương 1 (Bàn Lưu Trữ Không Gian):**
  Tạo `ArchivalMapSelector.tsx` (bản đồ SVG Việt Nam offline đầy đủ quần đảo Hoàng Sa, Trường Sa + 3 tọa độ), thêm cơ chế lật 3D `ArtifactFlipCard.tsx` và hiệu ứng đèn bàn `ArchivalSpotlight.tsx`.
- **Bước 3 — Nâng cấp Chương 2 (Đối sánh ADN & Phòng tối 3 bước):**
  Tạo `DnaAlignmentLab.tsx` (với tuyên bố mô phỏng minh bạch, thanh kéo khớp 12 locus, magnetic snap và hiệu ứng chuyển mã thành chữ) và nâng cấp `DarkroomRestoration.tsx` (3 công tắc kỹ thuật + giữ nguyên thanh kéo Trước–Sau).
- **Bước 4 — Cầu nối Chương 2–3 & Nghi thức Giữ 3 giây:**
  Tạo chuyển động hạt rơi nối Chương 2 sang Chương 3, tích hợp `HoldToLightCandle.tsx` kết nối trực tiếp `holdProgress` vào cả `Memorial3DCanvas.tsx` lẫn `Memorial2DFallback.tsx`, chạy lại `npm run build:offline` và `npm run audit:content`.

---

## 6. TIÊU CHÍ NGHIỆM THU BẢN NÂNG CẤP

- [ ] Lỗi tràn khung viền đỏ trong khung tư liệu đã biến mất hoàn toàn ở mọi độ rộng màn hình (375px, 768px, 1280px, 1920px).
- [ ] Chạy `npm run audit:content` trả về bảng thống kê rõ từng mục đã xác thực (`verified`) và mục còn chờ bổ sung (`pending`), xác nhận 0 URL ảnh/âm thanh ngoại tuyến.
- [ ] Mọi dữ kiện lịch sử và ảnh trên trang đều bấm xem được Popover trích dẫn nguồn đầy đủ (`[TL-...]`).
- [ ] Chương 1 chọn được tọa độ trên bản đồ SVG (hiển thị đầy đủ Hoàng Sa, Trường Sa), lật được mặt sau hiện vật xem ghi chú & nguồn gốc, bật được ánh đèn bàn soi tư liệu.
- [ ] Chương 2 kéo khớp được thanh đối sánh ADN bằng cả chuột và phím mũi tên; không bịa đặt tên nhân vật giả; 3 công tắc phòng tối phục chế chạy mượt.
- [ ] Chương 3 nhấn giữ trọn 3 giây (chuột/cảm ứng/phím `Space`) thắp được nến với phản hồi ánh sáng – mặt nước đồng bộ trên cả chế độ 3D và chế độ dự phòng 2D.
- [ ] Bản `dist-offline/` chạy mượt hoàn toàn khi ngắt mạng Internet và vẫn xuất in PDF A4 sạch sẽ.