import type { TechnicalTransferSpec } from '../../types/monograph';
import { SITE_META } from '../siteMeta';

export const PART_6_META = {
  partId: 'PART_6' as const,
  code: 'PHẦN VI',
  title: 'Hồ sơ Kỹ thuật, Chuyển giao & Thư mục Nguồn',
  subtitle:
    'Kiến trúc chuyển đổi số, phương án triển khai thực tế tại Học viện T07, phổ biến tới vùng sâu vùng xa và bảng chỉ mục nguồn kiểm chứng toàn tập.',
  targetPages: 22,
};

export const TECHNICAL_TRANSFER_SPEC: TechnicalTransferSpec = {
  architectureOverview: [
    'Kiến trúc 3 tầng trải nghiệm dùng chung một kho dữ liệu TypeScript (`src/content/`): Trục Web Scrollytelling (`#/`), Kho Hồ sơ Mở rộng (`#/vault`) và Động cơ Sách in A4 (`#/print-book`).',
    'Code-splitting bằng `React.lazy` giúp trục Web chính `#/` tải nhanh, không gánh DOM của kho lưu trữ 200 trang.',
    '100% tài nguyên tĩnh (4 bộ font tiếng Việt `@fontsource/*`, ảnh tư liệu, âm thanh `.wav`/`.mp3`, mã QR SVG cục bộ) được đóng gói trong project, không phụ thuộc CDN ngoài.',
  ],
  offlineUsbGuide: [
    'Chạy lệnh `npm run build:offline` để đóng gói toàn bộ ứng dụng vào thư mục `dist-offline/`.',
    'Trên Windows 10/11, nhấp đúp `Chay_Tac_Pham.bat` (sử dụng PowerShell `HttpListener` tích hợp sẵn trên cổng `8727`), không cần cài Node.js hay Python.',
    'Tương thích hoàn toàn môi trường không có Internet tại hội trường chấm thi hoặc các đơn vị cơ sở.',
  ],
  portalIntegrationPlan: [
    'Triển khai bản build tĩnh lên Cổng Thông tin điện tử Học viện Kỹ thuật và Công nghệ an ninh (T07) hoặc tên miền riêng qua HTTPS.',
    'Tích hợp mã QR SVG trỏ thẳng tới phiên bản web trên trang phụ bìa sách in A4 để kết nối mượt giữa ấn phẩm giấy và trải nghiệm đa phương tiện.',
  ],
  remoteOutreachPlan: [
    'Đóng gói bản Offline USB gửi tới Công an các xã vùng sâu, vùng xa, biên giới, hải đảo và các buổi sinh hoạt chính trị, giáo dục truyền thống.',
    'Xuất bản ấn phẩm PDF A4 gửi tặng thân nhân các gia đình liệt sĩ, thương binh và lưu trữ tại Thư viện Học viện T07.',
  ],
  uiShowcaseCaptures: [
    {
      id: 'ui-1',
      title: 'Trục ký sự tương tác & Bàn lưu trữ không gian',
      imageUrl: './assets/archives/di-tich-27-7.jpg',
      caption:
        'Giao diện Chương 1 kết hợp bản đồ 3 tọa độ lịch sử, thẻ lật 3D hai mặt và đèn soi tư liệu.',
    },
    {
      id: 'ui-2',
      title: 'Không gian tưởng niệm 3D & Nghi thức giữ 3 giây',
      imageUrl: './assets/documentary/cand-thap-nen-tri-an.jpg',
      caption:
        'Cảnh 3D Three.js Bức tường Ký ức kèm chế độ dự phòng 2D Parallax tự động cho máy văn phòng.',
    },
  ],
};

export const PART_6_AUTHORS = SITE_META.authors;
