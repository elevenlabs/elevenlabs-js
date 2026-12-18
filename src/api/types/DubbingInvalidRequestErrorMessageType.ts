import * as core from '../../core';

export const DubbingInvalidRequestErrorMessageType = {
  InvalidRequest: 'invalid_request',
} as const;

export type DubbingInvalidRequestErrorMessageType =
  (typeof DubbingInvalidRequestErrorMessageType)[keyof typeof DubbingInvalidRequestErrorMessageType];

export const dubbingInvalidRequestErrorMessageType: core.serialization.Schema<
  any,
  DubbingInvalidRequestErrorMessageType
> = core.serialization.stringLiteral('invalid_request');
