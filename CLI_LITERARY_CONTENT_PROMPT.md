# CLI_LITERARY_CONTENT_PROMPT.md — TÁC VỤ NẠP SÁNG TÁC GỐC, CHUẨN HÓA NGUỒN & KHỬ GIỌNG AI

## 0. QUY TRÌNH THỰC THI BẮT BUỘC CHO AI CLI

Thực hiện tuần tự các bước dưới đây trên repository hiện tại. Không bỏ qua bước kiểm tra thực tế file trước khi sửa:

1. Quét cấu trúc hiện có của `package.json`, `src/types/`, `src/content/` và `scripts/audit-content.mjs`.
2. Nếu một file trong `src/content/monograph/` hoặc trường kiểu dữ liệu trong `src/types/monograph.ts` chưa tồn tại, tạo mới sao cho khớp hoàn toàn với schema và các import đang chạy trong dự án. Không làm hỏng các component đang build thành công.
3. Thực hiện đủ 5 tác vụ bên dưới (Mục 1 đến Mục 5).
4. Sau khi chỉnh sửa xong, chạy các lệnh kiểm chứng ở Mục 6 và sửa sạch lỗi trước khi kết thúc.

---

## 1. TÁC VỤ 1: NẠP NGUYÊN VĂN CHÙM 4 BÀI THƠ MỞ ĐẦU PHẦN II

Tìm file chứa dữ liệu Phần II (`src/content/monograph/part2ProfilesExtended.ts`, hoặc tạo mới nếu chưa có) và nạp chính xác 4 bài thơ dưới đây vào mảng `clusterPoems` với `contentNature: 'original-literary'`. **Giữ nguyên từng chữ, từng dấu câu, không viết lại hay thêm khổ.**

### Bài 1 (`clusterOrPartId: 'ANTI_FRENCH_1945_1954'`)
- `id`: `'poem-chum-1'`
- `title`: `'Cành hoa trắng ở Hàng Dương'`
- `authorNote`: `'Sáng tác của nhóm tác giả, Học viện Kỹ thuật và Công nghệ an ninh'`
- `stanzas`:
  - Khổ 1:
    - `"Mười chín tuổi bước ra bãi cát,"`
    - `"Áo bà ba còn vướng bụi đường."`
    - `"Côn Đảo sớm đó trời nhiều gió,"`
    - `"Tiếng sóng đập vào phía rừng dương."`
  - Khổ 2:
    - `"Chị bảo lính đừng che đôi mắt,"`
    - `"Cứ để nhìn rõ phía mặt trời."`
    - `"Một nhành lê ki ma cài tóc,"`
    - `"Rụng xuống đất rồi vẫn trắng tươi."`
  - Khổ 3:
    - `"Bao nhiêu năm cát bồi lớp mới,"`
    - `"Bia đá phai màu muối biển khơi."`
    - `"Chỉ có buổi sáng năm năm hai ấy,"`
    - `"Đứng lại nguyên hình tuổi đôi mươi."`

### Bài 2 (`clusterOrPartId: 'ANTI_US_1954_1975'`)
- `id`: `'poem-chum-2'`
- `title`: `'Thư gửi từ rừng miền Đông'`
- `authorNote`: `'Sáng tác của nhóm tác giả, Học viện Kỹ thuật và Công nghệ an ninh'`
- `stanzas`:
  - Khổ 1:
    - `"Giấy pơ-luya mỏng bằng hơi thở,"`
    - `"Chữ bút chì mờ góc ẩm mưa."`
    - `"Anh dặn ở nhà đừng ra ngõ,"`
    - `"Mùa đông gió lọt nhớ che cửa."`
  - Khổ 2:
    - `"Đường dây băng qua vùng đất đỏ,"`
    - `"Cơm nắm ăn vội dưới tán dầu."`
    - `"Cơn sốt rừng run từng đốt ngón,"`
    - `"Mà thư viết về vẫn giấu đau."`
  - Khổ 3:
    - `"Ngày thành phố rợp màu cờ đỏ,"`
    - `"Chiếc ba lô cũ nằm lại rừng."`
    - `"Có những lá thư không dán tem,"`
    - `"Đến tay người mẹ đã bạc lưng."`

### Bài 3 (`clusterOrPartId: 'PEACETIME_DUTY'`)
- `id`: `'poem-chum-3'`
- `title`: `'Ca trực chiều mùng một'`
- `authorNote`: `'Sáng tác của nhóm tác giả, Học viện Kỹ thuật và Công nghệ an ninh'`
- `stanzas`:
  - Khổ 1:
    - `"Còi xe xé ngang chiều tháng Tám,"`
    - `"Khói đặc trào ra kín mặt đường."`
    - `"Người dân chạy ngược về phía sáng,"`
    - `"Ba bóng áo xanh rẽ vào trong."`
  - Khổ 2:
    - `"Tám người vừa bước qua bậc cửa,"`
    - `"Trần nhà trên đầu đổ xuống nhanh."`
    - `"Phía ngoài phố vẫn nghe tiếng còi,"`
    - `"Phía trong cầu thang tắt hết đèn."`
  - Khổ 3:
    - `"Bát canh ở nhà chưa kịp múc,"`
    - `"Điện thoại rung dài chẳng ai nghe."`
    - `"Đôi ủng cao su còn dính bụi,"`
    - `"Đặt ngay chân giường đợi người về."`

### Bài 4 (`clusterOrPartId: 'WOUNDED_AND_MOTHERS'`)
- `id`: `'poem-chum-4'`
- `title`: `'Mùa gió bấc'`
- `authorNote`: `'Sáng tác của nhóm tác giả, Học viện Kỹ thuật và Công nghệ an ninh'`
- `stanzas`:
  - Khổ 1:
    - `"Không phải ai đi cũng nằm lại,"`
    - `"Có người mang mảnh đạn quay về."`
    - `"Mỗi bận trời trở cơn gió bấc,"`
    - `"Vết sẹo ngang vai nhức suốt khuya."`
  - Khổ 2:
    - `"Có người mẹ già ngồi đầu hiên,"`
    - `"Quạt than giữ ấm nồi chè xanh."`
    - `"Mâm cơm đặt dư thêm đôi đũa,"`
    - `"Gần sáu mươi năm vẫn để dành."`
  - Khổ 3:
    - `"Đất nước qua rồi thời đạn pháo,"`
    - `"Lúa ngoài đồng trổ đòng quanh năm."`
    - `"Tháng Bảy thắp nén hương lên mộ,"`
    - `"Nghe gió thổi qua những dáng còng."`

---

## 2. TÁC VỤ 2: NẠP NGUYÊN VĂN TRUYỆN NGẮN "NẾP ÁO CÒN GẤP PHẲNG" (PHẦN III)

Tìm file dữ liệu Phần III (`src/content/monograph/part3CampaignDeepDive.ts`, hoặc tạo mới nếu chưa có) và nạp truyện ngắn dưới đây vào đối tượng `campaignShortStory` (kiểu `LiteraryEssayOrStory`). **Giữ nguyên văn từng đoạn, không cắt bớt, không sửa đổi lời văn.**

- `id`: `'story-nep-ao-con-gap-phang'`
- `genre`: `'truyen-ngan'`
- `genreLabel`: `'TRUYỆN NGẮN'`
- `title`: `'Nếp áo còn gấp phẳng'`
- `authorLabel`: `'Sáng tác của nhóm tác giả, Học viện Kỹ thuật và Công nghệ an ninh'`
- `contentNature`: `'original-literary'`
- `disclaimerNote`: `'Truyện ngắn lấy cảm hứng từ Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ và hoạt động thu nhận mẫu ADN thân nhân liệt sĩ. Tên nhân vật, địa danh gia đình và tình tiết trong truyện là hư cấu nghệ thuật, tách biệt với các hồ sơ tư liệu lịch sử trong ấn phẩm.'`
- `linkedSourceIds`: `['src-500-01', 'src-500-02']`
- `paragraphs` (mỗi đoạn dưới đây là 1 phần tử chuỗi trong mảng):

1. `"Tháng Bảy ở vùng đồng chiêm hay mưa vào xế chiều. Mưa không rào mà rây xuống từng hạt mỏng, đủ làm mặt sân gạch cũ bóng nước và kéo mùi vôi ẩm từ bức tường đầu hồi bay vào nhà."`
2. `"Bà Hợi ngồi trên chiếc phản gỗ sát cửa sổ, tay lần chậm dọc mép chiếc áo sơ mi vải phin trắng đặt trên đùi. Chiếc áo ấy bà chưa mặc bao giờ. Nó là của chú Lực, con trai thứ hai, gửi lại nhà trước hôm vào Nam cuối năm 1968. Hơn năm mươi mùa nắng mưa, vải ngả sang màu vàng nhạt như tờ lịch cũ, nhưng hai nếp gấp ở tay áo vẫn còn hằn rõ. Cứ gần đến ngày 27 tháng 7, bà lại mở rương gỗ mít, đem áo ra phơi nắng sớm một tiếng rồi gấp lại theo đúng vết cũ."`
3. `"Chị Thơm, con dâu cả, bưng chén nước chè loãng ra đặt lên bàn."`
4. `"- Mẹ cất áo đi kẻo ẩm. Chiều nay các chú công an xã với cán bộ trên tỉnh về lấy mẫu ADN cho mẹ đấy. Người ta gọi từ sáng, bảo đến tận nhà làm, mẹ không phải ra trạm y tế."`
5. `"Bà Hợi ngẩng lên. Đuôi mắt bà đã kéo màng đục, nhìn người phải nheo lại một lát mới nhận ra mặt. Bà năm nay tám mươi chín tuổi. Ba năm gần đây chân yếu hẳn, đi từ giường ra bậc thềm cũng phải vịn thành ghế."`
6. `"- Lấy máu hả con?"`
7. `"- Không phải lấy nhiều đâu mẹ. Họ bảo chỉ quẹt tăm bông trong miệng hoặc chấm chút xíu thôi, chẳng đau mấy. Làm xong họ đưa hồ sơ vào ngân hàng gen chung của cả nước để so với mấy phần mộ chưa có tên trong kia."`
8. `"Bà Hợi không đáp ngay. Bàn tay gầy nổi gân xanh vuốt lại cổ áo phin. Năm 1994, hồi ông nhà bà còn sống, hai vợ chồng bán hai tạ thóc, bắt xe đò vào tận Quảng Trị tìm đồng đội cũ của con. Đi nửa tháng, ghé qua bốn nghĩa trang, gặp hàng nghìn tấm bia trắng xếp thẳng tắp dưới gió Lào. Có những dãy bia chỉ khắc chung một hàng chữ. Ông đứng trước một hàng mộ mãi không chịu ra, cứ lẩm bẩm rằng hồi ở nhà thằng Lực cao hơn bạn bè nửa cái đầu, nói năng rổn rảng, sao nằm dưới đất lại chẳng có lấy một dòng tên. Năm 2008 ông mất, trước khi đi vẫn dặn bà đừng bỏ bàn thờ con, biết đâu có ngày người ta tìm thấy."`
9. `"- Mẹ già rồi, lấy nhanh kẻo sang năm lại không kịp."`
10. `"Ba giờ rưỡi chiều, tiếng xe máy dừng ngoài cổng gạch."`
11. `"Ba người bước vào, gấu quần lấm bùn mưa. Đi đầu là anh Tuấn ở công an xã. Theo sau là chị Lan mặc sắc phục mang thùng giữ lạnh nhỏ và một cậu chiến sĩ trẻ, đeo chiếc túi vải đựng hồ sơ trước ngực. Cậu trẻ tên Minh, mới về hỗ trợ rà soát dữ liệu dân cư và nhập mã sinh phẩm cho đợt cao điểm."`
12. `"Bước qua bậc thềm thấp, Minh khựng lại một nhịp. Gian giữa nhà hơi tối, trên bàn thờ đặt hai khung ảnh đen trắng cạnh nhau. Một khung là ảnh cụ ông. Khung bên cạnh là ảnh một người thanh niên mặc áo sơ mi cổ cứng, mặt hơi nghiêng, góc dưới tấm ảnh bị vết ố ăn gần chạm vai. Minh nhìn dòng chữ nhỏ phía dưới khung gỗ: sinh năm 1949, hy sinh năm 1970. Hồi ngã xuống, chú Lực mới hai mươi mốt tuổi, bằng đúng tuổi cậu bây giờ."`
13. `"Anh Tuấn cúi xuống gần phản gỗ, nói to vừa đủ nghe:"`
14. `"- Cháu chào cụ ạ. Hôm nay đoàn công tác về thăm cụ và xin phép thu nhận mẫu ADN lưu vào ngân hàng gen tìm chú Lực. Cụ thấy trong người có mệt không?"`
15. `"Bà Hợi chống tay ngồi thẳng lưng hơn một chút, lắc đầu."`
16. `"- Tôi khỏe. Các chú cứ làm đi."`
17. `"Chị Lan trải tấm khăn sạch lên mặt bàn gỗ, mở hộp dụng cụ. Mọi thao tác diễn ra chậm rãi. Chị đưa bà Hợi cốc nước lọc tráng miệng, dặn bà há miệng nhẹ rồi dùng tăm bông chuyên dụng xoay khẽ bên má trong. Trong lúc đó, Minh ngồi ở góc bàn, bật chiếc máy tính bảng kiểm tra tờ khai thân nhân đã đồng bộ từ cơ sở dữ liệu dân cư."`
18. `"Một dãy mã định danh hiện lên gọn ghẽ trên màn hình: chữ cái, gạch nối, tám chữ số xếp liền nhau. Ở phòng làm việc, Minh quen nhìn hàng trăm dòng dữ liệu như thế mỗi ngày. Trên bảng tính, đó là những bản ghi cần đối chiếu cẩn thận, không được sai một dấu phẩy hay lệch một ký tự. Nhưng ngồi trong căn nhà có mùi khói hương cũ và mùi mưa ẩm này, những con số trên màn hình bỗng trở nên nặng tay."`
19. `"Lấy mẫu xong, chị Lan bỏ tăm bông vào ống nhựa, dán tem mã vạch rồi đưa sang để Minh quét lại vào hệ thống. Đúng lúc cậu chuẩn bị cất máy, bà Hợi đưa tay chạm nhẹ vào mép bàn, hỏi nhỏ:"`
20. `"- Chú ơi, nếu sau này máy nó tìm thấy, người ta có biết nó có vết sẹo nhỏ ngay trên lông mày trái không? Hồi lên tám nó trèo cây ổi sau vườn bị ngã, khâu mất ba mũi."`
21. `"Cả gian nhà lặng đi vài giây. Ngoài sân, nước mưa nhỏ giọt từ mái ngói xuống vại sành, đều đều từng tiếng. Minh đặt máy tính bảng xuống bàn, kéo ghế ngồi xích lại gần bà hơn. Cậu không giải thích về ADN ty thể hay thuật toán đối sánh. Cậu chỉ nắm lấy mu bàn tay lạnh ngắt của bà, nói chậm rãi:"`
22. `"- Cụ ạ, vết sẹo bên ngoài qua năm tháng thì không còn dấu nữa. Nhưng cái mẫu hôm nay các cháu lấy giữ nguyên phần máu thịt của cụ truyền sang chú Lực. Nếu ở nghĩa trang nào có mẫu trùng khớp, cơ quan nhà nước sẽ đối chiếu kỹ hồ sơ rồi báo thẳng về tận xã, tận nhà mình."`
23. `"Bà Hợi nghe xong, gật đầu mấy cái. Bà không hỏi thêm bao giờ thì tìm thấy. Ở tuổi tám mươi chín, bà hiểu có những cuộc chờ đợi không tính bằng tháng hay năm."`
24. `"Chị Lan ghi nốt chữ ký xác nhận của chị Thơm vào biên bản, xếp ống mẫu vào hộp lạnh. Trước khi ra về, Minh xin phép thắp một nén hương lên bàn thờ gian giữa. Nhìn gần hơn vào tấm ảnh đen trắng, cậu thấy nét mặt người liệt sĩ trẻ kia có đôi lông mày rậm giống hệt nét mặt bà cụ ngồi dưới phản."`
25. `"Ngoài cổng, mưa đã ngớt, chỉ còn sương mỏng giăng ngang mặt ruộng lúa mới cấy. Chị Lan cài khóa thùng giữ lạnh lên yên xe. Anh Tuấn dắt xe ra đường bê tông trước. Minh đi sau cùng, lúc khép cánh cổng gỗ còn ngoái đầu nhìn lại qua khung cửa sổ mở hé."`
26. `"Bên trong nhà, ánh đèn tuýp cũ vừa bật lên. Bà Hợi vẫn ngồi trên phản gỗ, chậm rãi gấp lại chiếc áo vải phin trắng theo đúng nếp cũ ở hai ống tay."`
27. `"Minh cúi xuống kiểm tra khóa túi chống nước đựng chiếc máy tính bảng. Trong danh sách công việc chiều nay vẫn còn mười bốn hộ thân nhân liệt sĩ nữa ở hai thôn giáp đê cần đến tận nhà trước khi trời tối. Cậu trèo lên yên sau xe anh Tuấn, nghĩ thầm phải chạy nhanh thêm một chút để kịp trời sáng."`

---

## 3. TÁC VỤ 3: CHUẨN HÓA KHO NGUỒN TRA CỨU CHÍNH THỐNG (`archival-fact`)

Cập nhật `src/content/sourcesRegistry.ts` (hoặc tạo mới và export hợp nhất vào `epilogue.ts` / `monograph/`). Bổ sung 2 trường tùy chọn vào `ArchivalSource` trong `src/types/content.ts`:
- `searchHints?: string[]` (từ khóa tra cứu chính thống cho nhóm biên tập)
- `requiredFields?: string[]` (danh sách dữ kiện bắt buộc phải kiểm chứng trước khi đổi sang `'verified'`)

Đảm bảo kho nguồn phủ đủ 8 cụm tra cứu dưới đây. **Cấm tuyệt đối tự bịa URL, số quyết định, ngày đăng hoặc số liệu thống kê.** Chỉ đặt `verificationStatus: 'verified'` cho văn bản đã có trực tiếp (`src-plan-6494`); mọi mục cần tra cứu mạng phải giữ `verificationStatus: 'pending'`:

1. **Mở đầu & Phần I (`src-nq-80`, `src-277-01`):**
   - `searchHints`: `['"Nghị quyết số 80-NĐ/TW" văn hóa', '"Thư Chủ tịch Hồ Chí Minh" "Ngày Thương binh toàn quốc" 27/7/1947 site:chinhphu.vn', '"27/7/1947" "Đại Từ" "Hùng Sơn" site:nhandan.vn']`
   - `requiredFields`: `['Ngày ban hành Nghị quyết', 'Nguyên văn 3 bức thư Bác Hồ (1947, 1948, 1951)', 'Địa danh xã Phú Minh và xã Hùng Sơn']`
2. **Phần II Chùm 1 — 1945–1954 (`src-vts-01`, `src-btc-01`, `src-ttn-01`):**
   - `searchHints`: `['"Võ Thị Sáu" "truy tặng" 1993 site:bocongan.gov.vn', '"Bùi Thị Cúc" "Công an Hưng Yên" site:cand.com.vn', '"Trần Thành Ngọ" "Công an" site:cand.com.vn']`
   - `requiredFields`: `['Năm sinh, ngày hy sinh, đơn vị', 'Số quyết định truy tặng Anh hùng LLVTND', 'Nguồn ảnh gốc từ Bảo tàng CAND']`
3. **Phần II Chùm 2 — 1954–1975 (`src-chivien-01`, `src-anninhmn-01`):**
   - `searchHints`: `['"Công an chi viện chiến trường miền Nam" liệt sĩ site:cand.com.vn', '"Ban An ninh Trung ương Cục miền Nam" anh hùng liệt sĩ site:bocongan.gov.vn', '"thư liệt sĩ" Công an site:cand.com.vn']`
   - `requiredFields`: `['Họ tên, phiên hiệu đơn vị công khai', 'Thời điểm hy sinh', 'Nguyên văn trích đoạn thư đã công bố trên báo chí']`
4. **Phần II Chùm 3 — 1975 đến nay (`src-cg-01`, `src-cg-02`, `src-matuy-01`):**
   - `searchHints`: `['"Đặng Anh Quân" "Đỗ Đức Việt" "Nguyễn Đình Phúc" truy thăng Huân chương site:bocongan.gov.vn', '"liệt sĩ Công an" ma túy "truy tặng" site:cand.com.vn']`
   - `requiredFields`: `['Cấp bậc hàm trước và sau khi truy thăng', 'Số quyết định tặng Huân chương Chiến công, Bằng Tổ quốc ghi công', 'Tên tác giả ảnh']`
5. **Phần II Chùm 4 — Thương binh & Mẹ VNAH (`src-277-02`, `src-mevnah-01`):**
   - `searchHints`: `['"thương binh Công an" vượt khó site:cand.com.vn', '"Mẹ Việt Nam Anh hùng" liệt sĩ Công an site:bocongan.gov.vn']`
   - `requiredFields`: `['Hoàn cảnh bị thương, tỷ lệ thương tật công bố', 'Đơn vị công tác', 'Tên bài báo và ngày xuất bản']`
6. **Phần III — Chiến dịch 500 ngày đêm & ADN (`src-500-01`, `src-500-02`, `src-adn-reunion-01`):**
   - `searchHints`: `['"Chiến dịch 500 ngày đêm" "hài cốt liệt sĩ" site:chinhphu.vn', '"Ngân hàng gen" "ADN" "thân nhân liệt sĩ" "Cục C06" site:bocongan.gov.vn', '"xác định danh tính hài cốt liệt sĩ" ADN trao trả site:cand.com.vn']`
   - `requiredFields`: `['Thời điểm phát động chiến dịch', 'Tổng số hài cốt chưa xác định danh tính', 'Số mẫu ADN đã thu nhận', 'Số ca xác định thành công và ngày công bố số liệu']`
7. **Phần IV — Đổi mới, Toàn dân chăm sóc người có công & T07 (`src-doimoi-01`, `src-t07-01`, `src-vungsau-01`):**
   - `searchHints`: `['"Toàn dân chăm sóc người có công" 27/7 site:chinhphu.vn', '"Học viện Kỹ thuật và Công nghệ an ninh" "Đền ơn đáp nghĩa" OR "Thương binh - Liệt sĩ"', '"vùng sâu, vùng xa" tri ân liệt sĩ site:bocongan.gov.vn']`
   - `requiredFields`: `['Ảnh công khai lưu cục bộ .webp rộng >= 1000px', 'Tên tác giả hoặc đơn vị đăng tải', 'Mốc thời gian và địa bàn triển khai']`
8. **Phần V — Chống xuyên tạc lịch sử & lợi dụng văn học nghệ thuật (`src-vhnt-01`, `src-tutuong-01`):**
   - `searchHints`: `['"lợi dụng văn học, nghệ thuật" "chống phá" site:cand.com.vn', '"xuyên tạc lịch sử" "bảo vệ nền tảng tư tưởng" site:tapchicongsan.org.vn']`
   - `requiredFields`: `['Luận điểm phân tích chính thống', 'Dẫn chứng gốc đối chiếu cho bảng Fact-Check']`

---

## 4. TÁC VỤ 4: RÀ SOÁT & KHỬ GIỌNG AI TOÀN BỘ VĂN XUÔI TRONG `src/content/`

Đọc toàn bộ các file văn bản trong `src/content/*.ts` và `src/content/monograph/*.ts` (trừ 4 bài thơ ở Mục 1 và truyện ngắn ở Mục 2 đã sạch sẵn). Chỉnh sửa trực tiếp các đoạn ký sự, mở đầu, lời dẫn, tản văn, tiểu luận và phần kết theo đúng 6 quy tắc sau mà **không làm mất dữ kiện lịch sử, ngày tháng, tên riêng hoặc nhãn `[TRA CỨU CHÍNH THỐNG]`**:

1. **Xóa cấu trúc câu đối xứng sáo mòn:** Loại bỏ mẫu `"không chỉ ... mà còn ..."`, `"không đơn thuần là ..."`, các cụm 3 tính từ lặp nhịp (ví dụ: `"sâu sắc, chân thực và giàu nhân văn"`), và các vế giải thích thừa ở cuối câu (`"...qua đó nhấn mạnh..."`, `"...góp phần lan tỏa..."`, `"...phản ánh sâu sắc..."`).
2. **Xóa cụm từ lặp của AI:** Thay thế các cụm `"đóng vai trò then chốt"`, `"minh chứng sống động"`, `"bức thảm"`, `"ngọn hải đăng"`, `"hành trình đầy cảm xúc"`, `"tầm vóc lịch sử"`, `"nền tảng vững chắc"`, `"khắc họa sâu sắc"` bằng câu trực tiếp, bám vào chi tiết cụ thể (năm tháng, địa danh, sự việc, vật chứng).
3. **Động từ nối gọn và danh xưng nhất quán:** Dùng `"là"` thay cho `"đóng vai trò như một"`, `"đứng như một biểu tượng"`. Giữ nguyên một cách gọi nhất quán cho cùng nhân vật trong các câu gần nhau thay vì xoay vòng từ đồng nghĩa liên tục.
4. **Chuẩn hóa dấu câu tiếng Việt trong văn xuôi:** Loại bỏ dấu gạch ngang dài (`—`) dùng để chen vế giải thích trong câu văn xuôi (`paragraphs`, `narrative`, `lead`, `humanNarrative`). Tách thành câu ngắn hoặc thay bằng dấu phẩy, dấu ngoặc đơn. Chỉ giữ dấu `—` trong tiêu đề phân tách ngày tháng (ví dụ `27/7/1947 – 27/7/2027`) hoặc mã tiêu đề kỹ thuật.
5. **Bỏ định dạng máy móc trong văn xuôi:** Đoạn văn phân tích và ký sự phải viết thành đoạn văn tự nhiên có độ dài câu xen kẽ (câu ngắn xen câu dài). Không rải markdown in đậm hay biến đoạn ký sự thành gạch đầu dòng kiểu `- **Từ khóa:** Giải thích`.
6. **Bỏ kết đoạn lên lớp & mốc thời gian mơ hồ:** Thay `"trong những năm gần đây"`, `"gần đây"` bằng năm hoặc giai đoạn cụ thể (nếu chưa có số liệu thì gắn nhãn `[TRA CỨU CHÍNH THỐNG]`). Bỏ các câu kết bắt đầu bằng `"Tóm lại"`, `"Nhìn chung"`.

---

## 5. TÁC VỤ 5: NÂNG CẤP `scripts/audit-content.mjs` THÊM BỘ QUÉT DẤU HIỆU GIỌNG AI

Cập nhật `scripts/audit-content.mjs` (hoặc tạo mới và thêm script `"audit:content": "node scripts/audit-content.mjs"` trong `package.json`) để thực hiện thêm bước **Style Audit** trên toàn bộ chuỗi văn bản trong `src/content/**/*.{ts,json}` (bỏ qua comment và tiêu đề nguồn tham khảo):

1. **Cảnh báo cụm từ dấu hiệu AI (`AI_CLICHE_PATTERNS`):**
   - `/không chỉ[^.!?]{1,80}mà còn/giu`
   - `/không đơn thuần là/giu`
   - `/đóng vai trò (then chốt|quan trọng|như một)/giu`
   - `/minh chứng sống động/giu`
   - `/ngọn hải đăng|bức thảm|tầm vóc lịch sử|nền tảng vững chắc/giu`
   - `/qua đó (nhấn mạnh|khẳng định|góp phần)/giu`
   - `/trong những năm gần đây/giu`
   - `/^(tóm lại|nhìn chung)[,:]/gimu`
2. **Cảnh báo lạm dụng dấu gạch ngang dài (`—`) trong văn xuôi:**
   - Kiểm tra các chuỗi văn bản dài trên 80 ký tự nằm trong các trường `paragraphs`, `narrative`, `lead`, `humanNarrative`, `literaryCommentary` nếu chứa ký tự `—`.
3. **Báo cáo đầu ra trên terminal:**
   - In bảng tóm tắt rõ ràng gồm:
     - Tổng số nguồn `verified` / `pending` trong `sourcesRegistry`.
     - Danh sách đường dẫn ảnh/audio bị thiếu hoặc trỏ ra URL ngoài (`http://`, `https://`).
     - Tổng số cảnh báo giọng AI (`styleWarnings`) kèm tên file, dòng và cụm từ khớp.
   - Mặc định `styleWarnings` in cảnh báo (exit code `0`), chỉ trả exit code `1` khi chạy kèm cờ `--strict-style` (ví dụ `node scripts/audit-content.mjs --strict-style`).
4. Giữ nguyên hoặc bổ sung kiểm tra tỷ lệ nội dung: xác nhận `contentNature: 'archival-fact'` luôn có `sourceId` hợp lệ và truyện ngắn luôn có `disclaimerNote`.

---

## 6. KIỂM CHỨNG & BÁO CÁO KẾT QUẢ

Chạy lần lượt các lệnh sau bằng terminal trong CLI và xử lý triệt để mọi lỗi phát sinh:

```bash
npm run typecheck
node scripts/audit-content.mjs --strict-style
npm run build
```

*(Nếu `package.json` có script `build:offline`, chạy thêm `npm run build:offline` để xác nhận không vỡ bản USB).*

Kết thúc tác vụ bằng một báo cáo ngắn gồm:
1. Danh sách file đã tạo mới và chỉnh sửa.
2. Kết quả chạy `npm run typecheck`, `npm run audit:content` (số cảnh báo giọng AI trước và sau khi sửa, số nguồn `verified` vs `pending`).
3. Các điểm cần nhóm tác giả tiếp tục điền tư liệu thật từ nguồn chính thống.