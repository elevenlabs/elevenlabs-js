import * as core from '../../core';

export const DubbingEndOfStreamMessageType = {
  EndOfStream: 'end_of_stream',
} as const;

export type DubbingEndOfStreamMessageType =
  (typeof DubbingEndOfStreamMessageType)[keyof typeof DubbingEndOfStreamMessageType];

export const dubbingEndOfStreamMessageType: core.serialization.Schema<
  any,
  DubbingEndOfStreamMessageType
> = core.serialization.stringLiteral('end_of_stream');
