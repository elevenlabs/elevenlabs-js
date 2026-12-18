import * as core from '../../../../../../../../core';

export const ListLeadsRequestStatus = {
  InProgress: 'in_progress',
  Finished: 'finished',
} as const;

export type ListLeadsRequestStatus =
  (typeof ListLeadsRequestStatus)[keyof typeof ListLeadsRequestStatus];

export const listLeadsRequestStatus: core.serialization.Schema<any, ListLeadsRequestStatus> =
  core.serialization.enum_(['in_progress', 'finished']);
