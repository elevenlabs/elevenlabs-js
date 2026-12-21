import * as core from '../../core';

export const BytedanceSeedream5LiteRequestAspectRatio = {
  Auto: 'auto',
  One1: '1:1',
  Three4: '3:4',
  Sixteen9: '16:9',
  Four3: '4:3',
  Nine16: '9:16',
} as const;

export type BytedanceSeedream5LiteRequestAspectRatio =
  (typeof BytedanceSeedream5LiteRequestAspectRatio)[keyof typeof BytedanceSeedream5LiteRequestAspectRatio];

export const bytedanceSeedream5LiteRequestAspectRatio: core.serialization.Schema<
  any,
  BytedanceSeedream5LiteRequestAspectRatio
> = core.serialization.enum_(['auto', '1:1', '3:4', '16:9', '4:3', '9:16']);
