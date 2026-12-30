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

export type ContentNature = 'archival-fact' | 'original-literary';

export interface PoemInterlude {
  id: string;
  clusterOrPartId: string;
  title: string;
  stanzas: string[][]; // Mảng khổ thơ -> mảng dòng thơ
  authorNote: string; // VD: "Sáng tác của nhóm tác giả — Học viện T07"
  contentNature: 'original-literary';
}

export interface LiteraryEssayOrStory {
  id: string;
  genre: 'truyen-ngan' | 'tuy-but' | 'tan-van' | 'tieu-luan-van-hoa';
  genreLabel: string; // "TRUYỆN NGẮN", "TÙY BÚT", "TẢN VĂN", "TIỂU LUẬN VĂN HÓA"
  title: string;
  epigraph?: string; // Câu đề từ ngắn
  disclaimerNote?: string; // Bắt buộc với truyện ngắn
  paragraphs: string[];
  authorLabel: string;
  contentNature: 'original-literary';
  linkedSourceIds?: string[]; // Nguồn tham khảo bối cảnh thực tế (nếu có)
}

export interface NationRenewalItem {
  id: string;
  theme:
    | 'doi-moi-dat-nuoc'
    | 'toan-dan-cham-soc-nguoi-co-cong'
    | 'vung-sau-bien-gioi';
  title: string;
  location: string;
  imageUrl?: string;
  narrative: string;
  sourceId: string;
  verificationStatus: VerificationStatus;
  contentNature: 'archival-fact';
}

export interface PromoVideoScene {
  sceneIndex: number; // 1..6 (tổng thời lượng 120–180 giây)
  timecode: string; // VD: "00:00 – 00:25"
  visualCue: string; // Phân cảnh quay màn hình từ Web / 3D
  voiceoverText: string; // Lời bình đọc
  musicMood: string;
  linkedRouteOrAnchor: string; // VD: "#/#prologue", "#/#chapter-2-dna"
}

export interface ParallelLetterDoc {
  id: string;
  code: string; // VD: "VB-HCM-1947"
  title: string;
  writtenDate: string; // VD: "Tháng 7/1947"
  occasion: string;
  originalParagraphs: string[];
  contextNote: string;
  literaryCommentary: string[];
  sourceId: string;
  verificationStatus: VerificationStatus;
  contentNature?: ContentNature;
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
  contentNature?: ContentNature;
}

export type ProfileClusterId =
  | 'ANTI_FRENCH_1945_1954'
  | 'ANTI_US_1954_1975'
  | 'PEACETIME_DUTY'
  | 'WOUNDED_AND_MOTHERS';

export interface ExtendedProfileDossier extends HistoricalProfile {
  clusterId: ProfileClusterId;
  featuredOnMainWeb: boolean;
  targetPrintPages: number;
  archivalLettersOrQuotes?: Array<{
    title: string;
    dateLabel: string;
    originalText: string;
    annotation: string;
    sourceId: string;
  }>;
  verificationStatus: VerificationStatus;
  contentNature?: ContentNature;
}

export interface DistortionTactic {
  id: string;
  code: string; // "TT-01" .. "TT-04"
  name: string;
  mechanism: string;
  cyberSigns: string[];
  counterMeasure: string;
}

export interface FactCheckCase {
  id: string;
  caseCode: string; // "DC-01" .. "DC-05"
  topic: string;
  falseClaimSummary: string;
  verifiedEvidence: string;
  technicalVerificationNote: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
  contentNature?: ContentNature;
}

export interface TechnicalSafeguardItem {
  id: string;
  title: string;
  problemAddressed: string;
  architectureNote: string;
  t07Application: string;
}

export interface StudentEssay {
  id: string;
  title: string;
  authorLabel: string;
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
