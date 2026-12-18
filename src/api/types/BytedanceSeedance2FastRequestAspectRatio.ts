import * as core from '../../core';

export const BytedanceSeedance2FastRequestAspectRatio = {
  Auto: 'auto',
  TwentyOne9: '21:9',
  Sixteen9: '16:9',
  Four3: '4:3',
  One1: '1:1',
  Three4: '3:4',
  Nine16: '9:16',
} as const;

export type BytedanceSeedance2FastRequestAspectRatio =
  (typeof BytedanceSeedance2FastRequestAspectRatio)[keyof typeof BytedanceSeedance2FastRequestAspectRatio];

export const bytedanceSeedance2FastRequestAspectRatio: core.serialization.Schema<
  any,
  BytedanceSeedance2FastRequestAspectRatio
> = core.serialization.enum_(['auto', '21:9', '16:9', '4:3', '1:1', '3:4', '9:16']);
