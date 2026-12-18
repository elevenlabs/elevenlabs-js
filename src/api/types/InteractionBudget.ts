import * as core from '../../core';

export const InteractionBudget = {
  Realtime: 'realtime',
  FiveMinutes: '5_minutes',
  TenMinutes: '10_minutes',
  OneHour: '1_hour',
} as const;

export type InteractionBudget = (typeof InteractionBudget)[keyof typeof InteractionBudget];

export const interactionBudget: core.serialization.Schema<any, InteractionBudget> =
  core.serialization.enum_(['realtime', '5_minutes', '10_minutes', '1_hour']);
