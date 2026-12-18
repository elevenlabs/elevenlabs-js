import * as core from '../../core';

export const SubtitlingErrorMessageType = {
  Error: 'error',
} as const;

export type SubtitlingErrorMessageType =
  (typeof SubtitlingErrorMessageType)[keyof typeof SubtitlingErrorMessageType];

export const subtitlingErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingErrorMessageType
> = core.serialization.stringLiteral('error');
