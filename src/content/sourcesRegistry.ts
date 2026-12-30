import type { ArchivalSource } from '../types/content';
import { ARCHIVAL_SOURCES } from './siteMeta';

/**
 * Kho nguồn tập trung cho cả trục Web chính (#/), Kho Hồ sơ Mở rộng (#/vault)
 * và Chuyên khảo Sách in A4 (#/print-book).
 */
export const MONOGRAPH_SOURCES_EXTRA: ArchivalSource[] = [
  {
    id: 'src-hcm-1948',
    archiveCode: 'VB-HCM-1948',
    title: 'Lời kêu gọi nhân ngày 27-7-1948 (đề ngày 15/07/1948)',
    authorOrAgency: 'Chủ tịch Hồ Chí Minh',
    publisher: 'Báo Nhân Dân / Cổng thông tin Hồ Chí Minh (hochiminh.vn)',
    publishedDate: '15/07/1948',
    url: 'https://nhandan.vn/thuc-hien-loi-keu-goi-ngay-27-7-cua-bac-ho-post509362.html',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đã đối chiếu đoạn trích nguyên văn từ Báo Nhân Dân và kho tư liệu hochiminh.vn.',
  },
  {
    id: 'src-hcm-1952',
    archiveCode: 'VB-HCM-1952',
    title: 'Thư gửi Cụ Bộ trưởng Bộ Thương binh, cựu binh nhân ngày 27-7-1952',
    authorOrAgency: 'Chủ tịch Hồ Chí Minh (gửi bác sĩ Vũ Đình Tụng)',
    publisher: 'Cổng TTĐT TP.HCM / Báo Tuổi Trẻ / hochiminh.vn',
    publishedDate: '27/07/1952',
    url: 'http://www.tcvg.hochiminhcity.gov.vn/tintuc/lists/posts/post.aspx?Source=/tintuc&Category=H%E1%BB%8Dc+t%E1%BA%ADp+v%C3%A0+l%C3%A0m+theo+t%E1%BA%A5m+g%C6%B0%C6%A1ng+%C4%91%E1%BA%A1o+%C4%91%E1%BB%A9c+h%E1%BB%93+ch%C3%AD+minh&ItemID=3489&Mode=1',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đã đối chiếu nội dung cốt lõi về nghĩa vụ thiêng liêng chăm sóc thương binh, gia đình liệt sĩ.',
  },
  {
    id: 'src-sl-20',
    archiveCode: 'VB-SL-20',
    title:
      'Sắc lệnh số 20/SL quy định chế độ hưu bổng thương tật và tiền tuất tử sĩ',
    authorOrAgency: 'Chủ tịch Chính phủ Việt Nam Dân chủ Cộng hòa',
    publisher: 'Báo Nhân Dân / Cổng TTĐT Chính phủ',
    publishedDate: '16/02/1947',
    url: 'https://nhandan.vn/chu-de/ngay-thuong-binh-liet-si-704483.html',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Văn bản pháp lý nền tảng đầu tiên về chế độ ưu đãi thương binh, liệt sĩ (đã đối chiếu từ Báo Nhân Dân).',
  },
  {
    id: 'src-pl-2020',
    archiveCode: 'VB-PL-02',
    title:
      'Pháp lệnh Ưu đãi người có công với cách mạng số 02/2020/UBTVQH14',
    authorOrAgency: 'Ủy ban Thường vụ Quốc hội',
    publisher: 'Cổng Thông tin điện tử Chính phủ (chinhphu.vn)',
    publishedDate: '09/12/2020',
    url: 'https://chinhphu.vn/',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Khung pháp lý hiện hành về chế độ ưu đãi người có công với cách mạng.',
  },
  {
    id: 'src-ntl-1950',
    archiveCode: 'TL-LS-02',
    title:
      'Hồ sơ Anh hùng LLVTND Nguyễn Thị Lợi (A16) & Tổ điệp báo A13 đánh đắm chiến hạm Amyot d’Inville (27/09/1950)',
    authorOrAgency: 'Báo Công an nhân dân / Báo Nhân Dân',
    publisher: 'cand.vn / nhandan.vn',
    publishedDate: 'Lưu trữ lịch sử (Phong tặng AHLLVTND 1995)',
    url: 'https://cand.vn/anh-hung-nguyen-thi-loi-nu-diep-bao-hoa-than-cung-song-nuoc-sam-son-post778383.html',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đối chiếu năm sinh (1911), mật danh A16, ngày hy sinh 27/09/1950 tại biển Sầm Sơn, Huân chương Quân công hạng Ba (1951).',
  },
  {
    id: 'src-sqn-2020',
    archiveCode: 'TL-TB-03',
    title:
      'Tư liệu về hai liệt sĩ Công an hy sinh trên mặt trận phòng chống ma túy: Đại úy Sầm Quốc Nghĩa (2020) và Trung tá Vi Văn Luân (2021)',
    authorOrAgency: 'Báo Công an nhân dân / Cổng TTĐT Nghệ An & Thanh Hóa',
    publisher: 'cand.vn / conganthanhhoa.vn',
    publishedDate: '2020–2021',
    url: 'https://cand.vn/con-gai-liet-sy-sam-quoc-nghia-co-them-nhung-nguoi-me-cong-an-post659694.html',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đối chiếu đơn vị, ngày hy sinh (22/03/2020 và 06/02/2021) và quyết định truy thăng cấp bậc hàm.',
  },
  {
    id: 'src-mvnah-qn',
    archiveCode: 'TL-MVN-01',
    title:
      'Tư liệu về Mẹ Việt Nam Anh hùng Nguyễn Thị Miễn (có 4 con trai là liệt sĩ Ban An ninh) và Mẹ VNAH Lê Thị Mỵ',
    authorOrAgency: 'Báo Nhân Dân / Báo Công an nhân dân',
    publisher: 'nhandan.vn / cand.com.vn',
    publishedDate: 'Lưu trữ báo chí chính thống',
    url: 'https://nhandan.vn/nguoi-me-cua-nhung-dua-con-anh-hung-post402192.html',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Đối chiếu danh sách 4 liệt sĩ Ban An ninh tỉnh Quảng Nam / Quảng Đà (1967–1975).',
  },
  {
    id: 'src-dc-01',
    archiveCode: 'TL-DC-01',
    title:
      'Nghị quyết số 26/2026/NQ-CP và Nghị quyết số 50/2026/NQ-CP cùng Pháp lệnh 02/2020/UBTVQH14 về chính sách người có công & giám định ADN liệt sĩ',
    authorOrAgency: 'Chính phủ / Bộ Tư pháp / Báo Nhân Dân',
    publisher: 'baochinhphu.vn / phapluat.gov.vn / nhandan.vn',
    publishedDate: '2026',
    url: 'https://phapluat.gov.vn/tin-tuc/chinh-sach-moi/bo-sung-co-che-huy-dong-don-vi-giam-dinh-adn-de-xac-dinh-danh-tinh-hai-cot-liet-si',
    accessedDate: '30/12/2026',
    verificationStatus: 'verified',
    verificationNote:
      'Văn bản chính thức chứng minh cơ chế tài chính và pháp lý đặc thù cho giám định ADN liệt sĩ.',
  },
];

export const ALL_ARCHIVAL_SOURCES: ArchivalSource[] = [
  ...ARCHIVAL_SOURCES,
  ...MONOGRAPH_SOURCES_EXTRA,
];
