import * as core from '../../core';

export const SubtitlingEndOfStreamMessageType = {
  EndOfStream: 'end_of_stream',
} as const;

export type SubtitlingEndOfStreamMessageType =
  (typeof SubtitlingEndOfStreamMessageType)[keyof typeof SubtitlingEndOfStreamMessageType];

export const subtitlingEndOfStreamMessageType: core.serialization.Schema<
  any,
  SubtitlingEndOfStreamMessageType
> = core.serialization.stringLiteral('end_of_stream');
