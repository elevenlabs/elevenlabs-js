import * as core from '../../core';

export const RulePriority = {
  Strict: 'strict',
  Suggestion: 'suggestion',
} as const;

export type RulePriority = (typeof RulePriority)[keyof typeof RulePriority];

export const rulePriority: core.serialization.Schema<any, RulePriority> = core.serialization.enum_([
  'strict',
  'suggestion',
]);
