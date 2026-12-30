# LITERARY_ALIGN_PROMPT.md — CÂN CHỈNH TRỤC VĂN HỌC – NGHỆ THUẬT THEO KẾ HOẠCH 6494/KH-T07-P2

> **Hướng dẫn dành cho Lập trình viên / Coding Agent:**
> Đây là bản cập nhật tinh chỉnh (patch specification) áp dụng trực tiếp lên codebase đã xây dựng theo `PROMPT.md`, `UPGRADE_PROMPT.md` và `MONOGRAPH_200P_PROMPT.md`.
> **Mục tiêu:** Kéo trọng tâm tác phẩm về đúng bản chất **Cuộc thi sáng tác và quảng bá tác phẩm văn học, nghệ thuật** (Kế hoạch 6494/KH-T07-P2), lấp đầy 4 mạch nội dung còn thiếu trong văn bản gốc, phân tách minh bạch giữa *Tư liệu lịch sử xác thực* và *Sáng tác văn học gốc*, đồng thời bổ sung chế độ trình diễn hỗ trợ quay **Video clip ngắn 2–3 phút** phục vụ quảng bá mạng xã hội.
>
> **QUY TẮC CỨNG:**
> - Giữ nguyên thẩm mỹ Archival Editorial (0 emoji, 0 gradient tím-xanh, 0 neon, đường kẻ mảnh `1px`, font `Newsreader`, `Source Serif 4`, `IBM Plex Mono`, `Be Vietnam Pro`).
> - Không phá vỡ bản Offline USB (`npm run build:offline`) và hệ thống kiểm toán (`npm run audit:content`).
> - **Tách bạch hai loại nhãn nội dung bắt buộc:**
>   1. `contentNature: 'archival-fact'` → Mọi sự kiện, số liệu, ngày tháng, trích dẫn có thật; **bắt buộc có `sourceId` và không bao giờ được bịa**.
>   2. `contentNature: 'original-literary'` → Thơ, tùy bút, tản văn, truyện ngắn hư cấu lấy cảm hứng từ hiện thực do nhóm tác giả tự sáng tác; gắn nhãn trang trọng `SÁNG TÁC VĂN HỌC GỐC` (không yêu cầu nguồn báo chí, nhưng **cấm gán lời thoại hư cấu cho nhân vật lịch sử có thật**).

---

## 1. CẬP NHẬT SCHEMA (`src/types/monograph.ts`)

Bổ sung các kiểu dữ liệu văn học – nghệ thuật sau vào `src/types/monograph.ts`:

```typescript
export type ContentNature = 'archival-fact' | 'original-literary';

export interface PoemInterlude {
  id: string;
  clusterOrPartId: string;
  title: string;
  stanzas: string[][];             // Mảng khổ thơ -> mảng dòng thơ
  authorNote: string;              // VD: "Sáng tác của nhóm tác giả — Học viện T07"
  contentNature: 'original-literary';
}

export interface LiteraryEssayOrStory {
  id: string;
  genre: 'truyen-ngan' | 'tuy-but' | 'tan-van' | 'tieu-luan-van-hoa';
  genreLabel: string;              // "TRUYỆN NGẮN", "TÙY BÚT", "TẢN VĂN", "TIỂU LUẬN VĂN HÓA"
  title: string;
  epigraph?: string;               // Câu đề từ ngắn
  disclaimerNote?: string;         // Bắt buộc với truyện ngắn: ghi rõ nhân vật hư cấu lấy cảm hứng từ Chiến dịch 500 ngày đêm
  paragraphs: string[];
  authorLabel: string;
  contentNature: 'original-literary';
  linkedSourceIds?: string[];      // Nguồn tham khảo bối cảnh thực tế (nếu có)
}

export interface NationRenewalItem {
  id: string;
  theme: 'doi-moi-dat-nuoc' | 'toan-dan-cham-soc-nguoi-co-cong' | 'vung-sau-bien-gioi';
  title: string;
  location: string;
  imageUrl?: string;
  narrative: string;
  sourceId: string;
  verificationStatus: VerificationStatus;
}

export interface PromoVideoScene {
  sceneIndex: number;              // 1..6 (tổng thời lượng 120–180 giây)
  timecode: string;                // VD: "00:00 – 00:20"
  visualCue: string;               // Phân cảnh quay màn hình từ Web / 3D
  voiceoverText: string;           // Lời bình đọc
  musicMood: string;
  linkedRouteOrAnchor: string;     // VD: "#/#prologue", "#/#dna-lab", "#/#memorial-3d"
}
```

---

## 2. ĐIỀU CHỈNH CẤU TRÚC 6 PHẦN TRONG `src/content/monograph/`

Cập nhật bảng ngân sách trang `monographPageBudget` (tổng 200 trang) và cấu trúc nội dung từng file:

1. **`frontMatter.ts` (10 trang):**
   - Trong `preface` (Lời ngỏ nghệ thuật), bổ sung mạch kết nối tự nhiên với định hướng phát triển văn hóa, con người Việt Nam của Đảng (căn cứ Kế hoạch 6494/KH-T07-P2, Nghị quyết Đại hội đại biểu toàn quốc lần thứ XIV và Nghị quyết số 80-NĐ/TW ngày 07/01/2026 của Bộ Chính trị về phát triển văn hóa Việt Nam) — diễn đạt bằng văn phong mềm mại, nhân văn của người làm nghệ thuật.
2. **`part1Origins.ts` (22 trang — thay cho 24 trang cũ):**
   - Giữ khối Thư Bác Hồ đối song 2 cột (`ParallelLetterDoc[]`).
   - Thu gọn bảng `TimelineMilestone` thành khung tham chiếu ngắn (tối đa 3–4 trang), thay phần dung lượng trống bằng **03 bài Tùy bút văn học (`LiteraryEssayOrStory`, `genre: 'tuy-but'`)** viết về: (a) Ánh sáng từ bức thư mùa thu 1947; (b) Đảng, Bác Hồ và đạo lý "Uống nước nhớ nguồn" suốt tám thập kỷ; (c) Bóng dáng người chiến sĩ lực lượng vũ trang trong lòng nhân dân.
3. **`part2ProfilesExtended.ts` (64 trang — thay cho 66 trang cũ):**
   - Bổ sung mảng `clusterPoems: PoemInterlude[]` gồm **04 bài thơ ngắn tự sáng tác** (mỗi bài 3–4 khổ, giàu nhịp điệu, không sáo mòn) đặt trang trọng làm trang đệm nghệ thuật đầu mỗi chùm hồ sơ.
   - Đảm bảo Chùm 1 và Chùm 2 thể hiện rõ sự kề vai sát cánh giữa lực lượng Công an nhân dân với Quân đội và Nhân dân trong chiến tranh cách mạng.
4. **`part3CampaignDeepDive.ts` (38 trang — thay cho 36 trang cũ):**
   - Bổ sung **01 Truyện ngắn sáng tác gốc (`LiteraryEssayOrStory`, `genre: 'truyen-ngan'`)** dài ~2.500–3.000 chữ (chiếm ~10–12 trang sách in kèm tranh/ảnh minh họa tối giản) lấy cảm hứng từ câu chuyện một người mẹ già chờ tin con và tổ công tác thu nhận mẫu ADN trong Chiến dịch 500 ngày đêm.
   - **Bắt buộc:** Hiển thị rõ dòng ghi chú tác phẩm văn học dưới tiêu đề truyện ngắn (*"Truyện ngắn sáng tác lấy cảm hứng từ Chiến dịch 500 ngày đêm; tên nhân vật trong truyện là hư cấu nghệ thuật"*) để tách bạch tuyệt đối với phần tư liệu lịch sử xác thực.
   - Giữ nguyên 4 cặp ảnh phục chế đối diện 2 trang/cặp.
5. **`part4RenewalAndCommunity.ts` (26 trang — ĐỔI VỊ TRÍ & BỔ SUNG MẠCH CÒN THIẾU):**
   - Đẩy mảng **Thành tựu công cuộc đổi mới & Toàn dân chăm sóc người có công** thành **Phần IV** độc lập (`NationRenewalItem[]` + phóng sự ảnh nghệ thuật + tản văn học viên T07).
   - Thể hiện rõ 3 lớp hình ảnh: (1) Sự hy sinh hôm qua là nền móng cho đất nước đổi mới, bình yên, phát triển hôm nay; (2) Phong trào *"Toàn dân chăm sóc người có công với cách mạng"* có sự chung tay của cả cộng đồng xã hội chứ không chỉ nội bộ ngành; (3) Nghĩa tình hướng về thương binh, thân nhân liệt sĩ và cán bộ, chiến sĩ vùng sâu, vùng xa, biên giới, hải đảo.
6. **`part5CulturalShieldAnd3D.ts` (20 trang — TÁI CẤU TRÚC PHẦN IV CŨ):**
   - Chuyển đổi nội dung chống xuyên tạc từ phong cách "báo cáo kỹ thuật an ninh mạng" sang **Chùm Tiểu luận Văn hóa – Nghệ thuật (`genre: 'tieu-luan-van-hoa'`)** kết hợp Bảng Đối chứng Fact-Check cô đọng (~12 trang).
   - Tập trung phân tích và phản bác hành vi **xuyên tạc lịch sử, lợi dụng văn học – nghệ thuật để chống phá Đảng, Nhà nước**; khẳng định cách phản bác thuyết phục nhất là tạo ra các tác phẩm nghệ thuật chân thực, chạm tới trái tim người trẻ dựa trên chứng cứ gốc xác thực.
   - Kết nối trực tiếp với **Không gian 3D "Bức tường Ký ức"** và tuyển chọn lưu bút tri ân (~8 trang).
7. **`part6AppendixAndSources.ts` (20 trang — RÚT GỌN KỸ THUẬT, THÊM KỊCH BẢN VIDEO):**
   - Thu gọn phần thuyết minh kiến trúc Web/USB/Chuyển giao xuống tối đa **6 trang** (gồm sơ đồ gọn, 4 ảnh chụp UI đẹp nhất và kế hoạch tích hợp lên Cổng TTĐT Học viện + đưa tới vùng sâu, vùng xa).
   - Bổ sung **2 trang Kịch bản phân cảnh Video clip ngắn quảng bá (`PromoVideoScene[]`, thời lượng 2 phút 30 giây)** phục vụ đăng tải mạng xã hội và chiếu tại tọa đàm tháng 7/2027.
   - Dành trọn **12 trang cuối** cho **Thư mục Nguồn Tư liệu Kiểm chứng Toàn tập** và thông tin Nhóm tác giả (tối đa 05 thành viên).

---

## 3. BỔ SUNG TRÊN GIAO DIỆN WEB & SÁCH IN

### 3.1. Component hiển thị Thơ & Truyện ngắn chuẩn Ấn phẩm (`src/components/monograph/` & `src/components/vault/`)
- Tạo `PoemPageSpread.tsx`: Căn lề trái trên cột hẹp căn giữa trang (`max-width: 440px`), chữ `Newsreader` nghiêng nhẹ, khoảng cách dòng thoáng `1.95`, phía trên có đường kẻ mảnh `32px` màu `--accent-vermilion` và nhãn nhỏ `SÁNG TÁC VĂN HỌC GỐC`.
- Tạo `LiteraryStorySpread.tsx`: Dàn trang truyện ngắn/tùy bút với chữ cái hoa lớn đầu chương (Drop Cap 3 dòng màu `--accent-vermilion`), khoảng nghỉ phân đoạn bằng dấu hoa thị mảnh `* * *`, và khung chú thích thể loại sáng tác ở đầu bài.
- Trên trục Web chính `#/`:
  - Chèn **01 bài thơ ngắn mở màn** (4 dòng trích xuất) ngay điểm chuyển giữa Chương 1 → Chương 2 và 01 đoạn chuyển mạch **"Từ ký ức tới đất nước đổi mới hôm nay"** ở đầu Chương 3 để bản Web cũng thấm đẫm hơi thở văn chương và bám trọn Kế hoạch 6494.

### 3.2. Chế độ Trình diễn Quay Video Quảng bá (`?demo=video` hoặc nút trong `ChapterDrawer`)
Để nhóm dễ dàng tự quay màn hình xuất ra **Video clip ngắn 2–3 phút** chuẩn Full HD (1920x1080) phục vụ nộp kèm và đăng fanpage mà không cần dựng After Effects phức tạp:
- Thêm một chế độ gọn tên **`Chế độ Trình diễn Quay Clip (Clean Stage Mode)`** (kích hoạt bằng phím tắt `Shift + V` hoặc nút nhỏ trong `ChapterDrawer`):
  - Ẩn toàn bộ thanh điều hướng `TopControlBar`, thanh cuộn và các khung nhãn `[CHỜ BỔ SUNG]` dev mode.
  - Cung cấp 1 thanh điều khiển nhỏ ẩn ở góc dưới trái (tự mờ sau 2 giây không di chuột) cho phép bấm chuyển mượt qua 6 phân cảnh chuẩn trong `PromoVideoScene[]` (Mở đầu → Bản đồ 3 tọa độ & lật hiện vật → Hạt sáng 500 ngày đêm & khóa khớp ADN → Phòng tối phục chế ảnh → Cảnh 3D Bức tường Ký ức & thắp nến → Màn hình kết kèm tên tác phẩm & Học viện T07).
  - Nhóm chỉ cần dùng OBS Studio ghi hình màn hình 1080p60 chạy qua 6 phân cảnh, ghép giọng đọc lời bình theo `PromoVideoScene.voiceoverText` và nhạc nền là có ngay sản phẩm video truyền thông số chất lượng cao.

---

## 4. CẬP NHẬT SCRIPT KIỂM TOÁN (`scripts/audit-content.mjs`)

Cập nhật `npm run audit:content` để in thêm 2 chỉ số mới sau mỗi lần chạy:
1. **Tỷ lệ cân bằng Văn học – Tư liệu – Kỹ thuật:** Tính % số trang ước lượng của `original-literary` (mục tiêu ≥ 55–65%) so với `archival-fact` và phụ lục kỹ thuật (mục tiêu ≤ 12%), cảnh báo nếu phần kỹ thuật vượt quá 15% tổng số trang.
2. **Kiểm tra ranh giới chống bịa đặt:** Xác nhận 100% mục gắn `contentNature: 'archival-fact'` đều có `sourceId` hợp lệ trong `sourcesRegistry.ts`, và 100% truyện ngắn có điền `disclaimerNote`.

---

## 5. THỨ TỰ THỰC HIỆN (3 BƯỚC GỌN)

1. **Bước 1:** Cập nhật `src/types/monograph.ts`, sắp xếp lại 6 file trong `src/content/monograph/` theo bảng phân bổ 200 trang mới, chèn các slot sáng tác (04 bài thơ, 03 tùy bút, 01 truyện ngắn, mạch đổi mới & toàn dân chăm sóc người có công, tiểu luận văn hóa, kịch bản 6 cảnh video).
2. **Bước 2:** Tạo `PoemPageSpread.tsx`, `LiteraryStorySpread.tsx`, cập nhật `PrintBookPage.tsx`, `ArchiveVaultPage.tsx` và chèn điểm chạm văn chương + mạch Đổi mới vào trục Web `#/`.
3. **Bước 3:** Thêm `Clean Stage Mode` (`Shift + V`) hỗ trợ quay video clip ngắn, nâng cấp `scripts/audit-content.mjs`, chạy `npm run typecheck`, `npm run audit:content` và `npm run build:offline` để kiểm chứng toàn bộ.