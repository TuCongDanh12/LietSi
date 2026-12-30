import { DOCUMENTARY_PHOTOS } from '../chapter3Memorial';
import type { NationRenewalItem, StudentEssay } from '../../types/monograph';

export const PART_4_META = {
  partId: 'PART_4' as const,
  code: 'PHẦN IV',
  title: 'Đất nước Đổi mới & Hậu phương Tri ân',
  subtitle:
    'Từ ký ức chiến tranh tới diện mạo đất nước đổi mới dưới ánh sáng Đại hội XIV và Nghị quyết 80-NĐ/TW; phóng sự ảnh Đền ơn đáp nghĩa và tản văn thế hệ trẻ T07.',
  targetPages: 26,
};

export const NATION_RENEWAL_ITEMS: NationRenewalItem[] = [
  {
    id: 'renewal-01',
    theme: 'doi-moi-dat-nuoc',
    title: 'Định danh công dân số gắn với đạo lý “Uống nước nhớ nguồn”',
    location: 'Toàn quốc — Hạ tầng dữ liệu dân cư',
    narrative:
      'Từ những tấm giấy báo tử viết tay dễ phai theo thời gian, Cơ sở dữ liệu quốc gia về dân cư do Bộ Công an xây dựng đã kết nối trực tiếp với Ngân hàng gen thân nhân liệt sĩ trong Chiến dịch 500 ngày đêm, biến hạ tầng dữ liệu số thành nhịp cầu nhân văn tìm tên người ngã xuống.',
    sourceId: 'src-500-01',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'renewal-02',
    theme: 'toan-dan-cham-soc-nguoi-co-cong',
    title: 'Hành lang pháp lý đồng bộ chăm lo người có công trong giai đoạn mới',
    location: 'Chính phủ — Bộ Nội vụ & Bộ Công an',
    narrative:
      'Từ Sắc lệnh số 20/SL ngày 16/02/1947 đến Pháp lệnh Ưu đãi người có công số 02/2020/UBTVQH14 cùng các nghị quyết chuyên đề năm 2026 (Nghị quyết 26/2026/NQ-CP, 50/2026/NQ-CP), chính sách phụng dưỡng Bà mẹ Việt Nam anh hùng, hỗ trợ nhà ở và giám định ADN được thực thi công khai, minh bạch.',
    sourceId: 'src-pl-2020',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'renewal-03',
    theme: 'vung-sau-bien-gioi',
    title: 'Thế hệ chiến sĩ an ninh thời bình tiếp nối mạch nguồn văn hóa dân tộc',
    location: 'Học viện T07 & Công an cơ sở vùng sâu, biên giới',
    narrative:
      'Học viên Học viện Kỹ thuật và Công nghệ an ninh (T07) làm chủ khoa học kỹ thuật hiện đại, đồng thời đóng gói ấn phẩm số Offline USB phổ biến tới Công an các xã vùng sâu, vùng xa, biên giới theo tinh thần Kế hoạch 6494/KH-T07-P2.',
    sourceId: 'src-plan-6494',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'renewal-04',
    theme: 'doi-moi-dat-nuoc',
    title: 'Giữ bình yên phố phường để đất nước vững bước phát triển',
    location: 'Thủ đô Hà Nội & các đô thị đổi mới',
    narrative:
      'Mỗi tuyến phố sáng đèn, mỗi khu dân cư an toàn và những công trình hạ tầng đổi mới hôm nay đều in dấu sự cống hiến thầm lặng của lực lượng Công an nhân dân trên mặt trận giữ gìn an ninh, trật tự và phòng cháy, chữa cháy, cứu nạn, cứu hộ.',
    sourceId: 'src-cg-02',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
];

export const STUDENT_ESSAYS: StudentEssay[] = [
  {
    id: 'essay-01',
    title: 'Từ giảng đường kỹ thuật đến những tấm bia chưa có tên',
    authorLabel: 'Học viên Học viện Kỹ thuật và Công nghệ an ninh (T07)',
    writtenDate: '2026',
    paragraphs: [
      'Khi bắt tay xây dựng hệ thống số hóa tư liệu cho chuyên khảo này, điều khiến chúng tôi suy nghĩ nhiều nhất không phải là thuật toán hay hiệu ứng đồ họa, mà là cách giữ cho từng con số và từng bức ảnh luôn đúng với sự thật lịch sử.',
      'Mỗi dòng mã viết ra chỉ thực sự có giá trị khi giúp một người trẻ hôm nay dừng lại đủ lâu trước câu chuyện của thế hệ cha anh — những người đã ngã xuống ở đúng độ tuổi mười chín, đôi mươi của chúng tôi bây giờ.',
    ],
  },
  {
    id: 'essay-02',
    title: 'Giữ ngọn nến sáng giữa không gian số',
    authorLabel: 'Nhóm thực hiện hồ sơ ký ức T07',
    writtenDate: '2026',
    paragraphs: [
      'Trong không gian 3D "Bức tường Ký ức", nghi thức nhấn giữ 3 giây để thắp nến được thiết kế như một khoảng lặng bắt buộc. Giữa nhịp sống số vội vã, ba giây tĩnh lặng ấy là lời nhắc nhở về sự trân trọng trước những mất mát không gì bù đắp được.',
    ],
  },
  {
    id: 'essay-03',
    title: 'Ánh đèn giảng đường và nhịp cầu hướng về 27/7/2027',
    authorLabel: 'Chi đoàn học viên Học viện T07',
    writtenDate: '2026',
    paragraphs: [
      'Hướng tới kỷ niệm 80 năm Ngày Thương binh - Liệt sĩ, chúng tôi nhận ra công nghệ không đứng tách rời văn học và lịch sử. Khi một bức ảnh chân dung cũ được phục chế đúng chuẩn đạo đức, hay một trích dẫn thư Bác Hồ được đặt trang trọng cạnh câu chuyện thời bình, tri thức kỹ thuật đã hóa thành nhịp cầu của lòng nhân ái.',
    ],
  },
];

export const PART_4_DATA = {
  nationRenewalItems: NATION_RENEWAL_ITEMS,
  documentaryPhotos: DOCUMENTARY_PHOTOS,
  studentEssays: STUDENT_ESSAYS,
};
