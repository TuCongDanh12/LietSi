export type EraCode = '1945-1975' | 'PEACETIME' | 'LIVING_WITNESS';

export type VerificationStatus = 'verified' | 'pending' | 'symbolic';

export interface ArchivalSource {
  id: string;
  archiveCode: string; // VD: "TL-CAND-01"
  title: string; // Tiêu đề chính xác của bài báo / văn bản / hồ sơ
  authorOrAgency: string; // Cơ quan ban hành hoặc tác giả bài báo/ảnh
  publisher: string; // VD: "Cổng TTĐT Bộ Công an (bocongan.gov.vn)"
  publishedDate: string; // VD: "02/08/2022" hoặc "[CHƯA XÁC MINH]"
  url?: string; // URL bài viết gốc (chỉ điền URL thật đã truy cập, cấm bịa)
  accessedDate?: string; // Ngày nhóm biên tập truy cập kiểm chứng
  verificationStatus: VerificationStatus;
  verificationNote: string; // Ghi chú đối chiếu xác thực chống xuyên tạc
}

export interface InlineCitationRef {
  sourceId: string;
  quoteOrFactChecked: string; // Tóm tắt dữ kiện được đối chiếu từ nguồn này
}

export interface ArtifactItem {
  id: string;
  type: 'letter' | 'diary' | 'photo' | 'dispatch' | 'keepsake';
  title: string;
  dateLabel: string;
  imageUrl?: string; // Nếu bỏ trống -> tự động render SVG ArchivalPlate
  aspectRatio: '4/3' | '3/4' | '16/9';
  caption: string;
  transcript?: string; // Bản chép lại nguyên văn cho thư tay/nhật ký
  hotspots?: Array<{
    xPercent: number; // 0..100
    yPercent: number; // 0..100
    label: string;
    detail: string;
  }>;
  sourceId: string; // Tham chiếu tới ArchivalSource.id
}

export interface StoryParagraph {
  id: string;
  text: string;
  isPullQuote?: boolean;
  speaker?: 'narrator' | 'letter-voice' | 'witness';
  audioCue?: { startSec: number; endSec: number };
  linkedArtifactId?: string; // Khi cuộn tới đoạn này, DocumentInspector tự chuyển sang hiện vật tương ứng
  citations?: InlineCitationRef[];
}

export interface HistoricalProfile {
  id: string;
  indexLabel: string; // "HỒ SƠ 01", "HỒ SƠ 02", "HỒ SƠ 03"
  era: EraCode;
  eraLabel: string;
  fullName: string;
  lifespan: string;
  unit: string;
  locationName: string;
  coordinatesLabel: string; // VD: "21°01'B — 105°51'Đ"
  leadExcerpt: string;
  voiceoverUrl?: string;
  witnessClip?: {
    durationLabel: string;
    audioUrl?: string;
    posterUrl?: string;
    transcript: string;
    recordedContext: string;
  };
  paragraphs: StoryParagraph[];
  artifacts: ArtifactItem[];
  sourceIds: string[];
}

export interface DataBeat {
  id: string;
  stepNumber: string; // "01", "02", "03", "04"
  headline: string;
  metricValue: string; // VD: "[TRA CỨU SỐ LIỆU CHÍNH THỨC]"
  metricUnit: string;
  narrative: string;
  particleFormation:
    | 'scattered'
    | 'unidentified-gap'
    | 'converging-grid'
    | 'reunited-constellation';
  sourceId: string;
  verificationStatus?: VerificationStatus;
}

export interface DnaStep {
  id: string;
  stepIndex: number; // 1..4
  title: string;
  technicalSummary: string;
  humanNarrative: string;
}

export interface VerifiedReunionCase {
  fullName: string;
  hometown: string;
  identifiedYear: string;
  sourceId: string;
}

export interface RestorationPair {
  id: string;
  subjectName: string;
  eraLabel: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  damageSummary: string;
  restorationLog: string[]; // Liệt kê các bước kỹ thuật đã làm
  ethicsStatement: string; // Cam kết không can thiệp sai lệch nhân dạng gốc
  sourceId: string;
}

export interface DocumentaryPhoto {
  id: string;
  imageUrl?: string;
  dateLabel: string;
  location: string;
  caption: string;
  sourceId?: string;
  studentReflection?: {
    authorRole: string;
    quote: string;
  };
}

export interface MemorialPlaque {
  id: string;
  name: string;
  years: string;
  shortTribute: string;
  unit: string;
  linkedProfileId?: string;
}

export interface TributeMessage {
  id: string;
  authorName: string;
  unitOrLocality: string;
  message: string; // Tối đa 280 ký tự
  createdAtIso: string;
  status: 'approved' | 'pending';
  isSeed?: boolean;
}

export type ChapterTheme = 'charcoal' | 'paper' | 'paper-elevated';

export interface ChapterNavItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
}
