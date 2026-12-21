import * as core from '../../core';

export const userTypeId: core.serialization.Schema<any, UserTypeId> =
  core.serialization.number() as unknown as core.serialization.Schema<any, UserTypeId>;

export type UserTypeId = 0 | 1 | 2 | 3 | 4 | 99;
