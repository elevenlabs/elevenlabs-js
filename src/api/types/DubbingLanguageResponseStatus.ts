import * as core from '../../core';

export const DubbingLanguageResponseStatus = {
  Queued: 'queued',
  Processing: 'processing',
  Completed: 'completed',
  Stale: 'stale',
  Failed: 'failed',
} as const;

export type DubbingLanguageResponseStatus =
  (typeof DubbingLanguageResponseStatus)[keyof typeof DubbingLanguageResponseStatus];

export const dubbingLanguageResponseStatus: core.serialization.Schema<
  any,
  DubbingLanguageResponseStatus
> = core.serialization.enum_(['queued', 'processing', 'completed', 'stale', 'failed']);
