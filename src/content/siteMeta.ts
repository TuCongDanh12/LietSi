import type { ArchivalSource, ChapterNavItem } from '../types/content';

export const SITE_META = {
  title: 'Những Dòng Tên Không Khuất',
  subtitle: 'Từ dấu mực xưa đến ánh đèn hôm nay',
  occasion:
    'Tác phẩm đa phương tiện hưởng ứng Cuộc thi sáng tác, quảng bá tác phẩm văn học, nghệ thuật kỷ niệm 80 năm Ngày Thương binh - Liệt sĩ (27/7/1947 – 27/7/2027)',
  planReference:
    'Kế hoạch số 6494/KH-T07-P2 ngày 28/12/2026 của Học viện Kỹ thuật và Công nghệ an ninh (T07)',
  editionNote:
    'Ấn phẩm lưu trữ số tương tác — Phiên bản biên tập trực tuyến & đóng gói độc lập',
  institution: 'Học viện Kỹ thuật và Công nghệ an ninh (T07)',
  editionLabel: 'ẤN PHẨM LƯU TRỮ SỐ TƯƠNG TÁC // HỒ SƠ KÝ ỨC T07',
  anniversaryRange: '27/7/1947 — 27/7/2027',
  publicUrl: 'https://github.com/TuCongDanh12/LietSi',
  authors: [
    {
      name: '[ĐIỀN HỌ TÊN THÀNH VIÊN 1]',
      role: 'Trưởng nhóm — Kiến trúc kỹ thuật & Lập trình tương tác',
      unit: 'Học viện Kỹ thuật và Công nghệ an ninh',
    },
    {
      name: '[ĐIỀN HỌ TÊN THÀNH VIÊN 2]',
      role: 'Biên tập nội dung, kiểm chứng tư liệu & nguồn dẫn',
      unit: 'Học viện Kỹ thuật và Công nghệ an ninh',
    },
  ],
  disclaimer:
    'Toàn bộ thông tin lịch sử, tên nhân vật và tư liệu trong tác phẩm đều được tổng hợp từ nguồn công bố chính thống, công khai của các cơ quan Nhà nước, Bộ Công an và báo chí cách mạng Việt Nam; không chứa thông tin thuộc phạm vi bí mật Nhà nước và ngành Công an.',
};

export const CHAPTER_NAV_ITEMS: ChapterNavItem[] = [
  {
    id: 'prologue',
    code: 'MỞ ĐẦU',
    title: 'Nghi thức mở hồ sơ ký ức',
    subtitle: '80 năm Ngày Thương binh - Liệt sĩ (27/7/1947 – 27/7/2027)',
  },
  {
    id: 'chapter-1-profile-1',
    code: 'CHƯƠNG 01 // HỒ SƠ 01',
    title: 'Anh hùng Liệt sĩ Võ Thị Sáu',
    subtitle: 'Kháng chiến chống thực dân Pháp (1933 – 23/01/1952)',
  },
  {
    id: 'chapter-1-profile-2',
    code: 'CHƯƠNG 01 // HỒ SƠ 02',
    title: 'Đặng Anh Quân • Đỗ Đức Việt • Nguyễn Đình Phúc',
    subtitle: 'Giữa thời bình — Mặt trận cứu nạn, cứu hộ (01/08/2022)',
  },
  {
    id: 'chapter-1-profile-3',
    code: 'CHƯƠNG 01 // HỒ SƠ 03',
    title: 'Khởi nguồn 27/7/1947 & Dấu ấn người trở về',
    subtitle: 'Đạo lý 80 năm & Thương binh Công an nhân dân',
  },
  {
    id: 'chapter-2-data',
    code: 'CHƯƠNG 02 // NHỊP 2.1',
    title: '500 Ngày Đêm Gọi Tên Người Trở Về',
    subtitle: 'Dữ liệu & Khoa học tri ân',
  },
  {
    id: 'chapter-2-dna',
    code: 'CHƯƠNG 02 // NHỊP 2.2',
    title: 'Khi thuật toán mang nhịp đập ký ức',
    subtitle: 'Quy trình 4 bước đối sánh ADN',
  },
  {
    id: 'chapter-2-restoration',
    code: 'CHƯƠNG 02 // NHỊP 2.3',
    title: 'Trả lại ánh sáng cho những khuôn mặt xưa',
    subtitle: 'Phục chế tư liệu số',
  },
  {
    id: 'chapter-3-documentary',
    code: 'CHƯƠNG 03 // PHẦN 3.1',
    title: 'Ánh Đèn Không Tắt',
    subtitle: 'Phóng sự ảnh Đền ơn đáp nghĩa',
  },
  {
    id: 'chapter-3-memorial',
    code: 'CHƯƠNG 03 // PHẦN 3.2',
    title: 'Bức tường Ký ức',
    subtitle: 'Không gian tưởng niệm & Thắp nến tri ân',
  },
  {
    id: 'epilogue',
    code: 'PHẦN KẾT',
    title: 'Giữ gìn ký ức là giữ gìn nền tảng của tương lai',
    subtitle: 'Lời hứa thế hệ & Danh mục nguồn trích dẫn',
  },
];

export const ARCHIVAL_SOURCES: ArchivalSource[] = [
  {
    id: 'src-plan-6494',
    archiveCode: 'VB-T07-6494',
    title:
      'Kế hoạch số 6494/KH-T07-P2 về tổ chức cuộc thi sáng tác và quảng bá các tác phẩm văn học, nghệ thuật hướng tới kỷ niệm 80 năm Ngày Thương binh - Liệt sĩ (27/7/1947 – 27/7/2027)',
    authorOrAgency: 'Học viện Kỹ thuật và Công nghệ an ninh (T07), Bộ Công an',
    publisher: 'Học viện Kỹ thuật và Công nghệ an ninh (T07)',
    publishedDate: '28/12/2026',
    url: 'https://bocongan.gov.vn/',
    verificationStatus: 'verified',
    verificationNote:
      'Văn bản định hướng mục đích, yêu cầu, đề tài trọng tâm và chuyển đổi số của tác phẩm.',
  },
  {
    id: 'src-vts-01',
    archiveCode: 'TL-LS-01',
    title:
      'Hồ sơ tư liệu lịch sử về Anh hùng Lực lượng vũ trang nhân dân, Liệt sĩ Võ Thị Sáu (1933–1952)',
    authorOrAgency: 'Bảo tàng Công an nhân dân / Báo Công an nhân dân / Báo Nhân Dân',
    publisher: 'cand.com.vn / nhandan.vn / Wikimedia Commons',
    publishedDate: 'Lưu trữ lịch sử (Truy tặng AHLLVTND 1993)',
    url: 'https://cand.com.vn/Kinh-te-Van-hoa-The-thao/Huyen-thoai-ve-co-S%C3%A1u-linh-thieng-i388657/',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đối chiếu năm sinh (1933), đơn vị (Đội Công an xung phong quận Đất Đỏ), ngày hy sinh (23/01/1952) và năm truy tặng AHLLVTND (1993). Cần bổ sung số quyết định truy tặng cụ thể.',
  },
  {
    id: 'src-cg-01',
    archiveCode: 'TL-TB-01',
    title:
      'Tư liệu báo chí chính thống về 03 liệt sĩ Cảnh sát PCCC và CNCH Công an quận Cầu Giấy hy sinh khi làm nhiệm vụ ngày 01/08/2022',
    authorOrAgency: 'Báo Công an nhân dân / Báo Nhân Dân',
    publisher: 'cand.vn / nhandan.vn',
    publishedDate: '02/08/2022',
    url: 'https://cand.vn/cac-anh-hy-sinh-de-nguoi-dan-duoc-song-post662596.html',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đối chiếu họ tên, năm sinh (1977, 1998, 2003), địa điểm 231 Quan Hoa và quá trình cứu 8 người dân thoát nạn.',
  },
  {
    id: 'src-cg-02',
    archiveCode: 'TL-TB-02',
    title:
      'Quyết định số 928/QĐ-TTg cấp Bằng Tổ quốc ghi công, truy tặng Huân chương Chiến công hạng Nhất và truy thăng cấp bậc hàm vượt cấp cho 03 liệt sĩ',
    authorOrAgency: 'Chính phủ / Bộ Công an',
    publisher: 'baochinhphu.vn / bocongan.gov.vn',
    publishedDate: '02/08/2022',
    url: 'https://baochinhphu.vn/cap-bang-to-quoc-ghi-cong-cho-3-liet-si-hy-sinh-khi-thuc-hien-nhiem-vu-chua-chay-102220802215304333.htm',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đã xác thực Quyết định số 928/QĐ-TTg ngày 02/08/2022 cấp Bằng Tổ quốc ghi công và truy thăng cấp bậc hàm Thượng tá Đặng Anh Quân, Thượng úy Đỗ Đức Việt, Hạ sĩ Nguyễn Đình Phúc.',
  },
  {
    id: 'src-277-01',
    archiveCode: 'TL-277-01',
    title:
      'Lịch sử ra đời Ngày Thương binh - Liệt sĩ (27/07/1947) tại Đại Từ, Thái Nguyên và Thư Chủ tịch Hồ Chí Minh (17/07/1947)',
    authorOrAgency: 'Chủ tịch Hồ Chí Minh / Cổng TTĐT TP.HCM & Báo Nhân Dân',
    publisher: 'hochiminhcity.gov.vn / nhandan.vn / thainguyen.gov.vn',
    publishedDate: '17/07/1947 (Lưu trữ di tích Quốc gia 1997)',
    url: 'https://ubmttq.hochiminhcity.gov.vn/tin-tuc/chitiet/3371/chu-tich-ho-chi-minh-voi-thuong-binh-va-gia-dinh-liet-si',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đã đối chiếu địa danh Đại Từ, Thái Nguyên và trích dẫn nguyên văn Thư Chủ tịch Hồ Chí Minh đề ngày 17/07/1947.',
  },
  {
    id: 'src-277-02',
    archiveCode: 'TL-277-02',
    title: 'Chuyện về thượng tá thương binh có “duyên” bắt truy nã',
    authorOrAgency: 'Báo Công an nhân dân',
    publisher: 'cand.vn',
    publishedDate: 'Lưu trữ Báo CAND',
    url: 'https://cand.vn/Phong-su/Chuyen-ve-thuong-ta-thuong-binh-co-duyen-bat-truy-na-i441291/',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Nguồn phóng sự chính thức về Thượng tá Đào Anh Tuấn (PC52 Công an TP. Hà Nội) và hình ảnh biểu dương thương binh CAND từ Báo Nhân Dân.',
  },
  {
    id: 'src-500-01',
    archiveCode: 'TL-500-01',
    title:
      'Tìm lại danh tính liệt sĩ – Mệnh lệnh từ trái tim và hành động “gần dân nhất” (Chiến dịch 500 ngày đêm)',
    authorOrAgency: 'Học viện Chính trị CAND / Báo Nhân Dân / Chính phủ',
    publisher: 'hvctcand.bocongan.gov.vn / nhandan.vn',
    publishedDate: '2026',
    url: 'https://hvctcand.bocongan.gov.vn/tim-lai-danh-tinh-liet-si-menh-lenh-tu-trai-tim-va-hanh-dong-gan-dan-nhat-8793',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đối chiếu mốc phát động Chiến dịch 500 ngày đêm (15/03/2026) hướng tới kỷ niệm 80 năm Ngày 27/7.',
  },
  {
    id: 'src-500-02',
    archiveCode: 'TL-500-02',
    title:
      'Xây dựng Ngân hàng gen (ADN) liệt sĩ chưa xác định được thông tin và thân nhân liệt sĩ',
    authorOrAgency: 'Bộ Công an / Báo Nhân Dân / Báo Công an TP.HCM',
    publisher: 'baochinhphu.vn / bocongan.gov.vn / nhandan.vn',
    publishedDate: '24/06/2026',
    url: 'https://baochinhphu.vn/thu-nhan-300000-mau-adn-day-nhanh-xac-dinh-danh-tinh-hai-cot-liet-si-102260624104042479.htm',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đối chiếu chủ trương triển khai Ngân hàng gen quốc gia, ứng dụng giải trình tự gen thế hệ mới (NGS/SNP) và thu nhận hàng trăm nghìn mẫu ADN thân nhân.',
  },
  {
    id: 'src-cand-archive',
    archiveCode: 'TL-ANH-01',
    title:
      'Nguồn ảnh tư liệu lịch sử và hoạt động Đền ơn đáp nghĩa trong Công an nhân dân',
    authorOrAgency: 'Báo Nhân Dân / Báo Công an TP.HCM / Cổng TTĐT Thái Nguyên',
    publisher: 'cand.vn / nhandan.vn / thainguyen.gov.vn',
    publishedDate: 'Tổng hợp 2022–2026',
    url: 'https://cand.vn/Hoat-dong-LL-CAND/cong-an-cac-don-vi-dia-phuong-tiep-tuc-tri-an-nhan-ngay-thuong-binh-liet-si-i776224/',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Ảnh tư liệu công khai phục vụ mục đích tuyên truyền, giáo dục truyền thống và dự thi.',
  },
];
