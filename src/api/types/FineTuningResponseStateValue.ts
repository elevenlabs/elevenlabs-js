import * as core from '../../core';

export const FineTuningResponseStateValue = {
  NotStarted: 'not_started',
  Queued: 'queued',
  FineTuning: 'fine_tuning',
  FineTuned: 'fine_tuned',
  Failed: 'failed',
  Delayed: 'delayed',
} as const;

export type FineTuningResponseStateValue =
  (typeof FineTuningResponseStateValue)[keyof typeof FineTuningResponseStateValue];

export const fineTuningResponseStateValue: core.serialization.Schema<
  any,
  FineTuningResponseStateValue
> = core.serialization.enum_([
  'not_started',
  'queued',
  'fine_tuning',
  'fine_tuned',
  'failed',
  'delayed',
]);
