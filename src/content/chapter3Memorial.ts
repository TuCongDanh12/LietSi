import type { DocumentaryPhoto, MemorialPlaque, TributeMessage } from '../types/content';

export const CHAPTER_3_HEADER = {
  code: 'CHƯƠNG 03 // ĐỀN ƠN ĐÁP NGHĨA & KHÔNG GIAN TƯỞNG NIỆM',
  title: 'Ánh Đèn Không Tắt',
  subtitle:
    'Tri ân không chỉ dừng ở một ngày tháng Bảy. Đó là cách người trẻ hôm nay tiếp nhận di sản lịch sử bằng những hành động thiết thực và giữ gìn sự thật trước mọi dòng chảy thông tin.',
};

export const DOCUMENTARY_PHOTOS: DocumentaryPhoto[] = [
  {
    id: 'doc-01',
    imageUrl: './assets/documentary/cand-tham-me-vnah.jpg',
    dateLabel: 'Dịp kỷ niệm 27/7',
    location: 'Học viện Kỹ thuật và Công nghệ an ninh & Công an các địa phương',
    caption:
      'Hoạt động thăm hỏi, tặng quà Mẹ Việt Nam Anh hùng, gia đình thương binh, liệt sĩ, người có công của lực lượng Công an nhân dân (Ảnh: Báo Nhân Dân).',
    studentReflection: {
      authorRole: 'Góc nhìn học viên Học viện Kỹ thuật và Công nghệ an ninh',
      quote:
        'Trước đây, lịch sử với chúng tôi đôi khi chỉ là những mốc năm học thuộc lòng để đi thi. Chỉ khi ngồi nghe câu chuyện về những vết thương cũ chưa bao giờ thật sự lành, chúng tôi mới hiểu hai chữ "hòa bình" đã phải đánh đổi đắt đến thế nào.',
    },
  },
  {
    id: 'doc-02',
    imageUrl: './assets/documentary/cand-thap-nen-tri-an.jpg',
    dateLabel: 'Dịp kỷ niệm 27/7',
    location: 'Nghĩa trang liệt sĩ',
    caption:
      'Lễ thắp nến tri ân kỷ niệm Ngày Thương binh - Liệt sĩ 27/7 của tuổi trẻ Công an nhân dân (Ảnh: Báo Công an TP.HCM / CAND).',
  },
  {
    id: 'doc-03',
    imageUrl: './assets/documentary/cand-adn-tri-an.jpg',
    dateLabel: 'Chiến dịch 500 ngày đêm',
    location: 'Toàn quốc',
    caption:
      'Cán bộ, chiến sĩ Công an hỗ trợ thu nhận mẫu ADN thân nhân liệt sĩ chưa xác định được thông tin (Ảnh: Báo Nhân Dân).',
    studentReflection: {
      authorRole: 'Góc nhìn học viên ngành kỹ thuật, công nghệ an ninh',
      quote:
        'Thế hệ cha anh cầm súng bảo vệ biên giới và từng tấc đất. Thế hệ chúng tôi học cách viết mã, bảo vệ dữ liệu và giữ vững không gian mạng — để cả bình yên hôm nay lẫn ký ức ngày hôm qua không bao giờ bị xâm phạm hay xuyên tạc.',
    },
  },
  {
    id: 'doc-04',
    imageUrl: './assets/documentary/cand-nghia-tinh-dong-doi.jpg',
    dateLabel: 'Hoạt động nghĩa tình đồng đội',
    location: 'Vùng sâu, vùng xa / Biên giới, hải đảo',
    caption:
      'Hoạt động nghĩa tình đồng đội, hướng về cán bộ chiến sĩ nơi tuyến đầu và thân nhân liệt sĩ CAND (Ảnh: Báo Nhân Dân).',
  },
];

export const MEMORIAL_PLAQUES: MemorialPlaque[] = [
  {
    id: 'plaque-01',
    name: 'Anh hùng Liệt sĩ Võ Thị Sáu',
    years: '1933 – 1952',
    unit: 'Đội Công an xung phong quận Đất Đỏ',
    shortTribute:
      'Nữ chiến sĩ Công an xung phong kiên trung, anh dũng hy sinh tại Côn Đảo ngày 23/01/1952 ở tuổi mười chín.',
    linkedProfileId: 'ho-so-01',
  },
  {
    id: 'plaque-02',
    name: 'Liệt sĩ Đặng Anh Quân',
    years: '1977 – 2022',
    unit: 'Đội Cảnh sát PCCC và CNCH, Công an quận Cầu Giấy',
    shortTribute:
      'Người chỉ huy dũng cảm cứu 8 người dân thoát nạn và anh dũng hy sinh khi làm nhiệm vụ ngày 01/08/2022.',
    linkedProfileId: 'ho-so-02',
  },
  {
    id: 'plaque-03',
    name: 'Liệt sĩ Đỗ Đức Việt',
    years: '1998 – 2022',
    unit: 'Đội Cảnh sát PCCC và CNCH, Công an quận Cầu Giấy',
    shortTribute:
      'Cán bộ trẻ quả cảm quay lại hiện trường hỏa hoạn tìm kiếm người mắc kẹt và hy sinh giữa thời bình ngày 01/08/2022.',
    linkedProfileId: 'ho-so-02',
  },
  {
    id: 'plaque-04',
    name: 'Liệt sĩ Nguyễn Đình Phúc',
    years: '2003 – 2022',
    unit: 'Đội Cảnh sát PCCC và CNCH, Công an quận Cầu Giấy',
    shortTribute:
      'Chiến sĩ trẻ hy sinh ở tuổi mười chín trong vụ chữa cháy, cứu nạn tại phố Quan Hoa, Hà Nội ngày 01/08/2022.',
    linkedProfileId: 'ho-so-02',
  },
  {
    id: 'plaque-05',
    name: 'Các Anh hùng Liệt sĩ Công an nhân dân',
    years: '1945 – Nay',
    unit: 'Lực lượng Công an nhân dân Việt Nam',
    shortTribute:
      'Tưởng nhớ hàng vạn cán bộ, chiến sĩ Công an đã ngã xuống trong hai cuộc kháng chiến và trên mặt trận bảo vệ an ninh, trật tự thời bình.',
  },
  {
    id: 'plaque-06',
    name: 'Các Liệt sĩ chưa xác định được thông tin',
    years: 'Chiến dịch 500 ngày đêm',
    unit: 'Tổ quốc ghi công',
    shortTribute:
      'Dù tấm bia còn khuyết một dòng tên, sự hy sinh của các anh, các chị chưa từng bị lãng quên và hành trình đưa các anh trở về vẫn đang tiếp tục.',
  },
  {
    id: 'plaque-07',
    name: 'Thương binh, Bệnh binh & Mẹ Việt Nam Anh hùng',
    years: '27/07/1947 – 27/07/2027',
    unit: '80 năm đạo lý Uống nước nhớ nguồn',
    shortTribute:
      'Tri ân những người mang thương tật trở về và những người mẹ, người vợ lặng thầm gánh chịu mất mát vì độc lập, tự do của Tổ quốc.',
    linkedProfileId: 'ho-so-03',
  },
];

export const INITIAL_CANDLE_COUNT = 80;

export const SEED_TRIBUTES: TributeMessage[] = [
  {
    id: 'seed-01',
    authorName: 'Nhóm tác giả T07',
    unitOrLocality: 'Học viện Kỹ thuật và Công nghệ an ninh',
    message:
      'Kính cẩn nghiêng mình trước anh linh các anh hùng liệt sĩ. Thế hệ học viên hôm nay xin giữ trọn truyền thống và dùng tri thức công nghệ phụng sự Tổ quốc, phục vụ Nhân dân.',
    createdAtIso: '2027-05-01T08:00:00.000Z',
    status: 'approved',
    isSeed: true,
  },
  {
    id: 'seed-02',
    authorName: 'Một học viên khóa mới',
    unitOrLocality: 'Học viện Kỹ thuật và Công nghệ an ninh',
    message:
      'Đọc lại câu chuyện về người chiến sĩ hy sinh ở tuổi mười chín, tôi chợt thấy mình phải sống và học tập có trách nhiệm hơn với từng ngày bình yên đang có.',
    createdAtIso: '2027-05-02T14:30:00.000Z',
    status: 'approved',
    isSeed: true,
  },
  {
    id: 'seed-03',
    authorName: 'Đoàn viên thanh niên CAND',
    unitOrLocality: 'Bắc Ninh',
    message:
      'Mong Chiến dịch 500 ngày đêm và Ngân hàng gen ADN sẽ sớm gọi được thêm thật nhiều cái tên để các anh, các chị được trở về với quê hương, gia đình.',
    createdAtIso: '2027-05-05T19:15:00.000Z',
    status: 'approved',
    isSeed: true,
  },
  {
    id: 'seed-04',
    authorName: 'Bạn đọc trực tuyến',
    unitOrLocality: 'Hà Nội',
    message:
      'Xin gửi lời tri ân sâu sắc tới các bác thương binh, bệnh binh và thân nhân các gia đình liệt sĩ nhân dịp 80 năm Ngày Thương binh - Liệt sĩ 27/7.',
    createdAtIso: '2027-05-10T09:45:00.000Z',
    status: 'approved',
    isSeed: true,
  },
];
