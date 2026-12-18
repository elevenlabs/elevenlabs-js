import * as core from '../../core';

export const DubbingProjectResponseStatus = {
  Queued: 'queued',
  Preparing: 'preparing',
  Processing: 'processing',
  Ready: 'ready',
  Failed: 'failed',
} as const;

export type DubbingProjectResponseStatus =
  (typeof DubbingProjectResponseStatus)[keyof typeof DubbingProjectResponseStatus];

export const dubbingProjectResponseStatus: core.serialization.Schema<
  any,
  DubbingProjectResponseStatus
> = core.serialization.enum_(['queued', 'preparing', 'processing', 'ready', 'failed']);
