import type { HistoricalProfile } from '../types/content';

export const CHAPTER_1_HEADER = {
  code: 'CHƯƠNG 01 // HỒ SƠ KHÔNG ĐÓNG DẤU KẾT THÚC',
  title: 'Những trang giấy chưa từng khép lại',
  subtitle:
    'Ba hồ sơ lịch sử đại diện cho ba lát cắt xuyên suốt 80 năm: từ kháng chiến chống Pháp, qua mặt trận cứu nạn thời bình, đến cội nguồn Ngày Thương binh - Liệt sĩ và những người mang thương tật trở về.',
};

export const CHAPTER_1_PROFILES: HistoricalProfile[] = [
  {
    id: 'profile-1',
    indexLabel: 'HỒ SƠ 01',
    era: '1945-1975',
    eraLabel: 'Kháng chiến chống thực dân Pháp',
    fullName: 'Võ Thị Sáu',
    lifespan: '1933 – 23/01/1952',
    unit: 'Đội Công an xung phong quận Đất Đỏ',
    locationName: 'Đất Đỏ (Bà Rịa - Vũng Tàu) — Côn Đảo',
    coordinatesLabel: "08°41'B — 106°36'Đ",
    leadExcerpt:
      'Gia nhập đội ngũ Công an xung phong khi mới ở tuổi thiếu niên, người con gái miền Đất Đỏ bước ra pháp trường Côn Đảo ở tuổi mười chín với đôi mắt mở thẳng về phía rừng dương.',
    voiceoverUrl: './assets/audio/ch1-profile1-voice.mp3',
    paragraphs: [
      {
        id: 'p1-1',
        text: 'Sinh năm 1933 trên vùng đất Đất Đỏ giàu truyền thống cách mạng, Võ Thị Sáu lớn lên giữa những năm tháng thực dân Pháp tái chiếm Nam Bộ. Trong ký ức nhiều thế hệ người Việt Nam, chị thường được nhắc đến như một biểu tượng bất khuất ở Côn Đảo, nhưng trước khi trở thành huyền thoại nơi đảo xa, chị là một chiến sĩ thực thụ của Đội Công an xung phong quận Đất Đỏ.',
        speaker: 'narrator',
        linkedArtifactId: 'art-vts-01',
      },
      {
        id: 'p1-2',
        text: 'Năm 1948, khi mới mười lăm tuổi, Võ Thị Sáu đã tham gia hàng ngũ Công an xung phong làm nhiệm vụ trinh sát, liên lạc và trực tiếp đánh phá tề, trừ gian tại địa bàn. Nhỏ người, nhanh nhẹn, chị len lỏi qua những vòng kiểm soát dày đặc của địch để nắm tình hình và hoàn thành nhiều nhiệm vụ nguy hiểm ngay giữa lòng vùng tạm chiếm.',
        speaker: 'narrator',
        linkedArtifactId: 'art-vts-01',
      },
      {
        id: 'p1-3',
        text: 'Đầu năm 1950, trong một chuyến công tác tại chợ Đất Đỏ, chị không may sa vào tay giặc. Kẻ thù đưa người nữ chiến sĩ trẻ tuổi đi qua hết nhà tù Đất Đỏ, nhà tù Bà Rịa đến Khám Chí Hòa rồi đày ra Côn Đảo. Đòn roi và những phiên tòa vội vã của chế độ thực dân không bẻ gãy được khí phách của cô gái chưa tròn đôi mươi.',
        speaker: 'narrator',
        linkedArtifactId: 'art-vts-02',
      },
      {
        id: 'p1-4',
        isPullQuote: true,
        text: 'Sáng ngày 23 tháng 01 năm 1952, tại Côn Đảo, Võ Thị Sáu anh dũng hy sinh khi chưa bước qua tuổi mười chín. Trước mũi súng kẻ thù, chị từ chối bịt mắt, giữ trọn tư thế ngẩng cao đầu của một người chiến sĩ Công an nhân dân.',
        speaker: 'narrator',
      },
      {
        id: 'p1-5',
        text: 'Hơn bốn thập kỷ sau ngày chị ngã xuống, năm 1993, Đảng và Nhà nước đã truy tặng liệt sĩ Võ Thị Sáu danh hiệu cao quý Anh hùng Lực lượng vũ trang nhân dân. Câu chuyện về người nữ chiến sĩ Công an xung phong năm ấy trở thành một trong những dấu mốc đầu tiên khắc họa bản lĩnh của lực lượng Công an nhân dân ngay từ những năm tháng trứng nước của chính quyền cách mạng.',
        speaker: 'narrator',
        linkedArtifactId: 'art-vts-02',
      },
    ],
    artifacts: [
      {
        id: 'art-vts-01',
        type: 'photo',
        title: 'Chân dung tư liệu Anh hùng Liệt sĩ Võ Thị Sáu',
        dateLabel: 'Tư liệu lưu trữ 1950–1952',
        imageUrl: './assets/archives/vo-thi-sau-portrait.jpg',
        aspectRatio: '3/4',
        caption:
          'Tư liệu ảnh lưu trữ về nữ chiến sĩ Đội Công an xung phong quận Đất Đỏ (Nguồn lưu trữ mở Wikimedia Commons).',
        sourceId: 'src-vts-01',
      },
      {
        id: 'art-vts-02',
        type: 'keepsake',
        title: 'Hồ sơ lưu trữ & Địa danh Côn Đảo (23/01/1952)',
        dateLabel: '23/01/1952 — Truy tặng AHLLVTND năm 1993',
        imageUrl: './assets/archives/hang-duong-condao.jpg',
        aspectRatio: '4/3',
        caption:
          'Nghĩa trang Hàng Dương, Côn Đảo — nơi yên nghỉ của Anh hùng Liệt sĩ Võ Thị Sáu cùng hàng nghìn chiến sĩ cách mạng (Ảnh: Báo Nhân Dân).',
        transcript:
          'Hồ sơ lưu trữ Anh hùng Lực lượng vũ trang nhân dân, Liệt sĩ Võ Thị Sáu (1933 – 23/01/1952): Gia nhập Đội Công an xung phong quận Đất Đỏ năm 1948; bị thực dân Pháp bắt đầu năm 1950, đày ra Côn Đảo và hy sinh sáng ngày 23/01/1952. Năm 1993, Đảng và Nhà nước truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân. Phần mộ an nghỉ tại Nghĩa trang Hàng Dương, Côn Đảo.',
        sourceId: 'src-vts-01',
      },
    ],
    sourceIds: ['src-vts-01'],
  },
  {
    id: 'profile-2',
    indexLabel: 'HỒ SƠ 02',
    era: 'PEACETIME',
    eraLabel: 'Giữa thời bình — Mặt trận cứu nạn, cứu hộ',
    fullName: 'Đặng Anh Quân • Đỗ Đức Việt • Nguyễn Đình Phúc',
    lifespan: 'Hy sinh ngày 01/08/2022 (Sinh năm 1977, 1998, 2003)',
    unit: 'Đội Cảnh sát PCCC và CNCH, Công an quận Cầu Giấy, TP. Hà Nội',
    locationName: 'Phố Quan Hoa, quận Cầu Giấy, Hà Nội',
    coordinatesLabel: "21°02'B — 105°48'Đ",
    leadExcerpt:
      'Chiến tranh đã lùi xa nhiều thập kỷ, nhưng máu của người chiến sĩ Công an vẫn đổ giữa lòng Thủ đô để đổi lấy đường thoát thân cho tám người dân.',
    voiceoverUrl: './assets/audio/ch1-profile2-voice.mp3',
    paragraphs: [
      {
        id: 'p2-1',
        text: 'Người ta thường nghĩ sự hy sinh chỉ nằm ở những trang sử thời khói lửa. Nhưng chiều ngày 01 tháng 8 năm 2022, giữa một ngày hè bình thường trên phố Quan Hoa, quận Cầu Giấy, Hà Nội, ngọn lửa dữ bùng lên từ một cơ sở kinh doanh karaoke nhiều tầng đã đặt ba cán bộ, chiến sĩ Cảnh sát phòng cháy, chữa cháy và cứu nạn, cứu hộ vào ranh giới mong manh nhất của sinh tử.',
        speaker: 'narrator',
        linkedArtifactId: 'art-cg-01',
      },
      {
        id: 'p2-2',
        text: 'Họ thuộc ba thế hệ khác nhau trong cùng một đội hình: đồng chí Đặng Anh Quân sinh năm 1977 — người chỉ huy dày dạn kinh nghiệm; đồng chí Đỗ Đức Việt sinh năm 1998 — cán bộ trẻ vừa trưởng thành từ mái trường Công an; và chiến sĩ nghĩa vụ Nguyễn Đình Phúc sinh năm 2003, mới mười chín tuổi đời — đúng bằng độ tuổi của những học viên đang ngồi trên giảng đường hôm nay.',
        speaker: 'narrator',
        linkedArtifactId: 'art-cg-01',
      },
      {
        id: 'p2-3',
        text: 'Khi tiếp cận hiện trường dày đặc khói độc và nhiệt lượng khắc nghiệt, tổ công tác không dừng lại ở việc phun nước từ bên ngoài. Các anh trực tiếp tiến sâu vào bên trong, hướng dẫn và đưa tám người dân thoát ra ngoài an toàn. Phía ngoài đường phố, người dân vừa kịp thở phào; phía trong tòa nhà, các anh vẫn tiếp tục quay ngược trở lại để rà soát xem còn ai mắc kẹt hay không.',
        speaker: 'narrator',
        linkedArtifactId: 'art-cg-02',
      },
      {
        id: 'p2-4',
        isPullQuote: true,
        text: 'Vật liệu xây dựng và kết cấu trần nhà bất ngờ đổ sập trong khoảnh khắc các anh đang ở sâu bên trong hiện trường. Đường rút bị chặn kín. Ba người lính cứu hỏa ở lại mãi mãi trong lớp khói chiều mùng 1 tháng 8.',
        speaker: 'narrator',
      },
      {
        id: 'p2-5',
        text: 'Ghi nhận tinh thần dũng cảm quên mình vì nhân dân phục vụ, Chủ tịch nước đã truy tặng ba liệt sĩ Huân chương Chiến công hạng Nhất, Thủ tướng Chính phủ cấp Bằng Tổ quốc ghi công và Bộ trưởng Bộ Công an ký quyết định truy thăng cấp bậc hàm cho từng đồng chí. Nỗi đau ấy nhắc thế hệ hôm nay một sự thật giản dị: phía sau mỗi buổi chiều bình yên của phố phường luôn có những người sẵn sàng bước ngược chiều dòng người tháo chạy.',
        speaker: 'narrator',
        linkedArtifactId: 'art-cg-02',
      },
    ],
    artifacts: [
      {
        id: 'art-cg-01',
        type: 'photo',
        title: 'Tư liệu báo chí hiện trường cứu nạn ngày 01/08/2022',
        dateLabel: '01/08/2022 — Cầu Giấy, Hà Nội',
        imageUrl: './assets/archives/cau-giay-pccc.jpg',
        aspectRatio: '16/9',
        caption:
          'Lực lượng Cảnh sát PCCC và CNCH làm nhiệm vụ tại hiện trường vụ cháy trên phố Quan Hoa, quận Cầu Giấy (Ảnh tư liệu Báo Công an nhân dân).',
        sourceId: 'src-cg-01',
      },
      {
        id: 'art-cg-02',
        type: 'dispatch',
        title: 'Quyết định ghi nhận công lao & Bằng Tổ quốc ghi công',
        dateLabel: 'Tháng 08/2022',
        imageUrl: './assets/archives/cau-giay-quyet-dinh.jpg',
        aspectRatio: '4/3',
        caption:
          'Tư liệu công bố về việc truy tặng Huân chương Chiến công hạng Nhất, Bằng Tổ quốc ghi công và truy thăng cấp bậc hàm cho ba liệt sĩ (Ảnh: Báo điện tử Chính phủ).',
        transcript:
          'Ngày 02/08/2022:\n- Bộ trưởng Bộ Công an quyết định truy thăng cấp bậc hàm vượt cấp: Trung tá Đặng Anh Quân lên Thượng tá; Trung úy Đỗ Đức Việt lên Thượng úy; Binh nhì Nguyễn Đình Phúc lên Hạ sĩ.\n- Chủ tịch nước ký Quyết định số 863/QĐ-CTN truy tặng Huân chương Chiến công hạng Nhất.\n- Thủ tướng Chính phủ ký Quyết định số 928/QĐ-TTg cấp Bằng "Tổ quốc ghi công" cho 03 liệt sĩ.',
        sourceId: 'src-cg-02',
      },
    ],
    sourceIds: ['src-cg-01', 'src-cg-02'],
  },
  {
    id: 'profile-3',
    indexLabel: 'HỒ SƠ 03',
    era: 'LIVING_WITNESS',
    eraLabel: 'Đạo lý 80 năm & Thương binh Công an nhân dân',
    fullName: 'Khởi nguồn 27/7/1947 & Dấu ấn người trở về',
    lifespan: '27/07/1947 – 27/07/2027 (80 năm)',
    unit: 'Toàn lực lượng vũ trang & Công an nhân dân Việt Nam',
    locationName: 'Đại Từ, Thái Nguyên — Cả nước',
    coordinatesLabel: "21°38'B — 105°38'Đ",
    leadExcerpt:
      'Không phải tất cả sự hy sinh đều khép lại bằng một tấm bia. Có những mất mát theo người chiến sĩ suốt phần đời còn lại trong những vết thương cũ mỗi khi trở trời.',
    voiceoverUrl: './assets/audio/ch1-profile3-voice.mp3',
    witnessClip: {
      durationLabel: 'TƯ LIỆU LỊCH SỬ 27/07/1947',
      audioUrl: undefined,
      recordedContext:
        'Trích Thư Chủ tịch Hồ Chí Minh đề ngày 17/7/1947 gửi Ban Thường trực của Ban Tổ chức Ngày Thương binh toàn quốc (công bố tại Đại Từ, Thái Nguyên ngày 27/7/1947)',
      transcript:
        '“Đang khi Tổ quốc lâm nguy, giang san, sự nghiệp, mồ mả, đền chùa, nhà thờ của tổ tiên ta bị uy hiếp... Ai là người xung phong trước hết để chống cự quân thù, để giữ gìn đất nước cho chúng ta? Đó là những chiến sĩ mà nay một số thành ra thương binh... Tổ quốc, đồng bào phải biết ơn, phải giúp đỡ những người con anh dũng ấy.”',
    },
    paragraphs: [
      {
        id: 'p3-1',
        text: 'Tháng 6 năm 1947, giữa những ngày đầu gian khó của cuộc kháng chiến chống thực dân Pháp, đại diện các cơ quan đoàn thể Trung ương và Quân đội đã họp tại xã Phú Minh, huyện Đại Từ, tỉnh Thái Nguyên để bàn một việc mang ý nghĩa lâu dài: chọn một ngày trong năm để toàn dân tưởng nhớ và chăm lo cho những người đã đổ máu vì độc lập dân tộc. Ngày 27 tháng 7 hằng năm ra đời từ cuộc họp giản dị ấy.',
        speaker: 'narrator',
        linkedArtifactId: 'art-277-01',
      },
      {
        id: 'p3-2',
        text: 'Chiều ngày 27 tháng 7 năm 1947, tại xã Hùng Sơn, huyện Đại Từ, tỉnh Thái Nguyên, cuộc mít tinh đầu tiên kỷ niệm Ngày Thương binh toàn quốc diễn ra trang trọng. Bức thư của Chủ tịch Hồ Chí Minh được đọc lên trước đông đảo đồng bào và chiến sĩ. Người gửi tặng một chiếc áo lụa, một tháng lương và một bữa ăn của chính mình cùng cán bộ Phủ Chủ tịch — mở đầu cho một đạo lý nhân văn bền bỉ suốt tám thập kỷ.',
        speaker: 'narrator',
        linkedArtifactId: 'art-277-01',
      },
      {
        id: 'p3-3',
        isPullQuote: true,
        text: 'Tám mươi năm trôi qua, bên cạnh hàng triệu liệt sĩ đã ngã xuống là biết bao thương binh, bệnh binh mang trên mình mảnh đạn và thương tật suốt đời. Với lực lượng Công an nhân dân, đó còn là những cán bộ, chiến sĩ bị thương khi truy bắt tội phạm, giữ bình yên biên giới hay lao vào vùng thiên tai, hỏa hoạn.',
        speaker: 'narrator',
      },
      {
        id: 'p3-4',
        text: 'Tiêu biểu cho lớp cán bộ Công an mang thương tật vẫn bám trụ mặt trận giữ bình yên Thủ đô là Thượng tá Đào Anh Tuấn — Phó trưởng Phòng Cảnh sát Truy nã tội phạm (PC52), Công an TP. Hà Nội. Với 20 năm làm cảnh sát hình sự và gần 10 năm trực tiếp truy bắt đối tượng truy nã đặc biệt nguy hiểm, dù thân mang thương tật trong quá trình làm nhiệm vụ, anh vẫn luôn hoàn thành xuất sắc mọi trọng trách được giao.',
        speaker: 'witness',
        linkedArtifactId: 'art-277-02',
        citations: [
          {
            sourceId: 'src-277-02',
            quoteOrFactChecked:
              'Phóng sự Báo Công an nhân dân về Thượng tá, thương binh Đào Anh Tuấn (PC52 Công an TP. Hà Nội).',
          },
        ],
      },
    ],
    artifacts: [
      {
        id: 'art-277-01',
        type: 'letter',
        title: 'Di tích lịch sử Quốc gia 27/7 (Đại Từ, Thái Nguyên)',
        dateLabel: '27/07/1947',
        imageUrl: './assets/archives/di-tich-27-7.jpg',
        aspectRatio: '4/3',
        caption:
          'Khu di tích lịch sử Quốc gia 27/7 tại Đại Từ, Thái Nguyên — nơi công bố bức thư của Chủ tịch Hồ Chí Minh năm 1947 (Ảnh: Cổng TTĐT tỉnh Thái Nguyên).',
        sourceId: 'src-277-01',
      },
      {
        id: 'art-277-02',
        type: 'photo',
        title: 'Tư liệu gương thương binh Công an nhân dân',
        dateLabel: 'Tư liệu Báo Nhân Dân',
        imageUrl: './assets/archives/thuong-binh-cand.jpg',
        aspectRatio: '3/4',
        caption:
          'Gặp mặt, biểu dương các thương binh, thân nhân liệt sĩ, gương điển hình tiên tiến lực lượng Công an nhân dân (Ảnh: Báo Nhân Dân).',
        sourceId: 'src-277-02',
      },
    ],
    sourceIds: ['src-277-01', 'src-277-02'],
  },
];
