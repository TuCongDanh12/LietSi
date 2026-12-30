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
  forewordTitle: 'Lời ngỏ nghệ thuật',
  forewordParagraphs: [
    'Tám mươi năm kể từ ngày Chủ tịch Hồ Chí Minh ký Sắc lệnh số 20/SL và gửi bức thư đầu tiên nhân Ngày Thương binh toàn quốc (27/7/1947 – 27/7/2027), lịch sử dân tộc đã đi qua những chặng đường đầy hy sinh nhưng cũng vô cùng vẻ vang. Trong dòng chảy chung ấy, lực lượng Công an nhân dân luôn kề vai sát cánh cùng Quân đội và Nhân dân, đứng ở tuyến đầu bảo vệ Đảng, bảo vệ Nhà nước và giữ gìn cuộc sống bình yên cho Tổ quốc.',
    'Hưởng ứng Kế hoạch số 6494/KH-T07-P2 ngày 28/12/2026 của Học viện Kỹ thuật và Công nghệ an ninh (T07), tác phẩm “Những Dòng Tên Không Khuất” được sáng tác như một cuộc đối thoại giữa ký ức và hiện tại — hòa nhịp cùng tinh thần phát triển văn hóa, con người Việt Nam theo định hướng của Nghị quyết Đại hội đại biểu toàn quốc lần thứ XIV của Đảng và Nghị quyết số 80-NĐ/TW ngày 07/01/2026 của Bộ Chính trị về phát triển văn hóa Việt Nam.',
    'Tác phẩm phân tách minh bạch giữa hai mạch viết: mạch Tư liệu lịch sử xác thực (gắn mã đối chiếu nguồn công khai chính thống) và mạch Sáng tác văn học gốc (thơ, tùy bút, tản văn, truyện ngắn hư cấu nghệ thuật lấy cảm hứng từ hiện thực). Mỗi dòng chữ đều hướng tới một điều giản dị: giữ cho những dòng tên của thế hệ đi trước không bao giờ khuất lấp trong tâm thức thế hệ hôm nay.',
  ],
  prologueLines: PROLOGUE_DATA.lines,
  usbLaunchSteps: [
    'Cắm USB vào máy tính Windows 10/11 (không cần kết nối Internet).',
    'Mở thư mục gốc USB và nhấp đúp vào tệp Chay_Tac_Pham.bat.',
    'Trình duyệt mặc định sẽ tự động mở tác phẩm tại địa chỉ http://localhost:8727/.',
  ],
};
