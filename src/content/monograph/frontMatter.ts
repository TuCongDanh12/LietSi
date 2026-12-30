import { PROLOGUE_DATA } from '../prologue';
import { SITE_META } from '../siteMeta';

export const MONOGRAPH_FRONT_MATTER = {
  title: SITE_META.title,
  subtitle: SITE_META.subtitle,
  occasion: SITE_META.occasion,
  planReference: SITE_META.planReference,
  institution: SITE_META.institution,
  anniversaryRange: SITE_META.anniversaryRange,
  publicUrl: SITE_META.publicUrl,
  disclaimer: SITE_META.disclaimer,
  forewordTitle: 'Lời nói đầu',
  forewordParagraphs: [
    'Tám mươi năm kể từ ngày Chủ tịch Hồ Chí Minh ký Sắc lệnh số 20/SL và gửi bức thư đầu tiên nhân Ngày Thương binh toàn quốc (27/7/1947 – 27/7/2027), lịch sử dân tộc đã đi qua những chặng đường đầy hy sinh nhưng cũng vô cùng vẻ vang. Trong dòng chảy chung ấy, lực lượng Công an nhân dân luôn đứng ở tuyến đầu bảo vệ Đảng, bảo vệ Nhà nước và giữ gìn cuộc sống bình yên cho Nhân dân.',
    'Chuyên khảo "Những Dòng Tên Không Khuất" được thực hiện theo Kế hoạch số 6494/KH-T07-P2 ngày 28/12/2026 của Học viện Kỹ thuật và Công nghệ an ninh (T07), vận hành song song trên ba tầng trải nghiệm từ một kho tư liệu thống nhất: ấn phẩm web tương tác đa phương tiện, kho hồ sơ mở rộng trực tuyến và bản sách chuyên khảo in khổ A4.',
    'Mỗi trang viết, bức ảnh và số liệu trong chuyên khảo này đều tuân thủ nguyên tắc trung thực tuyệt đối với nguồn công bố chính thống của Đảng, Nhà nước, Bộ Công an và báo chí cách mạng Việt Nam.',
  ],
  prologueLines: PROLOGUE_DATA.lines,
  usbLaunchSteps: [
    'Cắm USB vào máy tính Windows 10/11 (không cần kết nối Internet).',
    'Mở thư mục gốc USB và nhấp đúp vào tệp Chay_Tac_Pham.bat.',
    'Trình duyệt mặc định sẽ tự động mở tác phẩm tại địa chỉ http://localhost:8727/.',
  ],
};
