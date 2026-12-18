import * as core from '../../core';

export const VoiceLabellingStatus = {
  InReview: 'in_review',
  ReviewComplete: 'review_complete',
} as const;

export type VoiceLabellingStatus = (typeof VoiceLabellingStatus)[keyof typeof VoiceLabellingStatus];

export const voiceLabellingStatus: core.serialization.Schema<any, VoiceLabellingStatus> =
  core.serialization.enum_(['in_review', 'review_complete']);
