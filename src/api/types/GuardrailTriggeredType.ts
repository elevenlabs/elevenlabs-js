import * as core from '../../core';

export const GuardrailTriggeredType = {
  GuardrailTriggered: 'guardrail_triggered',
} as const;

export type GuardrailTriggeredType =
  (typeof GuardrailTriggeredType)[keyof typeof GuardrailTriggeredType];

export const guardrailTriggeredType: core.serialization.Schema<any, GuardrailTriggeredType> =
  core.serialization.stringLiteral('guardrail_triggered');
