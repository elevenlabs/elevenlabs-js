import * as core from '../../core';

export const DubbingTranscriberErrorMessageType = {
  TranscriberError: 'transcriber_error',
} as const;

export type DubbingTranscriberErrorMessageType =
  (typeof DubbingTranscriberErrorMessageType)[keyof typeof DubbingTranscriberErrorMessageType];

export const dubbingTranscriberErrorMessageType: core.serialization.Schema<
  any,
  DubbingTranscriberErrorMessageType
> = core.serialization.stringLiteral('transcriber_error');
