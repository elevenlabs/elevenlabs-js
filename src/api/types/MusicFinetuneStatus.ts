import * as core from '../../core';

export const MusicFinetuneStatus = {
  Pending: 'pending',
  InProgress: 'in_progress',
  Completed: 'completed',
  Failed: 'failed',
  Blocked: 'blocked',
} as const;

export type MusicFinetuneStatus = (typeof MusicFinetuneStatus)[keyof typeof MusicFinetuneStatus];

export const musicFinetuneStatus: core.serialization.Schema<any, MusicFinetuneStatus> =
  core.serialization.enum_(['pending', 'in_progress', 'completed', 'failed', 'blocked']);
