import * as core from '../../core';

export const BytedanceSeedance25RequestAspectRatio = {
  Auto: 'auto',
  TwentyOne9: '21:9',
  Sixteen9: '16:9',
  Four3: '4:3',
  One1: '1:1',
  Three4: '3:4',
  Nine16: '9:16',
} as const;

export type BytedanceSeedance25RequestAspectRatio =
  (typeof BytedanceSeedance25RequestAspectRatio)[keyof typeof BytedanceSeedance25RequestAspectRatio];

export const bytedanceSeedance25RequestAspectRatio: core.serialization.Schema<
  any,
  BytedanceSeedance25RequestAspectRatio
> = core.serialization.enum_(['auto', '21:9', '16:9', '4:3', '1:1', '3:4', '9:16']);
