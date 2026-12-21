import * as core from '../../core';

export const ScribeInvalidRequestErrorMessageType = {
  InvalidRequest: 'invalid_request',
} as const;

export type ScribeInvalidRequestErrorMessageType =
  (typeof ScribeInvalidRequestErrorMessageType)[keyof typeof ScribeInvalidRequestErrorMessageType];

export const scribeInvalidRequestErrorMessageType: core.serialization.Schema<
  any,
  ScribeInvalidRequestErrorMessageType
> = core.serialization.stringLiteral('invalid_request');
