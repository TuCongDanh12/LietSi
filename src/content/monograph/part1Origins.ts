import type {
  LiteraryEssayOrStory,
  ParallelLetterDoc,
  TimelineMilestone,
} from '../../types/monograph';

export const PART_1_META = {
  partId: 'PART_1' as const,
  code: 'PHẦN I',
  title: 'Cội nguồn Đạo lý (1947–2027)',
  subtitle:
    'Ánh sáng từ bức thư mùa thu năm 1947 của Chủ tịch Hồ Chí Minh, chùm tùy bút văn học và biên niên sử tám thập kỷ đạo lý “Uống nước nhớ nguồn”.',
  targetPages: 22,
};

export const PARALLEL_LETTERS: ParallelLetterDoc[] = [
  {
    id: 'letter-1947',
    code: 'VB-HCM-1947',
    title:
      'Thư Chủ tịch Hồ Chí Minh gửi Ban Thường trực của Ban Tổ chức Ngày Thương binh toàn quốc',
    writtenDate: '17/07/1947',
    occasion:
      'Công bố tại lễ mít tinh đầu tiên ở xã Hùng Sơn, Đại Từ, Thái Nguyên ngày 27/7/1947',
    originalParagraphs: [
      '“Đang khi Tổ quốc lâm nguy, giang san, sự nghiệp, mồ mả, đền chùa, nhà thờ của tổ tiên ta bị uy hiếp... Ai là người xung phong trước hết để chống cự quân thù, để giữ gìn đất nước cho chúng ta? Đó là những chiến sĩ mà nay một số thành ra thương binh.”',
      '“Thương binh là những người đã hy sinh gia đình, hy sinh xương máu để bảo vệ Tổ quốc, bảo vệ đồng bào. Vì lợi ích của Tổ quốc, của đồng bào mà các đồng chí chịu ốm yếu, què quặt. Vì vậy Tổ quốc, đồng bào phải biết ơn, phải giúp đỡ những người con anh dũng ấy.”',
    ],
    contextNote:
      'Tháng 6/1947, hội nghị trù bị tại xã Phú Minh (Đại Từ, Thái Nguyên) chọn ngày 27/7 hằng năm làm Ngày Thương binh toàn quốc. Chủ tịch Hồ Chí Minh đã gửi tặng một chiếc áo lụa, một tháng lương và một bữa ăn của nhân viên Phủ Chủ tịch.',
    literaryCommentary: [
      'Giọng văn của Người không dùng mỹ từ xa cách, mà đặt thẳng câu hỏi về trách nhiệm của mỗi công dân đang sống trong hòa bình.',
      'Với thế hệ trẻ Công an nhân dân, bức thư năm 1947 là điểm tựa đạo lý để hiểu rằng tri ân không phải phong trào nhất thời mà là bổn phận thường trực.',
    ],
    sourceId: 'src-277-01',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'letter-1948',
    code: 'VB-HCM-1948',
    title: 'Lời kêu gọi của Chủ tịch Hồ Chí Minh nhân ngày 27-7-1948',
    writtenDate: '15/07/1948',
    occasion: 'Kỷ niệm 01 năm Ngày Thương binh toàn quốc (27/7/1948)',
    originalParagraphs: [
      '“Họ quyết đem xương máu của họ đắp thành một bức tường đồng, một con đê vững... Họ quyết liều chết chống địch, để cho Tổ quốc và đồng bào sống. Họ là những chiến sĩ anh dũng của chúng ta. Trong đó, có người đã bỏ lại một phần thân thể ở trước mặt trận. Có người đã bỏ mình ở chiến trường. Đó là thương binh, đó là tử sĩ...”',
    ],
    contextNote:
      'Trong năm thứ hai của cuộc kháng chiến chống thực dân Pháp, công tác đón tiếp và chăm sóc thương binh chuyển từ vận động quyên góp sang tổ chức các trại an dưỡng và đào tạo nghề.',
    literaryCommentary: [
      'Hình ảnh “bức tường đồng, con đê vững” khẳng định sự hy sinh của thương binh, liệt sĩ chính là thành lũy bảo vệ nền độc lập non trẻ của dân tộc.',
      'Lời kêu gọi năm 1948 nhắc nhở thế hệ hôm nay phải luôn yêu mến, đùm bọc và tạo điều kiện thiết thực giúp đỡ thương binh ổn định cuộc sống.',
    ],
    sourceId: 'src-hcm-1948',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'letter-1952',
    code: 'VB-HCM-1952',
    title:
      'Thư Chủ tịch Hồ Chí Minh gửi Cụ Bộ trưởng Bộ Thương binh, cựu binh nhân ngày 27-7-1952',
    writtenDate: '27/07/1952',
    occasion: 'Kỷ niệm 05 năm Ngày Thương binh toàn quốc (gửi bác sĩ Vũ Đình Tụng)',
    originalParagraphs: [
      'Trong bức thư đề ngày 27/7/1952 gửi Bộ trưởng Bộ Thương binh, cựu binh Vũ Đình Tụng, Chủ tịch Hồ Chí Minh nhấn mạnh tình cảm sâu sắc của nhân dân, Chính phủ đối với thương binh và căn dặn toàn xã hội phải coi việc chăm sóc, giúp đỡ thương binh, bệnh binh, gia đình liệt sĩ là nghĩa vụ thiêng liêng chứ không phải hành động làm phúc.',
    ],
    contextNote:
      'Giai đoạn đẩy mạnh kháng chiến tiến tới Chiến cuộc Đông Xuân 1953–1954; tinh thần "thương binh tàn nhưng không phế" được lan tỏa sâu rộng.',
    literaryCommentary: [
      'Cách đặt vấn đề “nghĩa vụ thiêng liêng, không phải làm phúc” xác lập vị thế bình đẳng và lòng kính trọng tuyệt đối đối với người có công với nước.',
    ],
    sourceId: 'src-hcm-1952',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
];

export const PART_1_ESSAYS: LiteraryEssayOrStory[] = [
  {
    id: 'tuybut-1947',
    genre: 'tuy-but',
    genreLabel: 'TÙY BÚT VĂN HỌC',
    title: 'Ánh sáng từ bức thư mùa thu năm 1947',
    epigraph: '“Tổ quốc, đồng bào phải biết ơn, phải giúp đỡ những người con anh dũng ấy.”',
    paragraphs: [
      'Có những văn bản lịch sử không nằm yên trong tủ kính bảo tàng; chúng đi thẳng vào nếp sống của một dân tộc. Bức thư Chủ tịch Hồ Chí Minh viết giữa núi rừng Việt Bắc tháng 7 năm 1947 bắt đầu bằng một câu hỏi giản dị mà lay động: ai là người xung phong trước hết khi giang san bị uy hiếp? Câu hỏi ấy không dành riêng cho mùa thu năm bốn bảy, mà vọng suốt tám mươi năm qua từng thế hệ.',
      'Giữa những năm đầu kháng chiến thiếu thốn đủ bề, chiếc áo lụa và một tháng lương của vị Chủ tịch nước gửi vào quỹ thương binh mang ý nghĩa lớn hơn giá trị vật chất. Đó là cách Người đặt chuẩn mực cho một đạo lý: lòng biết ơn phải bắt đầu từ hành động cụ thể và sự sẻ chia ngang hàng, không bao giờ là sự ban phát.',
    ],
    authorLabel: 'Sáng tác của nhóm tác giả — Học viện T07',
    contentNature: 'original-literary',
    linkedSourceIds: ['src-277-01'],
  },
  {
    id: 'tuybut-dao-ly',
    genre: 'tuy-but',
    genreLabel: 'TÙY BÚT VĂN HỌC',
    title: 'Đảng, Bác Hồ và đạo lý “Uống nước nhớ nguồn” suốt tám thập kỷ',
    paragraphs: [
      'Từ Sắc lệnh số 20/SL ký đầu xuân 1947 đến Pháp lệnh Ưu đãi người có công năm 2020 và Chiến dịch 500 ngày đêm hôm nay, mạch nguồn nhân văn của Đảng và Nhà nước chưa từng đứt đoạn. Mỗi thời kỳ có một hình thức chăm lo khác nhau, nhưng điểm tựa tinh thần vẫn là lời dặn năm xưa: không để bất kỳ sự hy sinh nào bị quên lãng.',
      'Với những người trẻ mặc sắc phục Công an nhân dân, truyền thống ấy không chỉ hiện lên trong các buổi lễ thắp nến tháng Bảy, mà còn trong từng giờ học tập, rèn luyện để xứng đáng với niềm tin của nhân dân.',
    ],
    authorLabel: 'Sáng tác của nhóm tác giả — Học viện T07',
    contentNature: 'original-literary',
    linkedSourceIds: ['src-sl-20', 'src-pl-2020'],
  },
  {
    id: 'tuybut-nhan-dan',
    genre: 'tuy-but',
    genreLabel: 'TÙY BÚT VĂN HỌC',
    title: 'Bóng dáng người chiến sĩ lực lượng vũ trang trong lòng nhân dân',
    paragraphs: [
      'Từ những đội Công an xung phong, tự vệ đỏ ngày đầu dựng nước đến những chiến sĩ bám trụ bản làng, biên giới và giữa lòng đô thị hôm nay, sức mạnh của lực lượng vũ trang luôn bắt nguồn từ sự chở che của nhân dân. Một bát nước chè xanh của người dân vùng địch hậu năm xưa, hay ánh mắt tin cậy của tám người dân được đưa ra khỏi đám cháy phố Quan Hoa, đều gặp nhau ở một chữ: nghĩa tình quân – dân.',
    ],
    authorLabel: 'Sáng tác của nhóm tác giả — Học viện T07',
    contentNature: 'original-literary',
  },
];

export const TIMELINE_80_YEARS: TimelineMilestone[] = [
  {
    id: 'tl-1947-sl20',
    period: '1947-1954',
    yearLabel: '16/02/1947',
    title: 'Ban hành Sắc lệnh số 20/SL',
    policyOrEventSummary:
      'Chủ tịch Chính phủ ký Sắc lệnh số 20/SL quy định chế độ hưu bổng thương tật và tiền tuất tử sĩ — văn bản pháp lý đầu tiên về ưu đãi người có công.',
    candSignificance:
      'Đặt nền móng bảo đảm chế độ cho cán bộ, chiến sĩ Công an xung phong hy sinh hoặc bị thương ngay từ những năm đầu kháng chiến.',
    sourceId: 'src-sl-20',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'tl-1947-277',
    period: '1947-1954',
    yearLabel: '27/07/1947',
    title: 'Ngày Thương binh toàn quốc đầu tiên',
    policyOrEventSummary:
      'Lễ mít tinh trọng thể tại xã Hùng Sơn, Đại Từ, Thái Nguyên công bố Thư Chủ tịch Hồ Chí Minh gửi Ban Tổ chức Ngày Thương binh toàn quốc.',
    candSignificance:
      'Khởi nguồn truyền thống "Uống nước nhớ nguồn" trong toàn lực lượng vũ trang và Công an nhân dân.',
    sourceId: 'src-277-01',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'tl-1955',
    period: '1954-1975',
    yearLabel: '1955',
    title: 'Đổi tên thành Ngày Thương binh - Liệt sĩ',
    policyOrEventSummary:
      'Từ năm 1955, ngày 27/7 hằng năm chính thức được đổi tên thành Ngày Thương binh - Liệt sĩ để tưởng nhớ cả thương binh và các anh hùng liệt sĩ.',
    candSignificance:
      'Ghi nhận sự hy sinh to lớn của lực lượng An ninh miền Bắc và An ninh miền Nam trong kháng chiến chống Mỹ, cứu nước.',
    sourceId: 'src-277-01',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'tl-1975-1986',
    period: '1975-1986',
    yearLabel: '1975–1986',
    title: 'Quy tập nghĩa trang & Tri ân hậu chiến',
    policyOrEventSummary:
      'Sau ngày đất nước thống nhất năm 1975, toàn quốc triển khai quy tập phần mộ liệt sĩ vào các nghĩa trang liệt sĩ quốc gia, đồng thời bảo đảm chính sách đối với lực lượng làm nhiệm vụ bảo vệ biên giới Tây Nam và biên giới phía Bắc.',
    candSignificance:
      'Tổng hợp hồ sơ cán bộ, chiến sĩ Công an nhân dân hy sinh trong chiến tranh giải phóng và chi viện An ninh miền Nam.',
    sourceId: 'src-cand-archive',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'tl-2020-pl',
    period: '1986-2027',
    yearLabel: '09/12/2020',
    title: 'Pháp lệnh Ưu đãi người có công với cách mạng số 02/2020/UBTVQH14',
    policyOrEventSummary:
      'Hoàn thiện khung pháp lý hiện hành về đối tượng, điều kiện công nhận và chế độ ưu đãi đối với người có công và thân nhân liệt sĩ.',
    candSignificance:
      'Cơ sở pháp lý trực tiếp cho công tác thương binh, liệt sĩ trong Công an nhân dân thời kỳ mới.',
    sourceId: 'src-pl-2020',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'tl-2026-500',
    period: '1986-2027',
    yearLabel: '15/03/2026 – 27/07/2027',
    title: 'Chiến dịch 500 ngày đêm & Ngân hàng gen ADN liệt sĩ',
    policyOrEventSummary:
      'Phát động Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ; thu nhận 300.000+ mẫu ADN thân nhân đồng bộ Cơ sở dữ liệu quốc gia về dân cư.',
    candSignificance:
      'Thể hiện vai trò nòng cốt của Bộ Công an và tri thức công nghệ số trong hành trình gọi tên người trở về nhân dịp 80 năm Ngày 27/7.',
    sourceId: 'src-500-02',
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
];
