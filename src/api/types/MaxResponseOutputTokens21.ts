import * as core from '../../core';

export const MaxResponseOutputTokens21 = {
  Inf: 'inf',
} as const;

export type MaxResponseOutputTokens21 =
  (typeof MaxResponseOutputTokens21)[keyof typeof MaxResponseOutputTokens21];

export const maxResponseOutputTokens21: core.serialization.Schema<any, MaxResponseOutputTokens21> =
  core.serialization.stringLiteral('inf');
