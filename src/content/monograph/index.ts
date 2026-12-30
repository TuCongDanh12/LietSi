import type { MonographPageBudget } from '../../types/monograph';
import { MONOGRAPH_FRONT_MATTER } from './frontMatter';
import {
  PARALLEL_LETTERS,
  PART_1_ESSAYS,
  PART_1_META,
  TIMELINE_80_YEARS,
} from './part1Origins';
import {
  CLUSTER_POEMS,
  EXTENDED_PROFILES,
  PART_2_META,
} from './part2ProfilesExtended';
import {
  PART_3_CAMPAIGN_DATA,
  PART_3_META,
  PART_3_SHORT_STORY,
} from './part3CampaignDeepDive';
import { PART_4_DATA, PART_4_META } from './part4RenewalAndCommunity';
import { PART_5_DATA, PART_5_META } from './part5CulturalShieldAnd3D';
import {
  PART_6_AUTHORS,
  PART_6_META,
  PROMO_VIDEO_SCENES,
  TECHNICAL_SAFEGUARDS,
  TECHNICAL_TRANSFER_SPEC,
} from './part6AppendixAndSources';

export const MONOGRAPH_PAGE_BUDGET: MonographPageBudget[] = [
  { partId: 'FRONT', label: 'Mở đầu (Bìa, QR, Lời ngỏ nghệ thuật, Mục lục)', targetPages: 10 },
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
    essays: PART_1_ESSAYS,
  },
  part2: {
    meta: PART_2_META,
    profiles: EXTENDED_PROFILES,
    poems: CLUSTER_POEMS,
  },
  part3: {
    meta: PART_3_META,
    shortStory: PART_3_SHORT_STORY,
    ...PART_3_CAMPAIGN_DATA,
  },
  part4: {
    meta: PART_4_META,
    ...PART_4_DATA,
  },
  part5: {
    meta: PART_5_META,
    ...PART_5_DATA,
  },
  part6: {
    meta: PART_6_META,
    transferSpec: TECHNICAL_TRANSFER_SPEC,
    safeguards: TECHNICAL_SAFEGUARDS,
    promoVideoScenes: PROMO_VIDEO_SCENES,
    authors: PART_6_AUTHORS,
  },
};
