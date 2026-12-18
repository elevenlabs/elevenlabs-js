import * as core from '../../core';

export const OrderItemKind = {
  Dub: 'dub',
  Subtitles: 'subtitles',
  Transcription: 'transcription',
} as const;

export type OrderItemKind = (typeof OrderItemKind)[keyof typeof OrderItemKind];

export const orderItemKind: core.serialization.Schema<any, OrderItemKind> =
  core.serialization.enum_(['dub', 'subtitles', 'transcription']);
