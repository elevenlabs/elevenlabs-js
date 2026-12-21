import * as core from '../../core';

export const Base64FileSourceType = {
  Base64: 'base64',
} as const;

export type Base64FileSourceType = (typeof Base64FileSourceType)[keyof typeof Base64FileSourceType];

export const base64FileSourceType: core.serialization.Schema<any, Base64FileSourceType> =
  core.serialization.stringLiteral('base64');
