import * as core from '../../../../../../core';

export const ListTextToSpeechRequestStatus = {
  Pending: 'pending',
  Generating: 'generating',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type ListTextToSpeechRequestStatus =
  (typeof ListTextToSpeechRequestStatus)[keyof typeof ListTextToSpeechRequestStatus];

export const listTextToSpeechRequestStatus: core.serialization.Schema<
  any,
  ListTextToSpeechRequestStatus
> = core.serialization.enum_(['pending', 'generating', 'completed', 'failed']);
