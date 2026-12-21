import * as core from '../../core';

export const GuardrailsV1OutputVersion = {
  One: '1',
} as const;

export type GuardrailsV1OutputVersion =
  (typeof GuardrailsV1OutputVersion)[keyof typeof GuardrailsV1OutputVersion];

export const guardrailsV1OutputVersion: core.serialization.Schema<any, GuardrailsV1OutputVersion> =
  core.serialization.stringLiteral('1');
