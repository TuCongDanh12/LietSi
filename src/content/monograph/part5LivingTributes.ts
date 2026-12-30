import {
  DOCUMENTARY_PHOTOS,
  MEMORIAL_PLAQUES,
  SEED_TRIBUTES,
} from '../chapter3Memorial';
import type { StudentEssay } from '../../types/monograph';

export const PART_5_META = {
  partId: 'PART_5' as const,
  code: 'PHẦN V',
  title: 'Ánh đèn không tắt',
  subtitle:
    'Tuyển tập phóng sự ảnh Đền ơn đáp nghĩa, tản văn của học viên T07 và không gian tưởng niệm Bức tường Ký ức.',
  targetPages: 22,
};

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
];

export const PART_5_DATA = {
  documentaryPhotos: DOCUMENTARY_PHOTOS,
  studentEssays: STUDENT_ESSAYS,
  memorialPlaques: MEMORIAL_PLAQUES,
  seedTributes: SEED_TRIBUTES,
};
