import {
  DATA_BEATS,
  DNA_SECTION_META,
  DNA_STEPS,
  RESTORATION_META,
  RESTORATION_PAIRS,
} from '../chapter2Campaign';
import type { LiteraryEssayOrStory } from '../../types/monograph';

export const PART_3_META = {
  partId: 'PART_3' as const,
  code: 'PHẦN III',
  title: 'Chiến dịch 500 Ngày Đêm & Khoa học Tìm Tên',
  subtitle:
    'Toàn cảnh Chiến dịch 500 ngày đêm, truyện ngắn văn học gốc lấy cảm hứng từ hành trình giám định ADN và hồ sơ Phòng tối phục chế ảnh.',
  targetPages: 38,
};

export const PART_3_SHORT_STORY: LiteraryEssayOrStory = {
  id: 'story-500-ngay-dem',
  genre: 'truyen-ngan',
  genreLabel: 'TRUYỆN NGẮN',
  title: 'Mùi đất tháng Bảy và một dòng tên chưa nguội',
  epigraph:
    '“Khoa học chỉ thực sự có linh hồn khi đi cùng lòng biết ơn.” — Lấy cảm hứng từ Chiến dịch 500 ngày đêm',
  authorLabel: 'Nhóm tác giả Học viện T07',
  contentNature: 'original-literary',
  disclaimerNote:
    'Tác phẩm văn học hư cấu lấy cảm hứng từ Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ; các nhân vật bà Tám, cán bộ kỹ thuật Minh và tổ công tác trong truyện là nhân vật nghệ thuật, không gán ghép phát ngôn hư cấu cho nhân vật lịch sử có thật.',
  paragraphs: [
    'Tháng Bảy ở vùng trung du không chỉ có nắng gắt mà còn có thứ mùi đất ẩm bốc lên sau mỗi cơn mưa rào cuối chiều. Bà Tám ngồi trên bậc thềm gạch cũ, bàn tay gầy guộc vuốt phẳng lại góc tờ giấy báo tử đã sờn mép suốt hơn nửa thế kỷ. Anh trai bà — người lính trẻ rời xóm nhỏ năm 1972 — chỉ còn lại trong ký ức gia đình bằng một dòng chữ viết tay nhòe mực và một khoảng lặng mỗi dịp giỗ chạp.',
    'Buổi tối hôm ấy, ánh đèn pin từ con đường bê tông đầu ngõ dừng lại trước cổng. Tổ công tác trẻ của Công an xã cùng cán bộ kỹ thuật mang theo hộp bảo quản mẫu sinh phẩm gọn nhẹ. Minh — chàng học viên mới ra trường — khẽ cúi người ngang tầm mắt bà Tám, giải thích chậm rãi từng bước thu mẫu niêm mạc miệng để đưa vào Ngân hàng gen thân nhân liệt sĩ. Không có lời hứa vội vã, chỉ có sự cẩn trọng đến từng mã vạch dán trên ống nghiệm nhỏ.',
    '***',
    'Ở phòng thí nghiệm cách đó hàng trăm cây số, chiếc máy giải trình tự gen chạy đều qua nửa đêm. Trên màn hình, những chuỗi nucleotide hiện lên lặng lẽ như những mảnh ghép bị thời gian xé lẻ dưới lòng đất sâu. Minh nhớ lại ánh mắt chờ đợi của bà Tám hôm thu mẫu — ánh mắt của thế hệ nhân chứng cuối cùng đang chạy đua với tuổi tác để kịp gọi đúng tên người thân trước khi trí nhớ phai mờ.',
    'Gần sáng, một tổ hợp dữ liệu đạt ngưỡng tương đồng huyết thống rõ ràng hiện ra trên bảng đối chiếu. Không có tiếng reo hò ồn ào trong phòng xét nghiệm, chỉ có tiếng thở phào rất nhẹ và cái gật đầu lặng lẽ của những người làm khoa học. Đằng sau những dãy ký tự tưởng chừng khô khan ấy là cả một cuộc hành trình trở về của một con người đã nằm lại nơi rừng sâu suốt năm mươi năm.',
    '***',
    'Ngày trao trả kết quả, cơn mưa đầu thu vừa dứt trên sân nghĩa trang huyện. Khi tấm bia mới khắc đầy đủ họ tên, quê quán được đặt xuống ngay ngắn, bà Tám không khóc thành tiếng. Bà chỉ khẽ chạm tay lên dòng chữ vừa khắc, như thể cuối cùng đã tìm lại được hơi ấm bàn tay người anh trai năm nào. Ánh nắng cuối chiều hắt lên hàng bia thẳng tắp, nhắc những người trẻ đứng phía sau rằng: khoa học chỉ thực sự có linh hồn khi đi cùng lòng biết ơn.',
  ],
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
