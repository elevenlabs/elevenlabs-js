import * as core from '../../core';

export const DubbingErrorPayloadMessageType = {
  Error: 'error',
} as const;

export type DubbingErrorPayloadMessageType =
  (typeof DubbingErrorPayloadMessageType)[keyof typeof DubbingErrorPayloadMessageType];

export const dubbingErrorPayloadMessageType: core.serialization.Schema<
  any,
  DubbingErrorPayloadMessageType
> = core.serialization.stringLiteral('error');
