import * as core from '../../core';

export const MediaCodec = {
  G7228000: 'G722/8000',
  Pcmu8000: 'PCMU/8000',
  Pcma8000: 'PCMA/8000',
} as const;

export type MediaCodec = (typeof MediaCodec)[keyof typeof MediaCodec];

export const mediaCodec: core.serialization.Schema<any, MediaCodec> = core.serialization.enum_([
  'G722/8000',
  'PCMU/8000',
  'PCMA/8000',
]);
