import * as core from '../../core';

export const ScribeErrorMessageType = {
  Error: 'error',
} as const;

export type ScribeErrorMessageType =
  (typeof ScribeErrorMessageType)[keyof typeof ScribeErrorMessageType];

export const scribeErrorMessageType: core.serialization.Schema<any, ScribeErrorMessageType> =
  core.serialization.stringLiteral('error');
