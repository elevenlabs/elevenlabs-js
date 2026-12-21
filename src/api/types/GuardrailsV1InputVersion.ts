import * as core from '../../core';

export const GuardrailsV1InputVersion = {
  One: '1',
} as const;

export type GuardrailsV1InputVersion =
  (typeof GuardrailsV1InputVersion)[keyof typeof GuardrailsV1InputVersion];

export const guardrailsV1InputVersion: core.serialization.Schema<any, GuardrailsV1InputVersion> =
  core.serialization.stringLiteral('1');
