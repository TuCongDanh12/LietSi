import { MEMORIAL_PLAQUES, SEED_TRIBUTES } from '../chapter3Memorial';
import type {
  DistortionTactic,
  FactCheckCase,
  LiteraryEssayOrStory,
} from '../../types/monograph';

export const PART_5_META = {
  partId: 'PART_5' as const,
  code: 'PHẦN V',
  title: 'Ánh đèn Không tắt — Không gian Văn hóa & Lá chắn Ký ức',
  subtitle:
    'Tiểu luận văn hóa về sứ mệnh giữ gìn ký ức trong kỷ nguyên số, nhận diện luận điệu xuyên tạc lịch sử, Bộ Hồ sơ Đối chứng Fact-Check và Bức tường Ký ức.',
  targetPages: 20,
};

export const CULTURAL_ESSAYS: LiteraryEssayOrStory[] = [
  {
    id: 'essay-vh-01',
    genre: 'tieu-luan-van-hoa',
    genreLabel: 'TIỂU LUẬN VĂN HÓA',
    title: 'Ký ức lịch sử như một “phòng tuyến mềm” của văn hóa dân tộc',
    epigraph:
      'Tiểu luận về trách nhiệm gìn giữ sự thật lịch sử trước làn sóng thông tin nhiễu trên không gian mạng',
    authorLabel: 'Nhóm tác giả Học viện T07',
    contentNature: 'original-literary',
    paragraphs: [
      'Một dân tộc chỉ thực sự vững vàng trước những biến động toàn cầu khi ký ức tập thể của dân tộc ấy không bị đứt gãy. Trong thời đại mạng xã hội vận hành theo tốc độ từng giây, điều dễ tổn thương nhất không phải là những bức tượng đài bằng đá, mà là niềm tin của thế hệ trẻ vào câu chuyện cội nguồn nếu thiếu đi những hình thức kể chuyện giàu tính thẩm mỹ và đáng tin cậy.',
      'Bảo vệ nền tảng tư tưởng của Đảng và bảo vệ sự thật lịch sử trên không gian mạng vì thế không chỉ là phản bác các luận điệu sai trái bằng mệnh lệnh hành chính. Đó trước hết phải là một hành động văn hóa: kể lại sự thật bằng ngôn ngữ đẹp, minh bạch nguồn gốc tư liệu và chạm tới rung cảm tự nhiên của con người.',
      'Khi từng bức ảnh tư liệu đều có mã đối chiếu nguồn kiểm chứng, từng dòng thơ và từng trang tản văn đều cất lên từ sự trân trọng sự thật, bản thân tác phẩm nghệ thuật đã trở thành một “lá chắn văn hóa” tự thân — lặng lẽ, bền bỉ và có sức thuyết phục lâu dài.',
    ],
  },
];

export const DISTORTION_TACTICS: DistortionTactic[] = [
  {
    id: 'tt-01',
    code: 'TT-01',
    name: 'Cắt ghép ảnh tư liệu ra khỏi bối cảnh lịch sử',
    mechanism:
      'Lấy ảnh tư liệu chiến tranh hoặc ảnh hoạt động nghiệp vụ công khai, cắt xén phần chú thích gốc rồi gán ghép câu chuyện sai lệch.',
    cyberSigns: [
      'Ảnh bị cắt viền, xóa dấu nguồn cơ quan báo chí hoặc bảo tàng.',
      'Không có ngày tháng, địa danh cụ thể đi kèm.',
    ],
    counterMeasure:
      'Công bố ảnh gốc toàn khung kèm siêu dữ liệu xuất xứ (Provenance) và mã hồ sơ lưu trữ đối chiếu trực tiếp.',
  },
  {
    id: 'tt-02',
    code: 'TT-02',
    name: 'Phủ nhận công lao và sự hy sinh của lực lượng vũ trang',
    mechanism:
      'Lợi dụng khoảng trống thông tin ở một số hồ sơ cũ chưa số hóa để suy diễn, hạ thấp sự đóng góp của các thế hệ cán bộ, chiến sĩ.',
    cyberSigns: [
      'Dùng từ ngữ quy chụp, né tránh các văn bản công nhận chính thức của Nhà nước.',
      'Lan truyền thông tin một chiều không trích dẫn văn bản pháp lý.',
    ],
    counterMeasure:
      'Hệ thống hóa trích dẫn quyết định truy tặng, Bằng Tổ quốc ghi công và hồ sơ Bảo tàng CAND công khai.',
  },
  {
    id: 'tt-03',
    code: 'TT-03',
    name: 'Xuyên tạc chủ trương Chiến dịch 500 ngày đêm & Ngân hàng gen',
    mechanism:
      'Tung tin đồn thất thiệt về việc thu nhận mẫu ADN thân nhân liệt sĩ nhằm gây hoang mang, cản trở đồng bào phối hợp cung cấp mẫu sinh phẩm.',
    cyberSigns: [
      'Bịa đặt mục đích sử dụng mẫu sinh phẩm trái với quy định pháp luật.',
      'Tái sử dụng tin giả cũ gắn nhãn thời sự mới.',
    ],
    counterMeasure:
      'Minh bạch hóa quy trình 4 bước kỹ thuật, nêu rõ cơ sở pháp lý và kết quả thực tế từ Bộ Công an.',
  },
  {
    id: 'tt-04',
    code: 'TT-04',
    name: 'Giả mạo nhân vật lịch sử bằng AI / Deepfake',
    mechanism:
      'Dùng công cụ tạo ảnh/giọng nói AI chế tác phát ngôn giả hoặc chỉnh sửa sai lệch khuôn mặt nhân vật lịch sử rồi phát tán như tư liệu thật.',
    cyberSigns: [
      'Chi tiết khuôn mặt, quân phục không đồng nhất với ảnh tư liệu gốc.',
      'Thiếu nhật ký phục chế và cam kết đạo đức công nghệ.',
    ],
    counterMeasure:
      'Áp dụng quy chuẩn Phòng tối Số: chỉ xử lý hư hại vật lý, đặt song hành ảnh gốc để kiểm chứng và gắn mã băm SHA-256.',
  },
];

export const FACT_CHECK_CASES: FactCheckCase[] = [
  {
    id: 'dc-01',
    caseCode: 'DC-01',
    topic: 'Vai trò Công an xung phong trong hồ sơ Anh hùng Liệt sĩ Võ Thị Sáu',
    falseClaimSummary:
      'Một số bài viết trôi nổi phủ nhận hoặc tách rời quá trình công tác của chị Võ Thị Sáu khỏi lực lượng Công an xung phong quận Đất Đỏ.',
    verifiedEvidence:
      'Tư liệu Bảo tàng CAND và Báo CAND xác nhận từ năm 1948, Võ Thị Sáu gia nhập Đội Công an xung phong quận Đất Đỏ, làm nhiệm vụ trinh sát, liên lạc và đánh phá tề, trừ gian trước khi bị bắt năm 1950 và hy sinh tại Côn Đảo ngày 23/01/1952.',
    technicalVerificationNote:
      'Đối chiếu chéo hồ sơ TL-LS-01 và danh mục lưu trữ chính thống của Bảo tàng Công an nhân dân.',
    sourceIds: ['src-vts-01'],
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'dc-02',
    caseCode: 'DC-02',
    topic: 'Mục đích thu nhận mẫu ADN thân nhân liệt sĩ trong Chiến dịch 500 ngày đêm',
    falseClaimSummary:
      'Thông tin sai lệch cho rằng việc thu mẫu sinh phẩm thân nhân liệt sĩ không phục vụ mục đích tìm kiếm hài cốt.',
    verifiedEvidence:
      'Văn bản công bố chính thức của Bộ Công an và Báo Nhân Dân khẳng định mẫu ADN thân nhân được mã hóa lưu trữ tại Ngân hàng gen quốc gia để đối sánh sinh tin học với mẫu hài cốt liệt sĩ chưa xác định thông tin.',
    technicalVerificationNote:
      'Đối chiếu nguồn TL-500-01 và TL-500-02 từ Cổng TTĐT Bộ Công an.',
    sourceIds: ['src-500-01', 'src-500-02'],
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'dc-03',
    caseCode: 'DC-03',
    topic: 'Tính minh bạch và cơ chế pháp lý trong chính sách ưu đãi người có công & giám định ADN',
    falseClaimSummary:
      'Một số luận điệu sai lệch cho rằng công tác chăm lo thương binh, liệt sĩ và tìm kiếm hài cốt thiếu cơ chế pháp lý rõ ràng.',
    verifiedEvidence:
      'Hệ thống chính sách được luật hóa xuyên suốt từ Sắc lệnh số 20/SL (16/02/1947) đến Pháp lệnh Ưu đãi người có công với cách mạng số 02/2020/UBTVQH14 (09/12/2020) và cụ thể hóa bằng Nghị quyết số 26/2026/NQ-CP, Nghị quyết số 50/2026/NQ-CP về cơ chế giám định ADN liệt sĩ.',
    technicalVerificationNote:
      'Đối chiếu trực tiếp với các văn bản quy phạm pháp luật công bố công khai trên Cổng TTĐT Chính phủ.',
    sourceIds: ['src-sl-20', 'src-pl-2020', 'src-dc-01'],
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
];

export const PART_5_DATA = {
  culturalEssays: CULTURAL_ESSAYS,
  tactics: DISTORTION_TACTICS,
  factChecks: FACT_CHECK_CASES,
  memorialPlaques: MEMORIAL_PLAQUES,
  seedTributes: SEED_TRIBUTES,
};
