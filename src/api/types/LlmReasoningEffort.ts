import * as core from '../../core';

export const LlmReasoningEffort = {
  None: 'none',
  Minimal: 'minimal',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Xhigh: 'xhigh',
  Max: 'max',
} as const;

export type LlmReasoningEffort = (typeof LlmReasoningEffort)[keyof typeof LlmReasoningEffort];

export const llmReasoningEffort: core.serialization.Schema<any, LlmReasoningEffort> =
  core.serialization.enum_(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']);
