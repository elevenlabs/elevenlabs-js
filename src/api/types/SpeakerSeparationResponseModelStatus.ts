import * as core from '../../core';

export const SpeakerSeparationResponseModelStatus = {
  NotStarted: 'not_started',
  Pending: 'pending',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type SpeakerSeparationResponseModelStatus =
  (typeof SpeakerSeparationResponseModelStatus)[keyof typeof SpeakerSeparationResponseModelStatus];

export const speakerSeparationResponseModelStatus: core.serialization.Schema<
  any,
  SpeakerSeparationResponseModelStatus
> = core.serialization.enum_(['not_started', 'pending', 'completed', 'failed']);
