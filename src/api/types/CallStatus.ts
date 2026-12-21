import * as core from '../../core';

export const CallStatus = {
  Queued: 'queued',
  Submitted: 'submitted',
  Completed: 'completed',
  Cancelled: 'cancelled',
  Attention: 'attention',
} as const;

export type CallStatus = (typeof CallStatus)[keyof typeof CallStatus];

export const callStatus: core.serialization.Schema<any, CallStatus> = core.serialization.enum_([
  'queued',
  'submitted',
  'completed',
  'cancelled',
  'attention',
]);
