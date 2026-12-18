import * as core from '../../core';

export const groupManagementActivityId: core.serialization.Schema<any, GroupManagementActivityId> =
  core.serialization.number() as unknown as core.serialization.Schema<
    any,
    GroupManagementActivityId
  >;

export type GroupManagementActivityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 99;
