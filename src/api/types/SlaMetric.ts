import * as core from '../../core';

export const SlaMetric = {
  FirstResponse: 'first_response',
  Resolution: 'resolution',
  NextResponse: 'next_response',
} as const;

export type SlaMetric = (typeof SlaMetric)[keyof typeof SlaMetric];

export const slaMetric: core.serialization.Schema<any, SlaMetric> = core.serialization.enum_([
  'first_response',
  'resolution',
  'next_response',
]);
