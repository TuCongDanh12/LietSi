import type { MonographPageBudget } from '../../types/monograph';
import { MONOGRAPH_FRONT_MATTER } from './frontMatter';
import { PARALLEL_LETTERS, PART_1_META, TIMELINE_80_YEARS } from './part1Origins';
import { EXTENDED_PROFILES, PART_2_META } from './part2ProfilesExtended';
import { PART_3_CAMPAIGN_DATA, PART_3_META } from './part3CampaignDeepDive';
import {
  DISTORTION_TACTICS,
  FACT_CHECK_CASES,
  PART_4_META,
  TECHNICAL_SAFEGUARDS,
} from './part4CyberShield';
import { PART_5_DATA, PART_5_META } from './part5LivingTributes';
import {
  PART_6_AUTHORS,
  PART_6_META,
  TECHNICAL_TRANSFER_SPEC,
} from './part6TechnicalTransfer';

export const MONOGRAPH_PAGE_BUDGET: MonographPageBudget[] = [
  { partId: 'FRONT', label: 'Mở đầu (Bìa, QR, Lời nói đầu, Mục lục)', targetPages: 10 },
  { partId: 'PART_1', label: PART_1_META.title, targetPages: PART_1_META.targetPages },
  { partId: 'PART_2', label: PART_2_META.title, targetPages: PART_2_META.targetPages },
  { partId: 'PART_3', label: PART_3_META.title, targetPages: PART_3_META.targetPages },
  { partId: 'PART_4', label: PART_4_META.title, targetPages: PART_4_META.targetPages },
  { partId: 'PART_5', label: PART_5_META.title, targetPages: PART_5_META.targetPages },
  { partId: 'PART_6', label: PART_6_META.title, targetPages: PART_6_META.targetPages },
];

export const MONOGRAPH_DATA = {
  frontMatter: MONOGRAPH_FRONT_MATTER,
  part1: {
    meta: PART_1_META,
    letters: PARALLEL_LETTERS,
    timeline: TIMELINE_80_YEARS,
  },
  part2: {
    meta: PART_2_META,
    profiles: EXTENDED_PROFILES,
  },
  part3: {
    meta: PART_3_META,
    ...PART_3_CAMPAIGN_DATA,
  },
  part4: {
    meta: PART_4_META,
    tactics: DISTORTION_TACTICS,
    factChecks: FACT_CHECK_CASES,
    safeguards: TECHNICAL_SAFEGUARDS,
  },
  part5: {
    meta: PART_5_META,
    ...PART_5_DATA,
  },
  part6: {
    meta: PART_6_META,
    transferSpec: TECHNICAL_TRANSFER_SPEC,
    authors: PART_6_AUTHORS,
  },
};
