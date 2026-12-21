import * as core from '../../../../../../core';

export const ListImageRequestStatus = {
  Pending: 'pending',
  Generating: 'generating',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type ListImageRequestStatus =
  (typeof ListImageRequestStatus)[keyof typeof ListImageRequestStatus];

export const listImageRequestStatus: core.serialization.Schema<any, ListImageRequestStatus> =
  core.serialization.enum_(['pending', 'generating', 'completed', 'failed']);
