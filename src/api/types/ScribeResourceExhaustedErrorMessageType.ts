import * as core from '../../core';

export const ScribeResourceExhaustedErrorMessageType = {
  ResourceExhausted: 'resource_exhausted',
} as const;

export type ScribeResourceExhaustedErrorMessageType =
  (typeof ScribeResourceExhaustedErrorMessageType)[keyof typeof ScribeResourceExhaustedErrorMessageType];

export const scribeResourceExhaustedErrorMessageType: core.serialization.Schema<
  any,
  ScribeResourceExhaustedErrorMessageType
> = core.serialization.stringLiteral('resource_exhausted');
