import * as core from '../../core';

export const GuardrailExecutionMode = {
  Streaming: 'streaming',
  Blocking: 'blocking',
} as const;

export type GuardrailExecutionMode =
  (typeof GuardrailExecutionMode)[keyof typeof GuardrailExecutionMode];

export const guardrailExecutionMode: core.serialization.Schema<any, GuardrailExecutionMode> =
  core.serialization.enum_(['streaming', 'blocking']);
