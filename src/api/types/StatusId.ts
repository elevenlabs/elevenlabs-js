import * as core from '../../core';

export const statusId: core.serialization.Schema<any, StatusId> =
  core.serialization.number() as unknown as core.serialization.Schema<any, StatusId>;

export type StatusId = 0 | 1 | 2 | 99;
