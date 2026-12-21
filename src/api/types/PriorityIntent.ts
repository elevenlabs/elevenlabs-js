import * as core from '../../core';

export const PriorityIntent = {
  Emergency: 'emergency',
  Urgent: 'urgent',
  Normal: 'normal',
} as const;

export type PriorityIntent = (typeof PriorityIntent)[keyof typeof PriorityIntent];

export const priorityIntent: core.serialization.Schema<any, PriorityIntent> =
  core.serialization.enum_(['emergency', 'urgent', 'normal']);
