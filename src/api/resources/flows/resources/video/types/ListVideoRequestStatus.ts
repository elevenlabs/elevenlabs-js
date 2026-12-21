import * as core from '../../../../../../core';

export const ListVideoRequestStatus = {
  Pending: 'pending',
  Generating: 'generating',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type ListVideoRequestStatus =
  (typeof ListVideoRequestStatus)[keyof typeof ListVideoRequestStatus];

export const listVideoRequestStatus: core.serialization.Schema<any, ListVideoRequestStatus> =
  core.serialization.enum_(['pending', 'generating', 'completed', 'failed']);
