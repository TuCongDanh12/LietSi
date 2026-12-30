import type {
  HistoricalProfile,
  VerificationStatus,
} from './content';

export type MonographPartId =
  | 'FRONT'
  | 'PART_1'
  | 'PART_2'
  | 'PART_3'
  | 'PART_4'
  | 'PART_5'
  | 'PART_6';

export interface ParallelLetterDoc {
  id: string;
  code: string; // VD: "VB-HCM-1947"
  title: string;
  writtenDate: string; // VD: "Tháng 7/1947"
  occasion: string;
  originalParagraphs: string[]; // Cột trái: nguyên văn (hoặc nhãn [TRA CỨU CHÍNH THỐNG])
  contextNote: string; // Cột phải: bối cảnh lịch sử
  literaryCommentary: string[]; // Cột phải: bình luận dưới góc nhìn thế hệ trẻ
  sourceId: string;
  verificationStatus: VerificationStatus;
}

export interface TimelineMilestone {
  id: string;
  period: '1947-1954' | '1954-1975' | '1975-1986' | '1986-2027';
  yearLabel: string;
  title: string;
  policyOrEventSummary: string;
  candSignificance: string;
  sourceId: string;
  verificationStatus: VerificationStatus;
}

export type ProfileClusterId =
  | 'ANTI_FRENCH_1945_1954'
  | 'ANTI_US_1954_1975'
  | 'PEACETIME_DUTY'
  | 'WOUNDED_AND_MOTHERS';

export interface ExtendedProfileDossier extends HistoricalProfile {
  clusterId: ProfileClusterId;
  featuredOnMainWeb: boolean; // true cho 03 hồ sơ ở trục chính #/, false cho hồ sơ ở Vault & Sách in
  targetPrintPages: number; // 6 đến 8 trang/hồ sơ
  archivalLettersOrQuotes?: Array<{
    title: string;
    dateLabel: string;
    originalText: string;
    annotation: string;
    sourceId: string;
  }>;
  verificationStatus: VerificationStatus;
}

export interface DistortionTactic {
  id: string;
  code: string; // "TT-01" .. "TT-04"
  name: string;
  mechanism: string; // Cơ chế vận hành của thủ đoạn xuyên tạc
  cyberSigns: string[]; // Dấu hiệu nhận diện trên không gian mạng
  counterMeasure: string; // Hướng đấu tranh phản bác bằng tư liệu & công nghệ
}

export interface FactCheckCase {
  id: string;
  caseCode: string; // "DC-01" .. "DC-05"
  topic: string;
  falseClaimSummary: string; // Tóm lược luận điệu sai trái/cắt ghép
  verifiedEvidence: string; // Chứng cứ lịch sử gốc từ nguồn chính thống
  technicalVerificationNote: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export interface TechnicalSafeguardItem {
  id: string;
  title: string; // VD: "Mã băm toàn vẹn SHA-256"
  problemAddressed: string;
  architectureNote: string;
  t07Application: string;
}

export interface StudentEssay {
  id: string;
  title: string;
  authorLabel: string; // Vai trò/khóa học viên T07
  writtenDate: string;
  paragraphs: string[];
}

export interface TechnicalTransferSpec {
  architectureOverview: string[];
  offlineUsbGuide: string[];
  portalIntegrationPlan: string[];
  remoteOutreachPlan: string[];
  uiShowcaseCaptures: Array<{
    id: string;
    title: string;
    imageUrl?: string;
    caption: string;
  }>;
}

export interface MonographPageBudget {
  partId: MonographPartId;
  label: string;
  targetPages: number;
}
