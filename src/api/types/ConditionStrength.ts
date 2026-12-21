import * as core from '../../core';

export const ConditionStrength = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Xhigh: 'xhigh',
} as const;

export type ConditionStrength = (typeof ConditionStrength)[keyof typeof ConditionStrength];

export const conditionStrength: core.serialization.Schema<any, ConditionStrength> =
  core.serialization.enum_(['low', 'medium', 'high', 'xhigh']);
