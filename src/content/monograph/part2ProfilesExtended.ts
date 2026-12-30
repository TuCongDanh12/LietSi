import { CHAPTER_1_PROFILES } from '../chapter1Profiles';
import type { ExtendedProfileDossier, PoemInterlude } from '../../types/monograph';

export const PART_2_META = {
  partId: 'PART_2' as const,
  code: 'PHẦN II',
  title: 'Hồ sơ Ký ức & Thi phẩm Tri ân',
  subtitle:
    'Bốn chùm thơ – ký sự xuyên suốt từ kháng chiến chống Pháp, chống Mỹ (kề vai sát cánh cùng Quân đội và Nhân dân), mặt trận thời bình đến những người mẹ và thương binh.',
  targetPages: 64,
};

export const CLUSTER_POEMS: PoemInterlude[] = [
  {
    id: 'poem-cluster-1',
    clusterOrPartId: 'ANTI_FRENCH_1945_1954',
    title: 'Trang giấy mỏng trước giờ lên đảo',
    stanzas: [
      [
        'Tuổi mười chín chưa kịp may áo mới',
        'Rừng dương xanh giữ lại bước chân người',
        'Mắt mở thẳng nhìn về phía bình minh',
        'Tên chị hóa thành sóng biếc trùng khơi.',
      ],
      [
        'Từ Đất Đỏ đến Sầm Sơn sóng vỗ',
        'Công an, Quân đội chung một chiến hào',
        'Đêm không trăng thuyền dân quân rẽ nước',
        'Giữ vẹn lời thề trước ngọn cờ sao.',
      ],
      [
        'Tám mươi năm mực cũ vẫn còn thơm',
        'Lật giở hồ sơ nghe gió biển gọi tên',
        'Những dòng chữ không đóng dấu kết thúc',
        'Sáng lặng thầm trong nhịp đập hôm nay.',
      ],
    ],
    authorNote: 'Sáng tác của nhóm tác giả — Học viện T07',
    contentNature: 'original-literary',
  },
  {
    id: 'poem-cluster-2',
    clusterOrPartId: 'ANTI_US_1954_1975',
    title: 'Những bức thư nằm lại giữa Trường Sơn',
    stanzas: [
      [
        'Nét bút xanh trên giấy pơ-luya mỏng',
        'Gửi về quê hẹn ngày nước non liền',
        'Chiến sĩ An ninh, bộ đội cùng chung bước',
        'Giữ từng tấc rừng, giữ trọn niềm tin.',
      ],
      [
        'Bốn người con đi qua bốn mùa lửa',
        'Mẹ ở nhà lặng lẽ đếm từng thu',
        'Bình yên hôm nay có màu xanh áo lính',
        'Và giọt mồ hôi rơi xuống đất phù sa.',
      ],
      [
        'Tên các anh khắc trên đá trắng',
        'Vẫn ấm nồng như mới viết hôm qua.',
      ],
    ],
    authorNote: 'Sáng tác của nhóm tác giả — Học viện T07',
    contentNature: 'original-literary',
  },
  {
    id: 'poem-cluster-3',
    clusterOrPartId: 'PEACETIME_DUTY',
    title: 'Ngược chiều dòng người chạy',
    stanzas: [
      [
        'Chiều tháng Tám phố phường vừa lên đèn',
        'Ngọn lửa dữ bủa vây tầng khói trắng',
        'Các anh bước ngược chiều người chạy thoát',
        'Để lại phía sau tám nhịp thở bình yên.',
      ],
      [
        'Từ phố Quan Hoa đến sương mù biên giới',
        'Mặt trận thời bình chẳng có tiếng súng vang',
        'Nhưng vẫn có những người nằm xuống',
        'Giữ cho giấc ngủ nhân dân được vẹn toàn.',
      ],
      [
        'Tuổi mười chín của người lính cứu hỏa',
        'Đứng ngang hàng cùng tuổi trẻ hôm nay.',
      ],
    ],
    authorNote: 'Sáng tác của nhóm tác giả — Học viện T07',
    contentNature: 'original-literary',
  },
  {
    id: 'poem-cluster-4',
    clusterOrPartId: 'WOUNDED_AND_MOTHERS',
    title: 'Vết thương mỗi độ trở trời',
    stanzas: [
      [
        'Có những vết thương không nằm trên trang sử',
        'Mà nằm trong đêm gió lạnh trở mùa',
        'Người thương binh vẫn lặng thầm giữ phố',
        'Dấu đạn năm nào hóa thành bản lĩnh xưa.',
      ],
      [
        'Mái tóc mẹ bạc cùng năm tháng đợi',
        'Bàn tay gầy nâng kỷ vật con trai',
        'Chúng con đến bằng nhịp cầu thế hệ',
        'Viết tiếp lời thề không để khuất tên ai.',
      ],
    ],
    authorNote: 'Sáng tác của nhóm tác giả — Học viện T07',
    contentNature: 'original-literary',
  },
];

const [mainP1, mainP2, mainP3] = CHAPTER_1_PROFILES;

export const EXTENDED_PROFILES: ExtendedProfileDossier[] = [
  {
    ...mainP1!,
    clusterId: 'ANTI_FRENCH_1945_1954',
    featuredOnMainWeb: true,
    targetPrintPages: 8,
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'profile-ext-1b',
    indexLabel: 'HỒ SƠ MỞ RỘNG 02',
    era: '1945-1975',
    eraLabel: 'Kháng chiến chống thực dân Pháp (1945–1954)',
    clusterId: 'ANTI_FRENCH_1945_1954',
    featuredOnMainWeb: false,
    targetPrintPages: 7,
    fullName: 'Anh hùng Lực lượng vũ trang nhân dân Nguyễn Thị Lợi (A16)',
    lifespan: '1911 – 27/09/1950',
    unit: 'Tổ điệp báo A13 — Ty Điệp báo Nha Công an Trung ương (phối hợp dân quân Sầm Sơn)',
    locationName: 'Châu Đốc (An Giang) — Biển Sầm Sơn (Thanh Hóa)',
    coordinatesLabel: "19°44'B — 105°54'Đ",
    leadExcerpt:
      'Đóng vai “phu nhân Quốc vụ khanh” mang theo va-li hơn 30kg thuốc nổ lên thông báo hạm Amyot d’Inville ngoài khơi Sầm Sơn rạng sáng 27/9/1950, nữ điệp báo A16 cùng tổ công tác và dân quân địa phương đã lập nên chiến công vang dội.',
    paragraphs: [
      {
        id: 'ext-1b-1',
        text: 'Sinh năm 1911 tại Châu Đốc (An Giang), sau biến cố mất người thân do bom đạn thực dân trên đường tản cư ra Bắc, bà Nguyễn Thị Lợi dừng chân tại Thanh Hóa và được gia đình đồng chí Hoàng Đạo (A13) giác ngộ, kết nạp vào Tổ điệp báo A13 với mật danh A16.',
      },
      {
        id: 'ext-1b-2',
        text: 'Đêm 26 rạng sáng 27/9/1950, được sự hỗ trợ mật thiết của đội dân quân và nhân dân vùng biển Sầm Sơn đưa thuyền áp sát mục tiêu, khối thuốc nổ do Tổ điệp báo A13 bố trí cùng sự cảm tử của đồng chí Nguyễn Thị Lợi đã đánh đắm hoàn toàn thông báo hạm Amyot d’Inville, phá sản âm mưu đánh chiếm vùng tự do Khu 4.',
      },
      {
        id: 'ext-1b-3',
        text: 'Ghi nhận chiến công đặc biệt xuất sắc, Đảng và Nhà nước đã truy tặng liệt sĩ Nguyễn Thị Lợi Huân chương Quân công hạng Ba (1951) và danh hiệu Anh hùng Lực lượng vũ trang nhân dân (năm 1995).',
      },
    ],
    artifacts: [],
    sourceIds: ['src-ntl-1950'],
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'profile-ext-2a',
    indexLabel: 'HỒ SƠ MỞ RỘNG 03',
    era: '1945-1975',
    eraLabel: 'Kháng chiến chống Mỹ, cứu nước (1954–1975)',
    clusterId: 'ANTI_US_1954_1975',
    featuredOnMainWeb: false,
    targetPrintPages: 8,
    fullName:
      'Bốn liệt sĩ Ban An ninh tỉnh Quảng Nam — Quảng Đà (Gia đình Mẹ VNAH Nguyễn Thị Miễn)',
    lifespan: 'Hy sinh trong giai đoạn 1967–1975',
    unit: 'Ban An ninh tỉnh Quảng Nam / Quảng Đà (kề vai chiến đấu cùng Quân giải phóng & Nhân dân)',
    locationName: 'Quảng Nam — Đà Nẵng',
    coordinatesLabel: "15°34'B — 108°28'Đ",
    leadExcerpt:
      'Bốn người con trai của Mẹ Việt Nam Anh hùng Nguyễn Thị Miễn cùng công tác trong lực lượng Ban An ninh, sát cánh cùng bộ đội và du kích địa phương, lần lượt ngã xuống từ năm 1967 đến năm 1975.',
    paragraphs: [
      {
        id: 'ext-2a-1',
        text: 'Trong những năm tháng ác liệt nhất của cuộc kháng chiến chống Mỹ tại chiến trường Quảng Nam — Quảng Đà, bốn anh em ruột trong gia đình Mẹ Nguyễn Thị Miễn đều đứng trong hàng ngũ lực lượng An ninh nhân dân: Lương Văn Châu (hy sinh năm 1967), Lương Văn Trương (Đội trưởng Đội trinh sát Ban An ninh tỉnh, hy sinh năm 1968), Lương Văn Sơn (hy sinh năm 1972) và Lương Văn Bửu (Phó Trưởng ban An ninh huyện Bắc Tam Kỳ, hy sinh năm 1975).',
      },
    ],
    artifacts: [],
    sourceIds: ['src-mvnah-qn'],
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    ...mainP2!,
    clusterId: 'PEACETIME_DUTY',
    featuredOnMainWeb: true,
    targetPrintPages: 8,
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'profile-ext-3b',
    indexLabel: 'HỒ SƠ MỞ RỘNG 04',
    era: 'PEACETIME',
    eraLabel: 'Mặt trận phòng chống tội phạm ma túy thời bình',
    clusterId: 'PEACETIME_DUTY',
    featuredOnMainWeb: false,
    targetPrintPages: 7,
    fullName:
      'Đại úy Sầm Quốc Nghĩa (1991–2020) & Trung tá Vi Văn Luân (1981–2021)',
    lifespan: 'Hy sinh ngày 22/03/2020 & 06/02/2021',
    unit: 'Công an huyện Quế Phong (Nghệ An) & Công an xã Pù Nhi, Mường Lát (Thanh Hóa)',
    locationName: 'Biên giới Nghệ An — Thanh Hóa',
    coordinatesLabel: "19°41'B — 104°54'Đ",
    leadExcerpt:
      'Trên tuyến đầu phòng chống tội phạm ma túy nơi vùng cao biên giới, các trinh sát và công an xã chính quy đã kiên quyết bám địa bàn, đối mặt vũ khí nóng để giữ bình yên cho bản làng.',
    paragraphs: [
      {
        id: 'ext-3b-1',
        text: 'Trưa ngày 22/3/2020, khi vây bắt nhóm đối tượng vận chuyển trái phép chất ma túy xuyên biên giới tại xã Nậm Giải, huyện Quế Phong (Nghệ An), Thượng úy Sầm Quốc Nghĩa (sinh năm 1991) bị đối tượng dùng hung khí tấn công quyết liệt nhưng vẫn cố gắng cùng đồng đội truy đuổi tội phạm và anh dũng hy sinh ở tuổi 29. Anh được truy thăng cấp bậc hàm lên Đại úy.',
      },
      {
        id: 'ext-3b-2',
        text: 'Đêm ngày 06/02/2021 (25 tháng Chạp), trong quá trình mật phục truy bắt tội phạm ma túy có vũ khí nóng tại khu vực giáp ranh xã Trung Lý và Mường Lý, huyện Mường Lát (Thanh Hóa), Thiếu tá Vi Văn Luân (sinh năm 1981, Công an xã Pù Nhi) đã anh dũng hy sinh ở tuổi 40, được Bộ Công an truy thăng cấp bậc hàm Trung tá và trao Bằng “Tổ quốc ghi công”.',
      },
    ],
    artifacts: [],
    sourceIds: ['src-sqn-2020'],
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    ...mainP3!,
    clusterId: 'WOUNDED_AND_MOTHERS',
    featuredOnMainWeb: true,
    targetPrintPages: 8,
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
  {
    id: 'profile-ext-4b',
    indexLabel: 'HỒ SƠ MỞ RỘNG 05',
    era: 'LIVING_WITNESS',
    eraLabel: 'Mẹ Việt Nam Anh hùng & Truyền thống gia đình CAND',
    clusterId: 'WOUNDED_AND_MOTHERS',
    featuredOnMainWeb: false,
    targetPrintPages: 7,
    fullName:
      'Mẹ Việt Nam Anh hùng Lê Thị Mỵ (1901–1989) & Mẹ VNAH Nguyễn Thị Miễn',
    lifespan: 'Kháng chiến chống Pháp & chống Mỹ',
    unit: 'Thân nhân liệt sĩ & Cán bộ Công an nhân dân',
    locationName: 'Miền Trung — Cả nước',
    coordinatesLabel: "16°49'B — 107°06'Đ",
    leadExcerpt:
      'Phía sau những chiến công thầm lặng của lực lượng Công an nhân dân là sự hy sinh lặng lẽ của những người mẹ đã tiễn cả bốn người con lên đường bảo vệ Tổ quốc.',
    paragraphs: [
      {
        id: 'ext-4b-1',
        text: 'Mẹ Việt Nam Anh hùng Lê Thị Mỵ (1901–1989) sinh được bốn người con trai thì cả bốn người đều lên đường nhập ngũ: con trai cả hy sinh trong kháng chiến chống Pháp, con trai út hy sinh trong kháng chiến chống Mỹ, và người con trai thứ hai là Thiếu tướng CAND, Anh hùng LLVTND Phan Văn Lai — nguyên Chánh Thanh tra Bộ Công an.',
      },
    ],
    artifacts: [],
    sourceIds: ['src-mvnah-qn'],
    verificationStatus: 'verified',
    contentNature: 'archival-fact',
  },
];
