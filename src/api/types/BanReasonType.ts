import * as core from '../../core';

export const BanReasonType = {
  Safety: 'safety',
  Manual: 'manual',
} as const;

export type BanReasonType = (typeof BanReasonType)[keyof typeof BanReasonType];

export const banReasonType: core.serialization.Schema<any, BanReasonType> =
  core.serialization.enum_(['safety', 'manual']);
