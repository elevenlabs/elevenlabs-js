import * as core from '../../core';

export const Veo31RequestAspectRatio = {
  Sixteen9: '16:9',
  Nine16: '9:16',
} as const;

export type Veo31RequestAspectRatio =
  (typeof Veo31RequestAspectRatio)[keyof typeof Veo31RequestAspectRatio];

export const veo31RequestAspectRatio: core.serialization.Schema<any, Veo31RequestAspectRatio> =
  core.serialization.enum_(['16:9', '9:16']);
