import * as core from '../../core';

export const CallResult = {
  Answered: 'answered',
  Voicemail: 'voicemail',
  Busy: 'busy',
  NoAnswer: 'no_answer',
  Failed: 'failed',
} as const;

export type CallResult = (typeof CallResult)[keyof typeof CallResult];

export const callResult: core.serialization.Schema<any, CallResult> = core.serialization.enum_([
  'answered',
  'voicemail',
  'busy',
  'no_answer',
  'failed',
]);
