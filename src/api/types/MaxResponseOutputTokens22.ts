import * as core from '../../core';

export const MaxResponseOutputTokens22 = {
  Inf: 'inf',
} as const;

export type MaxResponseOutputTokens22 =
  (typeof MaxResponseOutputTokens22)[keyof typeof MaxResponseOutputTokens22];

export const maxResponseOutputTokens22: core.serialization.Schema<any, MaxResponseOutputTokens22> =
  core.serialization.stringLiteral('inf');
