import * as core from '../../core';

export const TranslateEndOfStreamMessageType = {
  EndOfStream: 'end_of_stream',
} as const;

export type TranslateEndOfStreamMessageType =
  (typeof TranslateEndOfStreamMessageType)[keyof typeof TranslateEndOfStreamMessageType];

export const translateEndOfStreamMessageType: core.serialization.Schema<
  any,
  TranslateEndOfStreamMessageType
> = core.serialization.stringLiteral('end_of_stream');
