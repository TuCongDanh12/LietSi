import {
  DATA_BEATS,
  DNA_SECTION_META,
  DNA_STEPS,
  RESTORATION_META,
  RESTORATION_PAIRS,
} from '../chapter2Campaign';

export const PART_3_META = {
  partId: 'PART_3' as const,
  code: 'PHẦN III',
  title: 'Chiến dịch 500 Ngày Đêm & Khoa học Tìm Tên',
  subtitle:
    'Toàn cảnh Chiến dịch 500 ngày đêm, chuyên khảo phổ thông hóa công nghệ giải mã ADN thế hệ mới (NGS/SNP) và hồ sơ Phòng tối phục chế ảnh.',
  targetPages: 36,
};

export const PART_3_CAMPAIGN_DATA = {
  dataBeats: DATA_BEATS,
  dnaSectionMeta: DNA_SECTION_META,
  dnaSteps: DNA_STEPS,
  restorationMeta: RESTORATION_META,
  restorationPairs: RESTORATION_PAIRS,
  ngsDeepDiveParagraphs: [
    'Trong điều kiện khí hậu nhiệt đới ẩm gió mùa của Việt Nam, nhiều mẫu hài cốt liệt sĩ nằm dưới lòng đất suốt 50–70 năm bị phân hủy nặng, ADN nhân bị đứt gãy thành những đoạn rất ngắn. Phương pháp giám định truyền thống thường gặp giới hạn khi xử lý các mẫu xương cổ suy thoái sâu.',
    'Bước đột phá của Chiến dịch 500 ngày đêm là việc kết hợp Ngân hàng gen thân nhân đồng bộ vào Cơ sở dữ liệu quốc gia về dân cư với công nghệ giải trình tự gen thế hệ mới (NGS) phân tích đa hình đơn nucleotide (SNP), cho phép mở rộng phạm vi đối sánh huyết thống sang cả họ hàng thế hệ thứ 3–4.',
    'Cùng với đó, Chính phủ đã ban hành Nghị quyết số 26/2026/NQ-CP và Nghị quyết số 50/2026/NQ-CP nhằm tháo gỡ khó khăn về cơ chế, định mức chi phí giám định ADN cho cả mẫu hài cốt và mẫu thân nhân, huy động tối đa năng lực công nghệ cao phục vụ hành trình trả lại tên cho các anh hùng liệt sĩ.',
  ],
  reunionCases: [
    {
      id: 'reunion-500-01',
      title: 'Hành lang pháp lý & Công nghệ SNP trong Chiến dịch 500 ngày đêm (2026)',
      summary:
        'Dưới sự chủ trì xây dựng Ngân hàng gen của Bộ Công an (Cục Cảnh sát QLHC về TTXH) phối hợp cùng Bộ Quốc phòng, Bộ Y tế và Viện Hàn lâm Khoa học và Công nghệ Việt Nam, hàng trăm nghìn mẫu sinh phẩm thân nhân đã được thu nhận đồng bộ vào Cơ sở dữ liệu quốc gia về dân cư để đối sánh với mẫu hài cốt quy tập.',
      sourceId: 'src-dc-01',
      verificationStatus: 'verified' as const,
    },
  ],
};
