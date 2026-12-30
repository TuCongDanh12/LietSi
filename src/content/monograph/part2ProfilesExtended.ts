import { CHAPTER_1_PROFILES } from '../chapter1Profiles';
import type { ExtendedProfileDossier } from '../../types/monograph';

export const PART_2_META = {
  partId: 'PART_2' as const,
  code: 'PHẦN II',
  title: 'Hồ sơ Ký ức (04 Chùm Thời kỳ)',
  subtitle:
    'Các hồ sơ nhân vật xuyên suốt từ kháng chiến chống Pháp, chống Mỹ, mặt trận thời bình đến những thương binh và Mẹ Việt Nam Anh hùng.',
  targetPages: 66,
};

const [mainP1, mainP2, mainP3] = CHAPTER_1_PROFILES;

export const EXTENDED_PROFILES: ExtendedProfileDossier[] = [
  // Chùm 1: Kháng chiến chống Pháp (1945–1954)
  {
    ...mainP1!,
    clusterId: 'ANTI_FRENCH_1945_1954',
    featuredOnMainWeb: true,
    targetPrintPages: 8,
    verificationStatus: 'verified',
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
    unit: 'Tổ điệp báo A13 — Ty Điệp báo Nha Công an Trung ương',
    locationName: 'Châu Đốc (An Giang) — Biển Sầm Sơn (Thanh Hóa)',
    coordinatesLabel: "19°44'B — 105°54'Đ",
    leadExcerpt:
      'Đóng vai “phu nhân Quốc vụ khanh” mang theo va-li hơn 30kg thuốc nổ lên thông báo hạm Amyot d’Inville ngoài khơi Sầm Sơn rạng sáng 27/9/1950, nữ điệp báo A16 đã hy sinh anh dũng ở tuổi 39.',
    paragraphs: [
      {
        id: 'ext-1b-1',
        text: 'Sinh năm 1911 tại Châu Đốc (An Giang), sau biến cố mất người thân do bom đạn thực dân trên đường tản cư ra Bắc, bà Nguyễn Thị Lợi dừng chân tại Thanh Hóa và được gia đình đồng chí Hoàng Đạo (A13) giác ngộ, kết nạp vào Tổ điệp báo A13 với mật danh A16.',
      },
      {
        id: 'ext-1b-2',
        text: 'Khoảng 3 giờ sáng ngày 27/9/1950, trên vùng biển Sầm Sơn, khối thuốc nổ do Tổ điệp báo A13 bố trí cùng sự cảm tử của đồng chí Nguyễn Thị Lợi đã đánh đắm hoàn toàn thông báo hạm Amyot d’Inville của Pháp, tiêu diệt hơn 200 sĩ quan, binh lính địch cùng hàng trăm tấn vũ khí, làm phá sản âm mưu đánh chiếm vùng tự do Khu 4.',
      },
      {
        id: 'ext-1b-3',
        text: 'Ghi nhận chiến công đặc biệt xuất sắc, Đảng và Nhà nước đã truy tặng liệt sĩ Nguyễn Thị Lợi Huân chương Quân công hạng Ba (1951) và danh hiệu Anh hùng Lực lượng vũ trang nhân dân (năm 1995).',
      },
    ],
    artifacts: [],
    sourceIds: ['src-ntl-1950'],
    verificationStatus: 'verified',
  },

  // Chùm 2: Kháng chiến chống Mỹ & An ninh miền Nam (1954–1975)
  {
    id: 'profile-ext-2a',
    indexLabel: 'HỒ SƠ MỞ RỘNG 03',
    era: '1945-1975',
    eraLabel: 'Kháng chiến chống Mỹ, cứu nước (1954–1975)',
    clusterId: 'ANTI_US_1954_1975',
    featuredOnMainWeb: false,
    targetPrintPages: 8,
    fullName: 'Bốn liệt sĩ Ban An ninh tỉnh Quảng Nam — Quảng Đà (Gia đình Mẹ VNAH Nguyễn Thị Miễn)',
    lifespan: 'Hy sinh trong giai đoạn 1967–1975',
    unit: 'Ban An ninh tỉnh Quảng Nam / Quảng Đà & Ban An ninh huyện Bắc Tam Kỳ',
    locationName: 'Quảng Nam — Đà Nẵng',
    coordinatesLabel: "15°34'B — 108°28'Đ",
    leadExcerpt:
      'Bốn người con trai của Mẹ Việt Nam Anh hùng Nguyễn Thị Miễn cùng công tác trong lực lượng Ban An ninh và lần lượt ngã xuống trên chiến trường miền Nam từ năm 1967 đến năm 1975.',
    paragraphs: [
      {
        id: 'ext-2a-1',
        text: 'Trong những năm tháng ác liệt nhất của cuộc kháng chiến chống Mỹ tại chiến trường Quảng Nam — Quảng Đà, bốn anh em ruột trong gia đình Mẹ Nguyễn Thị Miễn đều đứng trong hàng ngũ lực lượng An ninh nhân dân: Lương Văn Châu (công tác tại Ban An ninh tỉnh, hy sinh năm 1967), Lương Văn Trương (Đội trưởng Đội trinh sát Ban An ninh tỉnh, hy sinh năm 1968), Lương Văn Sơn (công tác tại Ban An ninh tỉnh Quảng Đà, hy sinh năm 1972) và Lương Văn Bửu (Phó Trưởng ban An ninh huyện Bắc Tam Kỳ, hy sinh năm 1975).',
      },
    ],
    artifacts: [],
    sourceIds: ['src-mvnah-qn'],
    verificationStatus: 'verified',
  },

  // Chùm 3: Mặt trận thời bình
  {
    ...mainP2!,
    clusterId: 'PEACETIME_DUTY',
    featuredOnMainWeb: true,
    targetPrintPages: 8,
    verificationStatus: 'verified',
  },
  {
    id: 'profile-ext-3b',
    indexLabel: 'HỒ SƠ MỞ RỘNG 04',
    era: 'PEACETIME',
    eraLabel: 'Mặt trận phòng chống tội phạm ma túy thời bình',
    clusterId: 'PEACETIME_DUTY',
    featuredOnMainWeb: false,
    targetPrintPages: 7,
    fullName: 'Đại úy Sầm Quốc Nghĩa (1991–2020) & Trung tá Vi Văn Luân (1981–2021)',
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
  },

  // Chùm 4: Vết thương còn ở lại
  {
    ...mainP3!,
    clusterId: 'WOUNDED_AND_MOTHERS',
    featuredOnMainWeb: true,
    targetPrintPages: 8,
    verificationStatus: 'verified',
  },
  {
    id: 'profile-ext-4b',
    indexLabel: 'HỒ SƠ MỞ RỘNG 05',
    era: 'LIVING_WITNESS',
    eraLabel: 'Mẹ Việt Nam Anh hùng & Truyền thống gia đình CAND',
    clusterId: 'WOUNDED_AND_MOTHERS',
    featuredOnMainWeb: false,
    targetPrintPages: 7,
    fullName: 'Mẹ Việt Nam Anh hùng Lê Thị Mỵ (1901–1989) & Mẹ VNAH Nguyễn Thị Miễn',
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
  },
];
