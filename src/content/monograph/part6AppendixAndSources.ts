import type {
  PromoVideoScene,
  TechnicalSafeguardItem,
  TechnicalTransferSpec,
} from '../../types/monograph';
import { SITE_META } from '../siteMeta';

export const PART_6_META = {
  partId: 'PART_6' as const,
  code: 'PHẦN VI',
  title: 'Phụ lục Chuyển giao & Thư mục Nguồn Kiểm chứng',
  subtitle:
    'Kịch bản Video Promo 6 phân cảnh (2 phút 30 giây), giải pháp kỹ thuật chuyển giao thực tế tại Học viện T07 và bảng chỉ mục nguồn kiểm chứng toàn tập.',
  targetPages: 20,
};

export const TECHNICAL_SAFEGUARDS: TechnicalSafeguardItem[] = [
  {
    id: 'sg-sha256',
    title: 'Mã băm toàn vẹn SHA-256 cho tệp tư liệu gốc',
    problemAddressed:
      'Ngăn chặn việc đánh tráo hoặc chỉnh sửa ngầm ảnh tư liệu lịch sử sau khi số hóa.',
    architectureNote:
      'Mỗi bản quét gốc độ phân giải cao được tính hàm băm SHA-256 và lưu kèm trong hồ sơ xuất xứ.',
    t07Application:
      'Học viên Học viện Kỹ thuật và Công nghệ an ninh ứng dụng kiểm tra toàn vẹn kho tư liệu số của đơn vị.',
  },
  {
    id: 'sg-provenance',
    title: 'Siêu dữ liệu xuất xứ (Content Provenance & Inline Citation)',
    problemAddressed:
      'Khắc phục tình trạng thông tin lịch sử bị tách rời khỏi nguồn công bố khi chia sẻ trên mạng.',
    architectureNote:
      'Gắn chặt mã nguồn `[TL-...]` và trạng thái kiểm chứng `verified/pending` trực tiếp vào từng đoạn văn và chú thích ảnh.',
    t07Application:
      'Triển khai trực tiếp trên nền tảng ấn phẩm "Những Dòng Tên Không Khuất".',
  },
  {
    id: 'sg-offline',
    title: 'Kiến trúc đóng gói độc lập không phụ thuộc máy chủ ngoài',
    problemAddressed:
      'Bảo đảm tính ổn định, an toàn thông tin và khả năng truy cập tại vùng sâu, vùng xa, biên giới, hải đảo.',
    architectureNote:
      'Bundle toàn bộ font chữ, ảnh, âm thanh và mã nguồn tĩnh thành gói USB 1-click chạy qua localhost HTTP.',
    t07Application:
      'Phục vụ sinh hoạt chính trị và giáo dục truyền thống tại các đơn vị cơ sở.',
  },
];

export const TECHNICAL_TRANSFER_SPEC: TechnicalTransferSpec = {
  architectureOverview: [
    'Kiến trúc 3 tầng trải nghiệm dùng chung một kho dữ liệu TypeScript (`src/content/`): Trục Web Scrollytelling (`#/`), Kho Hồ sơ Mở rộng (`#/vault`) và Ấn phẩm Chuyên khảo A4 (`#/print-book`).',
    '100% tài nguyên tĩnh (4 bộ font tiếng Việt `@fontsource/*`, ảnh tư liệu, âm thanh, mã QR SVG cục bộ) được đóng gói trong dự án, chạy hoàn toàn độc lập không phụ thuộc CDN ngoài.',
  ],
  offlineUsbGuide: [
    'Chạy lệnh `npm run build:offline` để đóng gói toàn bộ ứng dụng vào thư mục `dist-offline/`.',
    'Trên Windows 10/11, nhấp đúp `Chay_Tac_Pham.bat` (PowerShell `HttpListener` trên cổng `8727`), tương thích hội trường chấm thi không cần Internet.',
  ],
  portalIntegrationPlan: [
    'Triển khai bản build tĩnh lên Cổng Thông tin điện tử Học viện Kỹ thuật và Công nghệ an ninh (T07) qua HTTPS.',
    'Tích hợp mã QR SVG trỏ thẳng tới phiên bản web trên trang phụ bìa sách in A4 để kết nối mượt giữa ấn phẩm giấy và đa phương tiện.',
  ],
  remoteOutreachPlan: [
    'Đóng gói bản Offline USB gửi tới Công an các xã vùng sâu, vùng xa, biên giới, hải đảo phục vụ sinh hoạt chính trị.',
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

export const PROMO_VIDEO_SCENES: PromoVideoScene[] = [
  {
    sceneIndex: 1,
    timecode: '00:00 – 00:20',
    visualCue:
      'Mở màn nền than đen, chữ "Những Dòng Tên Không Khuất" và hạt bụi vàng chậm rãi chuyển sáng, lướt qua dòng dẫn mở đầu.',
    voiceoverText:
      'Tám mươi năm kể từ mùa thu năm 1947, có những dòng tên đã đi vào trang sử chung của Tổ quốc, và có những dòng tên vẫn đang lặng lẽ đợi ngày trở về.',
    musicMood: 'Đàn bầu tĩnh lặng, nhịp chậm',
    linkedRouteOrAnchor: 'hero-cover',
  },
  {
    sceneIndex: 2,
    timecode: '00:20 – 00:50',
    visualCue:
      'Di chuyển mượt qua bản đồ 3 tọa độ, mở thẻ hồ sơ Anh hùng Liệt sĩ Võ Thị Sáu và 03 chiến sĩ PCCC Cầu Giấy.',
    voiceoverText:
      'Từ cô gái Đất Đỏ mười chín tuổi trước pháp trường Côn Đảo, đến những chiến sĩ Cảnh sát phòng cháy chữa cháy lao vào biển lửa giữa thời bình — mỗi thời đại đều khắc một dấu son vì nhân dân phục vụ.',
    musicMood: 'Trầm hùng, tiết tấu chắc',
    linkedRouteOrAnchor: 'chapter-1',
  },
  {
    sceneIndex: 3,
    timecode: '00:50 – 01:20',
    visualCue:
      'Chuyển qua 4 nhịp dữ liệu Chiến dịch 500 ngày đêm, chuỗi đối sánh ADN và thanh kéo Phòng tối phục chế chân dung.',
    voiceoverText:
      'Khi thời gian làm phai mờ những tờ giấy báo tử, khoa học giải mã ADN và Ngân hàng gen thân nhân trở thành nhịp cầu nối người đã khuất với gia đình.',
    musicMood: 'Nhân văn, ấm áp',
    linkedRouteOrAnchor: 'chapter-2',
  },
  {
    sceneIndex: 4,
    timecode: '01:20 – 01:45',
    visualCue:
      'Dừng nhẹ ở đoạn chuyển "Từ ký ức tới đất nước đổi mới hôm nay" và dải ảnh phóng sự Đền ơn đáp nghĩa.',
    voiceoverText:
      'Tri ân không chỉ là ngoái nhìn quá khứ. Dưới ánh sáng đổi mới hôm nay, thế hệ trẻ Học viện Kỹ thuật và Công nghệ an ninh giữ gìn ký ức bằng tri thức và văn hóa.',
    musicMood: 'Sáng rõ, hy vọng',
    linkedRouteOrAnchor: 'chapter-3',
  },
  {
    sceneIndex: 5,
    timecode: '01:45 – 02:10',
    visualCue:
      'Cuộn tới Bức tường Ký ức 3D, thực hiện thao tác giữ 3 giây thắp sáng một ngọn nến tri ân.',
    voiceoverText:
      'Ba giây tĩnh lặng giữa nhịp sống số, để mỗi ngọn nến thắp lên là một lời hứa không lãng quên.',
    musicMood: 'Sâu lắng, vang nhẹ',
    linkedRouteOrAnchor: 'chapter-3-memorial',
  },
  {
    sceneIndex: 6,
    timecode: '02:10 – 02:30',
    visualCue:
      'Kết ở trang Lời kết với thông điệp Học viện T07 và 17 nguồn lưu trữ đối chứng công khai.',
    voiceoverText:
      'Những Dòng Tên Không Khuất — Tác phẩm dự thi của tập thể học viên Học viện Kỹ thuật và Công nghệ an ninh.',
    musicMood: 'Lắng đọng, trang nghiêm',
    linkedRouteOrAnchor: 'epilogue-section',
  },
];

export const PART_6_AUTHORS = SITE_META.authors;
