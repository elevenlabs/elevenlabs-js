import * as core from '../../core';

export const SubtitlingTranscriberErrorMessageType = {
  TranscriberError: 'transcriber_error',
} as const;

export type SubtitlingTranscriberErrorMessageType =
  (typeof SubtitlingTranscriberErrorMessageType)[keyof typeof SubtitlingTranscriberErrorMessageType];

export const subtitlingTranscriberErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingTranscriberErrorMessageType
> = core.serialization.stringLiteral('transcriber_error');
