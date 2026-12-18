import * as core from '../../core';

export const MultimodalMessageTextSourceMedium = {
  Audio: 'audio',
  Dtmf: 'dtmf',
  Text: 'text',
  Image: 'image',
  File: 'file',
} as const;

export type MultimodalMessageTextSourceMedium =
  (typeof MultimodalMessageTextSourceMedium)[keyof typeof MultimodalMessageTextSourceMedium];

export const multimodalMessageTextSourceMedium: core.serialization.Schema<
  any,
  MultimodalMessageTextSourceMedium
> = core.serialization.enum_(['audio', 'dtmf', 'text', 'image', 'file']);
