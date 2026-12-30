# CONTENT_PROMPT.md — ĐẶC TẢ NẠP NỘI DUNG CHI TIẾT CHO "NHỮNG DÒNG TÊN KHÔNG KHUẤT"

> **Hướng dẫn dành cho Lập trình viên / Coding Agent:**
> Tài liệu này cung cấp toàn bộ nội dung văn học, dữ liệu cấu trúc và quy tắc trích dẫn nguồn để nạp vào 6 file trong thư mục `src/content/` (`siteMeta.ts`, `prologue.ts`, `chapter1Profiles.ts`, `chapter2Campaign.ts`, `chapter3Memorial.ts`, `epilogue.ts`) khớp chính xác với schema tại `src/types/content.ts` đã quy định trong `PROMPT.md`.
>
> **QUY TẮC BẤT DI BẤT DỊCH KHI NẠP NỘI DUNG:**
> 1. **Không tự bịa đặt (Zero Fabrication):** Mọi trường dữ liệu có nhãn `[TRA CỨU CHÍNH THỐNG: ...]` KHÔNG ĐƯỢC tự đoán số liệu, không tự sáng tác lời thoại gán cho nhân vật thật, không tự tạo URL giả. Giữ nguyên nhãn cảnh báo này trong bản dựng cho tới khi nhóm biên tập điền dữ liệu đã kiểm chứng từ báo chí/cổng thông tin chính thống.
> 2. **Thích ứng nguồn trực tuyến (Online-Sourced Adaptation):** Vì nhóm tác giả tổng hợp tư liệu hoàn toàn từ nguồn công khai chính thống trên Internet (không tổ chức ghi hình thực địa riêng), hãy đảm bảo `WitnessAudioCard.tsx` ở Hồ sơ 03 hoạt động linh hoạt: nếu `witnessClip.audioUrl` trống, component tự động hiển thị dưới dạng **Khung Tư liệu Báo chí / Bức thư Lịch sử nổi bật** (Archival Feature Box) kèm nguồn dẫn rõ ràng thay vì hiện trình phát lỗi.
> 3. **Văn phong chuẩn ký sự báo chí – lưu trữ:** Giữ nguyên lời văn tiếng Việt đã biên tập dưới đây (mộc mạc, tiết chế, giàu sức nặng chi tiết); không thêm câu khẩu hiệu sáo rỗng, không dùng emoji.

---

## 1. FILE `src/content/siteMeta.ts`

```ts
export const siteMeta = {
  title: 'Những Dòng Tên Không Khuất',
  subtitle: 'Từ dấu mực xưa đến ánh đèn hôm nay',
  occasion: 'Tác phẩm đa phương tiện hưởng ứng Cuộc thi sáng tác, quảng bá tác phẩm văn học, nghệ thuật kỷ niệm 80 năm Ngày Thương binh - Liệt sĩ (27/7/1947 – 27/7/2027)',
  planReference: 'Kế hoạch số 6494/KH-T07-P2 ngày 28/12/2026 của Học viện Kỹ thuật và Công nghệ an ninh (T07)',
  editionNote: 'Ấn phẩm lưu trữ số tương tác — Phiên bản biên tập trực tuyến & đóng gói độc lập',
  authors: [
    // Tối đa 05 thành viên theo Kế hoạch 6494/KH-T07-P2
    { name: '[ĐIỀN HỌ TÊN THÀNH VIÊN 1]', role: 'Trưởng nhóm — Kiến trúc kỹ thuật & Lập trình tương tác', unit: 'Học viện Kỹ thuật và Công nghệ an ninh' },
    { name: '[ĐIỀN HỌ TÊN THÀNH VIÊN 2]', role: 'Biên tập nội dung, kiểm chứng tư liệu & nguồn dẫn', unit: 'Học viện Kỹ thuật và Công nghệ an ninh' },
    // Bổ sung hoặc xóa bớt theo thực tế nhóm (1 đến 5 thành viên)
  ],
  disclaimer: 'Toàn bộ thông tin lịch sử, tên nhân vật và tư liệu trong tác phẩm đều được tổng hợp từ nguồn công bố chính thống, công khai của các cơ quan Nhà nước, Bộ Công an và báo chí cách mạng Việt Nam; không chứa thông tin thuộc phạm vi bí mật Nhà nước và ngành Công an.'
};
```

---

## 2. FILE `src/content/prologue.ts`

Nạp chính xác 5 câu dẫn văn học hiển thị tuần tự trên nền `--bg-charcoal`:

```ts
export const prologueContent = {
  eyebrow: 'KỶ NIỆM 80 NĂM NGÀY THƯƠNG BINH - LIỆT SĨ // 27.07.1947 — 27.07.2027',
  openingLines: [
    'Có những cuộc đời dừng lại ở tuổi mười chín, hai mươi.',
    'Không kịp chụp một tấm ảnh rõ mặt gửi về nhà.',
    'Không kịp ăn nốt bữa cơm tối còn đang dở.',
    'Tám mươi năm sau ngày 27 tháng 7 năm 1947, họ không chỉ là những con số nằm yên trong sử sách.',
    'Hôm nay, hãy chậm lại một nhịp để mở những tập hồ sơ ký ức.'
  ],
  title: 'Những Dòng Tên Không Khuất',
  subtitle: 'Ký sự tương tác về sự hy sinh, hành trình tìm tên người trở về và lời tiếp nối của thế hệ trẻ Công an nhân dân',
  primaryCta: 'Mở hồ sơ — Bật âm thanh',
  secondaryCta: 'Đọc bản không âm thanh (bật sẵn phụ đề)',
  readingTimeEstimate: 'Thời lượng trải nghiệm dự kiến: 12 – 15 phút'
};
```

---

## 3. FILE `src/content/chapter1Profiles.ts`

Chương 1 gồm **03 hồ sơ lịch sử** đại diện cho 3 lát cắt xuyên suốt 80 năm (Kháng chiến chống Pháp → Mặt trận thời bình → Cội nguồn Ngày Thương binh - Liệt sĩ & Những người mang vết thương trở về).

### HỒ SƠ 01 — Thời kỳ chiến tranh cách mạng (1945–1975)
- **Nhân vật:** Anh hùng Lực lượng vũ trang nhân dân, Liệt sĩ **Võ Thị Sáu**
- **Metadata:**
  - `indexLabel`: `"HỒ SƠ 01"`
  - `era`: `"1945-1975"`
  - `eraLabel`: `"Kháng chiến chống thực dân Pháp"`
  - `fullName`: `"Võ Thị Sáu"`
  - `lifespan`: `"1933 – 23/01/1952"`
  - `unit`: `"Đội Công an xung phong quận Đất Đỏ"`
  - `locationName`: `"Đất Đỏ (Bà Rịa - Vũng Tàu) — Côn Đảo"`
  - `coordinatesLabel`: `"08°41'B — 106°36'Đ"`
  - `leadExcerpt`: `"Gia nhập đội ngũ Công an xung phong khi mới ở tuổi thiếu niên, người con gái miền Đất Đỏ bước ra pháp trường Côn Đảo ở tuổi mười chín với đôi mắt mở thẳng về phía rừng dương."`
- **Toàn văn các đoạn ký sự (`paragraphs`):**
  1. *(Đoạn 1 — gắn `linkedArtifactId: "art-vts-01"`)*:
     > "Sinh năm 1933 trên vùng đất Đất Đỏ giàu truyền thống cách mạng, Võ Thị Sáu lớn lên giữa những năm tháng thực dân Pháp tái chiếm Nam Bộ. Trong ký ức nhiều thế hệ người Việt Nam, chị thường được nhắc đến như một biểu tượng bất khuất ở Côn Đảo, nhưng trước khi trở thành huyền thoại nơi đảo xa, chị là một chiến sĩ thực thụ của Đội Công an xung phong quận Đất Đỏ."
  2. *(Đoạn 2 — gắn `linkedArtifactId: "art-vts-01"`)*:
     > "Năm 1948, khi mới mười lăm tuổi, Võ Thị Sáu đã tham gia hàng ngũ Công an xung phong làm nhiệm vụ trinh sát, liên lạc và trực tiếp đánh phá tề, trừ gian tại địa bàn. Nhỏ người, nhanh nhẹn, chị len lỏi qua những vòng kiểm soát dày đặc của địch để nắm tình hình và hoàn thành nhiều nhiệm vụ nguy hiểm ngay giữa lòng vùng tạm chiếm."
  3. *(Đoạn 3 — gắn `linkedArtifactId: "art-vts-02"`)*:
     > "Đầu năm 1950, trong một chuyến công tác tại chợ Đất Đỏ, chị không may sa vào tay giặc. Kẻ thù đưa người nữ chiến sĩ trẻ tuổi đi qua hết nhà tù Đất Đỏ, nhà tù Bà Rịa đến Khám Chí Hòa rồi đày ra Côn Đảo. Đòn roi và những phiên tòa vội vã của chế độ thực dân không bẻ gãy được khí phách của cô gái chưa tròn đôi mươi."
  4. *(Đoạn 4 — `isPullQuote: true`)*:
     > "Sáng ngày 23 tháng 01 năm 1952, tại Côn Đảo, Võ Thị Sáu anh dũng hy sinh khi chưa bước qua tuổi mười chín. Trước mũi súng kẻ thù, chị từ chối bịt mắt, giữ trọn tư thế ngẩng cao đầu của một người chiến sĩ Công an nhân dân."
  5. *(Đoạn 5 — gắn `linkedArtifactId: "art-vts-02"`)*:
     > "Hơn bốn thập kỷ sau ngày chị ngã xuống, năm 1993, Đảng và Nhà nước đã truy tặng liệt sĩ Võ Thị Sáu danh hiệu cao quý Anh hùng Lực lượng vũ trang nhân dân. Câu chuyện về người nữ chiến sĩ Công an xung phong năm ấy trở thành một trong những dấu mốc đầu tiên khắc họa bản lĩnh của lực lượng Công an nhân dân ngay từ những năm tháng trứng nước của chính quyền cách mạng."
- **Hiện vật gắn kèm (`artifacts`):**
  - `art-vts-01`: `{ type: 'photo', title: 'Chân dung tư liệu Anh hùng Liệt sĩ Võ Thị Sáu', dateLabel: 'Tư liệu lưu trữ 1950–1952', aspectRatio: '3/4', imageUrl: undefined /* Thay bằng ảnh công khai từ Bảo tàng CAND / Cổng TTĐT Bộ Công an */, caption: 'Tư liệu ảnh lưu trữ về nữ chiến sĩ Đội Công an xung phong quận Đất Đỏ.', sourceId: 'src-vts-01' }`
  - `art-vts-02`: `{ type: 'keepsake', title: 'Hồ sơ lưu trữ & Địa danh Côn Đảo (23/01/1952)', dateLabel: '23/01/1952 — Truy tặng AHLLVTND năm 1993', aspectRatio: '4/3', imageUrl: undefined, caption: 'Tư liệu về nơi yên nghỉ của Anh hùng Liệt sĩ Võ Thị Sáu tại Nghĩa trang Hàng Dương, Côn Đảo.', transcript: '[TRA CỨU CHÍNH THỐNG: Bổ sung số quyết định truy tặng AHLLVTND năm 1993 và đoạn trích nguyên văn từ hồ sơ Bảo tàng CAND hoặc Khu di tích Côn Đảo]', sourceId: 'src-vts-01' }`

---

### HỒ SƠ 02 — Mặt trận thầm lặng thời bình
- **Nhân vật:** Ba liệt sĩ Cảnh sát PCCC và CNCH Công an quận Cầu Giấy, Hà Nội — **Đặng Anh Quân**, **Đỗ Đức Việt**, **Nguyễn Đình Phúc**
- **Metadata:**
  - `indexLabel`: `"HỒ SƠ 02"`
  - `era`: `"PEACETIME"`
  - `eraLabel`: `"Giữa thời bình — Mặt trận cứu nạn, cứu hộ"`
  - `fullName`: `"Đặng Anh Quân • Đỗ Đức Việt • Nguyễn Đình Phúc"`
  - `lifespan`: `"Hy sinh ngày 01/08/2022 (Sinh năm 1977, 1998, 2003)"`
  - `unit`: `"Đội Cảnh sát PCCC và CNCH, Công an quận Cầu Giấy, TP. Hà Nội"`
  - `locationName`: `"Phố Quan Hoa, quận Cầu Giấy, Hà Nội"`
  - `coordinatesLabel`: `"21°02'B — 105°48'Đ"`
  - `leadExcerpt`: `"Chiến tranh đã lùi xa nhiều thập kỷ, nhưng máu của người chiến sĩ Công an vẫn đổ giữa lòng Thủ đô để đổi lấy đường thoát thân cho tám người dân."`
- **Toàn văn các đoạn ký sự (`paragraphs`):**
  1. *(Đoạn 1 — gắn `linkedArtifactId: "art-cg-01"`)*:
     > "Người ta thường nghĩ sự hy sinh chỉ nằm ở những trang sử thời khói lửa. Nhưng chiều ngày 01 tháng 8 năm 2022, giữa một ngày hè bình thường trên phố Quan Hoa, quận Cầu Giấy, Hà Nội, ngọn lửa dữ bùng lên từ một cơ sở kinh doanh karaoke nhiều tầng đã đặt ba cán bộ, chiến sĩ Cảnh sát phòng cháy, chữa cháy và cứu nạn, cứu hộ vào ranh giới mong manh nhất của sinh tử."
  2. *(Đoạn 2 — gắn `linkedArtifactId: "art-cg-01"`)*:
     > "Họ thuộc ba thế hệ khác nhau trong cùng một đội hình: đồng chí Đặng Anh Quân sinh năm 1977 — người chỉ huy dày dạn kinh nghiệm; đồng chí Đỗ Đức Việt sinh năm 1998 — cán bộ trẻ vừa trưởng thành từ mái trường Công an; và chiến sĩ nghĩa vụ Nguyễn Đình Phúc sinh năm 2003, mới mười chín tuổi đời — đúng bằng độ tuổi của những học viên đang ngồi trên giảng đường hôm nay."
  3. *(Đoạn 3 — gắn `linkedArtifactId: "art-cg-02"`)*:
     > "Khi tiếp cận hiện trường dày đặc khói độc và nhiệt lượng khắc nghiệt, tổ công tác không dừng lại ở việc phun nước từ bên ngoài. Các anh trực tiếp tiến sâu vào bên trong, hướng dẫn và đưa tám người dân thoát ra ngoài an toàn. Phía ngoài đường phố, người dân vừa kịp thở phào; phía trong tòa nhà, các anh vẫn tiếp tục quay ngược trở lại để rà soát xem còn ai mắc kẹt hay không."
  4. *(Đoạn 4 — `isPullQuote: true`)*:
     > "Vật liệu xây dựng và kết cấu trần nhà bất ngờ đổ sập trong khoảnh khắc các anh đang ở sâu bên trong hiện trường. Đường rút bị chặn kín. Ba người lính cứu hỏa ở lại mãi mãi trong lớp khói chiều mùng 1 tháng 8."
  5. *(Đoạn 5 — gắn `linkedArtifactId: "art-cg-02"`)*:
     > "Ghi nhận tinh thần dũng cảm quên mình vì nhân dân phục vụ, Chủ tịch nước đã truy tặng ba liệt sĩ Huân chương Chiến công hạng Nhất, Thủ tướng Chính phủ cấp Bằng Tổ quốc ghi công và Bộ trưởng Bộ Công an ký quyết định truy thăng cấp bậc hàm cho từng đồng chí. Nỗi đau ấy nhắc thế hệ hôm nay một sự thật giản dị: phía sau mỗi buổi chiều bình yên của phố phường luôn có những người sẵn sàng bước ngược chiều dòng người tháo chạy."
- **Hiện vật gắn kèm (`artifacts`):**
  - `art-cg-01`: `{ type: 'photo', title: 'Tư liệu báo chí hiện trường cứu nạn ngày 01/08/2022', dateLabel: '01/08/2022 — Cầu Giấy, Hà Nội', aspectRatio: '16/9', imageUrl: undefined /* Thay bằng ảnh báo chí chính thống từ Báo CAND / TTXVN kèm tên tác giả ảnh */, caption: 'Lực lượng Cảnh sát PCCC và CNCH làm nhiệm vụ tại hiện trường vụ cháy trên phố Quan Hoa, quận Cầu Giấy.', sourceId: 'src-cg-01' }`
  - `art-cg-02`: `{ type: 'dispatch', title: 'Quyết định ghi nhận công lao & Bằng Tổ quốc ghi công', dateLabel: 'Tháng 08/2022', aspectRatio: '4/3', imageUrl: undefined, caption: 'Tư liệu công bố về việc truy tặng Huân chương Chiến công hạng Nhất, Bằng Tổ quốc ghi công và truy thăng cấp bậc hàm cho ba liệt sĩ.', transcript: '[TRA CỨU CHÍNH THỐNG: Điền chính xác cấp bậc hàm trước/sau khi truy thăng của từng đồng chí Đặng Anh Quân, Đỗ Đức Việt, Nguyễn Đình Phúc và số Quyết định của Chủ tịch nước, Thủ tướng Chính phủ từ Cổng TTĐT Bộ Công an bocongan.gov.vn]', sourceId: 'src-cg-02' }`

---

### HỒ SƠ 03 — Cội nguồn 27/7/1947 & Tấm gương Thương binh CAND (Nguồn tư liệu chính thống trực tuyến)
- **Nhân vật / Trọng tâm:** **Từ bức thư mùa thu năm 1947 đến những người mang thương tật trở về**
- **Metadata:**
  - `indexLabel`: `"HỒ SƠ 03"`
  - `era`: `"LIVING_WITNESS"`
  - `eraLabel`: `"Đạo lý 80 năm & Thương binh Công an nhân dân"`
  - `fullName`: `"Khởi nguồn 27/7/1947 & Dấu ấn người trở về"`
  - `lifespan`: `"27/07/1947 – 27/07/2027 (80 năm)"`
  - `unit`: `"Toàn lực lượng vũ trang & Công an nhân dân Việt Nam"`
  - `locationName`: `"Đại Từ, Thái Nguyên — Cả nước"`
  - `coordinatesLabel`: `"21°38'B — 105°38'Đ"`
  - `leadExcerpt`: `"Không phải tất cả sự hy sinh đều khép lại bằng một tấm bia. Có những mất mát theo người chiến sĩ suốt phần đời còn lại trong những vết thương cũ mỗi khi trở trời."`
- **Khung tư liệu nổi bật (`witnessClip` — hoạt động không cần file audio, hiển thị như Hồ sơ tư liệu báo chí/lịch sử):**
  - `durationLabel`: `"TƯ LIỆU LỊCH SỬ 27/07/1947"`
  - `audioUrl`: `undefined`
  - `recordedContext`: `"Công bố tại cuộc mít tinh đầu tiên kỷ niệm Ngày Thương binh toàn quốc tại xã Hùng Sơn, huyện Đại Từ, tỉnh Thái Nguyên ngày 27/7/1947"`
  - `transcript`: `"[TRA CỨU CHÍNH THỐNG: Sao chép nguyên văn 01 đoạn trích chính xác từ Thư Chủ tịch Hồ Chí Minh gửi Ban Thường trực của Ban Tổ chức Ngày Thương binh toàn quốc tháng 7/1947 từ Hồ Chí Minh Toàn tập hoặc Cổng TTĐT Chính phủ / Báo Nhân Dân]"`
- **Toàn văn các đoạn ký sự (`paragraphs`):**
  1. *(Đoạn 1 — gắn `linkedArtifactId: "art-277-01"`)*:
     > "Tháng 6 năm 1947, giữa những ngày đầu gian khó của cuộc kháng chiến chống thực dân Pháp, đại diện các cơ quan đoàn thể Trung ương và Quân đội đã họp tại xã Phú Minh, huyện Đại Từ, tỉnh Thái Nguyên để bàn một việc mang ý nghĩa lâu dài: chọn một ngày trong năm để toàn dân tưởng nhớ và chăm lo cho những người đã đổ máu vì độc lập dân tộc. Ngày 27 tháng 7 hằng năm ra đời từ cuộc họp giản dị ấy."
  2. *(Đoạn 2 — gắn `linkedArtifactId: "art-277-01"`)*:
     > "Chiều ngày 27 tháng 7 năm 1947, tại xã Hùng Sơn, huyện Đại Từ, tỉnh Thái Nguyên, cuộc mít tinh đầu tiên kỷ niệm Ngày Thương binh toàn quốc diễn ra trang trọng. Bức thư của Chủ tịch Hồ Chí Minh được đọc lên trước đông đảo đồng bào và chiến sĩ. Người gửi tặng một chiếc áo lụa, một tháng lương và một bữa ăn của chính mình cùng cán bộ Phủ Chủ tịch — mở đầu cho một đạo lý nhân văn bền bỉ suốt tám thập kỷ."
  3. *(Đoạn 3 — `isPullQuote: true`)*:
     > "Tám mươi năm trôi qua, bên cạnh hàng triệu liệt sĩ đã ngã xuống là biết bao thương binh, bệnh binh mang trên mình mảnh đạn và thương tật suốt đời. Với lực lượng Công an nhân dân, đó còn là những cán bộ, chiến sĩ bị thương khi truy bắt tội phạm, giữ bình yên biên giới hay lao vào vùng thiên tai, hỏa hoạn."
  4. *(Đoạn 4 — gắn `linkedArtifactId: "art-277-02"`)*:
     > "[TRA CỨU CHÍNH THỐNG — CHÈN 01 CHÂN DUNG THƯƠNG BINH CAND CỤ THỂ TỪ BÁO CAND: Chọn 01 nhân vật thương binh CAND tiêu biểu đã được Báo Công an nhân dân (cand.com.vn) hoặc Cổng TTĐT Bộ Công an (bocongan.gov.vn) đăng bài phóng sự chính thức; tóm lược đúng hoàn cảnh bị thương, tỷ lệ thương tật công bố và hành trình vượt khó tiếp tục công tác hoặc giúp ích cho cộng đồng, kèm trích dẫn bài báo nguồn.]"
- **Hiện vật gắn kèm (`artifacts`):**
  - `art-277-01`: `{ type: 'letter', title: 'Di tích lịch sử Quốc gia 27/7 (Đại Từ, Thái Nguyên)', dateLabel: '27/07/1947', aspectRatio: '4/3', imageUrl: undefined, caption: 'Địa điểm công bố bức thư của Chủ tịch Hồ Chí Minh trong ngày kỷ niệm 27/7 đầu tiên năm 1947.', sourceId: 'src-277-01' }`
  - `art-277-02`: `{ type: 'photo', title: 'Tư liệu gương thương binh Công an nhân dân', dateLabel: '[Điền năm từ bài báo nguồn]', aspectRatio: '3/4', imageUrl: undefined, caption: '[Điền chú thích ảnh và tên tác giả ảnh từ Báo CAND / Cổng TTĐT Bộ Công an]', sourceId: 'src-277-02' }`

---

## 4. FILE `src/content/chapter2Campaign.ts`

Chương 2 tập trung vào **"Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ"** (theo định hướng trực tiếp của Kế hoạch 6494/KH-T07-P2) và vai trò của khoa học – công nghệ, Ngân hàng gen (ADN), phục chế ảnh tư liệu.

### 4.1. Bốn nhịp dữ liệu (`dataBeats` điều khiển `StarfieldDataCanvas.tsx`)

```ts
export const chapter2Header = {
  indexLabel: 'CHƯƠNG 02 // DỮ LIỆU & KHOA HỌC TRI ÂN',
  title: '500 Ngày Đêm Gọi Tên Người Trở Về',
  lead: 'Khi thời gian làm phai mờ những tờ giấy báo tử và bào mòn trí nhớ của thế hệ nhân chứng cuối cùng, khoa học dữ liệu và công nghệ sinh học trở thành nhịp cầu nối những người con đã ngã xuống với gia đình.'
};

export const dataBeats = [
  {
    id: 'beat-01',
    stepNumber: '01',
    headline: 'Những khoảng lặng còn khuyết tên',
    metricValue: '[TRA CỨU SỐ LIỆU CHÍNH THỨC]',
    metricUnit: 'Hài cốt liệt sĩ còn chưa xác định được thông tin trên cả nước',
    narrative: 'Sau nhiều thập kỷ hòa bình, trên các nghĩa trang liệt sĩ khắp cả nước vẫn còn những hàng bia khắc chung một dòng chữ: "Liệt sĩ chưa xác định được thông tin". Phía sau mỗi ngôi mộ chưa có tên là một gia đình vẫn giữ nguyên một khoảng trống chờ đợi qua hai, ba thế hệ.',
    particleFormation: 'scattered',
    sourceId: 'src-500-01'
  },
  {
    id: 'beat-02',
    stepNumber: '02',
    headline: 'Cuộc chạy đua với thời gian của những người mẹ',
    metricValue: '80+',
    metricUnit: 'Độ tuổi trung bình của nhiều Mẹ liệt sĩ và thân nhân thế hệ thứ nhất còn sống',
    narrative: 'Nỗi lo lớn nhất của công tác tìm kiếm hôm nay không chỉ nằm ở địa hình rừng núi hay biến động địa chất qua nửa thế kỷ, mà nằm ở quỹ thời gian ít ỏi còn lại của những người mẹ, người chị mang mẫu gen đối sánh gần nhất với liệt sĩ.',
    particleFormation: 'unidentified-gap',
    sourceId: 'src-500-02'
  },
  {
    id: 'beat-03',
    stepNumber: '03',
    headline: 'Chiến dịch 500 ngày đêm & Ngân hàng gen liệt sĩ',
    metricValue: '[TRA CỨU SỐ LIỆU CHÍNH THỨC]',
    metricUnit: 'Mẫu ADN thân nhân liệt sĩ đã được lực lượng Công an phối hợp thu nhận',
    narrative: 'Thực hiện chủ trương của Đảng, Nhà nước và Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ, lực lượng Công an nhân dân trên toàn quốc đã phối hợp cùng các ngành rà soát dữ liệu dân cư, đến tận từng hộ gia đình thu nhận mẫu ADN thân nhân liệt sĩ để tích hợp vào Ngân hàng gen quốc gia.',
    particleFormation: 'converging-grid',
    sourceId: 'src-500-02'
  },
  {
    id: 'beat-04',
    stepNumber: '04',
    headline: 'Từ chuỗi dữ liệu vô tri đến ngày trở về',
    metricValue: '[TRA CỨU SỐ LIỆU CHÍNH THỨC]',
    metricUnit: 'Trường hợp hài cốt liệt sĩ được xác định danh tính qua đối sánh ADN',
    narrative: 'Mỗi hồ sơ sinh học được chuẩn hóa là một hy vọng được giữ lại dài lâu hơn tuổi đời của nhân chứng. Với những học viên ngành kỹ thuật và công nghệ an ninh, đây là minh chứng rõ nhất rằng công nghệ chỉ thực sự có ý nghĩa khi phục vụ con người.',
    particleFormation: 'reunited-constellation',
    sourceId: 'src-500-01'
  }
];
```

### 4.2. Quy trình 4 bước khoa học – nhân văn (`dnaSteps` cho `DnaProcessScrolly.tsx`)

```ts
export const dnaSectionMeta = {
  eyebrow: 'TRỰC QUAN HÓA QUY TRÌNH CÔNG NGHỆ',
  title: 'Khi thuật toán mang nhịp đập ký ức',
  bridgeQuote: 'Trong phòng thí nghiệm, đó là những dãy ký tự sinh học và thuật toán đối sánh. Nhưng ngoài cánh cửa kia, với một người mẹ đã đợi nửa thế kỷ, đó là câu trả lời cho câu hỏi đau đáu suốt một đời người: Con tôi đang ở đâu?'
};

export const dnaSteps = [
  {
    id: 'dna-01',
    stepIndex: 1,
    title: 'Thu nhận mẫu sinh phẩm thân nhân',
    technicalSummary: 'Rà soát thông tin thân nhân liệt sĩ trên nền tảng Cơ sở dữ liệu quốc gia về dân cư; lấy mẫu niêm mạc miệng hoặc mẫu máu theo chuẩn vô trùng, gắn mã định danh hồ sơ điện tử.',
    humanNarrative: 'Cán bộ công an cơ sở và tổ công tác tìm đến tận nhà những người mẹ đã ngoài tám mươi, chín mươi tuổi không còn đi lại được, nâng niu từng mẫu sinh phẩm như giữ lại một cơ hội cuối cùng.'
  },
  {
    id: 'dna-02',
    stepIndex: 2,
    title: 'Tách chiết & lưu trữ tại Ngân hàng gen (ADN)',
    technicalSummary: 'Phân tích ADN ty thể (mtDNA) theo dòng mẹ và ADN nhân trong điều kiện phòng thí nghiệm chuẩn hóa, mã hóa thành hồ sơ gen lưu trữ bảo mật lâu dài trong Ngân hàng gen liệt sĩ.',
    humanNarrative: 'Dù thời gian có làm phai nhòa những bức ảnh giấy hay cuốn trôi lời kể truyền miệng, dữ liệu di truyền vẫn được bảo toàn nguyên vẹn cho đến ngày tìm thấy phần mộ.'
  },
  {
    id: 'dna-03',
    stepIndex: 3,
    title: 'Đối sánh sinh tin học với mẫu hài cốt liệt sĩ',
    technicalSummary: 'Tách chiết ADN từ mẫu hài cốt quy tập đã chịu tác động khắc nghiệt của môi trường đất ẩm nhiều thập kỷ; chạy thuật toán so khớp chéo quy mô lớn với kho dữ liệu thân nhân.',
    humanNarrative: 'Giữa hàng chục nghìn mẫu dữ liệu, máy tính âm thầm dò tìm những điểm trùng khớp nhỏ nhất — công việc mà trước đây con người gần như không thể thực hiện thủ công.'
  },
  {
    id: 'dna-04',
    stepIndex: 4,
    title: 'Thẩm định kết quả & trả lại tên cho liệt sĩ',
    technicalSummary: 'Hội đồng chuyên môn đối chiếu chéo kết quả giám định ADN với hồ sơ đơn vị, sơ đồ mộ chí và giấy báo tử trước khi ban hành kết luận xác định danh tính chính thức.',
    humanNarrative: 'Một mã số lưu trữ biến mất, thay vào đó là đầy đủ họ tên, năm sinh và quê quán khắc lại lên tấm bia. Cuộc chờ đợi kéo dài hàng chục năm của một gia đình cuối cùng cũng có hồi kết.'
  }
];
```

### 4.3. Phục chế ảnh tư liệu (`restorationPairs` cho `RestorationSlider.tsx`)

> **Hướng dẫn nạp ảnh phục chế:** Chọn 02 ảnh tư liệu cũ công khai (ví dụ: ảnh liệt sĩ CAND thời kháng chiến bị ố vàng, mờ nét lấy từ nguồn Bảo tàng CAND/Báo CAND có ghi nguồn) rồi dùng công cụ khử nhiễu/phục hồi vết xước cẩn trọng để tạo cặp `beforeImageUrl` và `afterImageUrl`. Trước khi có file ảnh thật, để `undefined` để component hiển thị khung mẫu đối chiếu chuẩn lưu trữ.

```ts
export const restorationMeta = {
  eyebrow: 'PHỤC CHẾ TƯ LIỆU SỐ',
  title: 'Trả lại ánh sáng cho những khuôn mặt xưa',
  intro: 'Nhiều gia đình liệt sĩ chỉ còn giữ lại duy nhất một tấm ảnh thẻ cỡ nhỏ đã nhòe mực, rách góc theo năm tháng. Kỹ thuật xử lý ảnh số giúp khôi phục tổn hại vật lý của giấy ảnh để ký ức không bị xóa mờ theo thời gian.'
};

export const restorationPairs = [
  {
    id: 'restore-01',
    subjectName: '[CẬP NHẬT TÊN TƯ LIỆU 01 — VD: Ảnh tư liệu Anh hùng Liệt sĩ Võ Thị Sáu / Liệt sĩ CAND]',
    eraLabel: 'Tư liệu kháng chiến (1945–1975)',
    beforeImageUrl: undefined,
    afterImageUrl: undefined,
    damageSummary: 'Ảnh gốc giấy bạc bị ố vàng, suy giảm độ tương phản, xuất hiện hạt nhiễu nặng và vết gấp cơ học theo thời gian.',
    restorationLog: [
      'Số hóa ảnh nguồn ở độ phân giải cao, giữ nguyên bản gốc không chỉnh sửa làm hồ sơ đối chiếu.',
      'Khử nhiễu hạt và phục hồi cục bộ các vết xước, vết gấp vật lý trên nền ảnh.',
      'Cân bằng dải tương phản sáng – tối theo tông đen trắng/sepia lưu trữ.',
      'Kiểm tra chồng lớp pixel (overlay check) đảm bảo tỷ lệ mắt, mũi, miệng và thần thái không bị sai lệch.'
    ],
    ethicsStatement: 'Cam kết đạo đức công nghệ: Quy trình phục chế chỉ xử lý hư hại vật lý của vật liệu ảnh cũ, tuyệt đối không tạo dựng đặc điểm khuôn mặt mới hay làm sai lệch nhân dạng lịch sử gốc.',
    sourceId: 'src-vts-01'
  },
  {
    id: 'restore-02',
    subjectName: '[CẬP NHẬT TÊN TƯ LIỆU 02 — Ảnh tư liệu lực lượng Công an nhân dân thời kháng chiến]',
    eraLabel: 'Tư liệu lưu trữ lịch sử CAND',
    beforeImageUrl: undefined,
    afterImageUrl: undefined,
    damageSummary: 'Tư liệu ảnh tập thể/hiện vật bị mờ chi tiết biên, loang ố ở các góc ảnh lưu trữ.',
    restorationLog: [
      'Làm sạch các vùng loang ố và bụi giấy ảnh bằng mặt nạ cục bộ.',
      'Tăng độ sắc nét viền có kiểm soát, giữ nguyên kết cấu phim cổ điển.',
      'Gắn siêu dữ liệu nguồn gốc và ngày phục chế phục vụ lưu trữ số lâu dài.'
    ],
    ethicsStatement: 'Cam kết đạo đức công nghệ: Ảnh phục chế luôn được đặt song hành với ảnh gốc để người xem tự đối chiếu và kiểm chứng tính chân thực lịch sử.',
    sourceId: 'src-cand-archive'
  }
];
```

---

## 5. FILE `src/content/chapter3Memorial.ts`

### 5.1. Phóng sự ảnh "Đền ơn đáp nghĩa" (`documentaryPhotos` cho `EditorialPhotoStrip.tsx`)
*(Lấy ảnh hoạt động công khai từ Cổng thông tin điện tử Học viện T07, Cổng TTĐT Bộ Công an hoặc Báo CAND; điền rõ tên đơn vị đăng tải vào `caption`. Phần `studentReflection` là lời chia sẻ văn học đại diện tiếng nói thế hệ trẻ T07).*

```ts
export const chapter3Header = {
  indexLabel: 'CHƯƠNG 03 // ĐỀN ƠN ĐÁP NGHĨA & KHÔNG GIAN TƯỞNG NIỆM',
  title: 'Ánh Đèn Không Tắt',
  lead: 'Tri ân không chỉ dừng ở một ngày tháng Bảy. Đó là cách người trẻ hôm nay tiếp nhận di sản lịch sử bằng những hành động thiết thực và giữ gìn sự thật trước mọi dòng chảy thông tin.'
};

export const documentaryPhotos = [
  {
    id: 'doc-01',
    imageUrl: undefined,
    dateLabel: '[Điền tháng/năm từ nguồn ảnh T07 / BCA]',
    location: 'Học viện Kỹ thuật và Công nghệ an ninh',
    caption: '[Chú thích hoạt động thăm hỏi, tặng quà gia đình thương binh, liệt sĩ, người có công — ghi rõ nguồn ảnh công khai của Học viện T07 / Báo CAND].',
    studentReflection: {
      authorRole: 'Góc nhìn học viên Học viện Kỹ thuật và Công nghệ an ninh',
      quote: 'Trước đây, lịch sử với chúng tôi đôi khi chỉ là những mốc năm học thuộc lòng để đi thi. Chỉ khi ngồi nghe câu chuyện về những vết thương cũ chưa bao giờ thật sự lành, chúng tôi mới hiểu hai chữ "hòa bình" đã phải đánh đổi đắt đến thế nào.'
    }
  },
  {
    id: 'doc-02',
    imageUrl: undefined,
    dateLabel: '[Điền tháng/năm từ nguồn ảnh]',
    location: 'Nghĩa trang liệt sĩ [Điền địa danh theo ảnh nguồn]',
    caption: '[Chú thích hoạt động lễ thắp nến tri ân kỷ niệm Ngày Thương binh - Liệt sĩ 27/7 của tuổi trẻ Công an nhân dân — ghi rõ nguồn ảnh].'
  },
  {
    id: 'doc-03',
    imageUrl: undefined,
    dateLabel: '[Điền tháng/năm từ nguồn ảnh]',
    location: '[Điền địa danh theo ảnh nguồn]',
    caption: '[Chú thích hoạt động cán bộ, chiến sĩ Công an hỗ trợ thu nhận mẫu ADN thân nhân liệt sĩ hoặc chăm sóc Mẹ Việt Nam Anh hùng — ghi rõ nguồn ảnh].',
    studentReflection: {
      authorRole: 'Góc nhìn học viên ngành kỹ thuật, công nghệ an ninh',
      quote: 'Thế hệ cha anh cầm súng bảo vệ biên giới và từng tấc đất. Thế hệ chúng tôi học cách viết mã, bảo vệ dữ liệu và giữ vững không gian mạng — để cả bình yên hôm nay lẫn ký ức ngày hôm qua không bao giờ bị xâm phạm hay xuyên tạc.'
    }
  },
  {
    id: 'doc-04',
    imageUrl: undefined,
    dateLabel: '[Điền tháng/năm từ nguồn ảnh]',
    location: 'Vùng sâu, vùng xa / Biên giới, hải đảo',
    caption: '[Chú thích hoạt động nghĩa tình đồng đội, hướng về cán bộ chiến sĩ nơi tuyến đầu và thân nhân liệt sĩ CAND — ghi rõ nguồn ảnh].'
  }
];
```

### 5.2. Bảy tấm bia trong Không gian 3D "Bức tường Ký ức" (`memorialPlaques`)

```ts
export const memorialPlaques = [
  {
    id: 'plaque-01',
    name: 'Anh hùng Liệt sĩ Võ Thị Sáu',
    years: '1933 – 1952',
    unit: 'Đội Công an xung phong quận Đất Đỏ',
    shortTribute: 'Nữ chiến sĩ Công an xung phong kiên trung, anh dũng hy sinh tại Côn Đảo ngày 23/01/1952 ở tuổi mười chín.',
    linkedProfileId: 'ho-so-01'
  },
  {
    id: 'plaque-02',
    name: 'Liệt sĩ Đặng Anh Quân',
    years: '1977 – 2022',
    unit: 'Đội Cảnh sát PCCC và CNCH, Công an quận Cầu Giấy',
    shortTribute: 'Người chỉ huy dũng cảm cứu 8 người dân thoát nạn và anh dũng hy sinh khi làm nhiệm vụ ngày 01/08/2022.',
    linkedProfileId: 'ho-so-02'
  },
  {
    id: 'plaque-03',
    name: 'Liệt sĩ Đỗ Đức Việt',
    years: '1998 – 2022',
    unit: 'Đội Cảnh sát PCCC và CNCH, Công an quận Cầu Giấy',
    shortTribute: 'Cán bộ trẻ quả cảm quay lại hiện trường hỏa hoạn tìm kiếm người mắc kẹt và hy sinh giữa thời bình ngày 01/08/2022.',
    linkedProfileId: 'ho-so-02'
  },
  {
    id: 'plaque-04',
    name: 'Liệt sĩ Nguyễn Đình Phúc',
    years: '2003 – 2022',
    unit: 'Đội Cảnh sát PCCC và CNCH, Công an quận Cầu Giấy',
    shortTribute: 'Chiến sĩ trẻ hy sinh ở tuổi mười chín trong vụ chữa cháy, cứu nạn tại phố Quan Hoa, Hà Nội ngày 01/08/2022.',
    linkedProfileId: 'ho-so-02'
  },
  {
    id: 'plaque-05',
    name: 'Các Anh hùng Liệt sĩ Công an nhân dân',
    years: '1945 – Nay',
    unit: 'Lực lượng Công an nhân dân Việt Nam',
    shortTribute: 'Tưởng nhớ hàng vạn cán bộ, chiến sĩ Công an đã ngã xuống trong hai cuộc kháng chiến và trên mặt trận bảo vệ an ninh, trật tự thời bình.'
  },
  {
    id: 'plaque-06',
    name: 'Các Liệt sĩ chưa xác định được thông tin',
    years: 'Chiến dịch 500 ngày đêm',
    unit: 'Tổ quốc ghi công',
    shortTribute: 'Dù tấm bia còn khuyết một dòng tên, sự hy sinh của các anh, các chị chưa từng bị lãng quên và hành trình đưa các anh trở về vẫn đang tiếp tục.'
  },
  {
    id: 'plaque-07',
    name: 'Thương binh, Bệnh binh & Mẹ Việt Nam Anh hùng',
    years: '27/07/1947 – 27/07/2027',
    unit: '80 năm đạo lý Uống nước nhớ nguồn',
    shortTribute: 'Tri ân những người mang thương tật trở về và những người mẹ, người vợ lặng thầm gánh chịu mất mát vì độc lập, tự do của Tổ quốc.',
    linkedProfileId: 'ho-so-03'
  }
];
```

### 5.3. Dữ liệu lưu bút mẫu (`seedTributes` cho `LocalTributeAdapter` khi chạy Offline USB)

```ts
export const initialCandleCount = 80; // Khởi điểm tượng trưng cho 80 năm Ngày Thương binh - Liệt sĩ (1947–2027)

export const seedTributes = [
  {
    id: 'seed-01',
    authorName: 'Nhóm tác giả T07',
    unitOrLocality: 'Học viện Kỹ thuật và Công nghệ an ninh',
    message: 'Kính cẩn nghiêng mình trước anh linh các anh hùng liệt sĩ. Thế hệ học viên hôm nay xin giữ trọn truyền thống và dùng tri thức công nghệ phụng sự Tổ quốc, phục vụ Nhân dân.',
    createdAtIso: '2027-05-01T08:00:00.000Z',
    status: 'approved',
    isSeed: true
  },
  {
    id: 'seed-02',
    authorName: 'Một học viên khóa mới',
    unitOrLocality: 'Học viện Kỹ thuật và Công nghệ an ninh',
    message: 'Đọc lại câu chuyện về người chiến sĩ hy sinh ở tuổi mười chín, tôi chợt thấy mình phải sống và học tập có trách nhiệm hơn với từng ngày bình yên đang có.',
    createdAtIso: '2027-05-02T14:30:00.000Z',
    status: 'approved',
    isSeed: true
  },
  {
    id: 'seed-03',
    authorName: 'Đoàn viên thanh niên CAND',
    unitOrLocality: 'Bắc Ninh',
    message: 'Mong Chiến dịch 500 ngày đêm và Ngân hàng gen ADN sẽ sớm gọi được thêm thật nhiều cái tên để các anh, các chị được trở về với quê hương, gia đình.',
    createdAtIso: '2027-05-05T19:15:00.000Z',
    status: 'approved',
    isSeed: true
  },
  {
    id: 'seed-04',
    authorName: 'Bạn đọc trực tuyến',
    unitOrLocality: 'Hà Nội',
    message: 'Xin gửi lời tri ân sâu sắc tới các bác thương binh, bệnh binh và thân nhân các gia đình liệt sĩ nhân dịp 80 năm Ngày Thương binh - Liệt sĩ 27/7.',
    createdAtIso: '2027-05-10T09:45:00.000Z',
    status: 'approved',
    isSeed: true
  }
];
```

---

## 6. FILE `src/content/epilogue.ts` (PHẦN KẾT & THƯ MỤC NGUỒN TRÍCH DẪN)

```ts
export const epilogueContent = {
  eyebrow: 'PHẦN KẾT // LỜI HỨA TỪ THẾ HỆ KẾ CẬN',
  title: 'Giữ gìn ký ức là giữ gìn nền tảng của tương lai',
  paragraphs: [
    'Tám mươi năm là quãng thời gian đủ dài để những vết đạn trên tường cũ phủ rêu, những bức thư tay ngả màu thời gian và nhiều nhân chứng của thế kỷ trước không còn nữa. Nếu người trẻ hôm nay không chủ động lưu giữ, lắng nghe và kể lại lịch sử bằng ngôn ngữ của thời đại mình, khoảng trống ký ức sẽ trở thành kẽ hở để những luận điệu xuyên tạc len lỏi.',
    'Là học viên dưới mái trường Học viện Kỹ thuật và Công nghệ an ninh, chúng tôi chọn cách tri ân bằng chính sở trường của mình: chuyển hóa tư liệu thành những không gian số bền vững, để câu chuyện về các anh hùng liệt sĩ và thương binh không nằm yên trên giá sách mà có thể đến được với thân nhân liệt sĩ, với bạn bè đồng trang lứa và với cán bộ, chiến sĩ đang ngày đêm công tác nơi vùng sâu, vùng xa, biên giới, hải đảo.',
    'Thế hệ đi trước đã giữ bình yên cho Tổ quốc bằng máu xương. Thế hệ hôm nay xin tiếp bước bằng bản lĩnh chính trị vững vàng, bằng tri thức khoa học – công nghệ và bằng lời hứa không bao giờ để những dòng tên ấy khuất sau năm tháng.'
  ],
  closingSignature: 'Kỷ niệm 80 năm Ngày Thương binh - Liệt sĩ (27/07/1947 – 27/07/2027) — Học viện Kỹ thuật và Công nghệ an ninh',
  printButtonLabel: 'Xuất bản ký sự PDF / In ấn lưu trữ'
};

/**
 * DANH MỤC NGUỒN TƯ LIỆU THAM KHẢO & ĐỐI CHIẾU XÁC THỰC
 * QUY TẮC: Trước khi nộp bài dự thi chính thức, nhóm biên tập đối chiếu và điền
 * chính xác tiêu đề bài báo, ngày đăng và URL gốc từ các cổng thông tin chính thống dưới đây.
 */
export const archivalSources = [
  {
    id: 'src-plan-6494',
    archiveCode: 'VB-T07-6494',
    title: 'Kế hoạch số 6494/KH-T07-P2 về tổ chức cuộc thi sáng tác và quảng bá các tác phẩm văn học, nghệ thuật hướng tới kỷ niệm 80 năm Ngày Thương binh - Liệt sĩ (27/7/1947 – 27/7/2027)',
    publisherOrMuseum: 'Học viện Kỹ thuật và Công nghệ an ninh (T07), Bộ Công an',
    publishedDate: '28/12/2026',
    verificationNote: 'Văn bản định hướng mục đích, yêu cầu, đề tài trọng tâm và chuyển đổi số của tác phẩm.'
  },
  {
    id: 'src-vts-01',
    archiveCode: 'TL-LS-01',
    title: 'Hồ sơ tư liệu lịch sử về Anh hùng Lực lượng vũ trang nhân dân, Liệt sĩ Võ Thị Sáu (1933–1952)',
    publisherOrMuseum: 'Bảo tàng Công an nhân dân / Cổng Thông tin điện tử Bộ Công an (bocongan.gov.vn) [BỔ SUNG URL BÀI VIẾT CỤ THỂ]',
    publishedDate: '[Điền ngày đăng bài nguồn]',
    verificationNote: 'Đối chiếu năm sinh (1933), đơn vị (Đội Công an xung phong quận Đất Đỏ), ngày hy sinh (23/01/1952) và năm truy tặng AHLLVTND (1993).'
  },
  {
    id: 'src-cg-01',
    archiveCode: 'TL-TB-01',
    title: 'Tư liệu báo chí chính thống về 03 liệt sĩ Cảnh sát PCCC và CNCH Công an quận Cầu Giấy hy sinh khi làm nhiệm vụ ngày 01/08/2022',
    publisherOrMuseum: 'Báo Công an nhân dân (cand.com.vn) / Thông tấn xã Việt Nam [BỔ SUNG URL BÀI VIẾT CỤ THỂ]',
    publishedDate: 'Tháng 08/2022',
    verificationNote: 'Đối chiếu họ tên, năm sinh (1977, 1998, 2003), địa điểm phố Quan Hoa và quá trình cứu 8 người dân thoát nạn.'
  },
  {
    id: 'src-cg-02',
    archiveCode: 'TL-TB-02',
    title: 'Thông tin chính thức về việc truy tặng Huân chương Chiến công hạng Nhất, Bằng Tổ quốc ghi công và truy thăng cấp bậc hàm cho 03 liệt sĩ',
    publisherOrMuseum: 'Cổng Thông tin điện tử Bộ Công an (bocongan.gov.vn) / Cổng TTĐT Chính phủ (chinhphu.vn) [BỔ SUNG URL CỤ THỂ]',
    publishedDate: 'Tháng 08/2022',
    verificationNote: 'Xác thực số hiệu quyết định khen thưởng và cấp bậc hàm truy thăng trước khi phát hành chính thức.'
  },
  {
    id: 'src-277-01',
    archiveCode: 'TL-277-01',
    title: 'Lịch sử ra đời Ngày Thương binh - Liệt sĩ (27/07/1947) và Thư Chủ tịch Hồ Chí Minh gửi Ban Tổ chức Ngày Thương binh toàn quốc',
    publisherOrMuseum: 'Cổng Thông tin điện tử Chính phủ (chinhphu.vn) / Báo Nhân Dân (nhandan.vn) [BỔ SUNG URL CỤ THỂ]',
    publishedDate: '[Điền ngày đăng bài nguồn]',
    verificationNote: 'Đối chiếu địa danh xã Phú Minh, xã Hùng Sơn (Đại Từ, Thái Nguyên) và nguyên văn trích dẫn thư Bác Hồ.'
  },
  {
    id: 'src-277-02',
    archiveCode: 'TL-277-02',
    title: '[Điền tiêu đề bài phóng sự về gương thương binh CAND tiêu biểu]',
    publisherOrMuseum: 'Báo Công an nhân dân (cand.com.vn) [BỔ SUNG URL CỤ THỂ]',
    publishedDate: '[Điền ngày đăng bài nguồn]',
    verificationNote: 'Nguồn xác thực cho chân dung nhân vật thương binh CAND ở đoạn cuối Hồ sơ 03.'
  },
  {
    id: 'src-500-01',
    archiveCode: 'TL-500-01',
    title: 'Thông tin chính thức về Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ',
    publisherOrMuseum: 'Cổng Thông tin điện tử Chính phủ / Bộ Quốc phòng / Bộ Công an [BỔ SUNG URL & SỐ LIỆU CÔNG BỐ CHÍNH THỨC]',
    publishedDate: '[Điền ngày đăng bài nguồn]',
    verificationNote: 'Đối chiếu chính xác số liệu tổng số hài cốt chưa xác định danh tính và kết quả quy tập.'
  },
  {
    id: 'src-500-02',
    archiveCode: 'TL-500-02',
    title: 'Thông tin chính thức về xây dựng Ngân hàng gen (ADN) liệt sĩ chưa xác định được thông tin và thân nhân liệt sĩ',
    publisherOrMuseum: 'Cổng Thông tin điện tử Bộ Công an (bocongan.gov.vn) / Cục C06 [BỔ SUNG URL & SỐ LIỆU MẪU ADN]',
    publishedDate: '[Điền ngày đăng bài nguồn]',
    verificationNote: 'Đối chiếu số lượng mẫu ADN thân nhân đã thu nhận và quy trình giám định công bố chính thức.'
  },
  {
    id: 'src-cand-archive',
    archiveCode: 'TL-ANH-01',
    title: 'Nguồn ảnh tư liệu lịch sử và hoạt động Đền ơn đáp nghĩa trong Công an nhân dân',
    publisherOrMuseum: 'Bảo tàng CAND / Cổng TTĐT Học viện T07 / Báo CAND [LIỆT KÊ ĐẦY ĐỦ TÊN TÁC GIẢ ẢNH KHI CHÈN ẢNH]',
    publishedDate: '[Điền thời gian đăng tải]',
    verificationNote: 'Đảm bảo bản quyền sử dụng hợp lệ cho mục đích tuyên truyền, dự thi.'
  }
];
```

---

## 7. YÊU CẦU KIỂM TRA SAU KHI NẠP NỘI DUNG

Sau khi nạp toàn bộ 6 file trên vào `src/content/`:
1. Chạy `npm run typecheck` xác nhận toàn bộ dữ liệu khớp 100% với `src/types/content.ts`.
2. Kiểm tra trên trình duyệt rằng mọi nhãn `[TRA CỨU CHÍNH THỐNG: ...]` được hiển thị rõ trong chế độ phát triển (dev mode) bằng kiểu chữ Monospace khung viền nét đứt nhẹ màu `--accent-vermilion` để nhóm biên tập không bao giờ bỏ sót chỗ nào trước khi nộp bài.
3. Đảm bảo `PrintBookLayout.tsx` in ra đầy đủ toàn bộ văn bản của 3 hồ sơ, Chương 2, Phần kết và trọn bộ bảng `archivalSources` sạch sẽ trên khổ giấy A4.