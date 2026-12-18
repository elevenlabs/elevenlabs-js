import * as core from '../../core';

export const Veo31FastRequestAspectRatio = {
  Sixteen9: '16:9',
  Nine16: '9:16',
} as const;

export type Veo31FastRequestAspectRatio =
  (typeof Veo31FastRequestAspectRatio)[keyof typeof Veo31FastRequestAspectRatio];

export const veo31FastRequestAspectRatio: core.serialization.Schema<
  any,
  Veo31FastRequestAspectRatio
> = core.serialization.enum_(['16:9', '9:16']);
