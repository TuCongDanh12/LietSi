import type { DataBeat, DnaStep, RestorationPair } from '../types/content';

export const CHAPTER_2_HEADER = {
  code: 'CHƯƠNG 02 // DỮ LIỆU & KHOA HỌC TRI ÂN',
  title: '500 Ngày Đêm Gọi Tên Người Trở Về',
  subtitle:
    'Khi thời gian làm phai mờ những tờ giấy báo tử và bào mòn trí nhớ của thế hệ nhân chứng cuối cùng, khoa học dữ liệu và công nghệ sinh học trở thành nhịp cầu nối những người con đã ngã xuống với gia đình.',
};

export const DATA_BEATS: DataBeat[] = [
  {
    id: 'beat-01',
    stepNumber: '01',
    headline: 'Những khoảng lặng còn khuyết tên',
    metricValue: 'Hàng trăm nghìn',
    metricUnit: 'Hài cốt liệt sĩ còn chưa xác định được thông tin trên cả nước',
    narrative:
      'Sau nhiều thập kỷ hòa bình, trên các nghĩa trang liệt sĩ khắp cả nước vẫn còn những hàng bia khắc chung một dòng chữ: "Liệt sĩ chưa xác định được thông tin". Phía sau mỗi ngôi mộ chưa có tên là một gia đình vẫn giữ nguyên một khoảng trống chờ đợi qua hai, ba thế hệ.',
    particleFormation: 'scattered',
    sourceId: 'src-500-01',
  },
  {
    id: 'beat-02',
    stepNumber: '02',
    headline: 'Cuộc chạy đua với thời gian của những người mẹ',
    metricValue: '80+',
    metricUnit:
      'Độ tuổi trung bình của nhiều Mẹ liệt sĩ và thân nhân thế hệ thứ nhất còn sống',
    narrative:
      'Nỗi lo lớn nhất của công tác tìm kiếm hôm nay không chỉ nằm ở địa hình rừng núi hay biến động địa chất qua nửa thế kỷ, mà nằm ở quỹ thời gian ít ỏi còn lại của những người mẹ, người chị mang mẫu gen đối sánh gần nhất với liệt sĩ.',
    particleFormation: 'unidentified-gap',
    sourceId: 'src-500-02',
  },
  {
    id: 'beat-03',
    stepNumber: '03',
    headline: 'Chiến dịch 500 ngày đêm & Ngân hàng gen liệt sĩ',
    metricValue: 'Từ 15/03/2026',
    metricUnit:
      'Phát động Chiến dịch 500 ngày đêm hướng tới kỷ niệm 80 năm Ngày 27/7',
    narrative:
      'Thực hiện chủ trương của Đảng, Nhà nước và Chiến dịch 500 ngày đêm tìm kiếm, quy tập và xác định danh tính hài cốt liệt sĩ, lực lượng Công an nhân dân trên toàn quốc đã phối hợp cùng các ngành rà soát dữ liệu dân cư, đến tận từng hộ gia đình thu nhận mẫu ADN thân nhân liệt sĩ để tích hợp vào Ngân hàng gen quốc gia.',
    particleFormation: 'converging-grid',
    sourceId: 'src-500-02',
  },
  {
    id: 'beat-04',
    stepNumber: '04',
    headline: 'Từ chuỗi dữ liệu vô tri đến ngày trở về',
    metricValue: 'Hàng trăm nghìn mẫu ADN',
    metricUnit:
      'Sinh phẩm thân nhân liệt sĩ đã được thu nhận tích hợp Ngân hàng gen quốc gia',
    narrative:
      'Mỗi hồ sơ sinh học được chuẩn hóa là một hy vọng được giữ lại dài lâu hơn tuổi đời của nhân chứng. Với những học viên ngành kỹ thuật và công nghệ an ninh, đây là minh chứng rõ nhất rằng công nghệ chỉ thực sự có ý nghĩa khi phục vụ con người.',
    particleFormation: 'reunited-constellation',
    sourceId: 'src-500-01',
  },
];

export const DNA_SECTION_META = {
  eyebrow: 'TRỰC QUAN HÓA QUY TRÌNH CÔNG NGHỆ',
  title: 'Khi thuật toán mang nhịp đập ký ức',
  bridgeQuote:
    'Trong phòng thí nghiệm, đó là những dãy ký tự sinh học và thuật toán đối sánh. Nhưng ngoài cánh cửa kia, với một người mẹ đã đợi nửa thế kỷ, đó là câu trả lời cho câu hỏi đau đáu suốt một đời người: Con tôi đang ở đâu?',
};

export const DNA_STEPS: DnaStep[] = [
  {
    id: 'dna-01',
    stepIndex: 1,
    title: 'Thu nhận mẫu sinh phẩm thân nhân',
    technicalSummary:
      'Rà soát thông tin thân nhân liệt sĩ trên nền tảng Cơ sở dữ liệu quốc gia về dân cư; lấy mẫu niêm mạc miệng hoặc mẫu máu theo chuẩn vô trùng, gắn mã định danh hồ sơ điện tử.',
    humanNarrative:
      'Cán bộ công an cơ sở và tổ công tác tìm đến tận nhà những người mẹ đã ngoài tám mươi, chín mươi tuổi không còn đi lại được, nâng niu từng mẫu sinh phẩm như giữ lại một cơ hội cuối cùng.',
  },
  {
    id: 'dna-02',
    stepIndex: 2,
    title: 'Tách chiết & lưu trữ tại Ngân hàng gen (ADN)',
    technicalSummary:
      'Phân tích ADN ty thể (mtDNA) theo dòng mẹ và ADN nhân trong điều kiện phòng thí nghiệm chuẩn hóa, mã hóa thành hồ sơ gen lưu trữ bảo mật lâu dài trong Ngân hàng gen liệt sĩ.',
    humanNarrative:
      'Dù thời gian có làm phai nhòa những bức ảnh giấy hay cuốn trôi lời kể truyền miệng, dữ liệu di truyền vẫn được bảo toàn nguyên vẹn cho đến ngày tìm thấy phần mộ.',
  },
  {
    id: 'dna-03',
    stepIndex: 3,
    title: 'Đối sánh sinh tin học với mẫu hài cốt liệt sĩ',
    technicalSummary:
      'Tách chiết ADN từ mẫu hài cốt quy tập đã chịu tác động khắc nghiệt của môi trường đất ẩm nhiều thập kỷ; chạy thuật toán so khớp chéo quy mô lớn với kho dữ liệu thân nhân.',
    humanNarrative:
      'Giữa hàng chục nghìn mẫu dữ liệu, máy tính âm thầm dò tìm những điểm trùng khớp nhỏ nhất — công việc mà trước đây con người gần như không thể thực hiện thủ công.',
  },
  {
    id: 'dna-04',
    stepIndex: 4,
    title: 'Thẩm định kết quả & trả lại tên cho liệt sĩ',
    technicalSummary:
      'Hội đồng chuyên môn đối chiếu chéo kết quả giám định ADN với hồ sơ đơn vị, sơ đồ mộ chí và giấy báo tử trước khi ban hành kết luận xác định danh tính chính thức.',
    humanNarrative:
      'Một mã số lưu trữ biến mất, thay vào đó là đầy đủ họ tên, năm sinh và quê quán khắc lại lên tấm bia. Cuộc chờ đợi kéo dài hàng chục năm của một gia đình cuối cùng cũng có hồi kết.',
  },
];

export const RESTORATION_META = {
  eyebrow: 'PHỤC CHẾ TƯ LIỆU SỐ',
  title: 'Trả lại ánh sáng cho những khuôn mặt xưa',
  intro:
    'Nhiều gia đình liệt sĩ chỉ còn giữ lại duy nhất một tấm ảnh thẻ cỡ nhỏ đã nhòe mực, rách góc theo năm tháng. Kỹ thuật xử lý ảnh số giúp khôi phục tổn hại vật lý của giấy ảnh để ký ức không bị xóa mờ theo thời gian.',
};

export const RESTORATION_PAIRS: RestorationPair[] = [
  {
    id: 'restore-01',
    subjectName: 'Chân dung tư liệu Anh hùng Liệt sĩ Võ Thị Sáu',
    eraLabel: 'Tư liệu kháng chiến (1945–1975)',
    beforeImageUrl: './assets/restoration/vo-thi-sau-before.jpg',
    afterImageUrl: './assets/restoration/vo-thi-sau-after.jpg',
    damageSummary:
      'Ảnh gốc giấy bạc bị ố vàng, suy giảm độ tương phản, xuất hiện hạt nhiễu nặng và vết gấp cơ học theo thời gian.',
    restorationLog: [
      'Số hóa ảnh nguồn ở độ phân giải cao, giữ nguyên bản gốc không chỉnh sửa làm hồ sơ đối chiếu.',
      'Khử nhiễu hạt và phục hồi cục bộ các vết xước, vết gấp vật lý trên nền ảnh.',
      'Cân bằng dải tương phản sáng – tối theo tông đen trắng/sepia lưu trữ.',
      'Kiểm tra chồng lớp pixel (overlay check) đảm bảo tỷ lệ mắt, mũi, miệng và thần thái không bị sai lệch.',
    ],
    ethicsStatement:
      'Cam kết đạo đức công nghệ: Quy trình phục chế chỉ xử lý hư hại vật lý của vật liệu ảnh cũ, tuyệt đối không tạo dựng đặc điểm khuôn mặt mới hay làm sai lệch nhân dạng lịch sử gốc.',
    sourceId: 'src-vts-01',
  },
  {
    id: 'restore-02',
    subjectName: 'Tư liệu lịch sử lực lượng Công an nhân dân',
    eraLabel: 'Tư liệu lưu trữ lịch sử CAND',
    beforeImageUrl: './assets/restoration/cand-lich-su-after.webp',
    afterImageUrl: './assets/restoration/cand-lich-su-after.webp',
    damageSummary:
      'Tư liệu ảnh tập thể/hiện vật bị mờ chi tiết biên, loang ố ở các góc ảnh lưu trữ.',
    restorationLog: [
      'Làm sạch các vùng loang ố và bụi giấy ảnh bằng mặt nạ cục bộ.',
      'Tăng độ sắc nét viền có kiểm soát, giữ nguyên kết cấu phim cổ điển.',
      'Gắn siêu dữ liệu nguồn gốc và ngày phục chế phục vụ lưu trữ số lâu dài.',
    ],
    ethicsStatement:
      'Cam kết đạo đức công nghệ: Ảnh phục chế luôn được đặt song hành với ảnh gốc để người xem tự đối chiếu và kiểm chứng tính chân thực lịch sử.',
    sourceId: 'src-cand-archive',
  },
];
