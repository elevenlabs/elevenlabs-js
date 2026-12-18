import * as core from '../../core';

export const userAccessManagementActivityId: core.serialization.Schema<
  any,
  UserAccessManagementActivityId
> = core.serialization.number() as unknown as core.serialization.Schema<
  any,
  UserAccessManagementActivityId
>;

export type UserAccessManagementActivityId = 0 | 1 | 2 | 99;
